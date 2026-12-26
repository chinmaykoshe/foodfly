import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "../firebase";

// Separate FoodFly-prefixed Firestore collections so existing collections stay untouched.
export const USERS_COLLECTION = "foodfly_users";
export const ORDERS_COLLECTION = "foodfly_orders";

const ensureConfigured = () => {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error(
      "Firebase is not configured. Please add REACT_APP_FIREBASE_* variables to your .env and Vercel environment settings."
    );
  }
};

const formatFirebaseError = (err) => {
  const code = err?.code || "";
  if (code === "auth/email-already-in-use") {
    return "An account with this email already exists.";
  }
  if (code === "auth/invalid-email") {
    return "Please enter a valid email address.";
  }
  if (code === "auth/weak-password") {
    return "Password should be at least 6 characters.";
  }
  if (
    code === "auth/invalid-credential" ||
    code === "auth/user-not-found" ||
    code === "auth/wrong-password"
  ) {
    return "Invalid email or password.";
  }
  if (code === "auth/operation-not-allowed") {
    return "Email/Password sign-in is not enabled in Firebase Console yet.";
  }
  if (code === "permission-denied") {
    return "Permission denied by Firestore rules for foodfly_ collections.";
  }
  if (code === "auth/network-request-failed") {
    return "Network error while contacting Firebase. Please try again.";
  }
  return err?.message || "Something went wrong. Please try again.";
};

const toIsoString = (value) => {
  if (!value) return new Date().toISOString();
  if (typeof value?.toDate === "function") return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  return String(value);
};

const normalizeOrder = (docSnap) => {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    ...data,
    created_at: toIsoString(data.created_at),
  };
};

const sortByNewest = (list) =>
  [...list].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

export async function signUpUser({ name, email, mobNo, password }) {
  ensureConfigured();
  const normalizedEmail = email.trim().toLowerCase();
  const cleanName = name.trim();
  const cleanMob = mobNo.trim();

  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      normalizedEmail,
      password
    );
    const { user } = credential;

    await updateProfile(user, { displayName: cleanName });

    const profile = {
      id: user.uid,
      name: cleanName,
      email: normalizedEmail,
      mobno: cleanMob,
      role: "user",
      created_at: serverTimestamp(),
    };

    await setDoc(doc(db, USERS_COLLECTION, user.uid), profile);

    return {
      id: user.uid,
      name: cleanName,
      email: normalizedEmail,
      mobno: cleanMob,
      role: "user",
    };
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

export async function loginUser({ email, password }) {
  ensureConfigured();
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      normalizedEmail,
      password
    );
    const { user } = credential;

    let profile = null;
    try {
      const snap = await getDoc(doc(db, USERS_COLLECTION, user.uid));
      if (snap.exists()) {
        profile = { id: snap.id, ...snap.data() };
      }
    } catch {
      // Fall back to Auth metadata if profile read fails
    }

    return (
      profile || {
        id: user.uid,
        name: user.displayName || normalizedEmail.split("@")[0],
        email: user.email || normalizedEmail,
        mobno: "",
        role: "user",
      }
    );
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

export async function logoutUser() {
  if (auth) {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors and still clear local session
    }
  }
}

export async function getUserProfile(userId) {
  ensureConfigured();
  try {
    const snap = await getDoc(doc(db, USERS_COLLECTION, userId));
    if (!snap.exists()) return null;
    const data = snap.data();
    return { id: snap.id, ...data };
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

export async function createOrder({ orderItems, total, address, userId }) {
  ensureConfigured();
  try {
    const payload = {
      order_items: orderItems,
      total: Number(total),
      address: address.trim(),
      user_id: userId,
      status: "Confirmed",
      created_at: new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), payload);
    return { id: docRef.id, ...payload };
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

export async function getUserOrders(userId) {
  ensureConfigured();
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where("user_id", "==", userId)
    );
    const snap = await getDocs(q);
    return sortByNewest(snap.docs.map(normalizeOrder));
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

export async function getAllUsers() {
  ensureConfigured();
  try {
    const snap = await getDocs(collection(db, USERS_COLLECTION));
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

export async function getAllOrders() {
  ensureConfigured();
  try {
    const [ordersSnap, usersSnap] = await Promise.all([
      getDocs(collection(db, ORDERS_COLLECTION)),
      getDocs(collection(db, USERS_COLLECTION)),
    ]);

    const userMap = {};
    usersSnap.docs.forEach((docSnap) => {
      userMap[docSnap.id] = { id: docSnap.id, ...docSnap.data() };
    });

    const orders = ordersSnap.docs.map((docSnap) => {
      const order = normalizeOrder(docSnap);
      return {
        ...order,
        user: userMap[order.user_id] || null,
      };
    });

    return sortByNewest(orders);
  } catch (err) {
    throw new Error(formatFirebaseError(err));
  }
}

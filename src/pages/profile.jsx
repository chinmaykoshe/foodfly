import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaReceipt, FaShieldAlt, FaShoppingBag, FaUser } from "react-icons/fa";
import BackendUrl from "./BackendUrl";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      setLoadingUser(false);
      setLoadingOrders(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`${BackendUrl}/user/${userId}`);
        const data = await res.json();
        if (res.ok) {
          setUser(data);
        } else {
          setUser({
            name: localStorage.getItem("userName") || "FoodFly Member",
            email: localStorage.getItem("userEmail") || "—",
            mobno: localStorage.getItem("mobno") || "—",
            role: localStorage.getItem("role") || "user",
          });
          setError(data.error || null);
        }
      } catch {
        setUser({
          name: localStorage.getItem("userName") || "FoodFly Member",
          email: localStorage.getItem("userEmail") || "—",
          mobno: localStorage.getItem("mobno") || "—",
          role: localStorage.getItem("role") || "user",
        });
      } finally {
        setLoadingUser(false);
      }
    };

    const fetchOrders = async () => {
      try {
        const res = await fetch(`${BackendUrl}/orders/${userId}`);
        if (res.status === 404) {
          setOrders([]);
          return;
        }
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setOrders(data);
        }
      } catch {
        setOrders([]);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchUser();
    fetchOrders();
  }, [userId]);

  if (!userId) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#fffdf7] px-4">
        <div className="bg-white border border-stone-200/80 rounded-3xl p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-5">
            <FaUser size={22} />
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 mb-2">Sign in to view your profile</h1>
          <p className="text-sm text-stone-600 mb-6">Access your account details and order history.</p>
          <Link
            to="/login"
            className="inline-block px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold transition"
          >
            Log In
          </Link>
        </div>
      </div>
    );
  }

  const displayName = user?.name || "FoodFly Member";
  const initial = displayName.charAt(0).toUpperCase();
  const displayPhone = user?.mobno || user?.mobNo || "—";

  return (
    <div className="bg-[#fffdf7] min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white text-2xl font-extrabold flex items-center justify-center shrink-0 shadow-sm">
              {initial}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl font-extrabold text-stone-900">
                  {loadingUser ? "Loading..." : displayName}
                </h1>
                {user?.role === "admin" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                    <FaShieldAlt size={10} /> Admin
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-sm text-stone-600">
                <span className="inline-flex items-center gap-1.5">
                  <FaEnvelope className="text-amber-500" size={12} />
                  {user?.email || "—"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaPhoneAlt className="text-amber-500" size={12} />
                  {displayPhone}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold transition"
            >
              <FaShoppingBag size={13} />
              Order Food
            </Link>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-800 text-sm font-semibold transition"
            >
              <FaReceipt size={13} />
              All Orders
            </Link>
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium">
            Showing cached profile details ({error}).
          </div>
        )}

        {/* Recent Orders */}
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-stone-900">Recent Orders</h2>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-stone-100 text-stone-600">
              {orders.length} total
            </span>
          </div>

          {loadingOrders ? (
            <p className="text-sm text-stone-500 py-6 text-center">Loading your orders...</p>
          ) : orders.length > 0 ? (
            <ul className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <li
                  key={order.id}
                  className="rounded-2xl border border-stone-200/80 p-5 hover:border-amber-300 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Order #{String(order.id).slice(0, 8)}
                    </span>
                    <span className="text-base font-extrabold text-amber-600">
                      ₹{order.total}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-stone-800">
                    {(order.order_items || [])
                      .map((item) => (item.quantity ? `${item.name} × ${item.quantity}` : item.name))
                      .join(", ")}
                  </p>
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-stone-500">
                    <span>Delivered to: {order.address}</span>
                    <span>
                      {new Date(order.created_at).toLocaleDateString()} &bull;{" "}
                      {new Date(order.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-10">
              <p className="text-stone-600 font-medium mb-4">You haven&apos;t placed any orders yet.</p>
              <Link
                to="/menu"
                className="inline-block px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-500 text-white text-sm font-semibold transition"
              >
                Explore the Menu
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

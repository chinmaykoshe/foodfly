require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

// Allowed CORS origins (local dev, configured FRONTEND_URL, and FoodFly Vercel deployments)
const allowedOrigins = [
  "http://localhost:3000",
  "https://foodfly-v6t7-git-main-chinmaykoshes-projects.vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

const isAllowedOrigin = (origin) => {
  if (!origin) return false;
  if (allowedOrigins.includes(origin)) return true;
  try {
    const { hostname, protocol } = new URL(origin);
    return (
      protocol === "https:" &&
      /^foodfly([a-z0-9-]*)?\.vercel\.app$/i.test(hostname)
    );
  } catch {
    return false;
  }
};

// CORS middleware first
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, x-user-id, x-auth-token"
  );
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  next();
});

app.use(cors({ origin: (origin, cb) => cb(null, !origin || isAllowedOrigin(origin)), credentials: true }));
app.use(express.json());

// Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const requireSupabase = (req, res, next) => {
  if (!supabase) {
    return res.status(500).json({ error: "Database configuration is missing on the server." });
  }
  next();
};

// ---------------- ROUTES ----------------
// Health / root
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "FoodFly backend is live on Vercel!" });
});

// Create a new user
app.post("/users", requireSupabase, async (req, res) => {
  try {
    const { name, email, password, mobNo, role } = req.body;
    if (!name || !email || !password || !mobNo) {
      return res.status(400).json({ error: "All fields are required!" });
    }

    const { data, error } = await supabase
      .from("users")
      .insert([{ name: name.trim(), email: email.trim().toLowerCase(), password, mobno: mobNo.trim(), role: role || "user" }])
      .select("id, name, email, mobno, role")
      .single();

    if (error) throw error;
    res.status(201).json({ message: "User created successfully!", user: data });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Login
app.post("/login", requireSupabase, async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required!" });
    }

    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, mobno, role")
      .eq("email", email.trim().toLowerCase())
      .eq("password", password)
      .single();

    if (error || !data) return res.status(401).json({ error: "Invalid credentials!" });
    res.json({ message: "Login successful!", user: data });
  } catch (err) {
    res.status(500).json({ error: "Server error!" });
  }
});

// Get single user profile
app.get("/user/:id", requireSupabase, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, mobno, role")
      .eq("id", req.params.id)
      .single();

    if (error || !data) return res.status(404).json({ error: "User not found!" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin middleware
const checkAdmin = async (req, res, next) => {
  try {
    const userId = req.header("x-user-id");
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const { data: user, error } = await supabase
      .from("users")
      .select("id, role")
      .eq("id", userId)
      .single();

    if (error || !user) return res.status(401).json({ error: "Unauthorized" });
    if (user.role !== "admin") return res.status(403).json({ error: "Forbidden" });

    next();
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Get all users (admin)
app.get("/users", requireSupabase, checkAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, mobno, role");
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all orders (admin)
app.get("/orders", requireSupabase, checkAdmin, async (req, res) => {
  try {
    const { data: orders, error } = await supabase
      .from("orders")
      .select("id, total, address, order_items, created_at, user_id")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const userIds = [...new Set((orders || []).map((o) => o.user_id).filter(Boolean))];
    let userMap = {};
    if (userIds.length > 0) {
      const { data: usersData } = await supabase
        .from("users")
        .select("id, name, email, mobno")
        .in("id", userIds);
      userMap = (usersData || []).reduce((acc, u) => {
        acc[u.id] = u;
        return acc;
      }, {});
    }

    const enriched = (orders || []).map((order) => ({
      ...order,
      user: userMap[order.user_id] || null,
    }));

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create order
app.post("/orders", requireSupabase, async (req, res) => {
  try {
    const { orderItems, total, address, userId } = req.body;
    if (!orderItems || !Array.isArray(orderItems) || orderItems.length === 0 || !total || !address || !userId) {
      return res.status(400).json({ error: "All fields required!" });
    }

    const { data, error } = await supabase
      .from("orders")
      .insert([{ order_items: orderItems, total, address: address.trim(), user_id: userId }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: "Order created!", order: data });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get orders for a user
app.get("/orders/:userId", requireSupabase, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("id, total, address, order_items, created_at")
      .eq("user_id", req.params.userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = app;

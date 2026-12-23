import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";

import "./App.css";
import Nav from "./pages/nav";
import Home from "./pages/home";
import Menu from "./pages/menu";
import AboutUs from "./pages/aboutus";
import Footer from "./pages/footer";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Order from "./pages/order";
import Profile from "./pages/profile";
import AdminPanel from "./pages/admin";
import Checkout from "./pages/checkout";

// Admin-only route guard
const PrivateRoute = ({ element, allowedRole }) => {
  const role = localStorage.getItem("role");
  if (!role) return <Navigate to="/login" replace />;
  return role === allowedRole ? element : <Navigate to="/" replace />;
};

// Prevent logged-in users from seeing login/signup again
const ProtectedAuthRoute = ({ element }) => {
  const userId = localStorage.getItem("userId");
  return userId ? <Navigate to="/" replace /> : element;
};

const NotFound = () => (
  <div className="min-h-[65vh] flex flex-col items-center justify-center px-6 py-20 text-center">
    <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 text-2xl font-extrabold mb-6">
      404
    </span>
    <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-3">
      Page not found
    </h1>
    <p className="text-stone-600 max-w-md mb-8">
      Looks like this dish isn&apos;t on the menu. Let&apos;s get you back to something delicious.
    </p>
    <div className="flex flex-wrap gap-3 justify-center">
      <Link
        to="/"
        className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-sm transition"
      >
        Back to Home
      </Link>
      <Link
        to="/menu"
        className="px-6 py-3 rounded-xl bg-white border border-stone-200 hover:border-amber-300 text-stone-800 font-semibold transition"
      >
        Explore Menu
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/order" element={<Order />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Auth routes */}
          <Route path="/login" element={<ProtectedAuthRoute element={<Login />} />} />
          <Route path="/signup" element={<ProtectedAuthRoute element={<Signup />} />} />

          {/* Admin only */}
          <Route
            path="/admin"
            element={<PrivateRoute element={<AdminPanel />} allowedRole="admin" />}
          />

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;

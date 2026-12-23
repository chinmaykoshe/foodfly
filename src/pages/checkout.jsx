import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaLock, FaMinus, FaPlus, FaShoppingBag, FaTrash } from "react-icons/fa";
import BackendUrl from "./BackendUrl";

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const selectedItemsInitial = state?.items || [];

  const [selectedItems, setSelectedItems] = useState(
    selectedItemsInitial.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }))
  );
  const [address, setAddress] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const subtotal = selectedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const updateQuantity = (itemId, delta) => {
    setSelectedItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (itemId) => {
    setSelectedItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) return;
    if (!address.trim() || selectedItems.length === 0) {
      setError("Please enter a delivery address and ensure your bag has at least one item.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${BackendUrl}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderItems: selectedItems,
          total,
          address: address.trim(),
          userId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        navigate("/order", { state: { orderSuccess: true } });
      } else {
        setError(data.error || "Could not place your order. Please try again.");
      }
    } catch (err) {
      setError("Unable to reach the server. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!userId) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-[#fffdf7]">
        <div className="bg-white border border-stone-200/80 rounded-3xl p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-5">
            <FaLock size={22} />
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 mb-2">Log in to checkout</h1>
          <p className="text-sm text-stone-600 mb-6">
            Sign in to your FoodFly account so we can save your order history and delivery details.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold transition"
            >
              Go to Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-3 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-800 font-semibold transition"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (selectedItems.length === 0) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-[#fffdf7]">
        <div className="bg-white border border-stone-200/80 rounded-3xl p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-stone-100 text-stone-400 flex items-center justify-center mx-auto mb-5">
            <FaShoppingBag size={22} />
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 mb-2">Your bag is empty</h1>
          <p className="text-sm text-stone-600 mb-6">
            Browse our menu and add some delicious dishes to get started.
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold transition"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fffdf7] min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-amber-600 mb-6 transition"
        >
          <FaArrowLeft size={12} />
          Back to Menu
        </Link>

        <h1 className="text-3xl font-extrabold text-stone-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/80 shadow-xs p-6">
            <h2 className="text-lg font-bold text-stone-900 mb-5">Order Items</h2>
            <ul className="divide-y divide-stone-100">
              {selectedItems.map((item) => (
                <li key={item.id} className="py-4 flex items-center gap-4">
                  <img
                    src={item.image?.startsWith("/") ? item.image : `/${item.image}`}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-stone-900 truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">₹{item.price} each</p>
                  </div>
                  <div className="flex items-center gap-2 bg-stone-100 rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name}`}
                      className="w-7 h-7 rounded-lg bg-white hover:bg-stone-200 flex items-center justify-center text-stone-700 transition"
                    >
                      <FaMinus size={10} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name}`}
                      className="w-7 h-7 rounded-lg bg-amber-500 hover:bg-amber-600 flex items-center justify-center text-white transition"
                    >
                      <FaPlus size={10} />
                    </button>
                  </div>
                  <div className="text-right w-16 shrink-0">
                    <p className="text-sm font-extrabold text-stone-900">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-stone-400 hover:text-red-500 p-1.5 transition"
                  >
                    <FaTrash size={13} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery & Summary */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/80 shadow-xs p-6 space-y-5"
          >
            <h2 className="text-lg font-bold text-stone-900">Delivery Details</h2>

            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-stone-700 mb-2">
                Delivery Address
              </label>
              <textarea
                id="address"
                rows={3}
                placeholder="House/Flat No., Street, Landmark, City, PIN"
                className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm resize-none"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="border-t border-stone-100 pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Delivery Fee</span>
                <span className="font-bold text-emerald-600">FREE</span>
              </div>
              <div className="border-t border-stone-100 pt-3 flex justify-between text-base">
                <span className="font-bold text-stone-900">Total</span>
                <span className="font-extrabold text-amber-600 text-lg">₹{total}</span>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-bold shadow-sm transition"
            >
              {loading ? "Placing Order..." : `Place Order • ₹${total}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

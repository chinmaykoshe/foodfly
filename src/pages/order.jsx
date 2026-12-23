import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle, FaMapMarkerAlt, FaReceipt, FaShoppingBag } from "react-icons/fa";
import BackendUrl from "./BackendUrl";

const Order = () => {
  const { state } = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = localStorage.getItem("userId");
  const orderSuccess = state?.orderSuccess;

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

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
        } else {
          setError(data.error || "Unable to load your orders.");
        }
      } catch {
        setError("Unable to reach the server. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  if (!userId) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#fffdf7] px-4">
        <div className="bg-white border border-stone-200/80 rounded-3xl p-10 text-center max-w-md w-full shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-5">
            <FaReceipt size={22} />
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 mb-2">Log in to see your orders</h1>
          <p className="text-sm text-stone-600 mb-6">
            View all past and recent orders from your FoodFly account.
          </p>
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

  return (
    <div className="bg-[#fffdf7] min-h-[75vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-1">
              Order History
            </p>
            <h1 className="text-3xl font-extrabold text-stone-900">Your Orders</h1>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold shadow-sm transition self-start"
          >
            <FaShoppingBag size={13} />
            Order Again
          </Link>
        </div>

        {orderSuccess && (
          <div className="mb-6 flex items-center gap-3 px-5 py-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800">
            <FaCheckCircle className="text-emerald-600 shrink-0" size={20} />
            <div>
              <p className="font-bold text-sm">Order placed successfully!</p>
              <p className="text-xs text-emerald-700">
                Thank you for ordering with FoodFly. Your meal is being prepared fresh.
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="bg-white rounded-3xl border border-stone-200/80 p-12 text-center text-stone-500 text-sm">
            Fetching your orders...
          </div>
        )}

        {!loading && error && (
          <div className="px-5 py-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
            {error}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="bg-white rounded-3xl border border-stone-200/80 p-14 text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-stone-100 text-stone-400 flex items-center justify-center mx-auto mb-5">
              <FaReceipt size={24} />
            </div>
            <h2 className="text-xl font-bold text-stone-900 mb-2">No orders yet</h2>
            <p className="text-sm text-stone-600 mb-6">
              When you place an order, it will show up right here.
            </p>
            <Link
              to="/menu"
              className="inline-block px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold transition"
            >
              Browse Menu
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-stone-200/80 shadow-xs p-6 hover:border-amber-300 transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Order ID: {order.id}
                    </p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {new Date(order.created_at).toLocaleDateString()} &bull;{" "}
                      {new Date(order.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      Confirmed
                    </span>
                    <span className="text-lg font-extrabold text-amber-600">
                      ₹{order.total}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {(order.order_items || []).map((item, idx) => (
                      <span
                        key={`${order.id}-${item.id || idx}`}
                        className="px-3 py-1.5 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold"
                      >
                        {item.name}
                        {item.quantity ? ` × ${item.quantity}` : ""}
                      </span>
                    ))}
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                    <FaMapMarkerAlt className="text-amber-500" size={12} />
                    {order.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Order;

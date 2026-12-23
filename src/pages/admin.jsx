import React, { useEffect, useMemo, useState } from "react";
import { FaRupeeSign, FaSearch, FaShoppingBag, FaUsers } from "react-icons/fa";
import BackendUrl from "./BackendUrl";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("orders");
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const headers = {
          "x-user-id": userId || "",
          ...(token ? { "x-auth-token": token } : {}),
        };

        const [usersRes, ordersRes] = await Promise.all([
          fetch(`${BackendUrl}/users`, { headers }),
          fetch(`${BackendUrl}/orders`, { headers }),
        ]);

        if (!usersRes.ok) throw new Error("Failed to fetch users");
        if (!ordersRes.ok) throw new Error("Failed to fetch orders");

        const [usersData, ordersData] = await Promise.all([
          usersRes.json(),
          ordersRes.json(),
        ]);

        setUsers(Array.isArray(usersData) ? usersData : []);
        setOrders(Array.isArray(ordersData) ? ordersData : []);
      } catch (err) {
        setError(err.message || "Unable to load admin data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [userId, token]);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + Number(o.total || 0), 0),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        String(o.id).toLowerCase().includes(q) ||
        (o.user?.name || "").toLowerCase().includes(q) ||
        (o.user?.email || "").toLowerCase().includes(q) ||
        (o.address || "").toLowerCase().includes(q)
    );
  }, [orders, search]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        String(u.id).toLowerCase().includes(q) ||
        (u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.mobno || "").toLowerCase().includes(q)
    );
  }, [users, search]);

  if (loading) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#fffdf7] text-stone-500 text-sm font-semibold">
        Loading admin dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#fffdf7] px-4">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl text-sm font-medium max-w-md text-center">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffdf7] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-1">
            Management Console
          </p>
          <h1 className="text-3xl font-extrabold text-stone-900">Admin Dashboard</h1>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <FaShoppingBag size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Total Orders
              </p>
              <p className="text-2xl font-extrabold text-stone-900">{orders.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <FaRupeeSign size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Total Revenue
              </p>
              <p className="text-2xl font-extrabold text-stone-900">₹{totalRevenue}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <FaUsers size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Registered Users
              </p>
              <p className="text-2xl font-extrabold text-stone-900">{users.length}</p>
            </div>
          </div>
        </div>

        {/* Tabs + Search */}
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="inline-flex bg-stone-100 p-1 rounded-xl self-start">
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                  activeTab === "orders"
                    ? "bg-white text-stone-900 shadow-xs"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Orders ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("users")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                  activeTab === "users"
                    ? "bg-white text-stone-900 shadow-xs"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Users ({users.length})
              </button>
            </div>

            <div className="relative w-full sm:w-72">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={13} />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
              />
            </div>
          </div>

          {activeTab === "orders" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-stone-50 text-stone-600 border-b border-stone-200">
                    <th className="px-3 py-3 text-left font-bold">Order ID</th>
                    <th className="px-3 py-3 text-left font-bold">Customer</th>
                    <th className="px-3 py-3 text-left font-bold">Contact</th>
                    <th className="px-3 py-3 text-left font-bold">Items</th>
                    <th className="px-3 py-3 text-left font-bold">Total</th>
                    <th className="px-3 py-3 text-left font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-3 py-10 text-center text-stone-500">
                        No matching orders found.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-amber-50/40 transition-colors">
                        <td className="px-3 py-3 font-mono text-xs text-stone-600">
                          {String(order.id).slice(0, 8)}
                        </td>
                        <td className="px-3 py-3 font-semibold text-stone-900">
                          {order.user?.name || "—"}
                        </td>
                        <td className="px-3 py-3 text-xs text-stone-600">
                          <div>{order.user?.mobno || "—"}</div>
                          <div className="text-stone-400">{order.user?.email || ""}</div>
                        </td>
                        <td className="px-3 py-3 text-stone-700 max-w-xs">
                          {(order.order_items || [])
                            .map((item) => (item.quantity ? `${item.name} ×${item.quantity}` : item.name))
                            .join(", ")}
                        </td>
                        <td className="px-3 py-3 font-extrabold text-amber-600">
                          ₹{order.total}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-xs text-stone-500">
                          <div>{new Date(order.created_at).toLocaleDateString()}</div>
                          <div>
                            {new Date(order.created_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-stone-50 text-stone-600 border-b border-stone-200">
                    <th className="px-3 py-3 text-left font-bold">User ID</th>
                    <th className="px-3 py-3 text-left font-bold">Name</th>
                    <th className="px-3 py-3 text-left font-bold">Email</th>
                    <th className="px-3 py-3 text-left font-bold">Mobile</th>
                    <th className="px-3 py-3 text-left font-bold">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-3 py-10 text-center text-stone-500">
                        No matching users found.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-amber-50/40 transition-colors">
                        <td className="px-3 py-3 font-mono text-xs text-stone-600">
                          {String(user.id).slice(0, 8)}
                        </td>
                        <td className="px-3 py-3 font-semibold text-stone-900">{user.name}</td>
                        <td className="px-3 py-3 text-stone-600">{user.email}</td>
                        <td className="px-3 py-3 text-stone-600">{user.mobno}</td>
                        <td className="px-3 py-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                              user.role === "admin"
                                ? "bg-red-100 text-red-700"
                                : "bg-stone-100 text-stone-700"
                            }`}
                          >
                            {user.role || "user"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

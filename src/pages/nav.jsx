import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaSignOutAlt, FaShieldAlt, FaShoppingBag } from "react-icons/fa";
import { logoutUser } from "../services/firebaseService";

const Nav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const userId = localStorage.getItem("userId");
  const userRole = localStorage.getItem("role");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logoutUser();
    ["userId", "mobno", "role", "userName", "userEmail", "token"].forEach((key) =>
      localStorage.removeItem(key)
    );
    setMenuOpen(false);
    navigate("/login");
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About Us", path: "/aboutus" },
    ...(userId
      ? [
          { name: "Orders", path: "/order" },
          { name: "Profile", path: "/profile" },
        ]
      : []),
  ];

  const linkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-amber-500 text-white shadow-sm"
        : "text-stone-700 hover:bg-amber-50 hover:text-amber-700"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/Logo.jpg"
            alt="FoodFly"
            className="w-9 h-9 rounded-xl object-cover ring-2 ring-amber-400/50 group-hover:scale-105 transition"
          />
          <span className="text-xl font-extrabold tracking-tight text-stone-900">
            Food<span className="text-amber-500">Fly</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass} end={item.path === "/"}>
              {item.name}
            </NavLink>
          ))}

          {userRole === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-red-600 text-white shadow-sm"
                    : "text-red-700 bg-red-50 hover:bg-red-100"
                }`
              }
            >
              <FaShieldAlt size={13} />
              Admin
            </NavLink>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {userId ? (
            <>
              {userName && (
                <span className="hidden lg:inline text-sm text-stone-500 font-medium mr-1">
                  Hi, <span className="text-stone-800 font-semibold">{userName.split(" ")[0]}</span>
                </span>
              )}
              <Link
                to="/menu"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold shadow-sm transition"
              >
                <FaShoppingBag size={13} />
                Order Now
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-100 text-sm font-semibold transition"
              >
                <FaSignOutAlt size={13} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-100 transition"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold shadow-sm transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-stone-800 hover:bg-stone-100 transition"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1.5 shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-amber-500 text-white"
                    : "text-stone-700 hover:bg-amber-50"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {userRole === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-red-600 text-white"
                    : "text-red-700 bg-red-50 hover:bg-red-100"
                }`
              }
            >
              <FaShieldAlt size={13} />
              Admin Dashboard
            </NavLink>
          )}

          <div className="pt-3 mt-3 border-t border-stone-200 flex flex-col gap-2">
            {userId ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 font-semibold text-sm hover:bg-stone-100 transition"
              >
                <FaSignOutAlt size={13} />
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="w-full text-center px-4 py-2.5 rounded-xl border border-stone-200 text-stone-800 font-semibold text-sm hover:bg-stone-100 transition"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Nav;

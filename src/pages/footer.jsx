import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/Logo.jpg"
                alt="FoodFly"
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-amber-400/50"
              />
              <span className="text-xl font-extrabold text-white tracking-tight">
                Food<span className="text-amber-400">Fly</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed">
              Fresh Korean comfort food, handcrafted lattes, and decadent desserts delivered straight to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-amber-400 transition">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/aboutus" className="hover:text-amber-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/order" className="hover:text-amber-400 transition">
                  Your Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h5>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="text-amber-400 shrink-0" size={13} />
                <span>support@foodfly.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-amber-400 shrink-0" size={13} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaClock className="text-amber-400 shrink-0" size={13} />
                <span>Open Daily: 10 AM – 11 PM</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Follow Us
            </h5>
            <p className="text-sm text-stone-400 mb-4">
              Stay updated with seasonal specials and new menu drops.
            </p>
            <div className="flex items-center gap-3">
              {[
                { label: "Facebook", icon: <FaFacebookF size={15} />, href: "https://facebook.com" },
                { label: "Twitter", icon: <FaTwitter size={15} />, href: "https://twitter.com" },
                { label: "Instagram", icon: <FaInstagram size={15} />, href: "https://instagram.com" },
                { label: "LinkedIn", icon: <FaLinkedinIn size={15} />, href: "https://linkedin.com" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-stone-800 hover:bg-amber-500 text-stone-300 hover:text-white flex items-center justify-center transition"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} FoodFly. All rights reserved.</p>
          <p>Freshly prepared &amp; delivered with care.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

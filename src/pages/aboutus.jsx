import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaHeart, FaLeaf, FaShippingFast } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div className="bg-[#fffdf7]">
      {/* Story Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider mb-5">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight mb-6">
              Bringing bold flavors straight to your doorstep
            </h1>
            <p className="text-stone-600 text-lg leading-relaxed mb-4">
              Welcome to <strong className="text-stone-900">FoodFly</strong> — your go-to platform for delicious, fast, and convenient food delivery. We specialize in authentic Korean comfort dishes, signature café drinks, and decadent desserts.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              Our mission is simple: connect food lovers with handcrafted dishes prepared fresh to order, backed by a smooth, effortless ordering experience from first click to first bite.
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-sm transition"
            >
              Explore Our Menu
              <FaArrowRight size={14} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="/about-delivery.jpg"
              alt="FoodFly Delivery"
              className="w-full h-[380px] object-cover rounded-3xl shadow-xl border border-stone-200/80"
            />
            <div className="absolute -bottom-6 left-6 right-6 sm:right-auto sm:w-64 bg-white rounded-2xl p-5 shadow-lg border border-stone-100">
              <p className="text-2xl font-extrabold text-amber-500">100% Fresh</p>
              <p className="text-xs text-stone-500 mt-1">
                Every order is prepared right when you place it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white border-y border-stone-200/80 py-16 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-stone-900 mb-3">What We Stand For</h2>
            <p className="text-stone-600">Three principles behind every dish we pack and deliver.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: <FaLeaf size={20} />,
                color: "bg-emerald-50 text-emerald-600",
                title: "Fresh Ingredients",
                desc: "We source crisp produce, quality spices, and specialty espresso beans daily.",
              },
              {
                icon: <FaShippingFast size={20} />,
                color: "bg-amber-50 text-amber-600",
                title: "Speed & Care",
                desc: "Thoughtful packaging keeps hot dishes crisp and cold beverages chilled.",
              },
              {
                icon: <FaHeart size={20} />,
                color: "bg-rose-50 text-rose-600",
                title: "Customer First",
                desc: "Effortless browsing, transparent pricing, and reliable order history.",
              },
            ].map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-stone-200/80 p-7 bg-[#fffdf7]"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${val.color}`}>
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">{val.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

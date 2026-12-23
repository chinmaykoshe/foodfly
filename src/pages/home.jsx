import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaFire,
  FaLeaf,
  FaShoppingBag,
  FaStar,
  FaTruck,
} from "react-icons/fa";

const featuredDishes = [
  {
    name: "Kimchi",
    category: "Korean Favorite",
    price: 760,
    image: "/kimchi.jpg",
    description: "Small-batch fermented napa cabbage with bold chili-garlic depth.",
  },
  {
    name: "Galaxy Lemon Mojito",
    category: "Signature Drink",
    price: 150,
    image: "/Galaxy Lemon Mojito.jpg",
    description: "Sparkling citrus refresher infused with mint and vibrant butterfly pea hue.",
  },
  {
    name: "Tiramisu Latte",
    category: "Café Special",
    price: 320,
    image: "/Tiramisu Latte.jpg",
    description: "Velvety espresso swirled with mascarpone cream and dark cocoa.",
  },
];

const testimonials = [
  {
    quote: "Amazing service and delicious food! My kimchi arrived cold, crisp, and perfectly spicy.",
    author: "Priya Sharma",
    role: "Verified Customer",
  },
  {
    quote: "The Galaxy Lemon Mojito is my new favorite drink — super refreshing and delivered fast!",
    author: "Rahul Verma",
    role: "Repeat Foodie",
  },
  {
    quote: "Ordering Korean fried chicken and tiramisu latte together has become our weekend ritual.",
    author: "Ananya Iyer",
    role: "Verified Customer",
  },
];

const Home = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    setStatus({
      type: "success",
      message: "You're subscribed! Watch your inbox for exclusive offers and new drops.",
    });
    setEmail("");
  };

  return (
    <div className="bg-[#fffdf7]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/about-delivery.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-900/80 to-amber-900/50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 animate-fade-up">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-6">
                <FaFire size={12} /> Fresh Korean &amp; Café Kitchen
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                Crave it. Tap it.{" "}
                <span className="text-amber-400">FoodFly</span> delivers it hot.
              </h1>

              <p className="text-lg text-stone-300 max-w-xl mb-8 leading-relaxed">
                Authentic Korean comfort dishes, signature handcrafted lattes, and decadent desserts — prepared fresh and rushed straight to your doorstep.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/25 transition transform hover:-translate-y-0.5"
                >
                  Order Now
                  <FaArrowRight size={14} />
                </Link>
                <Link
                  to="/aboutus"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold backdrop-blur-sm transition"
                >
                  Our Story
                </Link>
              </div>

              <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-md">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-amber-400">25 min</p>
                  <p className="text-xs text-stone-400 mt-1">Avg. Delivery</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">4.9★</p>
                  <p className="text-xs text-stone-400 mt-1">Customer Rating</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">11+</p>
                  <p className="text-xs text-stone-400 mt-1">Signature Items</p>
                </div>
              </div>
            </div>

            {/* Hero Showcase Cards */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-stone-800">
                    <img
                      src="/Korean Fried Chicken.jpg"
                      alt="Korean Fried Chicken"
                      className="w-full h-48 object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-stone-800">
                    <img
                      src="/Bobaa.jpg"
                      alt="Boba Dessert"
                      className="w-full h-40 object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-stone-800">
                    <img
                      src="/Jajangmyeon.jpg"
                      alt="Jajangmyeon"
                      className="w-full h-40 object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-stone-800">
                    <img
                      src="/Tiramisu.jpg"
                      alt="Tiramisu"
                      className="w-full h-48 object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <FaBolt className="text-amber-600" size={20} />,
              title: "Lightning-Fast Delivery",
              desc: "Hot food packed thoughtfully and dispatched quickly so every bite arrives fresh.",
            },
            {
              icon: <FaLeaf className="text-emerald-600" size={20} />,
              title: "Quality Ingredients",
              desc: "Authentic spices, fresh produce, and specialty espresso beans crafted every day.",
            },
            {
              icon: <FaShoppingBag className="text-orange-600" size={20} />,
              title: "Seamless Ordering",
              desc: "Pick your favorites, customize quantities, and track every order in your account.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-xs hover:shadow-md transition"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-2">
              Crowd Favorites
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              Featured Dishes
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition"
          >
            View full menu
            <FaArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredDishes.map((dish) => (
            <div
              key={dish.name}
              className="group bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-stone-800 text-xs font-bold shadow-sm">
                  {dish.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-stone-900">{dish.name}</h3>
                  <span className="text-lg font-extrabold text-amber-600 shrink-0">
                    ₹{dish.price}
                  </span>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed mb-5 flex-1">
                  {dish.description}
                </p>
                <Link
                  to="/menu"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-500 text-white text-sm font-semibold transition"
                >
                  Order from Menu
                  <FaArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-amber-50/70 border-y border-amber-100 mt-12 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-2">
              Simple &amp; Fast
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              How FoodFly Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <FaShoppingBag size={22} />,
                title: "Browse & Choose",
                desc: "Explore Korean specialties, chilled drinks, and desserts with instant search and category filters.",
              },
              {
                step: "02",
                icon: <FaCheckCircle size={22} />,
                title: "Quick Checkout",
                desc: "Adjust quantities, enter your delivery address, and confirm your order in seconds.",
              },
              {
                step: "03",
                icon: <FaTruck size={22} />,
                title: "Enjoy at Home",
                desc: "We prepare your meal fresh and deliver it right to your door — hot, fresh, and ready to enjoy.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-white rounded-3xl p-7 border border-amber-100 shadow-xs"
              >
                <span className="text-5xl font-extrabold text-amber-100 absolute top-5 right-6 select-none">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-5 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-2">
            Customer Love
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-white border border-stone-200/80 rounded-3xl p-7 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <FaStar key={idx} size={14} />
                  ))}
                </div>
                <p className="text-stone-700 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 font-bold flex items-center justify-center">
                  {t.author[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">{t.author}</p>
                  <p className="text-xs text-stone-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-stone-900 text-white shadow-xl">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: "url('/newsletter-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 to-amber-900/70" />
          <div className="relative px-6 py-14 sm:px-12 md:py-16 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold mb-3">Get exclusive deals &amp; new drops</h2>
            <p className="text-stone-300 text-sm sm:text-base mb-7">
              Join our foodie list for weekend specials, seasonal drinks, and member-only offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-3.5 rounded-xl bg-white text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-md transition shrink-0"
              >
                Subscribe
              </button>
            </form>
            {status && (
              <p
                className={`mt-4 text-sm font-medium ${
                  status.type === "success" ? "text-emerald-300" : "text-red-300"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

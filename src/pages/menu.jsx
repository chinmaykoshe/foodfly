import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaList,
  FaMinus,
  FaPlus,
  FaSearch,
  FaShoppingBag,
  FaThLarge,
} from "react-icons/fa";

const menuItems = {
  "Korean Items": [
    {
      id: "item1",
      name: "Kimchi",
      price: 760,
      image: "/kimchi.jpg",
      description: "Crisp fermented napa cabbage tossed with house chili-garlic paste.",
    },
    {
      id: "item2",
      name: "Mandu",
      price: 200,
      image: "/Mandu.jpg",
      description: "Golden pan-seared Korean dumplings served with tangy soy dip.",
    },
    {
      id: "item3",
      name: "Jajangmyeon",
      price: 500,
      image: "/Jajangmyeon.jpg",
      description: "Springy wheat noodles glazed in savory roasted black bean sauce.",
    },
    {
      id: "item4",
      name: "Korean Fried Chicken",
      price: 150,
      image: "/Korean Fried Chicken.jpg",
      description: "Double-fried crispy bites coated in a sticky sweet-spicy glaze.",
    },
  ],
  Drinks: [
    {
      id: "item5",
      name: "Galaxy Lemon Mojito",
      price: 150,
      image: "/Galaxy Lemon Mojito.jpg",
      description: "Zesty sparkling lime & mint cooler with a vibrant layered pour.",
    },
    {
      id: "item6",
      name: "Tiramisu Latte",
      price: 320,
      image: "/Tiramisu Latte.jpg",
      description: "Rich espresso topped with velvety mascarpone foam and cocoa dust.",
    },
    {
      id: "item7",
      name: "Banofee Pie Latte",
      price: 150,
      image: "/Banofee Pie Latte.jpg",
      description: "Caramel-banana dessert latte with silky milk and biscuit notes.",
    },
    {
      id: "item8",
      name: "Strawberry CheeseCake Latte",
      price: 250,
      image: "/Strawberry CheeseCake Latte.jpg",
      description: "Sweet strawberry swirl layered over iced creamy cheesecake milk.",
    },
  ],
  Desserts: [
    {
      id: "item9",
      name: "Tiramisu",
      price: 300,
      image: "/Tiramisu.jpg",
      description: "Classic espresso-soaked sponge layered with light mascarpone cream.",
    },
    {
      id: "item10",
      name: "Ice Cream",
      price: 175,
      image: "/Ice Cream.jpg",
      description: "Creamy house scoop crafted to finish your meal on a sweet note.",
    },
    {
      id: "item11",
      name: "Bobaa",
      price: 180,
      image: "/Bobaa.jpg",
      description: "Chilled milk tea dessert loaded with chewy brown-sugar tapioca pearls.",
    },
  ],
};

const categories = ["All", ...Object.keys(menuItems)];

export default function Menu() {
  const [quantities, setQuantities] = useState({});
  const [view, setView] = useState("box");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState(null);
  const navigate = useNavigate();

  const updateQty = (itemId, delta) => {
    setNotice(null);
    setQuantities((prev) => {
      const next = Math.max(0, (prev[itemId] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const allItems = useMemo(
    () =>
      Object.entries(menuItems).flatMap(([category, items]) =>
        items.map((item) => ({ ...item, category }))
      ),
    []
  );

  const selectedItems = useMemo(
    () =>
      allItems
        .filter((item) => (quantities[item.id] || 0) > 0)
        .map((item) => ({ ...item, quantity: quantities[item.id] })),
    [allItems, quantities]
  );

  const totalCount = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return Object.entries(menuItems)
      .filter(([category]) => activeCategory === "All" || activeCategory === category)
      .map(([category, items]) => [
        category,
        items.filter(
          (item) =>
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            category.toLowerCase().includes(q)
        ),
      ])
      .filter(([, items]) => items.length > 0);
  }, [activeCategory, searchQuery]);

  const handleOrder = (e) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      setNotice("Please add at least one item to your bag before checking out.");
      return;
    }
    navigate("/checkout", { state: { items: selectedItems } });
  };

  return (
    <div className="bg-[#fffdf7] min-h-screen pb-28">
      {/* Header */}
      <section className="bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-1">
                Freshly Made Daily
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                Explore Our Menu
              </h1>
              <p className="text-stone-600 mt-2">
                Add your favorite dishes, customize quantities, and check out in seconds.
              </p>
            </div>

            {/* Search + View Toggle */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={14} />
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                />
              </div>
              <div className="inline-flex rounded-xl bg-stone-100 p-1 self-start">
                <button
                  type="button"
                  onClick={() => setView("box")}
                  aria-label="Grid view"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                    view === "box"
                      ? "bg-white text-stone-900 shadow-xs"
                      : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  <FaThLarge size={13} />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  aria-label="List view"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                    view === "list"
                      ? "bg-white text-stone-900 shadow-xs"
                      : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  <FaList size={13} />
                  List
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  activeCategory === cat
                    ? "bg-amber-500 text-white shadow-sm"
                    : "bg-stone-100 text-stone-700 hover:bg-amber-50 hover:text-amber-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {notice && (
            <div className="mt-4 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium">
              {notice}
            </div>
          )}
        </div>
      </section>

      {/* Menu Grid / List */}
      <form onSubmit={handleOrder} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/80">
            <p className="text-lg font-bold text-stone-800 mb-2">No dishes matched your search</p>
            <p className="text-sm text-stone-500 mb-5">Try clearing your search or switching categories.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredEntries.map(([category, items]) => (
            <div key={category}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-extrabold text-stone-900 border-l-4 border-amber-500 pl-3.5">
                  {category}
                </h2>
                <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>

              {view === "box" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {items.map((item) => {
                    const qty = quantities[item.id] || 0;
                    const isSelected = qty > 0;
                    return (
                      <div
                        key={item.id}
                        className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-200 flex flex-col ${
                          isSelected
                            ? "border-amber-400 ring-2 ring-amber-400/40 shadow-md"
                            : "border-stone-200/80 hover:shadow-lg"
                        }`}
                      >
                        <div className="relative h-48 overflow-hidden bg-stone-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          {isSelected && (
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow">
                              <FaCheck size={10} /> {qty}
                            </span>
                          )}
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <h3 className="text-base font-bold text-stone-900 leading-snug">
                              {item.name}
                            </h3>
                            <span className="text-base font-extrabold text-amber-600 shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 leading-relaxed mb-4 flex-1 line-clamp-2">
                            {item.description}
                          </p>
                          {isSelected ? (
                            <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-xl p-1">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-8 h-8 rounded-lg bg-white hover:bg-amber-100 text-stone-800 flex items-center justify-center shadow-xs transition"
                              >
                                <FaMinus size={11} />
                              </button>
                              <span className="text-sm font-extrabold text-stone-900">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-xs transition"
                              >
                                <FaPlus size={11} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-amber-500 text-white text-sm font-semibold transition inline-flex items-center justify-center gap-1.5"
                            >
                              <FaPlus size={11} />
                              Add to Order
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-stone-200/80 divide-y divide-stone-100 overflow-hidden">
                  {items.map((item) => {
                    const qty = quantities[item.id] || 0;
                    const isSelected = qty > 0;
                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 transition ${
                          isSelected ? "bg-amber-50/50" : "hover:bg-stone-50"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-bold text-stone-900">{item.name}</h3>
                          <p className="text-xs text-stone-500 mt-0.5">{item.description}</p>
                          <p className="text-amber-600 font-extrabold mt-1">₹{item.price}</p>
                        </div>
                        <div className="shrink-0">
                          {isSelected ? (
                            <div className="inline-flex items-center gap-3 bg-white border border-amber-300 rounded-xl p-1">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 flex items-center justify-center transition"
                              >
                                <FaMinus size={11} />
                              </button>
                              <span className="text-sm font-extrabold w-5 text-center">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                className="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center transition"
                              >
                                <FaPlus size={11} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-amber-500 text-white text-sm font-semibold transition inline-flex items-center gap-1.5"
                            >
                              <FaPlus size={11} /> Add
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))
        )}

        {/* Sticky Order Summary Bar */}
        {totalCount > 0 && (
          <div className="fixed bottom-4 left-4 right-4 z-40 max-w-2xl mx-auto">
            <div className="bg-stone-900 text-white rounded-2xl p-4 shadow-2xl border border-stone-700 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center font-extrabold shrink-0">
                  <FaShoppingBag size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    {totalCount} {totalCount === 1 ? "item" : "items"} selected
                  </p>
                  <p className="text-xs text-stone-300">
                    Subtotal: <span className="text-amber-400 font-bold">₹{totalPrice}</span>
                  </p>
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold shadow-sm transition shrink-0"
              >
                Checkout
                <FaArrowRight size={12} />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

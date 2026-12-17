import React, { useState } from "react";
import { FaCartPlus, FaSearch, FaStar, FaPlus, FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { menuData } from "../../constants";
import { useCart } from "../../context/CartContext";
const categories = Object.keys(menuData || {});
export const Menu = () => {
  const {
    addToCart,
    cart,
    removeFromCart,
    updateQuantity
  } = useCart();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();
  const handleMinus = item => {
    if (updateQuantity) {
      const cartItem = cart.find(cartItem => cartItem.id === item.id);
      if (cartItem) {
        const nextQty = Math.max(0, cartItem.quantity - 1);
        updateQuantity(cartItem.id, nextQty);
      }
    } else if (removeFromCart) {
      removeFromCart(item);
    }
  };
  const handlePlus = item => {
    addToCart?.(item);
  };
  const subtotal = cart?.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0) || 0;
  const tax = subtotal * 1;
  const total = subtotal + tax;
  const filteredItems = category => {
    const items = menuData?.[category] || [];
    if (!search) return items;
    const query = search.toLowerCase();
    return items.filter(item => item?.name?.toLowerCase()?.includes(query) || item?.description?.toLowerCase()?.includes(query));
  };
  const visibleCategories = selectedCategory === "All" ? categories : [selectedCategory];
  return <div className="min-h-screen">
      <div className="px-4 md:px-6 lg:px-8 py-6 md:py-8">
        <h1 className="text-4xl md:text-5xl text-center mb-8 ws-page-title">Something good is on the menu.</h1>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-6 shadow-sm ws-panel">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search menu items..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" aria-label="Search menu items..." />
              </div>
            </div>
            <div className="md:w-48">
              <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" aria-label="Filter selection">
                <option value="All">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            {visibleCategories.map(category => {
            const items = filteredItems(category);
            if (items.length === 0) return null;
            return <div key={category} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm ws-panel">
                  <h2 className="text-2xl font-semibold mb-4 text-center">{category.toUpperCase()}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map(item => <div key={item.id || item.name} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex gap-4">
                          <img src={item.image || item.img || "https://via.placeholder.com/80"} alt={item.name} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{item.name}</h3>
                            <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="font-semibold text-[var(--primary)]">${item.price}</span>
                              <div className="flex items-center gap-1">
                                <FaStar className="text-yellow-400 text-sm" />
                                <span className="text-sm text-gray-600">{item.rating || "4.5"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <button onClick={() => handlePlus(item)} className="w-full mt-4 bg-[var(--button)] hover:bg-[var(--primary)] text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                          <FaPlus className="text-sm" />
                          Order Now
                        </button>
                      </div>)}
                  </div>
                </div>;
          })}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm sticky top-6 ws-panel">
              <h3 className="text-lg font-semibold mb-4">Your Order</h3>

              {!cart || cart.length === 0 ? <p className="text-gray-500 text-sm">No items in your order</p> : <>
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cart.map((item, idx) => <div key={idx} className="flex items-center gap-3 p-2 border border-gray-100 rounded-lg">
                        <img src={item.image || item.img || "https://via.placeholder.com/40"} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.name}</p>
                          <p className="text-xs text-gray-500">${item.price}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button onClick={() => handleMinus(item)} className="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 flex items-center justify-center ws-icon-button" aria-label="Reduce quantity">
                            <FaMinus className="text-xs" />
                          </button>
                          <span className="text-sm font-medium w-6 text-center">{item.quantity || 1}</span>
                          <button onClick={() => handlePlus(item)} className="w-6 h-6 rounded bg-[var(--button)] hover:bg-[var(--primary)] text-white flex items-center justify-center ws-icon-button" aria-label="Add item">
                            <FaPlus className="text-xs" />
                          </button>
                        </div>
                      </div>)}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax</span>
                      <span>{tax}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg border-t pt-2">
                      <span>Total</span>
                      <span>{total}</span>
                    </div>
                  </div>

                  <button onClick={() => navigate("/checkout")} className="w-full mt-4 bg-[var(--button)] hover:bg-[var(--primary)] text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                    <FaCartPlus />
                    Confirm Order
                  </button>
                </>}
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default Menu;

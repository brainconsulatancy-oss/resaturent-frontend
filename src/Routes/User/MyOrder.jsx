import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export const MyOrder = () => {
  const { cart, updateQuantity, removeFromCart, total, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="p-8 min-h-screen">
      <h1 className="text-4xl text-center mb-6">My Orders</h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-600">No orders found.</div>
      ) : (
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="flex items-center justify-between border-b py-3">
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-500">₹{item.price}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-2 py-1 border rounded" onClick={() => updateQuantity(item.id, (item.quantity||1) - 1)}>-</button>
                  <div className="px-3">{item.quantity || 1}</div>
                  <button className="px-2 py-1 border rounded" onClick={() => updateQuantity(item.id, (item.quantity||1) + 1)}>+</button>
                  <button className="ml-4 text-sm text-red-500" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-between items-center">
            <div className="text-xl font-semibold">Total: ₹{total}</div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => { clearCart(); }}>
                Clear
              </button>
              <button className="px-4 py-2 bg-[var(--button)] text-white rounded" onClick={() => navigate('/checkout')}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrder;
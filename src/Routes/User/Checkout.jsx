import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
export const Checkout = () => {
  const {
    cart,
    total,
    clearCart
  } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const validateForm = () => {
    const newErrors = {};
    if (!address.street.trim()) newErrors.street = 'Street address is required';
    if (!address.city.trim()) newErrors.city = 'City is required';
    if (!address.state.trim()) newErrors.state = 'State is required';
    if (!address.zip.trim()) newErrors.zip = 'ZIP code is required';
    if (!address.phone.trim()) newErrors.phone = 'Phone number is required';else if (!/^\d{10}$/.test(address.phone)) newErrors.phone = 'Phone number must be 10 digits';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleInputChange = e => {
    const {
      name,
      value
    } = e.target;
    setAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const confirmOrder = () => {
    if (!validateForm()) return;
    setIsLoading(true);
    const orderDetails = {
      items: cart,
      total: total,
      address: address,
      timestamp: new Date().toISOString(),
      status: 'confirmed'
    };
    const existingOrders = JSON.parse(localStorage.getItem('restaurantOrders') || '[]');
    existingOrders.push(orderDetails);
    localStorage.setItem('restaurantOrders', JSON.stringify(existingOrders));
    setTimeout(() => {
      clearCart();
      alert('Order confirmed successfully! You can pay at the counter when done.');
      navigate('/my-order');
      setIsLoading(false);
    }, 2000);
  };
  return <div className="app-layout">
      <div className="content-area md:ml-22 transition-all duration-400 ease-in-out">
        <div className="p-8 min-h-screen">
          <h1 className="text-4xl md:text-5xl text-[var(--dark)] mb-8 text-center ws-page-title">Make it a meal.</h1>
          {cart.length === 0 ? <div className="text-center text-gray-600">
              <p className="text-xl mb-4">No items in your order.</p>
              <button onClick={() => navigate('/menu')} className="bg-[var(--button)] text-white py-2 px-4 rounded-md hover:bg-[var(--button)] transition-colors duration-300">
                Browse Menu
              </button>
            </div> : <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-[var(--shadow)] ws-panel">
                <h2 className="text-2xl font-semibold text-[var(--dark)] mb-6">Order Summary</h2>
                <ul className="space-y-2">
                  {cart.map(item => <li key={item.id} className="flex justify-between py-2 border-b">
                      <span>{item.name} x {item.quantity || 1}</span>
                      <span>₹{(item.price || 0) * (item.quantity || 1)}</span>
                    </li>)}
                </ul>
                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                  <div className="text-xl font-semibold">Total: ₹{total}</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-[var(--shadow)] ws-panel">
                <h2 className="text-2xl font-semibold text-[var(--dark)] mb-6">Delivery Address</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                    <input type="text" name="street" value={address.street} onChange={handleInputChange} className={`mt-1 block w-full border ${errors.street ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]`} placeholder="123 Main St" aria-label="123 Main St" />
                    {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input type="text" name="city" value={address.city} onChange={handleInputChange} className={`mt-1 block w-full border ${errors.city ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]`} placeholder="City" aria-label="City" />
                      {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                      <input type="text" name="state" value={address.state} onChange={handleInputChange} className={`mt-1 block w-full border ${errors.state ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]`} placeholder="State" aria-label="State" />
                      {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                      <input type="text" name="zip" value={address.zip} onChange={handleInputChange} className={`mt-1 block w-full border ${errors.zip ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]`} placeholder="12345" aria-label="12345" />
                      {errors.zip && <p className="text-red-500 text-sm mt-1">{errors.zip}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input type="tel" name="phone" value={address.phone} onChange={handleInputChange} className={`mt-1 block w-full border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]`} placeholder="1234567890" aria-label="1234567890" />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                </form>
                <button onClick={confirmOrder} disabled={isLoading} className="w-full mt-6 bg-[var(--button)] text-white py-3 px-4 rounded-md hover:bg-[var(--button)] transition-colors duration-300 disabled:opacity-50">
                  {isLoading ? 'Confirming Order...' : 'Confirm Order'}
                </button>
              </div>
            </div>}
        </div>
      </div>
    </div>;
};
export default Checkout;

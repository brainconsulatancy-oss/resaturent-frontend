import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCreditCard, FaMobileAlt, FaMoneyBillWave } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
export const Payment = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem('restaurantOrders') || '[]');
    setOrders(storedOrders);
  }, []);
  const totalAmount = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const validateCard = () => {
    const newErrors = {};
    if (!cardDetails.number || cardDetails.number.length < 16) newErrors.number = 'Valid card number required';
    if (!cardDetails.expiry || !/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) newErrors.expiry = 'Valid expiry (MM/YY) required';
    if (!cardDetails.cvv || cardDetails.cvv.length < 3) newErrors.cvv = 'Valid CVV required';
    if (!cardDetails.name.trim()) newErrors.name = 'Cardholder name required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const validateUpi = () => {
    const newErrors = {};
    if (!upiId.trim() || !upiId.includes('@')) newErrors.upi = 'Valid UPI ID required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async e => {
    e.preventDefault();
    let isValid = false;
    if (paymentMethod === 'card') isValid = validateCard();else if (paymentMethod === 'upi') isValid = validateUpi();else isValid = true;
    if (!isValid) return;
    setIsLoading(true);
    setTimeout(() => {
      // Simulate payment success
      alert('Payment successful! Thank you for dining with us.');
      localStorage.removeItem('restaurantOrders');
      navigate('/my-order');
      setIsLoading(false);
    }, 2000);
  };
  const userPaymentInfo = {
    name: 'Alex Carter',
    email: 'alex.carter@email.com',
    phone: '+1 202 555 0184',
    savedCards: [{
      last4: '3456',
      type: 'Visa'
    }, {
      last4: '7890',
      type: 'MasterCard'
    }]
  };
  return <div className="p-8 min-h-screen">
      <h1 className="text-4xl md:text-5xl text-[var(--dark)] mb-8 text-center ws-page-title">The finishing touch.</h1>
      <div className="grid grid-cols-1 md:grid-cols-[400px_1fr] gap-8">
        <div className="space-y-6">

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-[var(--shadow)] ws-panel">
            <h2 className="text-xl font-semibold text-[var(--dark)] mb-4">Order Summary</h2>
            <div className="space-y-4">
              {orders.map((order, orderIndex) => <div key={orderIndex} className="border-b pb-4">
                  <div className="text-sm text-gray-500 mb-2">Order #{orderIndex + 1} - {new Date(order.timestamp).toLocaleString()}</div>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => <div key={idx} className="flex justify-between text-sm">
                        <span>{item.name} x {item.quantity || 1}</span>
                        <span>₹{(item.price || 0) * (item.quantity || 1)}</span>
                      </div>)}
                  </div>
                  <div className="flex justify-between font-semibold mt-2 pt-2 border-t">
                    <span>Subtotal</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>)}
              <div className="flex justify-between font-bold text-lg pt-4 border-t-2">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-[var(--shadow)] ws-panel">
            <h2 className="text-xl font-semibold text-[var(--dark)] mb-4">Billing Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700">Name</p>
                <p className="text-gray-900">{userPaymentInfo.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Address</p>
                <p className="text-gray-900">221B Baker Street, London NW1 6XE</p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-[var(--shadow)] ws-panel">
            <h2 className="text-xl font-semibold text-[var(--dark)] mb-4">Payment Method</h2>
            <p className="text-gray-500">You have not added a payment method.</p>
          </div>

        </div>

        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-[var(--shadow)] ws-panel">
          <h2 className="text-2xl font-semibold text-[var(--dark)] mb-6">Complete Payment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="radio" value="card" checked={paymentMethod === 'card'} onChange={e => setPaymentMethod(e.target.value)} className="mr-3" />
              <FaCreditCard className="mr-3 text-[var(--info)]" />
              <span className="font-medium">Credit/Debit Card</span>
            </label>
            <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="radio" value="upi" checked={paymentMethod === 'upi'} onChange={e => setPaymentMethod(e.target.value)} className="mr-3" />
              <FaMobileAlt className="mr-3 text-[var(--success)]" />
              <span className="font-medium">UPI</span>
            </label>
            <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input type="radio" value="cod" checked={paymentMethod === 'cod'} onChange={e => setPaymentMethod(e.target.value)} className="mr-3" />
              <FaMoneyBillWave className="mr-3 text-[var(--warning)]" />
              <span className="font-medium">Cash on Delivery</span>
            </label>
          </div>

          {/* Payment Forms */}
          {paymentMethod === 'card' && <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Card Number</label>
                <input type="text" value={cardDetails.number} onChange={e => setCardDetails({
              ...cardDetails,
              number: e.target.value
            })} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]" placeholder="1234 5678 9012 3456" aria-label="1234 5678 9012 3456" />
                {errors.number && <p className="text-[var(--danger)] text-sm">{errors.number}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                  <input type="text" value={cardDetails.expiry} onChange={e => setCardDetails({
                ...cardDetails,
                expiry: e.target.value
              })} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]" placeholder="MM/YY" aria-label="MM/YY" />
                  {errors.expiry && <p className="text-[var(--danger)] text-sm">{errors.expiry}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">CVV</label>
                  <input type="text" value={cardDetails.cvv} onChange={e => setCardDetails({
                ...cardDetails,
                cvv: e.target.value
              })} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]" placeholder="123" aria-label="123" />
                  {errors.cvv && <p className="text-[var(--danger)] text-sm">{errors.cvv}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
                <input type="text" value={cardDetails.name} onChange={e => setCardDetails({
              ...cardDetails,
              name: e.target.value
            })} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]" placeholder="John Doe" aria-label="John Doe" />
                {errors.name && <p className="text-[var(--danger)] text-sm">{errors.name}</p>}
              </div>
              <button type="submit" className="w-full bg-[var(--button)] text-white py-2 px-4 rounded-md hover:bg-[var(--button)] transition-colors duration-300" disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Pay Now'}
              </button>
            </form>}

          {paymentMethod === 'upi' && <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">UPI ID</label>
                <input type="text" value={upiId} onChange={e => setUpiId(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[var(--button)] focus:border-[var(--button)]" placeholder="yourname@upi" aria-label="yourname@upi" />
                {errors.upi && <p className="text-[var(--danger)] text-sm">{errors.upi}</p>}
              </div>
              <button type="submit" className="w-full bg-[var(--button)] text-white py-2 px-4 rounded-md hover:bg-[var(--button)] transition-colors duration-300" disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Pay with UPI'}
              </button>
            </form>}

          {paymentMethod === 'cod' && <div className="text-center">
              <p className="mb-4">Pay with cash when your order is delivered.</p>
              <button onClick={handleSubmit} className="bg-[var(--success)] text-white px-6 py-2 rounded-md hover:bg-[var(--success)] transition-colors duration-300" disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Confirm Cash on Delivery'}
              </button>
            </div>}
        </div>
      </div>
    </div>;
};

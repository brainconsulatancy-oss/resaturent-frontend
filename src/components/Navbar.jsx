import React, { useState, useRef, useEffect } from "react";
import { FaBars, FaBell, FaCreditCard } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onMenuClick }) {
  const [showMenu, setShowMenu] = useState(false);
  const [hasPendingOrders, setHasPendingOrders] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const checkPendingOrders = () => {
      const orders = JSON.parse(localStorage.getItem('restaurantOrders') || '[]');
      setHasPendingOrders(orders.length > 0);
    };
    checkPendingOrders();
    window.addEventListener('storage', checkPendingOrders);
    return () => window.removeEventListener('storage', checkPendingOrders);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setShowMenu(false);
      navigate("/login");
    } catch (error) {
      console.error('Logout error:', error);
      // Still navigate to login even if there's an error
      setShowMenu(false);
      navigate("/login");
    }
  };

  return (
    <header className="flex justify-between items-center m-2 p-2 md:p-4 bg-white/80 backdrop-blur-sm shadow-[var(--shadow)] rounded-[var(--radius)] ">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden p-2 rounded-full hover:bg-[var(--light)] transition-colors">
          <FaBars className="text-[var(--dark)]" />
        </button>
        
        <div className="relative w-48 md:w-64">
          <input
            type="text"
            placeholder="Search dishes, menu..."
            className="w-full pl-3 pr-10 py-2 rounded-xl border border-[var(--light)] bg-transparent text-[var(--dark)] placeholder-[var(--secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50 focus:border-[var(--primary)] transition"/>
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--secondary)]" width="18" height="18" viewBox="0 0 24 24" fill="none" >
            <path
              d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle
              cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full bg-[var(--light)] hover:bg-text-[var(--button)] transition">
          <FaBell className="text-[var(--secondary)]" />
        </button>
        {hasPendingOrders && (
          <button
            className="p-2 rounded-full bg-[var(--success)] hover:bg-green-600 text-white transition"
            onClick={() => navigate("/payment")}
            title="Pay Bill">
            <FaCreditCard className="text-sm" />
          </button>
        )}
        <button
          className="p-2 rounded-full bg-[var(--light)] hover:bg-text-[var(--button)] transition"
          onClick={() => navigate("/my-order")}
          title="My Order">
          <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="7" cy="21" r="1" />
            <circle cx="17" cy="21" r="1" />
          </svg>
        </button>
        
        <div className="relative" ref={profileRef}>
          <div className="flex  items-center gap-2 cursor-pointer"
            onClick={() => setShowMenu((prev) => !prev)}>
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--primary)] text-white font-bold">
              SS
            </div>
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-[var(--dark)]">
                {user?.name || 'User'}
              </div>
            </div>
          </div>
          {showMenu && (
            <div className="absolute cursor-pointer right-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2 border border-gray-100 z-20">
              <button
                className="block w-full text-left px-4 py-2 text-[var(--dark)] hover:bg-[var(--light)] transition"
                onClick={() => {
                  setShowMenu(false);
                  navigate("/user-profile");
                }}
              >
                Profile
              </button>
              <button
                className="block w-full text-left px-4 py-2 text-[var(--danger)] hover:bg-[var(--light)] transition"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

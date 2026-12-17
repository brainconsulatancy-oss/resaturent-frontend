import React from 'react';
import { Link } from 'react-router-dom';
import { Brand } from '../components/landing/Brand';
import '../components/auth/auth.css';

export const Error = () => (
  <div className="min-h-screen bg-[#f4f1e8] text-[#24382c] flex flex-col items-center justify-center px-6 py-16 text-center" style={{ fontFamily: "'DM Sans Variable', sans-serif" }}>
    <Link to="/welcome" className="mb-10 inline-flex items-center text-[#24382c] no-underline" aria-label="DineFlow home">
      <Brand />
    </Link>
    <div className="max-w-md w-full bg-[#fcfaf4] border border-[#d4d6c9] rounded-lg p-10">
      <span className="df-auth-card-eyebrow">ERROR 404</span>
      <h1 className="df-auth-title">Page not found</h1>
      <p className="df-auth-subtitle">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/welcome" className="df-auth-submit no-underline">
        Go Back Home
      </Link>
    </div>
  </div>
);
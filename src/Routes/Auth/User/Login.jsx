import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { login } from '../../../assets';
import { useAuth } from '../../../context/AuthContext';
import { API_BASE } from '../../../lib/api';
import { getDashboardPath } from '../../../lib/roles';
import AuthLayout from '../../../components/auth/AuthLayout';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Use auth context to login
        authLogin(data.token, data.user);

        navigate(getDashboardPath(data.user), { replace: true });
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="ACCOUNT SIGN IN"
      title="Welcome back"
      subtitle="Sign in to open your table, orders, or restaurant workspace."
      asideHeading={<>Hospitality with <em>quiet</em> clarity.</>}
      asideBody="One sign-in routes guests, floor staff, kitchen, and owners directly to their workspace."
      image={login}
      imageAlt="Restaurant service table"
    >
      <form onSubmit={handleLogin} className="space-y-5">
        {error && <div className="df-auth-alert-error">{error}</div>}

        <div>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label htmlFor="login-password">Password</label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="df-auth-eye"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="!flex items-center gap-2 cursor-pointer !mb-0">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <button type="submit" disabled={loading} className="df-auth-submit">
          {loading ? 'Logging in...' : 'Login to Account'}
        </button>
      </form>

      <div className="df-auth-footer">
        Don't have an account?{' '}
        <Link to="/register">Register</Link>
        {' · '}
        <Link to="/restaurant/login">Restaurant sign in</Link>
      </div>
    </AuthLayout>
  );
};

export default Login;

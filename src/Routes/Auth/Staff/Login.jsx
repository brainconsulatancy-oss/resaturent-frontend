import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { login } from '../../../assets';
import { useAuth } from '../../../context/AuthContext';
import { API_BASE } from '../../../lib/api';
import { getDashboardPath } from '../../../lib/roles';
import AuthLayout from '../../../components/auth/AuthLayout';

const StaffLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        authLogin(data.token, data.user, data.restaurant);
        navigate(getDashboardPath(data.user), { replace: true });
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="RESTAURANT WORKSPACE"
      title="Restaurant Login"
      subtitle="Sign in to open the dashboard for your account."
      asideHeading={<>Every service, <em>in sync.</em></>}
      asideBody="Floor, kitchen, and owner tools share one calm workspace tailored to your role."
      image={login}
      imageAlt="Restaurant service"
    >
      <form onSubmit={handleLogin} className="space-y-5">
        {error && <div className="df-auth-alert-error">{error}</div>}

        <div>
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label htmlFor="admin-password">Password</label>
          <div className="relative">
            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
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

        <button type="submit" disabled={loading} className="df-auth-submit">
          {loading ? 'Logging in...' : 'Login to Dashboard'}
        </button>
      </form>

      <div className="df-auth-footer">
        Need to register your restaurant?{' '}
        <Link to="/restaurant/register">Register Here</Link>
      </div>
    </AuthLayout>
  );
};

export default StaffLogin;

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { register } from '../../../assets';
import { API_BASE } from '../../../lib/api';
import { useAuth } from '../../../context/AuthContext';
import { getDashboardPath } from '../../../lib/roles';
import AuthLayout from '../../../components/auth/AuthLayout';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    restaurantName: '',
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [restaurantsLoading, setRestaurantsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch(`${API_BASE}/restaurants`);
        const data = await response.json();

        if (data.success && Array.isArray(data.data)) {
          setRestaurants(data.data);
        } else {
          setRestaurants([]);
        }
      } catch (err) {
        setRestaurants([]);
      } finally {
        setRestaurantsLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          restaurantName: formData.restaurantName,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          password_confirmation: formData.confirmPassword,
        }),
      });

      const data = await response.json();

      if (data.success) {
        authLogin(data.token, data.user);
        navigate(getDashboardPath(data.user), { replace: true });
      } else {
        if (data.errors) {
          const errorMessages = Object.values(data.errors).flat().join(', ');
          setError(errorMessages);
        } else {
          setError(data.message || 'Registration failed');
        }
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="GUEST ACCOUNT"
      title="Create account"
      subtitle="Choose your neighborhood restaurant and set up your guest profile."
      asideHeading={<>Reserve a table, <em>order with ease.</em></>}
      asideBody="Track your orders, save preferences, and dine across participating DineFlow restaurants."
      image={register}
      imageAlt="Restaurant dining table"
    >
      <form onSubmit={handleRegister} className="space-y-4">
        {error && <div className="df-auth-alert-error">{error}</div>}
        {success && <div className="df-auth-alert-success">{success}</div>}

        <div>
          <label htmlFor="reg-restaurant">Restaurant Name</label>
          <select
            id="reg-restaurant"
            name="restaurantName"
            value={formData.restaurantName}
            onChange={handleChange}
            required
            disabled={restaurantsLoading}
          >
            <option value="">
              {restaurantsLoading ? 'Loading restaurants...' : 'Select Restaurant Name'}
            </option>
            {restaurants.map((restaurant) => (
              <option key={restaurant.id} value={restaurant.name}>
                {restaurant.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="reg-fullname">Full Name</label>
          <input
            id="reg-fullname"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="reg-email">Email address</label>
            <input
              id="reg-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="reg-phone">Phone Number</label>
            <input
              id="reg-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="reg-password">Password</label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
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
          <div>
            <label htmlFor="reg-confirm">Confirm Password</label>
            <div className="relative">
              <input
                id="reg-confirm"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat password"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="df-auth-eye"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-[#62685e] pt-1">
          I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
        </p>

        <button type="submit" disabled={loading} className="df-auth-submit">
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="df-auth-footer">
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </AuthLayout>
  );
};

export default Register;

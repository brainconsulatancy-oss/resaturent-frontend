import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { register } from '../../../assets';
import { API_BASE } from '../../../lib/api';
import AuthLayout from '../../../components/auth/AuthLayout';

const StaffRegister = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    zipCode: '',
    restaurantType: '',
    licenseNumber: '',
    password: '',
    confirmPassword: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_BASE}/restaurant/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          restaurantName: formData.restaurantName,
          fullName: formData.ownerName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          country: formData.country,
          zipCode: formData.zipCode,
          restaurantType: formData.restaurantType,
          licenseNumber: formData.licenseNumber,
          password: formData.password,
          password_confirmation: formData.confirmPassword,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Registration successful! Redirecting to login...');
        setTimeout(() => {
          navigate('/restaurant/login');
        }, 2000);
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
      eyebrow="NEW RESTAURANT"
      title="Register Your Restaurant"
      subtitle="Set up your restaurant account to start managing operations."
      asideHeading={<>Built for <em>independent</em> kitchens.</>}
      asideBody="Provision your dedicated restaurant workspace in minutes—orders, floor service, and stockroom together."
      image={register}
      imageAlt="Restaurant interior"
    >
      <form onSubmit={handleRegister} className="space-y-4">
        {error && <div className="df-auth-alert-error">{error}</div>}
        {success && <div className="df-auth-alert-success">{success}</div>}

        <div>
          <label htmlFor="sr-restaurant">Restaurant Name</label>
          <input
            id="sr-restaurant"
            type="text"
            name="restaurantName"
            value={formData.restaurantName}
            onChange={handleChange}
            placeholder="e.g. The Italian Table"
            required
          />
        </div>

        <div>
          <label htmlFor="sr-owner">Owner Full Name</label>
          <input
            id="sr-owner"
            type="text"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sr-email">Email address</label>
            <input
              id="sr-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="sr-phone">Phone Number</label>
            <input
              id="sr-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="sr-address">Restaurant Address</label>
          <textarea
            id="sr-address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="e.g. 123 Main St, City, State, ZIP"
            rows="2"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="sr-city">City</label>
            <input
              id="sr-city"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. New York"
              required
            />
          </div>
          <div>
            <label htmlFor="sr-state">State/Province</label>
            <input
              id="sr-state"
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="e.g. NY"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="sr-country">Country</label>
            <select
              id="sr-country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
            >
              <option value="India">India</option>
              <option value="USA">USA</option>
            </select>
          </div>
          <div>
            <label htmlFor="sr-zip">ZIP/Postal Code</label>
            <input
              id="sr-zip"
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              placeholder="e.g. 10001"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sr-type">Restaurant Type</label>
            <select
              id="sr-type"
              name="restaurantType"
              value={formData.restaurantType}
              onChange={handleChange}
              required
            >
              <option value="">Select type</option>
              <option value="Italian">Italian</option>
              <option value="Fast Food">Fast Food</option>
              <option value="Fine Dining">Fine Dining</option>
            </select>
          </div>
          <div>
            <label htmlFor="sr-license">Business License (Optional)</label>
            <input
              id="sr-license"
              type="text"
              name="licenseNumber"
              value={formData.licenseNumber}
              onChange={handleChange}
              placeholder="e.g. LIC123456"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sr-password">Password</label>
            <div className="relative">
              <input
                id="sr-password"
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
            <label htmlFor="sr-confirm">Confirm Password</label>
            <div className="relative">
              <input
                id="sr-confirm"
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
          {loading ? 'Registering...' : 'Register Restaurant'}
        </button>
      </form>

      <div className="df-auth-footer">
        Already registered? <Link to="/restaurant/login">Login Here</Link>
      </div>
    </AuthLayout>
  );
};

export default StaffRegister;

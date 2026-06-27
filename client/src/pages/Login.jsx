import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore.js';
import { FiMail, FiLock, FiBookOpen } from 'react-icons/fi';

export default function Login() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [localError, setLocalError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await login(formData.email, formData.password);
    console.log('Login result:', result);
    console.log('Error from store:', error);
    console.log('Local error:', localError);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setLocalError(result.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B0B0F',
      fontFamily: 'Inter, system-ui, sans-serif',
      color: '#FFFFFF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
    }}>
      <div style={{
        background: '#171717',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.08)',
        padding: '32px',
        width: '100%',
        maxWidth: '400px',
      }}>
        <div className="flex items-center justify-center mb-8">
          <FiBookOpen className="text-3xl text-indigo-400 mr-2" />
          <h1 className="text-3xl font-bold text-white">PlacementTracker</h1>
        </div>

        <h2 style={{
          fontSize: '24px',
          fontWeight: 600,
          color: '#FFFFFF',
          marginBottom: '24px',
          textAlign: 'center',
        }}>
          Welcome Back
        </h2>

        {(error || localError) && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#FCA5A5',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px',
          }}>
            {error || localError}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{
              display: 'block',
              color: '#D1D5DB',
              fontWeight: 500,
              marginBottom: '8px',
              fontSize: '14px',
            }}>Email</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              padding: '10px 12px',
              background: 'rgba(255,255,255,0.04)',
            }}>
              <FiMail className="text-gray-400 mr-2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  flex: 1,
                  outline: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label style={{
              display: 'block',
              color: '#D1D5DB',
              fontWeight: 500,
              marginBottom: '8px',
              fontSize: '14px',
            }}>Password</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              padding: '10px 12px',
              background: 'rgba(255,255,255,0.04)',
            }}>
              <FiLock className="text-gray-400 mr-2" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                style={{
                  flex: 1,
                  outline: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              background: '#4F46E5',
              color: '#FFFFFF',
              padding: '10px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '14px',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.6 : 1,
              transition: 'background 0.15s',
              marginTop: '8px',
            }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={{
          textAlign: 'center',
          color: '#9CA3AF',
          marginTop: '24px',
          fontSize: '14px',
        }}>
          Don't have an account?{' '}
          <a href="/signup" style={{
            color: '#A5B4FC',
            fontWeight: 600,
            textDecoration: 'none',
          }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

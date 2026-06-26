import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore.js';
import { FiMail, FiLock, FiUser, FiBookOpen } from 'react-icons/fi';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, isLoading, error, clearError } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    branch: 'CSE',
    batch: new Date().getFullYear(),
    college: '',
    cgpa: '',
    graduationYear: '',
    phone: '',
    location: '',
    github: '',
    linkedin: '',
  });

  const branches = ['CSE', 'ECE', 'ME', 'CE', 'CIVIL', 'ELECTRICAL'];
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear + 1, currentYear + 2, currentYear + 3];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();

    const { success } = await signup({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      branch: formData.branch,
      batch: parseInt(formData.batch),
      college: formData.college,
      cgpa: formData.cgpa ? parseFloat(formData.cgpa) : undefined,
      graduationYear: formData.graduationYear ? parseInt(formData.graduationYear) : undefined,
      phone: formData.phone,
      location: formData.location,
      github: formData.github,
      linkedin: formData.linkedin,
    });

    if (success) {
      navigate('/dashboard');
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
          Create Account
        </h2>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#FCA5A5',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px',
          }}>
            {error}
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
            }}>Name</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              padding: '10px 12px',
              background: 'rgba(255,255,255,0.04)',
            }}>
              <FiUser className="text-gray-400 mr-2" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  flex: 1,
                  outline: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
                placeholder="Your name"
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
                minLength="6"
                style={{
                  flex: 1,
                  outline: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
                placeholder="Minimum 6 characters"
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
            }}>College (optional)</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              padding: '10px 12px',
              background: 'rgba(255,255,255,0.04)',
            }}>
              <FiBookOpen className="text-gray-400 mr-2" />
              <input
                type="text"
                name="college"
                value={formData.college}
                onChange={handleChange}
                style={{
                  flex: 1,
                  outline: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
                placeholder="Your college (optional)"
              />
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}>
            <div>
              <label style={{
                display: 'block',
                color: '#D1D5DB',
                fontWeight: 500,
                marginBottom: '8px',
                fontSize: '14px',
              }}>CGPA (optional)</label>
              <input
                type="number"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.1"
                style={{
                  width: '100%',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  outline: 'none',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                color: '#D1D5DB',
                fontWeight: 500,
                marginBottom: '8px',
                fontSize: '14px',
              }}>Branch</label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                style={{
                  width: '100%',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  outline: 'none',
                  background: '#171717',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                {branches.map((branch) => (
                  <option key={branch} value={branch} style={{ background: '#171717', color: '#FFFFFF' }}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                color: '#D1D5DB',
                fontWeight: 500,
                marginBottom: '8px',
                fontSize: '14px',
              }}>Graduation Year (optional)</label>
              <input
                type="number"
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleChange}
                min="2020"
                max="2035"
                style={{
                  width: '100%',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  outline: 'none',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                color: '#D1D5DB',
                fontWeight: 500,
                marginBottom: '8px',
                fontSize: '14px',
              }}>Batch</label>
              <select
                name="batch"
                value={formData.batch}
                onChange={handleChange}
                style={{
                  width: '100%',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  outline: 'none',
                  background: '#171717',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                {years.map((year) => (
                  <option key={year} value={year} style={{ background: '#171717', color: '#FFFFFF' }}>
                    {year}
                  </option>
                ))}
              </select>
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
            {isLoading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p style={{
          textAlign: 'center',
          color: '#9CA3AF',
          marginTop: '24px',
          fontSize: '14px',
        }}>
          Already have an account?{' '}
          <a href="/login" style={{
            color: '#A5B4FC',
            fontWeight: 600,
            textDecoration: 'none',
          }}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

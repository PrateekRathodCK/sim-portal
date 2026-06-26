import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore.js';
import { FiUser, FiLogOut, FiChevronDown, FiMail, FiBriefcase, FiCalendar, FiStar, FiFileText } from 'react-icons/fi';

export default function ProfileIcon() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const getPlanBadgeColor = (plan) => {
    return plan === 'premium' 
      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white' 
      : 'bg-gray-200 text-gray-700';
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        {/* Avatar with initials - clicking navigates to profile */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate('/profile');
          }}
          className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold hover:bg-indigo-700 transition"
          title="View Profile"
        >
          {getInitials(user.name)}
        </button>
        <FiChevronDown className={`text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 animate-fade-in">
          {/* Header with avatar */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                {getInitials(user.name)}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{user.name}</h3>
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getPlanBadgeColor(user.plan)}`}>
                  {user.plan?.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Profile Information */}
          <div className="p-4 space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <FiMail className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-gray-800">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <FiBriefcase className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Branch</p>
                <p className="text-gray-800">{user.branch}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <FiCalendar className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Batch</p>
                <p className="text-gray-800">{user.batch}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <FiStar className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Plan</p>
                <p className="text-gray-800 capitalize">{user.plan}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <FiFileText className="text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Applications Used</p>
                <p className="text-gray-800">
                  {user.applicationLimit ? (
                    <span className="font-medium">
                      {user.applicationLimit} remaining
                    </span>
                  ) : (
                    <span className="text-green-600 font-medium">Unlimited</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Footer with logout button */}
          <div className="p-3 border-t border-gray-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
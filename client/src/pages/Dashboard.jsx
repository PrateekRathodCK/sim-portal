import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore.js';
import { useApplicationStore } from '../context/applicationStore.js';
import { useCompanyStore } from '../context/companyStore.js';
import { FiLogOut, FiPlus, FiTrendingUp, FiTarget } from 'react-icons/fi';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { stats: appStats, fetchStats: fetchAppStats } = useApplicationStore();
  const { stats: companyStats, fetchStats: fetchCompanyStats } = useCompanyStore();
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchAppStats();
      fetchCompanyStats();
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">PlacementTracker</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user?.name}!</span>
            <button
              onClick={handleLogout}
              className="flex items-center bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              <FiLogOut className="mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Total Applications</p>
                <p className="text-3xl font-bold text-indigo-600">
                  {appStats?.total || 0}
                </p>
              </div>
              <FiTarget className="text-4xl text-blue-300" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Offers Received</p>
                <p className="text-3xl font-bold text-green-600">
                  {appStats?.offers || 0}
                </p>
              </div>
              <FiTrendingUp className="text-4xl text-green-300" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Rejections</p>
                <p className="text-3xl font-bold text-red-600">
                  {appStats?.rejects || 0}
                </p>
              </div>
              <span className="text-4xl text-red-300">✕</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Companies</p>
                <p className="text-3xl font-bold text-purple-600">
                  {companyStats?.totalCompanies || 0}
                </p>
              </div>
              <span className="text-4xl text-purple-300">🏢</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => navigate('/applications')}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-left"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Track Applications
            </h3>
            <p className="text-gray-600">
              Manage your application status across companies
            </p>
          </button>

          <button
            onClick={() => navigate('/companies')}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-left"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Browse Companies
            </h3>
            <p className="text-gray-600">
              Explore company details, eligibility & interview patterns
            </p>
          </button>

          <button
            onClick={() => navigate('/coach')}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-left"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              AI Placement Coach
            </h3>
            <p className="text-gray-600">
              Get personalized study plans from AI
            </p>
          </button>
        </div>

        {/* User Info */}
        <div className="bg-white p-6 rounded-lg shadow mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 font-medium">Name</p>
              <p className="text-gray-800">{user?.name}</p>
            </div>
            <div>
              <p className="text-gray-600 font-medium">Email</p>
              <p className="text-gray-800">{user?.email}</p>
            </div>
            <div>
              <p className="text-gray-600 font-medium">Branch</p>
              <p className="text-gray-800">{user?.branch}</p>
            </div>
            <div>
              <p className="text-gray-600 font-medium">Batch</p>
              <p className="text-gray-800">{user?.batch}</p>
            </div>
            <div>
              <p className="text-gray-600 font-medium">Plan</p>
              <p className="text-gray-800 capitalize">{user?.plan}</p>
            </div>
            <div>
              <p className="text-gray-600 font-medium">Application Limit</p>
              <p className="text-gray-800">
                {appStats?.total || 0} / {user?.applicationLimit}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

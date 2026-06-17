import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../context/authStore.js';
import { useApplicationStore } from '../context/applicationStore.js';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const statusColors = {
  Applied: 'bg-blue-100 text-blue-800',
  'Resume Shortlisted': 'bg-green-100 text-green-800',
  'OA Scheduled': 'bg-yellow-100 text-yellow-800',
  'OA Completed': 'bg-purple-100 text-purple-800',
  'Technical Interview': 'bg-indigo-100 text-indigo-800',
  'HR Round': 'bg-pink-100 text-pink-800',
  'Offer Extended': 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
  Withdrawn: 'bg-gray-100 text-gray-800',
};

export default function Applications() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    applications,
    fetchApplications,
    updateApplication,
    deleteApplication,
    isLoading,
  } = useApplicationStore();
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleEdit = (app) => {
    setEditingId(app._id);
    setEditData(app);
  };

  const handleSave = async () => {
    await updateApplication(editingId, editData);
    setEditingId(null);
    fetchApplications();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      await deleteApplication(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Applications</h1>
          <div className="space-x-2">
            <button
              onClick={() => navigate('/companies')}
              className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 inline-flex items-center"
            >
              <FiPlus className="mr-2" />
              Add Application
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
            >
              Back
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 mb-4">No applications tracked yet</p>
            <button
              onClick={() => navigate('/companies')}
              className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
            >
              Browse Companies
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Company
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Next Round
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Outcome
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-800 font-medium">
                      {app.companyName}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{app.role}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                          statusColors[app.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {app.nextRound || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                          app.outcome === 'Offer'
                            ? 'bg-green-100 text-green-800'
                            : app.outcome === 'Reject'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {app.outcome}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(app)}
                          className="text-indigo-600 hover:text-indigo-700"
                          title="Edit"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(app._id)}
                          className="text-red-600 hover:text-red-700"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

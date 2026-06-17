import React, { useState } from 'react';
import { useAuthStore } from '../context/authStore.js';
import { useCompanyStore } from '../context/companyStore.js';
import { coach } from '../api/endpoints.js';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

export default function AICoach() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { companies, fetchCompanies, isLoading: companiesLoading } = useCompanyStore();
  const [selectedCompany, setSelectedCompany] = useState('');
  const [daysLeft, setDaysLeft] = useState(30);
  const [studyPlan, setStudyPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    fetchCompanies({ limit: 100 });
  }, []);

  const handleGeneratePlan = async () => {
    if (!selectedCompany) {
      setError('Please select a company');
      return;
    }

    if (!daysLeft || daysLeft < 1) {
      setError('Please enter valid days remaining');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await coach.generateStudyPlan({
        companyId: selectedCompany,
        daysLeft: parseInt(daysLeft),
      });

      setStudyPlan(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to generate study plan'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            🤖 AI Placement Coach
          </h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
          >
            Back
          </button>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Generate Your Study Plan
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select Company
              </label>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Choose a company...</option>
                {companies.map((company) => (
                  <option key={company._id} value={company._id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Days Until Deadline
              </label>
              <input
                type="number"
                value={daysLeft}
                onChange={(e) => setDaysLeft(e.target.value)}
                min="1"
                max="365"
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleGeneratePlan}
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400 font-semibold"
              >
                {loading ? 'Generating...' : 'Generate Plan'}
              </button>
            </div>
          </div>
        </div>

        {/* Study Plan Display */}
        {studyPlan && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Your Personalized Study Plan
            </h2>
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown>{studyPlan.studyPlan}</ReactMarkdown>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Generated at: {new Date(studyPlan.generatedAt).toLocaleString()}
            </p>
          </div>
        )}

        {/* Help Section */}
        {!studyPlan && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              How to Use AI Coach
            </h3>
            <ul className="text-blue-800 space-y-2">
              <li>
                ✓ Select a company from our curated list with real interview data
              </li>
              <li>
                ✓ Enter how many days you have to prepare for that company
              </li>
              <li>
                ✓ Get a personalized study plan based on that company's OA pattern
                and interview questions
              </li>
              <li>
                ✓ The plan includes DSA topics, system design, and company-specific
                prep
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

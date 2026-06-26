import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../context/authStore.js';
import { useCompanyStore } from '../context/companyStore.js';
import { useApplicationStore } from '../context/applicationStore.js';
import { FiSearch, FiChevronRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';

export default function Companies() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { companies, fetchCompanies, searchCompanies, isLoading } = useCompanyStore();
  const { createApplication } = useApplicationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    fetchCompanies({
      difficulty: selectedDifficulty || undefined,
      limit: 50,
    });
  }, [selectedDifficulty]);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      searchCompanies(query);
    } else {
      fetchCompanies({ difficulty: selectedDifficulty || undefined });
    }
  };

  const handleApply = async (company) => {
    const { success } = await createApplication(
      company._id,
      company.name,
      'Software Engineer'
    );

    if (success) {
      alert(`Application to ${company.name} created successfully!`);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white">
      <Header />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-white mb-8">Company Dashboard</h1>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="flex items-center border border-white/10 rounded px-4 py-2 bg-white/5">
            <FiSearch className="text-blue-300/80 mr-2" />
            <input
              type="text"
              placeholder="Search companies..."
              value={searchQuery}
              onChange={handleSearch}
              className="flex-1 outline-none bg-transparent text-white placeholder:text-white/40"
            />
          </div>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="border border-white/10 rounded px-4 py-2 bg-white/5 text-white"
          >
            <option value="">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <div></div> {/* Empty div for grid alignment */}
        </div>

        {/* Companies Grid */}
        {isLoading ? (
          <div className="text-center py-12">Loading companies...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <div
                key={company._id}
                className="bg-card/60 rounded-lg border border-white/10 shadow hover:shadow-lg transition cursor-pointer"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {company.name}
                      </h3>
                      <div className="flex items-center mt-2">
                        <span className="inline-block px-3 py-1 bg-white/5 text-blue-300 text-sm rounded border border-white/10">
                          {company.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mb-4">{company.description}</p>

                  <div className="space-y-2 text-sm mb-4">
                    <p>
                      <span className="font-semibold text-white/80">Min CGPA:</span>{' '}
                      {company.eligibility?.cgpa}
                    </p>
                    <p>
                      <span className="font-semibold text-white/80">CTC:</span> ₹
                      {company.salaryDetails?.totalCompensation?.toLocaleString('en-IN')}
                    </p>
                    <p>
                      <span className="font-semibold text-white/80">Rounds:</span>{' '}
                      {company.selectionProcess?.length}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/company/${company._id}`)}
                      className="flex-1 bg-white/5 text-blue-300 py-2 rounded hover:bg-white/10 transition font-semibold border border-white/10"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleApply(company)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded hover:from-blue-700 hover:to-purple-700 transition font-semibold"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

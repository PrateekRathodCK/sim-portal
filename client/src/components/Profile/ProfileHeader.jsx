import { motion } from 'framer-motion';
import { FiBarChart2 } from 'react-icons/fi';
import { getInitials } from '../../utils/profileUtils';

export default function ProfileHeader({ userData }) {
  return (
    <motion.div variants={{
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    }}>
      <motion.div variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
      }}>
        <div className="relative overflow-hidden rounded-2xl bg-[#171717] border border-white/8 backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />

          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
                  <span className="text-3xl md:text-4xl font-bold text-white">
                    {getInitials(userData.name)}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-[#171717] flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {userData.name}
                </h1>
                <p className="text-gray-400 mb-3">{userData.email}</p>
                
                {/* New Stats Row */}
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <FiBarChart2 className="text-blue-400 text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Placement Readiness</p>
                      <p className="text-sm font-medium text-white">{userData.placementReadiness}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                      <span className="text-purple-400 text-sm">📊</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Profile Completion</p>
                      <p className="text-sm font-medium text-white">{userData.profileCompletion}%</p>
                    </div>
                  </div>
                  {userData.preferredRole && (
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                        <span className="text-green-400 text-sm">💼</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Preferred Role</p>
                        <p className="text-sm font-medium text-white">{userData.preferredRole}</p>
                      </div>
                    </div>
                  )}
                  {userData.dreamCompany && (
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                        <span className="text-orange-400 text-sm">⭐</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Dream Company</p>
                        <p className="text-sm font-medium text-white">{userData.dreamCompany}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    {userData.college}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    {userData.branch}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    Batch: {userData.batch}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    CGPA: {userData.cgpa}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    📞 {userData.phone}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    📍 {userData.location}
                  </span>
                  {userData.github && (
                    <a href={userData.github} target="_blank" rel="noopener noreferrer" className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/20 transition-colors">
                      GitHub
                    </a>
                  )}
                  {userData.linkedin && (
                    <a href={userData.linkedin} target="_blank" rel="noopener noreferrer" className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/20 transition-colors">
                      LinkedIn
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>📅</span>
                  <span>Joined {userData.joined}</span>
                </div>
              </div>

              {/* Subscription Badge & Edit Button */}
              <div className="flex flex-col items-end gap-3">
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${userData.plan === 'premium'
                    ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'bg-white/5 text-gray-400 border border-white/10'
                  }`}>
                  {userData.plan === 'premium' ? '⭐ PRO PLAN' : '🆓 FREE PLAN'}
                </div>
                <button
                  onClick={() => { }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/25"
                >
                  ✏️ Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
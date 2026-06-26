import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore.js';
import { useApplicationStore } from '../context/applicationStore.js';
import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import {
  FiMail, FiBriefcase, FiCalendar, FiStar, FiFileText, FiLogOut, FiEdit,
  FiGithub, FiLinkedin, FiPhone, FiMapPin, FiDownload, FiEye, FiLock,
  FiBell, FiCheck, FiX, FiChevronRight, FiShield, FiMonitor, FiGlobe,
  FiAlertTriangle, FiTrash2, FiPackage, FiTrendingUp, FiUsers, FiAward,
  FiBarChart2
} from 'react-icons/fi';

// Mock data for the profile
const mockUserData = {
  name: "Prateek Rathod",
  email: "prateek@bmsce.ac.in",
  college: "BMS College of Engineering",
  branch: "Computer Science",
  cgpa: 8.6,
  batch: "2021-2025",
  phone: "+91 98765 43210",
  location: "Bangalore, India",
  github: "https://github.com/prateek",
  linkedin: "https://linkedin.com/in/prateek",
  plan: "Free",
  joined: "June 2024",
  graduationYear: "2025"
};

const mockStats = {
  applications: 12,
  offers: 1,
  interviews: 5,
  aiPlans: 7
};

const mockUsage = {
  applications: { used: 12, limit: 20 },
  aiPlans: { used: 7, limit: 10 },
  storage: { used: 45, limit: 100 },
  resumeReviews: { used: 3, limit: 5 }
};

const mockTargetCompanies = [
  { id: 1, name: "Amazon", role: "SDE Intern", package: "₹12 LPA", status: "Applied", logo: "A" },
  { id: 2, name: "Microsoft", role: "SDE Intern", package: "₹15 LPA", status: "OA Pending", logo: "M" },
  { id: 3, name: "Google", role: "SWE Intern", package: "₹18 LPA", status: "Interview", logo: "G" },
  { id: 4, name: "Meta", role: "Software Engineer", package: "₹20 LPA", status: "Offer", logo: "M" },
  { id: 5, name: "Apple", role: "iOS Developer", package: "₹16 LPA", status: "Rejected", logo: "A" }
];

const mockActivities = [
  { id: 1, type: "applied", message: "Applied to Amazon SDE Intern position", date: "2 hours ago" },
  { id: 2, type: "completed", message: "Completed Amazon OA", date: "1 day ago" },
  { id: 3, type: "scheduled", message: "Interview scheduled with Google", date: "3 days ago" },
  { id: 4, type: "updated", message: "Resume updated - Version 3.2", date: "5 days ago" },
  { id: 5, type: "offer", message: "Offer received from Meta", date: "1 week ago" }
];

const mockAISuggestions = {
  resumeScore: 85,
  skillMatch: 92,
  interviewReadiness: 78,
  recommendedSkills: ["React", "Docker", "System Design", "AWS"],
  suggestions: [
    "Improve resume with more quantifiable achievements",
    "Practice DSA - focus on Dynamic Programming",
    "Complete SQL roadmap for backend roles",
    "Apply to 5 more startups this week"
  ]
};

const mockSessions = [
  { id: 1, device: "Chrome on Windows", location: "Bangalore, India", lastActive: "Current session" },
  { id: 2, device: "Safari on iPhone", location: "Mumbai, India", lastActive: "2 days ago" }
];

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { stats: appStats } = useApplicationStore();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);

  const userData = user || mockUserData;
  const stats = appStats || mockStats;
  const usage = mockUsage;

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

  const getStatusColor = (status) => {
    const colors = {
      'Applied': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'OA Pending': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Interview': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Offer': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Rejected': 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[status] || colors['Applied'];
  };

  const getActivityIcon = (type) => {
    const icons = {
      'applied': <FiBriefcase className="text-blue-400" />,
      'completed': <FiCheck className="text-green-400" />,
      'scheduled': <FiCalendar className="text-orange-400" />,
      'updated': <FiFileText className="text-purple-400" />,
      'offer': <FiAward className="text-yellow-400" />
    };
    return icons[type] || <FiStar className="text-gray-400" />;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-6"
        >
          {/* Hero Profile Card */}
          <motion.div variants={itemVariants}>
            <div className="relative overflow-hidden rounded-2xl bg-[#171717] border border-white/8 backdrop-blur-xl">
              {/* Gradient Background */}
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
                      <FiCheck className="text-white text-sm" />
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="flex-1">
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {userData.name}
                    </h1>
                    <p className="text-gray-400 mb-3">{userData.college}</p>
                    <div className="flex flex-wrap gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                        {userData.branch}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                        Class of {userData.graduationYear}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                        CGPA: {userData.cgpa}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiCalendar className="text-xs" />
                      <span>Joined {userData.joined}</span>
                    </div>
                  </div>

                  {/* Subscription Badge & Edit Button */}
                  <div className="flex flex-col items-end gap-3">
                    <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                      userData.plan === 'premium' 
                        ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-500/30' 
                        : 'bg-white/5 text-gray-400 border border-white/10'
                    }`}>
                      {userData.plan === 'premium' ? '⭐ PRO PLAN' : '🆓 FREE PLAN'}
                    </div>
                    <button
                      onClick={() => {}}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/25"
                    >
                      <FiEdit className="text-sm" />
                      Edit Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Account Details */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              {/* Account Details Card */}
              <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <FiUsers className="text-blue-400 text-sm" />
                  </div>
                  Account Details
                </h2>
                
                <div className="space-y-4">
                  {[
                    { icon: FiMail, label: 'Email', value: userData.email },
                    { icon: FiBriefcase, label: 'Branch', value: userData.branch },
                  { icon: FiStar, label: 'CGPA', value: userData.cgpa?.toString() || 'N/A' },
                    { icon: FiCalendar, label: 'Batch', value: userData.batch },
                    { icon: FiPhone, label: 'Phone', value: userData.phone },
                    { icon: FiMapPin, label: 'Location', value: userData.location },
                    { icon: FiGithub, label: 'GitHub', value: userData.github, isLink: true },
                    { icon: FiLinkedin, label: 'LinkedIn', value: userData.linkedin, isLink: true },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                          <item.icon className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">{item.label}</p>
                          <p className="text-white font-medium">{item.value}</p>
                        </div>
                      </div>
                      {item.isLink && (
                        <FiChevronRight className="text-gray-500" />
                      )}
                    </div>
                  ))}

                  {/* Resume */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        <FiFileText className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Resume</p>
                        <p className="text-white font-medium">resume_v3.2.pdf</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <FiEye className="text-gray-400" />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <FiDownload className="text-gray-400" />
                      </button>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        <FiLock className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Password</p>
                        <p className="text-white font-medium">••••••••</p>
                      </div>
                    </div>
                    <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                      Change Password
                    </button>
                  </div>
                </div>
              </div>

              {/* Placement Statistics */}
              <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <FiTrendingUp className="text-green-400 text-sm" />
                  </div>
                  Placement Statistics
                </h2>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Applications', value: stats.applications, icon: FiBriefcase, color: 'blue' },
                    { label: 'Offers', value: stats.offers, icon: FiAward, color: 'green' },
                    { label: 'Interviews', value: stats.interviews, icon: FiUsers, color: 'orange' },
                    { label: 'AI Plans Used', value: stats.aiPlans, icon: FiStar, color: 'purple' },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <div className={`w-10 h-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center mb-3`}>
                        <stat.icon className={`text-${stat.color}-400`} />
                      </div>
                      <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Target Companies */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Target Companies</h3>
                  <div className="space-y-3">
                    {mockTargetCompanies.map((company) => (
                      <div key={company.id} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center font-bold text-white">
                            {company.logo}
                          </div>
                          <div>
                            <p className="text-white font-medium">{company.name}</p>
                            <p className="text-sm text-gray-500">{company.role} • {company.package}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(company.status)}`}>
                            {company.status}
                          </span>
                          <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                            <FiChevronRight className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity Timeline */}
              <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <FiPackage className="text-purple-400 text-sm" />
                  </div>
                  Recent Activity
                </h2>

                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-white/10" />
                  
                  <div className="space-y-6">
                    {mockActivities.map((activity, index) => (
                      <div key={activity.id} className="relative pl-14">
                        {/* Timeline dot */}
                        <div className="absolute left-2 top-1 w-6 h-6 rounded-full bg-[#171717] border-2 border-white/20 flex items-center justify-center">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                          <p className="text-white mb-1">{activity.message}</p>
                          <p className="text-sm text-gray-500">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* AI Career Insights */}
              <div className="rounded-2xl bg-gradient-to-br from-purple-900/40 via-blue-900/40 to-indigo-900/40 border border-white/10 p-6 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <FiStar className="text-white text-sm" />
                  </div>
                  AI Career Coach
                </h2>

                {/* Scores */}
                <div className="space-y-4 mb-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-400">Resume Score</span>
                      <span className="text-sm font-medium text-green-400">{mockAISuggestions.resumeScore}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mockAISuggestions.resumeScore}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-400">Skill Match</span>
                      <span className="text-sm font-medium text-blue-400">{mockAISuggestions.skillMatch}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mockAISuggestions.skillMatch}%` }}
                        transition={{ duration: 1, delay: 0.7 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-400">Interview Readiness</span>
                      <span className="text-sm font-medium text-orange-400">{mockAISuggestions.interviewReadiness}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mockAISuggestions.interviewReadiness}%` }}
                        transition={{ duration: 1, delay: 0.9 }}
                        className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Recommended Skills */}
                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-3">Recommended Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {mockAISuggestions.recommendedSkills.map((skill, index) => (
                      <span key={index} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Suggestions */}
                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-3">AI Suggestions</p>
                  <div className="space-y-2">
                    {mockAISuggestions.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm text-gray-300">
                        <FiChevronRight className="text-blue-400 mt-0.5 flex-shrink-0" />
                        <span>{suggestion}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-600/25">
                  Generate AI Roadmap
                </button>
              </div>

              {/* Plan & Usage */}
              <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <FiPackage className="text-orange-400 text-sm" />
                  </div>
                  Plan & Usage
                </h2>

                <div className="space-y-5">
                  {[
                    { label: 'Applications', used: usage.applications.used, limit: usage.applications.limit, color: 'blue' },
                    { label: 'AI Plans', used: usage.aiPlans.used, limit: usage.aiPlans.limit, color: 'purple' },
                    { label: 'Storage (MB)', used: usage.storage.used, limit: usage.storage.limit, color: 'green' },
                    { label: 'Resume Reviews', used: usage.resumeReviews.used, limit: usage.resumeReviews.limit, color: 'orange' },
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-400">{item.label}</span>
                        <span className="text-sm text-gray-400">{item.used}/{item.limit}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(item.used / item.limit) * 100}%` }}
                          transition={{ duration: 0.8, delay: 0.2 * index }}
                          className={`h-full rounded-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-400`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-600/25">
                  Upgrade to Pro
                </button>
              </div>

              {/* Security */}
              <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
                <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <FiShield className="text-green-400 text-sm" />
                  </div>
                  Security
                </h2>

                <div className="space-y-4">
                  {/* 2FA */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                        <FiShield className="text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">2FA</p>
                        <p className="text-sm text-green-400">Enabled</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-gray-300 transition-colors">
                      Manage
                    </button>
                  </div>

                  {/* Sessions */}
                  <div>
                    <p className="text-sm text-gray-500 mb-3">Active Sessions</p>
                    <div className="space-y-2">
                      {mockSessions.map((session) => (
                        <div key={session.id} className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
                          <div className="flex items-center gap-3">
                            <FiMonitor className="text-gray-400" />
                            <div>
                              <p className="text-sm text-white">{session.device}</p>
                              <p className="text-xs text-gray-500">{session.location} • {session.lastActive}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium transition-colors">
                      Logout All Devices
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="rounded-2xl bg-red-500/5 border border-red-500/20 p-6">
                <h2 className="text-xl font-semibold text-red-400 mb-4 flex items-center gap-3">
                  <FiAlertTriangle />
                  Danger Zone
                </h2>

                <div className="space-y-3">
                  <button
                    onClick={() => {}}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <div>
                      <p className="text-white font-medium">Export Data</p>
                      <p className="text-sm text-gray-500">Download all your data</p>
                    </div>
                    <FiDownload className="text-gray-400" />
                  </button>

                  <button
                    onClick={() => setShowDeactivateModal(true)}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <div>
                      <p className="text-white font-medium">Deactivate Account</p>
                      <p className="text-sm text-gray-500">Temporarily disable your account</p>
                    </div>
                    <FiX className="text-gray-400" />
                  </button>

                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                  >
                    <div>
                      <p className="text-red-400 font-medium">Delete Account</p>
                      <p className="text-sm text-red-400/60">Permanently delete all data</p>
                    </div>
                    <FiTrash2 className="text-red-400" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div variants={itemVariants} className="border-t border-white/8 pt-6 mt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FiBarChart2 className="text-blue-400" />
                <span>PlacementTracker</span>
                <span>•</span>
                <span>v1.0.0</span>
              </div>
              <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Support</a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-2xl bg-[#171717] border border-red-500/30 p-6 max-w-md w-full"
          >
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
              <FiAlertTriangle className="text-red-400 text-xl" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Delete Account</h3>
            <p className="text-gray-400 mb-6">
              This action cannot be undone. All your data will be permanently deleted. Are you sure you want to proceed?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle delete
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium transition-colors"
              >
                Delete Account
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Deactivate Account Modal */}
      {showDeactivateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeactivateModal(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-2xl bg-[#171717] border border-orange-500/30 p-6 max-w-md w-full"
          >
            <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mb-4">
              <FiAlertTriangle className="text-orange-400 text-xl" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Deactivate Account</h3>
            <p className="text-gray-400 mb-6">
              Your account will be temporarily disabled. You can reactivate it anytime by logging in.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeactivateModal(false)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle deactivate
                  setShowDeactivateModal(false);
                }}
                className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-medium transition-colors"
              >
                Deactivate
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
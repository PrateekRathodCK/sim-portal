import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import {
  ProfileHeader,
  ResumeCard,
  AICareerInsights,
  PlanUsage,
  Security,
  AccountSettings,
  DeleteAccountModal,
  StatisticsCards,
  PlacementProgress,
  SkillsCard,
  EducationCard,
  GoalsCard,
  ActivityTimeline,
  TargetCompanies,
  Achievements
} from '../components/Profile';
import { useProfile, useProfileData } from '../hooks';
import { mockTargetCompanies, mockAISuggestions } from '../utils/profileUtils';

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

export default function Profile() {
  const { showDeleteModal, setShowDeleteModal, handleLogout, handleDeleteAccount, handleExportData } = useProfile();
  const { profile, stats, activities, achievements, loading, error } = useProfileData();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] text-white flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  const userData = profile || {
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
    graduationYear: "2025",
    placementReadiness: 78,
    profileCompletion: 85,
    preferredRole: "SWE Intern",
    dreamCompany: "Google"
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="space-y-6"
        >
          {/* Hero Section */}
          <ProfileHeader userData={userData} />

          {/* Statistics Cards */}
          <StatisticsCards 
            stats={stats || {
              applications: 12,
              interviews: 5,
              offers: 1,
              aiPlans: 7,
              currentStreak: 12,
              placementReadiness: 78
            }} 
          />

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              <ResumeCard resume={userData.resume} />
              <PlacementProgress stats={stats} />
              <SkillsCard skills={userData.skills} />
              <EducationCard education={userData.education} />
              <GoalsCard goals={userData.goals} />
              <ActivityTimeline activities={activities || []} />
              <TargetCompanies companies={mockTargetCompanies} />
              <Achievements achievements={achievements || []} />
            </motion.div>

            {/* Right Column */}
            <motion.div variants={itemVariants} className="space-y-6">
              <AICareerInsights data={{
                ...mockAISuggestions,
                strongestSkills: ["React", "Node.js", "DSA", "System Design"],
                weakestSkills: ["Docker", "AWS", "Kubernetes"],
                recommendedCompanies: [
                  { name: "Google", match: 92 },
                  { name: "Microsoft", match: 88 },
                  { name: "Amazon", match: 85 }
                ],
                weeklyGoal: "Complete 15 DSA problems and 2 mock interviews",
                nextTopic: "Advanced System Design Patterns"
              }} />
              <PlanUsage usage={{
                applications: { used: 12, limit: 20 },
                aiPlans: { used: 7, limit: 10 },
                storage: { used: 45, limit: 100 },
                resumeReviews: { used: 3, limit: 5 }
              }} />
              <Security sessions={[]} onLogoutAll={handleLogout} />
              <AccountSettings
                onExport={handleExportData}
                onDeleteClick={() => setShowDeleteModal(true)}
                onLogout={handleLogout}
              />
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div variants={itemVariants} className="border-t border-white/8 pt-6 mt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>📊</span>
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

      <DeleteAccountModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteAccount}
      />
    </div>
  );
}
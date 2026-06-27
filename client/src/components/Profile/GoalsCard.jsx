import { motion } from 'framer-motion';

export default function GoalsCard({ goals }) {
  const goalsData = goals || {
    targetCompany: "Google",
    preferredRole: "SWE Intern",
    weeklyGoal: "Apply to 5 companies",
    dsaProgress: 65,
    mockInterviews: 3
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
          <span className="text-orange-400 text-sm">🎯</span>
        </div>
        Goals
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
          <div>
            <p className="text-xs text-gray-500">Target Company</p>
            <p className="text-sm font-medium text-white">⭐ {goalsData.targetCompany}</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
          <div>
            <p className="text-xs text-gray-500">Preferred Role</p>
            <p className="text-sm font-medium text-white">💼 {goalsData.preferredRole}</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
          <div>
            <p className="text-xs text-gray-500">Weekly Goal</p>
            <p className="text-sm font-medium text-white">📅 {goalsData.weeklyGoal}</p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/3 border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">DSA Progress</span>
            <span className="text-xs font-medium text-blue-400">{goalsData.dsaProgress}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${goalsData.dsaProgress}%` }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
          <div>
            <p className="text-xs text-gray-500">Mock Interviews</p>
            <p className="text-sm font-medium text-white">🎤 {goalsData.mockInterviews} completed</p>
          </div>
        </div>
      </div>
    </div>
  );
}
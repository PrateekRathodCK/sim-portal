import { motion } from 'framer-motion';

export default function PlacementProgress({ stats = {} }) {
  const progressData = {
    overall: 72,
    applications: stats.applications || 12,
    interviews: stats.interviews || 5,
    offers: stats.offers || 1,
    rejections: 3
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <span className="text-purple-400 text-sm">📈</span>
        </div>
        Placement Progress
      </h2>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Overall Progress</span>
          <span className="text-sm font-medium text-white">{progressData.overall}%</span>
        </div>
        <div className="h-3 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressData.overall}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-white/3 border border-white/5">
          <p className="text-2xl font-bold text-blue-400 mb-1">{progressData.applications}</p>
          <p className="text-xs text-gray-500">Applications Submitted</p>
        </div>
        <div className="p-4 rounded-xl bg-white/3 border border-white/5">
          <p className="text-2xl font-bold text-purple-400 mb-1">{progressData.interviews}</p>
          <p className="text-xs text-gray-500">Interviews</p>
        </div>
        <div className="p-4 rounded-xl bg-white/3 border border-white/5">
          <p className="text-2xl font-bold text-green-400 mb-1">{progressData.offers}</p>
          <p className="text-xs text-gray-500">Offers</p>
        </div>
        <div className="p-4 rounded-xl bg-white/3 border border-white/5">
          <p className="text-2xl font-bold text-red-400 mb-1">{progressData.rejections}</p>
          <p className="text-xs text-gray-500">Rejections</p>
        </div>
      </div>
    </div>
  );
}
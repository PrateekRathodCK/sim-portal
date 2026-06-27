import { motion } from 'framer-motion';
import { FiPackage } from 'react-icons/fi';

export default function PlanUsage({ usage }) {
  return (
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
  );
}
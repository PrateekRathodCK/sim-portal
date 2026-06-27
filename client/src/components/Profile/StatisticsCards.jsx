import { motion } from 'framer-motion';
import {
  FiFileText, FiUsers, FiAward, FiStar, FiTrendingUp, FiBarChart2
} from 'react-icons/fi';

const stats = [
  { icon: FiFileText, label: 'Applications', value: 12, color: 'blue' },
  { icon: FiUsers, label: 'Interviews', value: 5, color: 'purple' },
  { icon: FiAward, label: 'Offers', value: 1, color: 'green' },
  { icon: FiStar, label: 'AI Plans', value: 7, color: 'yellow' },
  { icon: FiTrendingUp, label: 'Current Streak', value: 12, color: 'orange' },
  { icon: FiBarChart2, label: 'Placement Readiness', value: 78, color: 'pink' }
];

function AnimatedCounter({ value }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {value}
    </motion.span>
  );
}

export default function StatisticsCards({ stats = {} }) {
  const statsData = [
    { icon: FiFileText, label: 'Applications', value: stats.applications || 0, color: 'blue' },
    { icon: FiUsers, label: 'Interviews', value: stats.interviews || 0, color: 'purple' },
    { icon: FiAward, label: 'Offers', value: stats.offers || 0, color: 'green' },
    { icon: FiStar, label: 'AI Plans', value: stats.aiPlans || 0, color: 'yellow' },
    { icon: FiTrendingUp, label: 'Current Streak', value: stats.currentStreak || 0, color: 'orange' },
    { icon: FiBarChart2, label: 'Placement Readiness', value: stats.placementReadiness || 0, color: 'pink' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {statsData.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="rounded-xl bg-[#171717] border border-white/8 p-4 backdrop-blur-xl"
        >
          <div className={`w-10 h-10 rounded-lg bg-${stat.color}-500/20 flex items-center justify-center mb-3`}>
            <stat.icon className={`text-${stat.color}-400 text-lg`} />
          </div>
          <p className="text-2xl font-bold text-white mb-1">
            <AnimatedCounter value={stat.value} />
          </p>
          <p className="text-xs text-gray-500">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

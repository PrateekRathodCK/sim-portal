import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiMessageSquare, FiCode, FiStar, FiTrendingUp } from 'react-icons/fi';

export default function Achievements({ achievements }) {
  const getIcon = (icon) => {
    switch (icon) {
      case 'streak': return FiCalendar;
      case 'interview': return FiMessageSquare;
      case 'offer': return FiAward;
      case 'dsa': return FiCode;
      case 'ai': return FiStar;
      case 'performer': return FiTrendingUp;
      default: return FiAward;
    }
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
          <FiAward className="text-yellow-400 text-sm" />
        </div>
        Achievements
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {achievements.map((achievement, index) => {
          const Icon = getIcon(achievement.icon);
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="p-4 rounded-xl bg-white/3 border border-white/5 hover:border-yellow-500/30 hover:bg-white/5 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <Icon className="text-yellow-400 text-sm" />
                </div>
                <p className="text-sm font-medium text-white">{achievement.title}</p>
              </div>
              <p className="text-xs text-gray-500">{achievement.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
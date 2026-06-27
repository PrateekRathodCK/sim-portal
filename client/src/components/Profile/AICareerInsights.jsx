import { motion } from 'framer-motion';
import { FiStar, FiChevronRight, FiTrendingUp, FiTarget, FiBookOpen } from 'react-icons/fi';

export default function AICareerInsights({ data }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-purple-900/40 via-blue-900/40 to-indigo-900/40 border border-white/10 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
          <FiStar className="text-white text-sm" />
        </div>
        AI Career Coach
      </h2>

      {/* Scores */}
      <div className="space-y-4 mb-6">
        {[
          { label: 'Resume Score', value: data.resumeScore, color: 'green' },
          { label: 'Skill Match', value: data.skillMatch, color: 'blue' },
          { label: 'Interview Readiness', value: data.interviewReadiness, color: 'orange' }
        ].map((score, idx) => (
          <div key={idx}>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">{score.label}</span>
              <span className="text-sm font-medium text-green-400">{score.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${score.value}%` }}
                transition={{ duration: 1, delay: 0.5 + idx * 0.2 }}
                className={`h-full rounded-full bg-gradient-to-r from-${score.color}-500 to-${score.color}-400`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Strongest Skills */}
      <div className="mb-4">
        <p className="text-xs text-green-400 mb-2 font-medium">💪 Strongest Skills</p>
        <div className="flex flex-wrap gap-2">
          {data.strongestSkills.map((skill, index) => (
            <span key={index} className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-xs text-green-300">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Weakest Skills */}
      <div className="mb-4">
        <p className="text-xs text-red-400 mb-2 font-medium">⚠️ Weakest Skills</p>
        <div className="flex flex-wrap gap-2">
          {data.weakestSkills.map((skill, index) => (
            <span key={index} className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-300">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Recommended Companies */}
      <div className="mb-4">
        <p className="text-xs text-blue-400 mb-2 font-medium">🏢 Recommended Companies</p>
        <div className="space-y-2">
          {data.recommendedCompanies.map((company, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-white/3 border border-white/5">
              <span className="text-sm text-white">{company.name}</span>
              <span className="text-xs text-gray-400">{company.match}% match</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="space-y-2 mb-4">
        {data.suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start gap-2 text-sm text-gray-300">
            <FiChevronRight className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>{suggestion}</span>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-white/3 border border-white/5 mb-4">
        <p className="text-xs text-gray-500 mb-1">🎯 Weekly AI Goal</p>
        <p className="text-sm text-white">{data.weeklyGoal}</p>
      </div>

      <div className="p-3 rounded-xl bg-white/3 border border-white/5">
        <p className="text-xs text-gray-500 mb-1">📚 Next Topic to Learn</p>
        <p className="text-sm text-white">{data.nextTopic}</p>
      </div>

      <button className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-600/25">
        Generate AI Roadmap
      </button>
    </div>
  );
}
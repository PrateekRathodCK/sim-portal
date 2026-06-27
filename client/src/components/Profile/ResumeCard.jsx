import { motion } from 'framer-motion';
import { FiFileText, FiEye, FiDownload, FiUpload, FiRefreshCw } from 'react-icons/fi';

export default function ResumeCard({ resume }) {
  const resumeData = resume || {
    filename: "resume_v3.2.pdf",
    version: "3.2",
    lastUpdated: "3 days ago",
    atsScore: 92
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <FiFileText className="text-blue-400 text-sm" />
        </div>
        Resume
      </h2>

      {/* Resume Version Info */}
      <div className="flex items-center justify-between mb-4 p-3 rounded-xl bg-white/3 border border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">
            <FiFileText className="text-gray-400 text-xl" />
          </div>
          <div>
            <p className="text-white font-medium">{resumeData.filename}</p>
            <p className="text-xs text-gray-500">Version {resumeData.version} • Last updated {resumeData.lastUpdated}</p>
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

      {/* ATS Score */}
      <div className="mb-4 p-4 rounded-xl bg-white/3 border border-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">ATS Score</span>
          <span className="text-sm font-medium text-green-400">{resumeData.atsScore}/100</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${resumeData.atsScore}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 hover:scale-105 active:scale-95">
          <FiUpload className="text-sm" />
          Upload Resume
        </button>
        <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors">
          <FiRefreshCw className="text-sm" />
          Replace Resume
        </button>
      </div>
    </div>
  );
}
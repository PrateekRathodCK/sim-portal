import { motion } from 'framer-motion';
import { FiAlertTriangle } from 'react-icons/fi';

export default function DeleteAccountModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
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
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium transition-colors"
          >
            Delete Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}
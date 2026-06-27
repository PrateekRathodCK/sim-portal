import { FiDownload, FiTrash2, FiLogOut, FiBell, FiLock, FiMonitor, FiGlobe } from 'react-icons/fi';

export default function AccountSettings({ onExport, onDeleteClick, onLogout }) {
  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
          <FiLock className="text-red-400 text-sm" />
        </div>
        Account Settings
      </h2>

      <div className="space-y-3">
        {/* Notifications */}
        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-3">
            <FiBell className="text-gray-400" />
            <div className="text-left">
              <p className="text-white font-medium">Notification Preferences</p>
              <p className="text-xs text-gray-500">Manage email and push notifications</p>
            </div>
          </div>
        </button>

        {/* Privacy */}
        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-3">
            <FiLock className="text-gray-400" />
            <div className="text-left">
              <p className="text-white font-medium">Privacy Settings</p>
              <p className="text-xs text-gray-500">Control your data and visibility</p>
            </div>
          </div>
        </button>

        {/* Theme */}
        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-3">
            <FiMonitor className="text-gray-400" />
            <div className="text-left">
              <p className="text-white font-medium">Theme Preference</p>
              <p className="text-xs text-gray-500">Dark mode enabled</p>
            </div>
          </div>
        </button>

        {/* Language */}
        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-3">
            <FiGlobe className="text-gray-400" />
            <div className="text-left">
              <p className="text-white font-medium">Language</p>
              <p className="text-xs text-gray-500">English (US)</p>
            </div>
          </div>
        </button>

        {/* Export */}
        <button
          onClick={onExport}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <FiDownload className="text-gray-400" />
            <div className="text-left">
              <p className="text-white font-medium">Export Data</p>
              <p className="text-xs text-gray-500">Download all your data</p>
            </div>
          </div>
        </button>

        {/* Delete */}
        <button
          onClick={onDeleteClick}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
        >
          <div className="flex items-center gap-3">
            <FiTrash2 className="text-red-400" />
            <div className="text-left">
              <p className="text-red-400 font-medium">Delete Account</p>
              <p className="text-xs text-red-400/60">Permanently delete all data</p>
            </div>
          </div>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <FiLogOut className="text-gray-400" />
            <div className="text-left">
              <p className="text-white font-medium">Logout</p>
              <p className="text-xs text-gray-500">Sign out of your account</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { FiShield, FiMonitor, FiLock, FiMail, FiSmartphone } from 'react-icons/fi';
import ChangePasswordModal from './ChangePasswordModal.jsx';
import { useProfile } from '../../hooks/useProfile.js';

export default function Security({ sessions, onLogoutAll }) {
  const [isChangeOpen, setIsChangeOpen] = useState(false);
  const { passwordLoading, handleChangePassword } = useProfile();

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
          <FiShield className="text-green-400 text-sm" />
        </div>
        Security
      </h2>

      <div className="space-y-4">
        {/* Password */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <FiLock className="text-blue-400" />
            </div>
            <div>
              <p className="text-white font-medium">Password</p>
              <p className="text-xs text-gray-500">Last changed 30 days ago</p>
            </div>
          </div>
          <button
            onClick={() => setIsChangeOpen(true)}
            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-gray-300 transition-colors"
            type="button"
          >
            Change
          </button>
        </div>

        {/* Email */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <FiMail className="text-green-400" />
            </div>
            <div>
              <p className="text-white font-medium">Email</p>
              <p className="text-xs text-green-400">Verified</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs">✓ Verified</span>
        </div>

        {/* Phone */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <FiSmartphone className="text-green-400" />
            </div>
            <div>
              <p className="text-white font-medium">Phone</p>
              <p className="text-xs text-green-400">Verified</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs">✓ Verified</span>
        </div>

        {/* 2FA */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <FiShield className="text-green-400" />
            </div>
            <div>
              <p className="text-white font-medium">Two-Factor Auth</p>
              <p className="text-xs text-green-400">Enabled</p>
            </div>
          </div>
          <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-gray-300 transition-colors">
            Manage
          </button>
        </div>

        {/* Sessions */}
        <div>
          <p className="text-sm text-gray-500 mb-3">Active Sessions</p>
          <div className="space-y-2">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 rounded-lg bg-white/3 border border-white/5">
                <div className="flex items-center gap-3">
                  <FiMonitor className="text-gray-400" />
                  <div>
                    <p className="text-sm text-white">{session.device}</p>
                    <p className="text-xs text-gray-500">{session.location} • {session.lastActive}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={onLogoutAll}
            className="w-full mt-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium transition-colors"
          >
            Logout All Devices
          </button>
        </div>
        <ChangePasswordModal
          isOpen={isChangeOpen}
          onClose={() => setIsChangeOpen(false)}
          onSubmit={handleChangePassword}
          loading={passwordLoading}
        />
      </div>
    </div>
  );
}
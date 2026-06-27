import { FiAlertTriangle, FiDownload, FiTrash2 } from 'react-icons/fi';

export default function DangerZone({ onExport, onDeleteClick }) {
  return (
    <div className="rounded-2xl bg-red-500/5 border border-red-500/20 p-6">
      <h2 className="text-xl font-semibold text-red-400 mb-4 flex items-center gap-3">
        <FiAlertTriangle />
        Danger Zone
      </h2>

      <div className="space-y-3">
        <button
          onClick={onExport}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
        >
          <div>
            <p className="text-white font-medium">Export Data</p>
            <p className="text-sm text-gray-500">Download all your data</p>
          </div>
          <FiDownload className="text-gray-400" />
        </button>

        <button
          onClick={onDeleteClick}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
        >
          <div>
            <p className="text-red-400 font-medium">Delete Account</p>
            <p className="text-sm text-red-400/60">Permanently delete all data</p>
          </div>
          <FiTrash2 className="text-red-400" />
        </button>
      </div>
    </div>
  );
}
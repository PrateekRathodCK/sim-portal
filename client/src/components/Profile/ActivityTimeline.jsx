import { FiFileText, FiStar, FiUpload, FiCalendar, FiAward, FiX } from 'react-icons/fi';

export default function ActivityTimeline({ activities }) {
  const getIcon = (type) => {
    switch (type) {
      case 'application': return FiFileText;
      case 'ai': return FiStar;
      case 'resume': return FiUpload;
      case 'interview': return FiCalendar;
      case 'offer': return FiAward;
      case 'rejection': return FiX;
      default: return FiFileText;
    }
  };

  const getColor = (type) => {
    switch (type) {
      case 'application': return 'blue';
      case 'ai': return 'purple';
      case 'resume': return 'green';
      case 'interview': return 'orange';
      case 'offer': return 'yellow';
      case 'rejection': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
          <span className="text-cyan-400 text-sm">📋</span>
        </div>
        Recent Activity
      </h2>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = getIcon(activity.type);
          const color = getColor(activity.type);
          return (
            <div key={index} className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg bg-${color}-500/20 flex items-center justify-center flex-shrink-0`}>
                <Icon className={`text-${color}-400 text-sm`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white">{activity.title}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
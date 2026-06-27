export default function TargetCompanies({ companies }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'blue';
      case 'OA Pending': return 'yellow';
      case 'Interview': return 'purple';
      case 'Offer': return 'green';
      case 'Rejected': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
          <span className="text-pink-400 text-sm">🏢</span>
        </div>
        Target Companies
      </h2>

      <div className="space-y-3">
        {companies.map((company) => {
          const statusColor = getStatusColor(company.status);
          return (
            <div key={company.id} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {company.logo}
                </div>
                <div>
                  <p className="text-white font-medium">{company.name}</p>
                  <p className="text-xs text-gray-400">{company.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-white">{company.package}</p>
                <span className={`inline-block mt-1 px-2 py-1 rounded-lg bg-${statusColor}-500/20 text-${statusColor}-400 text-xs`}>
                  {company.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
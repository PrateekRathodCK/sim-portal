export default function EducationCard({ education }) {
  const educationData = education || {
    college: "BMS College of Engineering",
    degree: "Bachelor of Engineering",
    branch: "Computer Science",
    cgpa: "8.6",
    graduationYear: "2025"
  };

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
          <span className="text-emerald-400 text-sm">🎓</span>
        </div>
        Education
      </h2>

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
            <span className="text-lg">🏛️</span>
          </div>
          <div>
            <p className="text-white font-medium">BMS College of Engineering</p>
            <p className="text-sm text-gray-400">Bachelor of Engineering</p>
          </div>
        </div>

        <div className="ml-2 pl-4 border-l-2 border-white/10 space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Branch</span>
            <span className="text-sm text-white">{educationData.branch}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">CGPA</span>
            <span className="text-sm text-white">{educationData.cgpa}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Graduation Year</span>
            <span className="text-sm text-white">{educationData.graduationYear}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
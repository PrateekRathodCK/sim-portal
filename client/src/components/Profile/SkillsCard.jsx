export default function SkillsCard({ skills = [] }) {
  const defaultSkills = [
    "Java", "React", "Node.js", "Express", "MongoDB",
    "Docker", "Git", "Python", "SQL", "Firebase",
    "Tailwind", "AWS"
  ];
  const skillsData = skills.length > 0 ? skills : defaultSkills;

  return (
    <div className="rounded-2xl bg-[#171717] border border-white/8 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
          <span className="text-indigo-400 text-sm">⚡</span>
        </div>
        Skills
      </h2>

      <div className="flex flex-wrap gap-2">
        {skillsData.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300 hover:border-blue-500/50 hover:text-white transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
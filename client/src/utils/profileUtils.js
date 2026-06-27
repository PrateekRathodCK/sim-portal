// Mock data for the profile
export const mockUserData = {
  name: "Prateek Rathod",
  email: "prateek@bmsce.ac.in",
  college: "BMS College of Engineering",
  branch: "Computer Science",
  cgpa: 8.6,
  batch: "2021-2025",
  phone: "+91 98765 43210",
  location: "Bangalore, India",
  github: "https://github.com/prateek",
  linkedin: "https://linkedin.com/in/prateek",
  plan: "Free",
  joined: "June 2024",
  graduationYear: "2025"
};

export const mockUsage = {
  applications: { used: 12, limit: 20 },
  aiPlans: { used: 7, limit: 10 },
  storage: { used: 45, limit: 100 },
  resumeReviews: { used: 3, limit: 5 }
};

export const mockTargetCompanies = [
  { id: 1, name: "Amazon", role: "SDE Intern", package: "₹12 LPA", status: "Applied", logo: "A" },
  { id: 2, name: "Microsoft", role: "SDE Intern", package: "₹15 LPA", status: "OA Pending", logo: "M" },
  { id: 3, name: "Google", role: "SWE Intern", package: "₹18 LPA", status: "Interview", logo: "G" },
  { id: 4, name: "Meta", role: "Software Engineer", package: "₹20 LPA", status: "Offer", logo: "M" },
  { id: 5, name: "Apple", role: "iOS Developer", package: "₹16 LPA", status: "Rejected", logo: "A" }
];

export const mockAISuggestions = {
  resumeScore: 85,
  skillMatch: 92,
  interviewReadiness: 78,
  recommendedSkills: ["React", "Docker", "System Design", "AWS"],
  suggestions: [
    "Improve resume with more quantifiable achievements",
    "Practice DSA - focus on Dynamic Programming",
    "Complete SQL roadmap for backend roles",
    "Apply to 5 more startups this week"
  ]
};

export const mockSessions = [
  { id: 1, device: "Chrome on Windows", location: "Bangalore, India", lastActive: "Current session" },
  { id: 2, device: "Safari on iPhone", location: "Mumbai, India", lastActive: "2 days ago" }
];

export const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

export const exportToCSV = (userData, usage) => {
  const exportToExcel = () => {
    const arrayToCSV = (arr) => {
      if (!arr || arr.length === 0) return '';
      const headers = Object.keys(arr[0]).join(',');
      const rows = arr.map(obj => 
        Object.values(obj).map(val => 
          typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : val
        ).join(',')
      ).join('\n');
      return headers + '\n' + rows;
    };

    let csv = 'Placement Tracker - Data Export\n';
    csv += `Exported: ${new Date().toLocaleString()}\n\n`;

    csv += 'USER PROFILE\n';
    const userFields = ['name', 'email', 'college', 'branch', 'cgpa', 'batch', 'phone', 'location', 'github', 'linkedin', 'plan', 'joined', 'graduationYear'];
    csv += 'Field,Value\n';
    userFields.forEach(field => {
      if (userData[field]) {
        csv += `"${field}","${userData[field]}"\n`;
      }
    });
    csv += '\n';

    csv += 'USAGE\n';
    csv += 'Resource,Used,Limit\n';
    csv += `"Applications","${usage.applications.used}","${usage.applications.limit}"\n`;
    csv += `"AI Plans","${usage.aiPlans.used}","${usage.aiPlans.limit}"\n`;
    csv += `"Storage (MB)","${usage.storage.used}","${usage.storage.limit}"\n`;
    csv += `"Resume Reviews","${usage.resumeReviews.used}","${usage.resumeReviews.limit}"\n`;
    csv += '\n';

    csv += 'TARGET COMPANIES\n';
    csv += arrayToCSV(mockTargetCompanies);
    csv += '\n';

    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `placement-tracker-data-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  exportToExcel();
};
import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import { profile } from '../api/endpoints';

export function useProfileData() {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [profileRes, statsRes, activitiesRes, achievementsRes] = await Promise.all([
        apiClient.get(profile.get),
        apiClient.get(profile.stats),
        apiClient.get(profile.activities),
        apiClient.get(profile.achievements)
      ]);
      
      setProfile(profileRes.data);
      setStats(statsRes.data);
      setActivities(activitiesRes.data);
      setAchievements(achievementsRes.data);
    } catch (err) {
      setError(err.message);
      // Use mock data as fallback
      setProfile(getMockProfile());
      setStats(getMockStats());
      setActivities(getMockActivities());
      setAchievements(getMockAchievements());
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    fetchAllData();
  };

  return {
    profile,
    stats,
    activities,
    achievements,
    loading,
    error,
    refetch
  };
}

// Mock data fallbacks
function getMockProfile() {
  return {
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
    graduationYear: "2025",
    placementReadiness: 78,
    profileCompletion: 85,
    preferredRole: "SWE Intern",
    dreamCompany: "Google",
    resume: {
      filename: "resume_v3.2.pdf",
      version: "3.2",
      lastUpdated: "3 days ago",
      atsScore: 92
    },
    education: {
      college: "BMS College of Engineering",
      degree: "Bachelor of Engineering",
      branch: "Computer Science",
      cgpa: "8.6",
      graduationYear: "2025"
    },
    skills: ["Java", "React", "Node.js", "Express", "MongoDB", "Docker", "Git", "Python", "SQL", "Firebase", "Tailwind", "AWS"],
    goals: {
      targetCompany: "Google",
      preferredRole: "SWE Intern",
      weeklyGoal: "Apply to 5 companies",
      dsaProgress: 65,
      mockInterviews: 3
    }
  };
}

function getMockStats() {
  return {
    applications: 12,
    interviews: 5,
    offers: 1,
    aiPlans: 7,
    currentStreak: 12,
    placementReadiness: 78
  };
}

function getMockActivities() {
  return [
    { type: 'application', title: 'Applied to Amazon', time: '2 hours ago' },
    { type: 'ai', title: 'Generated AI Study Plan', time: '5 hours ago' },
    { type: 'resume', title: 'Uploaded Resume', time: '1 day ago' },
    { type: 'interview', title: 'Interview Scheduled with Microsoft', time: '2 days ago' },
    { type: 'offer', title: 'Offer Received from Meta', time: '3 days ago' },
    { type: 'rejection', title: 'Rejected by Apple', time: '4 days ago' }
  ];
}

function getMockAchievements() {
  return [
    { icon: 'streak', title: '30 Day Streak', description: 'Consistent daily practice' },
    { icon: 'interview', title: 'First Interview', description: 'Cleared first interview round' },
    { icon: 'offer', title: 'First Offer', description: 'Received first job offer' },
    { icon: 'dsa', title: '100 DSA Problems', description: 'Solved 100+ problems' },
    { icon: 'ai', title: 'AI Coach Level 5', description: 'Active AI learner' },
    { icon: 'performer', title: 'Top Performer', description: 'Top 10% of batch' }
  ];
}
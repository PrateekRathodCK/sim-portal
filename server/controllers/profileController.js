import User from '../models/User.js';
import Application from '../models/Application.js';

// Get user profile
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: user.toJSON(),
    });
  } catch (error) {
    next(error);
  }
};

// Update user profile
export const updateProfile = async (req, res, next) => {
  try {
    const updates = { ...req.body, updatedAt: Date.now() };
    
    // Remove fields that shouldn't be updated directly
    delete updates.email;
    delete updates.passwordHash;
    delete updates.plan;
    delete updates.applicationLimit;
    delete updates.isEmailVerified;
    delete updates.createdAt;

    const user = await User.findByIdAndUpdate(
      req.userId,
      updates,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user.toJSON(),
    });
  } catch (error) {
    next(error);
  }
};

// Get profile stats
export const getStats = async (req, res, next) => {
  try {
    const userId = req.userId;
    
    // Get application stats
    const applications = await Application.find({ userId });
    const totalApplications = applications.length;
    const interviews = applications.filter(app => 
      app.status === 'interview' || app.status === 'offer'
    ).length;
    const offers = applications.filter(app => app.status === 'offer').length;
    const rejections = applications.filter(app => app.status === 'rejected').length;
    
    // Calculate placement readiness (simplified algorithm)
    const profile = await User.findById(userId);
    const profileCompletion = calculateProfileCompletion(profile);
    const placementReadiness = calculatePlacementReadiness(profile, totalApplications, interviews, offers);
    
    // Mock data for features not fully implemented yet
    const stats = {
      applications: totalApplications,
      interviews,
      offers,
      rejections,
      aiPlans: 7, // Mock - integrate with AI coach later
      currentStreak: 12, // Mock - implement streak tracking later
      placementReadiness,
      profileCompletion,
    };

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

// Get activity timeline
export const getActivities = async (req, res, next) => {
  try {
    const userId = req.userId;
    
    // Get recent applications as activities
    const applications = await Application.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10);
    
    const activities = applications.map(app => ({
      type: 'application',
      title: `Applied to ${app.companyName}`,
      time: formatTimeAgo(app.createdAt),
      data: app,
    }));
    
    // Add some mock activities for features not yet implemented
    const mockActivities = [
      { type: 'ai', title: 'Generated AI Study Plan', time: '5 hours ago' },
      { type: 'resume', title: 'Uploaded Resume', time: '1 day ago' },
    ];
    
    const allActivities = [...activities, ...mockActivities].slice(0, 10);

    res.status(200).json({
      success: true,
      data: allActivities,
    });
  } catch (error) {
    next(error);
  }
};

// Get achievements
export const getAchievements = async (req, res, next) => {
  try {
    const userId = req.userId;
    const applications = await Application.find({ userId });
    
    const achievements = [];
    
    // Calculate achievements based on actual data
    if (applications.length >= 1) {
      achievements.push({
        icon: 'interview',
        title: 'First Interview',
        description: 'Cleared first interview round',
      });
    }
    
    if (applications.some(app => app.status === 'offer')) {
      achievements.push({
        icon: 'offer',
        title: 'First Offer',
        description: 'Received first job offer',
      });
    }
    
    // Streak achievement (simplified - implement proper streak tracking)
    achievements.push({
      icon: 'streak',
      title: '30 Day Streak',
      description: 'Consistent daily practice',
    });
    
    // Mock achievements for features not yet tracked
    achievements.push(
      { icon: 'dsa', title: '100 DSA Problems', description: 'Solved 100+ problems' },
      { icon: 'ai', title: 'AI Coach Level 5', description: 'Active AI learner' },
      { icon: 'performer', title: 'Top Performer', description: 'Top 10% of batch' }
    );

    res.status(200).json({
      success: true,
      data: achievements,
    });
  } catch (error) {
    next(error);
  }
};

// Export user data as CSV (Excel-compatible)
export const exportData = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    const applications = await Application.find({ userId: req.userId });
    
    // Build CSV content
    let csv = 'Placement Tracker - Data Export\n';
    csv += `Exported: ${new Date().toLocaleString()}\n\n`;
    
    // Profile section
    csv += 'USER PROFILE\n';
    csv += 'Field,Value\n';
    const profileFields = [
      'name', 'email', 'college', 'branch', 'cgpa', 'batch',
      'phone', 'location', 'github', 'linkedin', 'plan',
      'joined', 'graduationYear'
    ];
    profileFields.forEach(field => {
      if (user[field]) {
        const value = String(user[field]).replace(/"/g, '""');
        csv += `"${field}","${value}"\n`;
      }
    });
    csv += '\n';
    
    // Applications section
    csv += 'APPLICATIONS\n';
    csv += 'Company,Role,Package,Status,Applied Date\n';
    applications.forEach(app => {
      const company = String(app.companyName).replace(/"/g, '""');
      const role = String(app.role).replace(/"/g, '""');
      const pkg = String(app.package || 'Not specified').replace(/"/g, '""');
      const status = String(app.status).replace(/"/g, '""');
      const date = app.createdAt ? new Date(app.createdAt).toLocaleDateString() : '';
      csv += `"${company}","${role}","${pkg}","${status}","${date}"\n`;
    });
    csv += '\n';
    
    // Statistics section
    csv += 'STATISTICS\n';
    csv += 'Metric,Value\n';
    csv += `"Total Applications","${applications.length}"\n`;
    csv += `"Interviews","${applications.filter(a => a.status === 'interview' || a.status === 'offer').length}"\n`;
    csv += `"Offers","${applications.filter(a => a.status === 'offer').length}"\n`;
    csv += `"Rejections","${applications.filter(a => a.status === 'rejected').length}"\n`;
    
    // Add BOM for Excel UTF-8 compatibility
    const BOM = '\uFEFF';
    res.setHeader('Content-Type', 'text/csv;charset=utf-8;');
    res.setHeader('Content-Disposition', `attachment; filename=placement-tracker-${new Date().toISOString().split('T')[0]}.csv`);
    res.status(200).send(BOM + csv);
  } catch (error) {
    next(error);
  }
};

// Change password
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.userId).select('+passwordHash');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    
    // Verify current password
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }
    
    // Validate new password
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters',
      });
    }
    
    // Update password
    // NOTE: passwordHash is a field backed by User schema hooks/methods (comparePassword).
    // Assign plain password; schema should hash it before save.
    user.passwordHash = newPassword;
    // Ensure Mongoose triggers the pre('save') hook hashing logic.
    user.markModified('passwordHash');
    await user.save();


    
    res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Helper functions
function calculateProfileCompletion(profile) {
  const fields = [
    'name', 'email', 'college', 'branch', 'batch', 'cgpa',
    'phone', 'location', 'github', 'linkedin', 'graduationYear'
  ];
  
  const filledFields = fields.filter(field => profile[field]).length;
  return Math.round((filledFields / fields.length) * 100);
}

function calculatePlacementReadiness(profile, applications, interviews, offers) {
  let score = 0;
  
  // Profile completion (40 points)
  score += calculateProfileCompletion(profile) * 0.4;
  
  // Applications submitted (20 points)
  score += Math.min(applications.length * 2, 20);
  
  // Interview rate (20 points)
  if (applications.length > 0) {
    const interviewRate = (interviews / applications.length) * 100;
    score += Math.min(interviewRate * 0.2, 20);
  }
  
  // Offer rate (20 points)
  if (interviews > 0) {
    const offerRate = (offers / interviews) * 100;
    score += Math.min(offerRate * 0.2, 20);
  }
  
  return Math.min(Math.round(score), 100);
}

function formatTimeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' minutes ago';
  
  return 'Just now';
}
import Application from '../models/Application.js';
import User from '../models/User.js';

export const createApplication = async (req, res, next) => {
  try {
    const { companyId, companyName, role } = req.body;

    if (!companyId || !companyName || !role) {
      return res.status(400).json({
        success: false,
        message: 'Company ID, name, and role are required',
      });
    }

    // Check application limit
    const user = await User.findById(req.userId);
    const applicationCount = await Application.countDocuments({ userId: req.userId });

    if (user.plan === 'free' && applicationCount >= user.applicationLimit) {
      return res.status(403).json({
        success: false,
        message: `Free plan limited to ${user.applicationLimit} applications. Upgrade to premium.`,
      });
    }

    const application = await Application.create({
      userId: req.userId,
      companyId,
      companyName,
      role,
    });

    res.status(201).json({
      success: true,
      message: 'Application created successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { userId: req.userId };
    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Application.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: applications,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, nextRound, nextDate, notes, outcome, rejectionReason } = req.body;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    // Verify ownership
    if (application.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    // Update fields
    if (status) application.status = status;
    if (nextRound) application.nextRound = nextRound;
    if (nextDate) application.nextDate = nextDate;
    if (notes) application.notes = notes;
    if (outcome) application.outcome = outcome;
    if (rejectionReason) application.rejectionReason = rejectionReason;

    application.updatedAt = Date.now();
    await application.save();

    res.status(200).json({
      success: true,
      message: 'Application updated successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    if (application.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    await Application.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getApplicationStats = async (req, res, next) => {
  try {
    const stats = {
      total: await Application.countDocuments({ userId: req.userId }),
      byStatus: await Application.aggregate([
        { $match: { userId: req.userId } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      offers: await Application.countDocuments({
        userId: req.userId,
        outcome: 'Offer',
      }),
      rejects: await Application.countDocuments({
        userId: req.userId,
        outcome: 'Reject',
      }),
    };

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

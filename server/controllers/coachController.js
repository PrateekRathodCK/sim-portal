import Company from '../models/Company.js';
import { generateStudyPlan, generateInterviewPrep } from '../services/aiService.js';

export const generateStudyPlanHandler = async (req, res, next) => {
  try {
    const { companyId, daysLeft } = req.body;

    if (!companyId || !daysLeft) {
      return res.status(400).json({
        success: false,
        message: 'Company ID and days left are required',
      });
    }

    if (daysLeft < 1 || daysLeft > 365) {
      return res.status(400).json({
        success: false,
        message: 'Days left must be between 1 and 365',
      });
    }

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found',
      });
    }

    // Get user data for context
    const user = req.user || {};

    const studyPlan = await generateStudyPlan(
      company,
      daysLeft,
      user.branch || 'CSE',
      user.batch || 2024
    );

    res.status(200).json({
      success: true,
      data: studyPlan,
    });
  } catch (error) {
    next(error);
  }
};

export const generateInterviewPrepHandler = async (req, res, next) => {
  try {
    const { companyId, roundType } = req.body;

    if (!companyId || !roundType) {
      return res.status(400).json({
        success: false,
        message: 'Company ID and round type are required',
      });
    }

    const validRounds = ['OA', 'Technical Interview', 'HR Round'];
    if (!validRounds.includes(roundType)) {
      return res.status(400).json({
        success: false,
        message: `Round type must be one of: ${validRounds.join(', ')}`,
      });
    }

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found',
      });
    }

    const prepGuide = await generateInterviewPrep(company, roundType);

    res.status(200).json({
      success: true,
      data: prepGuide,
    });
  } catch (error) {
    next(error);
  }
};

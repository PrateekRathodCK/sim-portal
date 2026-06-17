import Company from '../models/Company.js';

export const getAllCompanies = async (req, res, next) => {
  try {
    const { branch, difficulty, page = 1, limit = 20 } = req.query;

    const filter = { isActive: true };

    if (branch) {
      filter['eligibility.branches'] = branch;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    const skip = (page - 1) * limit;

    const companies = await Company.find(filter)
      .select('name description difficulty salaryDetails.totalCompensation selectionProcess')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ name: 1 });

    const total = await Company.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: companies,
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

export const getCompanyById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const company = await Company.findById(id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found',
      });
    }

    res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

export const searchCompanies = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const companies = await Company.find(
      { $text: { $search: q }, isActive: true },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .limit(10);

    res.status(200).json({
      success: true,
      data: companies,
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanyStats = async (req, res, next) => {
  try {
    const stats = {
      totalCompanies: await Company.countDocuments({ isActive: true }),
      byDifficulty: await Company.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: '$difficulty', count: { $sum: 1 } } },
      ]),
      avgSalary: await Company.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: null,
            avgCTC: { $avg: '$salaryDetails.totalCompensation' },
          },
        },
      ]),
    };

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

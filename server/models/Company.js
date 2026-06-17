import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Company name is required'],
      unique: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    eligibility: {
      cgpa: {
        type: Number,
        required: [true, 'Minimum CGPA is required'],
      },
      backlogs: {
        type: Number,
        default: 0,
      },
      branches: {
        type: [String],
        default: ['CSE', 'ECE', 'ME'],
      },
      notes: String,
    },
    selectionProcess: {
      type: [String], // e.g., ["Resume Shortlist", "Online Assessment", "Technical Interview", "HR Round"]
      required: true,
    },
    oaPattern: {
      duration: String,
      difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
      },
      topics: [String],
      topicWeightage: mongoose.Schema.Types.Mixed,
      cutoffPercentage: Number,
      description: String,
    },
    interviewQuestions: [
      {
        round: String,
        question: String,
        expectedAnswer: String,
        difficulty: String,
        source: String, // e.g., "LeetCode", "Student Interview"
        frequency: Number, // times asked
      },
    ],
    salaryDetails: {
      baseSalary: Number,
      bonusStructure: String,
      totalCompensation: Number,
      currency: {
        type: String,
        default: 'INR',
      },
      perks: [String],
      lastUpdated: Date,
    },
    resources: {
      type: [{
        title: { type: String },
        url: { type: String },
        type: { type: String } // e.g., "Article", "Video", "Practice Problem"
      }],
      default: []
    },
    studentsPlaced: {
      type: Number,
      default: 0,
    },
    acceptanceRate: Number, // percentage
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Index for fast queries
companySchema.index({ name: 1 });
companySchema.index({ 'eligibility.cgpa': 1 });
companySchema.index({ difficulty: 1 });

// Text index for search functionality
companySchema.index({
  name: 'text',
  description: 'text',
  'oaPattern.description': 'text',
  'interviewQuestions.question': 'text',
});

export default mongoose.model('Company', companySchema);

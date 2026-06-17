import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: [true, 'Company ID is required'],
    },
    companyName: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: [
        'Applied',
        'Resume Shortlisted',
        'OA Scheduled',
        'OA Completed',
        'Technical Interview',
        'HR Round',
        'Offer Extended',
        'Rejected',
        'Withdrawn',
      ],
      default: 'Applied',
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    nextRound: {
      type: String,
      default: null,
    },
    nextDate: {
      type: Date,
      default: null,
    },
    notes: {
      type: String,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
    outcome: {
      type: String,
      enum: ['Pending', 'Offer', 'Reject', 'Waitlist'],
      default: 'Pending',
    },
    offerDetails: {
      baseSalary: Number,
      bonus: Number,
      location: String,
      joiningDate: Date,
    },
    rejectionReason: String,
    interviewNotes: [
      {
        round: String,
        feedback: String,
        date: Date,
      },
    ],
    reminder: {
      enabled: Boolean,
      date: Date,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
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

// Compound index for user-specific queries
applicationSchema.index({ userId: 1, createdAt: -1 });
applicationSchema.index({ userId: 1, status: 1 });

export default mongoose.model('Application', applicationSchema);

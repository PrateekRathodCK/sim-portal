import express from 'express';
import {
  generateStudyPlanHandler,
  generateInterviewPrepHandler,
} from '../controllers/coachController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/study-plan', authenticate, generateStudyPlanHandler);
router.post('/interview-prep', authenticate, generateInterviewPrepHandler);

export default router;

import express from 'express';
import {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
  getApplicationStats,
} from '../controllers/applicationController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, createApplication);
router.get('/', authenticate, getApplications);
router.get('/stats', authenticate, getApplicationStats);
router.patch('/:id', authenticate, updateApplication);
router.delete('/:id', authenticate, deleteApplication);

export default router;

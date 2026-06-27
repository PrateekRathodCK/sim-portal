import express from 'express';
import { getProfile, updateProfile, getStats, getActivities, getAchievements, exportData, changePassword } from '../controllers/profileController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getProfile);
router.patch('/', authenticate, updateProfile);
router.post('/change-password', authenticate, changePassword);
router.get('/stats', authenticate, getStats);
router.get('/activities', authenticate, getActivities);
router.get('/achievements', authenticate, getAchievements);
router.get('/export', authenticate, exportData);

export default router;
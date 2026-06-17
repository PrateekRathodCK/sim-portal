import express from 'express';
import {
  getAllCompanies,
  getCompanyById,
  searchCompanies,
  getCompanyStats,
} from '../controllers/companyController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getAllCompanies);
router.get('/search', authenticate, searchCompanies);
router.get('/stats', authenticate, getCompanyStats);
router.get('/:id', authenticate, getCompanyById);

export default router;

import express from 'express';
import {
  getAllMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
} from '../controllers/medicine.controller.js';
import { authenticate, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllMedicines);
router.get('/:id', getMedicineById);

// Admin only routes
router.post('/', authenticate, isAdmin, createMedicine);
router.put('/:id', authenticate, isAdmin, updateMedicine);
router.delete('/:id', authenticate, isAdmin, deleteMedicine);

export default router;


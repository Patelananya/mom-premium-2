import express from 'express';
import {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
} from '../controllers/cart.controller.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

// All cart routes require authentication
router.post('/add', authenticate, addToCart);
router.get('/', authenticate, getCart);
router.put('/update', authenticate, updateCartItem);
router.delete('/remove/:id', authenticate, removeFromCart);

export default router;


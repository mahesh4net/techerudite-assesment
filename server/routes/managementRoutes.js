import express from 'express';
import { createProduct, updateProduct, deleteProduct } from '../controllers/managementController.js';

const router = express.Router();

// POST /api/manage/products
router.post('/products', createProduct);

// PUT /api/manage/products/:id
router.put('/products/:id', updateProduct);

// DELETE /api/manage/products/:id
router.delete('/products/:id', deleteProduct);

export default router;

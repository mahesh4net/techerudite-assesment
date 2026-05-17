import express from 'express';
import { getProducts, getCategories } from '../controllers/listingController.js';

const router = express.Router();

// GET /api/listing/products
router.get('/products', getProducts);

// GET /api/listing/categories
router.get('/categories', getCategories);

export default router;

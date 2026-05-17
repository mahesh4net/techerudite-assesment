import Product from '../models/Product.js';

const NAME_MAX = 100;
const DESCRIPTION_MAX = 2000;

/**
 * Validates product data and returns per-field error messages.
 * Returns null if validation passes.
 */
const validateProductData = (data) => {
  const errors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = 'Product name is required';
  } else if (data.name.trim().length > NAME_MAX) {
    errors.name = `Product name cannot exceed ${NAME_MAX} characters (got ${data.name.trim().length})`;
  }

  if (!data.description || !data.description.trim()) {
    errors.description = 'Product description is required';
  } else if (data.description.trim().length > DESCRIPTION_MAX) {
    errors.description = `Description cannot exceed ${DESCRIPTION_MAX} characters (got ${data.description.trim().length})`;
  }

  if (data.quantity === undefined || data.quantity === null || data.quantity === '') {
    errors.quantity = 'Quantity is required';
  } else if (!Number.isInteger(Number(data.quantity)) || Number(data.quantity) < 0) {
    errors.quantity = 'Quantity must be a non-negative integer';
  }

  if (!data.categories || !Array.isArray(data.categories) || data.categories.length === 0) {
    errors.categories = 'At least one category is required';
  }

  return Object.keys(errors).length > 0 ? errors : null;
};

// POST /api/manage/products — create product
export const createProduct = async (req, res, next) => {
  try {
    const validationErrors = validateProductData(req.body);
    if (validationErrors) {
      return res.status(400).json({ errors: validationErrors });
    }

    // Check for duplicate name
    const existing = await Product.findOne({
      name: { $regex: `^${req.body.name.trim()}$`, $options: 'i' }
    });
    if (existing) {
      return res.status(409).json({
        errors: { name: 'A product with this name already exists' }
      });
    }

    const product = await Product.create({
      name: req.body.name.trim(),
      description: req.body.description.trim(),
      quantity: Number(req.body.quantity),
      categories: req.body.categories
    });

    const populated = await product.populate('categories', 'name');
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

// PUT /api/manage/products/:id — update product
export const updateProduct = async (req, res, next) => {
  try {
    const validationErrors = validateProductData(req.body);
    if (validationErrors) {
      return res.status(400).json({ errors: validationErrors });
    }

    // Check for duplicate name excluding the current product
    const existing = await Product.findOne({
      name: { $regex: `^${req.body.name.trim()}$`, $options: 'i' },
      _id: { $ne: req.params.id }
    });
    if (existing) {
      return res.status(409).json({
        errors: { name: 'A product with this name already exists' }
      });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name.trim(),
        description: req.body.description.trim(),
        quantity: Number(req.body.quantity),
        categories: req.body.categories
      },
      { new: true, runValidators: true }
    ).populate('categories', 'name');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/manage/products/:id — delete product
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};

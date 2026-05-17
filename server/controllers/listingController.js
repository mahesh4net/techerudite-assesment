import Product from '../models/Product.js';
import Category from '../models/Category.js';

// GET /api/listing/products — paginated list with filters
export const getProducts = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 12);
    const skip = (page - 1) * limit;

    const filter = {};

    // Search by name (case-insensitive partial match)
    if (req.query.search) {
      filter.name = { $regex: req.query.search, $options: 'i' };
    }

    // Filter by categories (match ANY selected)
    if (req.query.categories) {
      const categoryIds = req.query.categories.split(',').filter(Boolean);
      if (categoryIds.length > 0) {
        filter.categories = { $in: categoryIds };
      }
    }

    const [products, totalCount] = await Promise.all([
      Product.find(filter)
        .populate('categories', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    res.json({
      products,
      totalPages,
      currentPage: page,
      totalCount
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/listing/categories — all categories sorted alphabetically
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

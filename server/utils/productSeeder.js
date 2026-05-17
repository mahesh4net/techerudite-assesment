import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import PRODUCTS from './products.js';

dotenv.config();

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding products...');

    let seededCount = 0;

    for (const item of PRODUCTS) {
      // Find Category ObjectIds by category names
      const categoryObjs = await Category.find({ name: { $in: item.categories } });
      const categoryIds = categoryObjs.map(cat => cat._id);

      if (categoryIds.length === 0) {
        console.warn(`Warning: No categories found matching ${JSON.stringify(item.categories)} for product: "${item.name}". Skipping.`);
        continue;
      }

      // Upsert the product by its unique name
      await Product.findOneAndUpdate(
        { name: item.name.trim() },
        {
          name: item.name.trim(),
          description: item.description.trim(),
          quantity: item.quantity,
          categories: categoryIds
        },
        { upsert: true, new: true }
      );

      seededCount++;
    }

    console.log(`Successfully processed and seeded ${seededCount} products!`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding products failed:', error.message);
    process.exit(1);
  }
}

seedProducts();

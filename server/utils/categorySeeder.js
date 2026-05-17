import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from '../models/Category.js';

dotenv.config();

const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Food & Beverages',
  'Books',
  'Furniture',
  'Sports',
  'Toys',
  'Health & Beauty'
];

async function seedCategories() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');

    for (const name of CATEGORIES) {
      await Category.findOneAndUpdate(
        { name },
        { name },
        { upsert: true, new: true }
      );
    }

    console.log('Categories seeded successfully:', CATEGORIES.join(', '));
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
}

seedCategories();

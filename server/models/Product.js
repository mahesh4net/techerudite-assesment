import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative']
  },
  categories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes for query performance
productSchema.index({ name: 1 }, { unique: true });
productSchema.index({ categories: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;

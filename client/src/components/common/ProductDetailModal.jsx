import React from 'react';
import Tag from '../ui/Tag';
import { Calendar } from 'lucide-react';

const ProductDetailModal = ({ product, isOpen, onClose, footerActions }) => {
  if (!product) return null;

  // Uses the existing Modal component structure inline here or we can just import Modal
  // It's better to use the Modal component we created
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Product Details" footer={footerActions}>
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <Calendar className="w-4 h-4 mr-1" />
            Added on {new Date(product.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">Description</h4>
          <p className="text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">
            {product.description}
          </p>
        </div>

        
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-1">Quantity</h4>
            <p className="text-lg font-semibold text-gray-900">{product.quantity}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Categories</h4>
            <div className="flex flex-wrap gap-2">
              {product.categories?.map((cat) => (
                <Tag key={cat._id} categoryName={cat.name} />
              ))}
            </div>
          </div>
        </div>
    </Modal>
  );
};

import Modal from '../ui/Modal'; // Assuming we import it like this based on React standards
export default ProductDetailModal;

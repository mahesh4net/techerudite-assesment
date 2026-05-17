import React from 'react';
import Tag from '../ui/Tag';
import { Calendar } from 'lucide-react';

const ProductCard = ({ product, onClick }) => {
  return (
    <div
      onClick={() => onClick(product)}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 flex flex-col h-full"
    >
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.categories?.slice(0, 3).map((cat) => (
            <Tag key={cat._id} categoryName={cat.name} />
          ))}
          {product.categories?.length > 3 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              +{product.categories.length - 3}
            </span>
          )}
        </div>
      </div>
      
      <div className="bg-gray-50 px-5 py-2.5 border-t border-gray-200 flex items-center justify-between mt-auto">
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="w-3.5 h-3.5 mr-1" />
          {new Date(product.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
        </div>
        <div className="text-sm font-semibold text-gray-900">
          Qty: {product.quantity}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

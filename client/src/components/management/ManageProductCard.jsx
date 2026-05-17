
import Tag from '../ui/Tag';
import { Calendar, Edit2, Trash2, Package } from 'lucide-react';

const ManageProductCard = ({ product, onClick, onEdit, onDelete }) => {
  return (
    <div
      className="group bg-white border-b border-gray-100 hover:bg-gray-50/80 transition-colors cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="flex items-center gap-3 px-4 py-2.5">
        {/* Product Icon */}
        <div className="hidden sm:flex w-8 h-8 rounded-lg bg-indigo-50 items-center justify-center flex-shrink-0">
          <Package className="w-4 h-4 text-indigo-500" />
        </div>

        {/* Name & Date */}
        <div className="min-w-0 flex-1 sm:flex-[2]">
          <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
          <div className="flex items-center text-xs text-gray-400 mt-0.5">
            <Calendar className="w-3 h-3 mr-1 flex-shrink-0" />
            {new Date(product.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
          </div>
        </div>

        {/* Categories */}
        <div className="hidden md:flex flex-1 flex-wrap items-center gap-1.5 min-w-0">
          {product.categories?.slice(0, 2).map((cat) => (
            <Tag key={cat._id} categoryName={cat.name} />
          ))}
          {product.categories?.length > 2 && (
            <span className="text-xs text-gray-400 whitespace-nowrap">+{product.categories.length - 2}</span>
          )}
        </div>

        {/* Quantity */}
        <div className="flex-shrink-0 text-right w-16">
          <span className="text-sm font-bold text-gray-900">{product.quantity}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-1 flex-shrink-0 ml-2 w-[68px]">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(product); }}
            className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            title="Edit"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(product); }}
            className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageProductCard;

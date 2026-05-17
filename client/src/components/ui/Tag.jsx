import React from 'react';
import { CATEGORY_COLORS } from '../../utils/constants';
import { Tv, Shirt, Coffee, Book, Home, Trophy, Gamepad2, Heart, Tag as TagIcon } from 'lucide-react';

const CATEGORY_ICONS = {
  'Electronics': Tv,
  'Clothing': Shirt,
  'Food & Beverages': Coffee,
  'Books': Book,
  'Furniture': Home,
  'Sports': Trophy,
  'Toys': Gamepad2,
  'Health & Beauty': Heart,
  'default': TagIcon
};

const Tag = ({ categoryName }) => {
  const color = CATEGORY_COLORS[categoryName] || CATEGORY_COLORS['default'];
  const IconComponent = CATEGORY_ICONS[categoryName] || CATEGORY_ICONS['default'];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1  rounded-full text-xs font-medium ${color.bg} ${color.text}`}
    >
      <IconComponent className="w-3 h-3 mr-1 flex-shrink-0" />
      {categoryName}
    </span>
  );
};

export default Tag;

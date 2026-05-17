import React, { useState, useEffect } from 'react';
import { Search, PackageX } from 'lucide-react';
import { getProducts, getCategories } from '../services/api';
import { PAGE_LIMIT } from '../utils/constants';
import ProductCard from '../components/listing/ProductCard';
import ProductDetailModal from '../components/common/ProductDetailModal';
import Skeleton from '../components/ui/Skeleton';
import Pagination from '../components/ui/Pagination';
import MultiSelectDropdown from '../components/ui/MultiSelectDropdown';
import toast from 'react-hot-toast';

const ListingPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  
  // Filters
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch categories once
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories', error);
      }
    };
    fetchCategories();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1); // Reset to page 1 on search change
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Handle category change
  const handleCategoryChange = (selected) => {
    setSelectedCategories(selected);
    setCurrentPage(1); // Reset to page 1 on category change
  };

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts({
          page: currentPage,
          limit: PAGE_LIMIT,
          search: debouncedSearch,
          categories: selectedCategories.join(',')
        });
        setProducts(data.products);
        setTotalPages(data.totalPages);
        setTotalCount(data.totalCount);
      } catch (error) {
        toast.error('Failed to load products');
        console.error('Fetch products error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, debouncedSearch, selectedCategories]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="">
        {/* Header & Filters Card */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-2xl shadow-lg p-6 sm:p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Product Catalog</h1>
          <p className="text-blue-100 text-sm mb-6">
            Browse and filter through our entire inventory of products
          </p>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow sm:max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2.5 border border-transparent rounded-xl leading-5 bg-white/95 text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-white/50 sm:text-sm shadow-inner transition-all"
                placeholder="Search products by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="sm:w-64 text-gray-900">
              <MultiSelectDropdown
                options={categories}
                selected={selectedCategories}
                onChange={handleCategoryChange}
                placeholder="Filter categories"
                triggerClassName="bg-white/95 border border-transparent rounded-xl px-4 py-2.5 text-sm text-left shadow-inner hover:bg-white focus:outline-none focus:bg-white focus:ring-2 focus:ring-white/50 transition-all text-gray-900"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 h-[200px] flex flex-col">
                <Skeleton className="h-6 w-3/4 mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6 mb-4" />
                <div className="mt-auto flex justify-between">
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onClick={setSelectedProduct}
                />
              ))}
            </div>
            
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalCount={totalCount}
              limit={PAGE_LIMIT}
            />
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg border border-gray-200 shadow-sm">
            <PackageX className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-semibold text-gray-900">No products found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default ListingPage;

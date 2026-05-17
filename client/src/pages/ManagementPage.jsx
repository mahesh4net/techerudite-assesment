import React, { useState, useEffect } from 'react';
import { Search, Plus, PackageX } from 'lucide-react';
import toast from 'react-hot-toast';
import { 
  getProducts, 
  getCategories, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../services/api';
import { PAGE_LIMIT } from '../utils/constants';
import ManageProductCard from '../components/management/ManageProductCard';
import ProductDetailModal from '../components/common/ProductDetailModal';
import ProductFormModal from '../components/management/ProductFormModal';
import Skeleton from '../components/ui/Skeleton';
import Pagination from '../components/ui/Pagination';
import MultiSelectDropdown from '../components/ui/MultiSelectDropdown';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

const ManagementPage = () => {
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
  
  // Modals state
  const [detailProduct, setDetailProduct] = useState(null);
  const [formProduct, setFormProduct] = useState(null); // null = not open, {} (or product) = open
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteProductCandidate, setDeleteProductCandidate] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch categories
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
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Handle category change
  const handleCategoryChange = (selected) => {
    setSelectedCategories(selected);
    setCurrentPage(1);
  };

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, debouncedSearch, selectedCategories]);

  // Handlers
  const handleOpenCreate = () => {
    setFormProduct(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product) => {
    setDetailProduct(null); // close detail modal if open
    setFormProduct(product);
    setIsFormOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteProductCandidate) return;
    
    setIsDeleting(true);
    try {
      await deleteProduct(deleteProductCandidate._id);
      toast.success('Product deleted successfully');
      setDeleteProductCandidate(null);
      setDetailProduct(null); // close detail modal if open
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete product');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormSubmit = async (formData, id) => {
    if (id) {
      await updateProduct(id, formData);
      toast.success('Product updated successfully');
    } else {
      await createProduct(formData);
      toast.success('Product created successfully');
    }
    setIsFormOpen(false);
    fetchProducts();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Products</h1>
          <p className="text-sm text-gray-500 mt-1">Total {totalCount} products in inventory</p>
        </div>
        <Button variant="primary" onClick={handleOpenCreate}>
          <Plus className="w-5 h-5 mr-1" />
          Add Product
        </Button>
      </div>
        
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="sm:w-64">
          <MultiSelectDropdown
            options={categories}
            selected={selectedCategories}
            onChange={handleCategoryChange}
            placeholder="Filter categories"
          />
        </div>
      </div>

      {/* Product List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Table Header */}
        <div className="hidden sm:flex items-center gap-3 px-4 py-2.5 bg-gray-50 border-b border-gray-200 text-xs font-medium text-gray-500 uppercase tracking-wider">
          <div className="w-8 flex-shrink-0"></div>
          <div className="flex-[2] min-w-0">Product</div>
          <div className="hidden md:block flex-1">Categories</div>
          <div className="w-16 text-right">Qty</div>
          <div className="w-[68px] ml-2 text-center">Actions</div>
        </div>

        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50">
              <Skeleton className="hidden sm:block w-8 h-8 rounded-lg flex-shrink-0" />
              <div className="flex-[2] min-w-0">
                <Skeleton className="h-4 w-2/3 mb-1.5" />
                <Skeleton className="h-3 w-1/3" />
              </div>
              <div className="hidden md:flex flex-1 gap-1.5">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
              <Skeleton className="w-10 h-5 ml-auto" />
              <div className="flex gap-1 ml-2">
                <Skeleton className="w-7 h-7 rounded-md" />
                <Skeleton className="w-7 h-7 rounded-md" />
              </div>
            </div>
          ))
        ) : products.length > 0 ? (
          <>
            {products.map(product => (
              <ManageProductCard
                key={product._id}
                product={product}
                onClick={setDetailProduct}
                onEdit={handleOpenEdit}
                onDelete={setDeleteProductCandidate}
              />
            ))}
          </>
        ) : (
          <div className="text-center py-16">
            <PackageX className="mx-auto h-12 w-12 text-gray-300" />
            <h3 className="mt-3 text-sm font-semibold text-gray-900">No products found</h3>
            <p className="mt-1 text-sm text-gray-500 mb-4">
              Get started by creating a new product.
            </p>
            <Button variant="primary" onClick={handleOpenCreate}>
              <Plus className="w-4 h-4 mr-1" />
              Add Product
            </Button>
          </div>
        )}
      </div>

      {/* Pagination outside the table card */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalCount={totalCount}
        limit={PAGE_LIMIT}
      />

      {/* Detail Modal with Actions */}
      <ProductDetailModal
        product={detailProduct}
        isOpen={!!detailProduct}
        onClose={() => setDetailProduct(null)}
        footerActions={
          <>
             <Button 
                variant="ghost" 
                onClick={() => setDeleteProductCandidate(detailProduct)}
                className="text-red-600 hover:bg-red-50"
              >
                Delete
              </Button>
              <Button 
                variant="primary" 
                onClick={() => handleOpenEdit(detailProduct)}
              >
                Edit Product
              </Button>
          </>
        }
      />

      {/* Create/Edit Form Modal */}
      <ProductFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={formProduct}
        categories={categories}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteProductCandidate}
        onClose={() => setDeleteProductCandidate(null)}
        title="Confirm Deletion"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteProductCandidate(null)} disabled={isDeleting}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteConfirm} loading={isDeleting}>
              Delete Product
            </Button>
          </>
        }
      >
        <div className="py-2">
          <p className="text-gray-600">
            Are you sure you want to delete <strong>{deleteProductCandidate?.name}</strong>? 
            This action cannot be undone.
          </p>
        </div>
      </Modal>

    </div>
  );
};

export default ManagementPage;

import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import MultiSelectDropdown from '../ui/MultiSelectDropdown';
import { validateProduct, NAME_MAX, DESCRIPTION_MAX } from '../../utils/validators';

const ProductFormModal = ({ isOpen, onClose, onSubmit, initialData = null, categories = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: '',
    categories: []
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name || '',
          description: initialData.description || '',
          quantity: initialData.quantity !== undefined ? String(initialData.quantity) : '',
          categories: initialData.categories ? initialData.categories.map(c => c._id) : []
        });
      } else {
        setFormData({ name: '', description: '', quantity: '', categories: [] });
      }
      setErrors({});
      setServerError(null);
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
    if (serverError) setServerError(null);
  };

  const handleCategoriesChange = (selectedIds) => {
    setFormData(prev => ({ ...prev, categories: selectedIds }));
    if (errors.categories) {
      setErrors(prev => ({ ...prev, categories: null }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateProduct(formData);
    if (validationErrors) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      await onSubmit(formData, initialData?._id);
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        setServerError(error.response.data.message);
      } else {
        setServerError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const nameLen = formData.name.length;
  const descLen = formData.description.length;

  const counterColor = (len, max) => {
    const ratio = len / max;
    if (ratio >= 1) return 'text-red-600 font-semibold';
    if (ratio >= 0.9) return 'text-orange-500';
    return 'text-gray-400';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Product' : 'Add Product'}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} loading={isSubmitting}>
            {initialData ? 'Save Changes' : 'Create Product'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {serverError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {serverError}
          </div>
        )}

        {/* Name */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              Product Name *
            </label>
            <span className={`text-xs tabular-nums transition-colors ${counterColor(nameLen, NAME_MAX)}`}>
              {nameLen}/{NAME_MAX}
            </span>
          </div>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            maxLength={NAME_MAX}
            className={`w-full rounded-lg border ${
              errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
            } px-4 py-2 text-sm focus:outline-none focus:ring-2`}
            placeholder="e.g. Wireless Headphones"
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        {/* Description */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="description" className="text-sm font-medium text-gray-700">
              Description *
            </label>
            <span className={`text-xs tabular-nums transition-colors ${counterColor(descLen, DESCRIPTION_MAX)}`}>
              {descLen}/{DESCRIPTION_MAX}
            </span>
          </div>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            maxLength={DESCRIPTION_MAX}
            rows="4"
            className={`w-full rounded-lg border ${
              errors.description ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
            } px-4 py-2 text-sm focus:outline-none focus:ring-2 resize-none`}
            placeholder="Enter detailed description..."
          />
          {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
        </div>

        {/* Quantity */}
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Quantity *
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="0"
            className={`w-full rounded-lg border ${
              errors.quantity ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
            } px-4 py-2 text-sm focus:outline-none focus:ring-2`}
            placeholder="0"
          />
          {errors.quantity && <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>}
        </div>

        {/* Categories */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Categories *
          </label>
          <MultiSelectDropdown
            options={categories}
            selected={formData.categories}
            onChange={handleCategoriesChange}
            placeholder="Select categories"
          />
          {errors.categories && <p className="mt-1 text-sm text-red-600">{errors.categories}</p>}
        </div>
      </form>
    </Modal>
  );
};

export default ProductFormModal;

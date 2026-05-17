export const NAME_MAX = 100;
export const DESCRIPTION_MAX = 2000;

export const validateProduct = (data) => {
  const errors = {};

  if (!data.name || !data.name.trim()) {
    errors.name = 'Product name is required';
  } else if (data.name.trim().length > NAME_MAX) {
    errors.name = `Product name cannot exceed ${NAME_MAX} characters`;
  }

  if (!data.description || !data.description.trim()) {
    errors.description = 'Product description is required';
  } else if (data.description.trim().length > DESCRIPTION_MAX) {
    errors.description = `Description cannot exceed ${DESCRIPTION_MAX} characters`;
  }

  if (data.quantity === undefined || data.quantity === null || data.quantity === '') {
    errors.quantity = 'Quantity is required';
  } else if (!Number.isInteger(Number(data.quantity)) || Number(data.quantity) < 0) {
    errors.quantity = 'Quantity must be a non-negative integer';
  }

  if (!data.categories || !Array.isArray(data.categories) || data.categories.length === 0) {
    errors.categories = 'At least one category is required';
  }

  return Object.keys(errors).length > 0 ? errors : null;
};

import { indianProducts, CATEGORIES } from '../data/indianProducts';

const BASE_URL = 'https://fakestoreapi.com';

export const fetchProducts = async (limit = 20) => {
  // Return from local Indian products database
  return indianProducts.slice(0, limit);
};

export const fetchProductById = async (id) => {
  const product = indianProducts.find(p => p.id === parseInt(id));
  if (!product) throw new Error('Product not found');
  return product;
};

export const fetchCategories = async () => {
  // Return category IDs
  return CATEGORIES.map(cat => cat.id);
};

export const fetchProductsByCategory = async (category) => {
  if (category === 'all') {
    return indianProducts;
  }
  return indianProducts.filter(p => p.category === category);
};

export const fetchAllProducts = async () => {
  return indianProducts;
};

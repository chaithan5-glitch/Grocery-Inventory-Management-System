import api from "./api";

/**
 * Fetches products with optional search and category query parameters.
 */
export const getProducts = async ({ search = "", category = "" } = {}) => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (category && category !== "All") params.category = category;

  const response = await api.get("/api/products", { params });
  return response.data;
};

/**
 * Fetches a single product by ID.
 */
export const getProductById = async (id) => {
  const response = await api.get(`/api/products/${id}`);
  return response.data;
};

/**
 * Creates a new product (Admin only).
 */
export const createProduct = async (productData) => {
  const response = await api.post("/api/products", productData);
  return response.data;
};

/**
 * Updates an existing product by ID (Admin only).
 */
export const updateProduct = async (id, productData) => {
  const response = await api.put(`/api/products/${id}`, productData);
  return response.data;
};

/**
 * Deletes a product by ID (Admin only).
 */
export const deleteProduct = async (id) => {
  const response = await api.delete(`/api/products/${id}`);
  return response.data;
};

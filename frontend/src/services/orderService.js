import api from "./api";

/**
 * Places a new order for the logged-in customer.
 * @param {Array<{ productId: string, quantity: number }>} items
 */
export const placeOrder = async (items) => {
  const response = await api.post("/api/orders", { items });
  return response.data;
};

/**
 * Fetches orders belonging to the logged-in customer.
 */
export const getMyOrders = async () => {
  const response = await api.get("/api/orders/my");
  return response.data;
};

/**
 * Fetches all customer orders (Admin only).
 */
export const getAllOrders = async () => {
  const response = await api.get("/api/orders");
  return response.data;
};

import api from "./api";

/**
 * Registers a new user account.
 * @param {{ name: string, email: string, password: string, role: string }} userData
 */
export const registerUser = async (userData) => {
  const response = await api.post("/api/auth/register", userData);
  return response.data;
};

/**
 * Logs in a user and returns { token, user }.
 * @param {{ email: string, password: string }} credentials
 */
export const loginUser = async (credentials) => {
  const response = await api.post("/api/auth/login", credentials);
  return response.data;
};

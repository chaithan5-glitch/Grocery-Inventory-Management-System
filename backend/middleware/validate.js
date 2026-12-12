const mongoose = require("mongoose");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates POST /api/auth/register request body.
 */
const validateRegister = (req, res, next) => {
  const { name, email, password, role } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Name is required." });
  }

  if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({ message: "A valid email is required." });
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters long." });
  }

  if (role !== undefined && !["customer", "admin"].includes(role)) {
    return res
      .status(400)
      .json({ message: "Role must be either 'customer' or 'admin'." });
  }

  next();
};

/**
 * Validates POST /api/auth/login request body.
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({ message: "A valid email is required." });
  }

  if (!password || typeof password !== "string") {
    return res.status(400).json({ message: "Password is required." });
  }

  next();
};

/**
 * Validates POST /api/products and PUT /api/products/:id request bodies.
 */
const validateProduct = (req, res, next) => {
  const { name, price, stock, category } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Product name is required." });
  }

  if (category !== undefined && typeof category !== "string") {
    return res.status(400).json({ message: "Category must be a string." });
  }

  const parsedPrice = Number(price);
  if (price === undefined || price === null || price === "" || Number.isNaN(parsedPrice) || parsedPrice < 0) {
    return res
      .status(400)
      .json({ message: "Price must be a valid number >= 0." });
  }

  if (stock !== undefined) {
    const parsedStock = Number(stock);
    if (stock === null || stock === "" || Number.isNaN(parsedStock) || parsedStock < 0) {
      return res
        .status(400)
        .json({ message: "Stock must be a valid number >= 0." });
    }
  }

  next();
};

/**
 * Validates that req.params.id is a valid MongoDB ObjectId.
 */
const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid product ID." });
  }
  next();
};

/**
 * Validates POST /api/orders request body.
 * Requires a non-empty items array with valid productId and integer quantity >= 1.
 */
const validateOrder = (req, res, next) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res
      .status(400)
      .json({ message: "Order must contain at least one item." });
  }

  for (const item of items) {
    if (!item || !item.productId || !mongoose.Types.ObjectId.isValid(item.productId)) {
      return res
        .status(400)
        .json({ message: "Each item must have a valid productId." });
    }

    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      return res
        .status(400)
        .json({ message: "Each item quantity must be an integer >= 1." });
    }
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateProduct,
  validateObjectId,
  validateOrder,
};

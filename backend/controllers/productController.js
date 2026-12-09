const Product = require("../models/Product");

/**
 * Escapes special regex characters so user search input is treated as plain text.
 */
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * GET /api/products
 * Lists all products with optional ?search= (case-insensitive name) and ?category= filters.
 */
const getProducts = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.name = new RegExp(escapeRegex(search.trim()), "i");
    }

    if (category && category.trim() && category.trim().toLowerCase() !== "all") {
      filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, "i");
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/products/:id
 * Fetches a single product by MongoDB ID.
 */
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/products
 * Creates a new grocery product (Admin only).
 */
const createProduct = async (req, res, next) => {
  try {
    const { name, category, price, stock } = req.body;

    const product = await Product.create({
      name: name.trim(),
      category: category && category.trim() ? category.trim() : "General",
      price: Number(price),
      stock: stock !== undefined ? Number(stock) : 0,
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/products/:id
 * Updates an existing grocery product by ID (Admin only).
 */
const updateProduct = async (req, res, next) => {
  try {
    const { name, category, price, stock } = req.body;

    const updateData = {
      name: name.trim(),
      category: category && category.trim() ? category.trim() : "General",
      price: Number(price),
    };

    if (stock !== undefined) {
      updateData.stock = Number(stock);
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/products/:id
 * Deletes a grocery product by ID (Admin only).
 */
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }
    res.status(200).json({ message: "Product deleted successfully." });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

const express = require("express");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const { validateProduct, validateObjectId } = require("../middleware/validate");

const router = express.Router();

// Logged-in users (customer or admin) can view products
router.get("/", auth, getProducts);
router.get("/:id", auth, validateObjectId, getProductById);

// Admin-only routes for managing products
router.post("/", auth, authorize("admin"), validateProduct, createProduct);
router.put(
  "/:id",
  auth,
  authorize("admin"),
  validateObjectId,
  validateProduct,
  updateProduct
);
router.delete("/:id", auth, authorize("admin"), validateObjectId, deleteProduct);

module.exports = router;

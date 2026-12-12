const express = require("express");
const {
  placeOrder,
  getMyOrders,
  getAllOrders,
} = require("../controllers/orderController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const { validateOrder } = require("../middleware/validate");

const router = express.Router();

// Customer routes
router.post("/", auth, authorize("customer"), validateOrder, placeOrder);
router.get("/my", auth, authorize("customer"), getMyOrders);

// Admin route
router.get("/", auth, authorize("admin"), getAllOrders);

module.exports = router;

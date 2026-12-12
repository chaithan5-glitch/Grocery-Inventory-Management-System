const Order = require("../models/Order");
const Product = require("../models/Product");

/**
 * POST /api/orders
 * Places a new order for the logged-in customer.
 * Atomically decrements stock per item and rolls back if any item lacks stock.
 */
const placeOrder = async (req, res, next) => {
  const decremented = [];

  const rollbackStock = async () => {
    for (const dec of decremented) {
      await Product.findByIdAndUpdate(dec.productId, {
        $inc: { stock: dec.quantity },
      });
    }
  };

  try {
    const { items } = req.body;
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      // Atomically decrement stock only if sufficient stock is available
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: item.productId, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { new: true }
      );

      if (!updatedProduct) {
        // Restore any products already decremented in this request
        await rollbackStock();

        const existingProduct = await Product.findById(item.productId);
        if (!existingProduct) {
          return res.status(404).json({ message: "Product not found." });
        }

        return res.status(400).json({
          message: `Insufficient stock for ${existingProduct.name}`,
        });
      }

      decremented.push({
        productId: updatedProduct._id,
        quantity: item.quantity,
      });

      // Always take name and price from the database, never from the client
      orderItems.push({
        product: updatedProduct._id,
        name: updatedProduct.name,
        price: updatedProduct.price,
        quantity: item.quantity,
      });

      total += updatedProduct.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    await rollbackStock();
    next(err);
  }
};

/**
 * GET /api/orders/my
 * Returns the logged-in customer's orders, newest first.
 */
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/orders
 * Returns all orders with user name and email populated (Admin only).
 */
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
};

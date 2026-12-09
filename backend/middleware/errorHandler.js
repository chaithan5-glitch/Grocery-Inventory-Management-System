/**
 * Global Error Handler Middleware
 * Must be registered LAST in server.js.
 * Formats all errors as JSON { message }.
 */
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // MongoDB duplicate key error (e.g., duplicate email on registration)
  if (err.code === 11000) {
    return res.status(409).json({
      message: "An account with this email already exists.",
    });
  }

  // Mongoose schema validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      message: messages.join(", "),
    });
  }

  // Mongoose invalid ObjectId cast error
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format.",
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || "Internal server error.",
  });
};

module.exports = errorHandler;

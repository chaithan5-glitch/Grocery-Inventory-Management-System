const jwt = require("jsonwebtoken");

/**
 * Authentication Middleware
 * Verifies the JWT sent in the "Authorization: Bearer <token>" header.
 * Attaches { id, role } to req.user on success, or returns 401 on failure.
 */
const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check that the Authorization header exists and starts with "Bearer "
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access denied. Invalid token format." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = auth;

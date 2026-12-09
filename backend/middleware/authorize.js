/**
 * Role-Based Authorization Middleware
 * Restricts route access to users whose req.user.role is in the allowed roles list.
 * Must be used AFTER the `auth` middleware.
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden. You do not have permission to perform this action.",
      });
    }
    next();
  };
};

module.exports = authorize;

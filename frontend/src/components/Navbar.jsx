import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

/**
 * Top navigation bar showing app title, role-based links,
 * logged-in user details, and a logout button.
 */
const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          Grocery Inventory
        </Link>

        <nav className="navbar-links">
          {user ? (
            <>
              <Link to="/products" className="nav-link">
                Products
              </Link>
              {!isAdmin && (
                <>
                  <Link to="/cart" className="nav-link">
                    Cart <span className="cart-badge">{totalItems}</span>
                  </Link>
                  <Link to="/orders" className="nav-link">
                    My Orders
                  </Link>
                </>
              )}
              {isAdmin && (
                <Link to="/admin" className="nav-link">
                  Admin Dashboard
                </Link>
              )}
              <span className="nav-user">
                {user.name} <span className="role-pill">{user.role}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-outline btn-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

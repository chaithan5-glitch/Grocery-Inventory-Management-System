import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

/**
 * Displays a single grocery product in the customer catalog grid.
 * Shows "Out of stock" when stock === 0 and "Low stock" when stock <= 5.
 */
const ProductCard = ({ product, onAdded }) => {
  const { name, category, price, stock } = product;
  const { user, isAdmin } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }

    addToCart(product, 1);
    if (onAdded) {
      onAdded(product.name);
    }
  };

  const getStockBadge = () => {
    if (stock === 0) {
      return <span className="badge badge-danger">Out of stock</span>;
    }
    if (stock <= 5) {
      return <span className="badge badge-warning">Low stock</span>;
    }
    return <span className="badge badge-success">In stock</span>;
  };

  return (
    <div className="product-card">
      <div className="product-card-header">
        <span className="product-category">{category || "General"}</span>
        {getStockBadge()}
      </div>

      <h3 className="product-name">{name}</h3>

      <div className="product-meta">
        <div className="product-price">Rs. {Number(price).toFixed(2)}</div>
        <div className="product-stock">Stock: {stock}</div>
      </div>

      {!isAdmin && (
        <button
          type="button"
          className="btn btn-primary btn-sm btn-block"
          disabled={stock === 0}
          onClick={handleAddToCart}
        >
          {stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      )}
    </div>
  );
};

export default ProductCard;

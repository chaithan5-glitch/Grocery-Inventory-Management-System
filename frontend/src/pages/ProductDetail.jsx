import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import Message from "../components/Message";

/**
 * Public product detail page (/products/:id).
 * Displays full product info, stock badge, timestamps, and an admin-only Edit link.
 */
const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [addedMsg, setAddedMsg] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setNotFound(false);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        const status = err.response?.status;
        if (status === 404 || status === 400) {
          setNotFound(true);
        } else {
          setError(err.response?.data?.message || "Failed to load product.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const getStockBadge = (stock) => {
    if (stock === 0) {
      return <span className="badge badge-danger">Out of stock</span>;
    }
    if (stock <= 5) {
      return <span className="badge badge-warning">Low stock</span>;
    }
    return <span className="badge badge-success">In stock</span>;
  };

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    addToCart(product, 1);
    setAddedMsg(`Added "${product.name}" to cart.`);
  };

  return (
    <div className="page">
      <div className="detail-top-bar">
        <Link to="/products" className="btn btn-outline">
          ← Back to products
        </Link>
        {isAdmin && product && (
          <Link to="/admin" className="btn btn-primary">
            Edit
          </Link>
        )}
      </div>

      <Message type="success" text={addedMsg} />

      {loading ? (
        <Loader text="Loading product details..." />
      ) : notFound ? (
        <div className="empty-state card">
          <h2>Product not found</h2>
          <p className="subtitle">
            The product you are looking for does not exist or the ID is invalid.
          </p>
        </div>
      ) : error ? (
        <Message type="error" text={error} />
      ) : product ? (
        <div className="card detail-card">
          <div className="detail-header">
            <div>
              <span className="product-category">
                {product.category || "General"}
              </span>
              <h1 className="detail-title">{product.name}</h1>
            </div>
            {getStockBadge(product.stock)}
          </div>

          <div className="detail-info-grid">
            <div className="detail-info-item">
              <span className="detail-label">Price</span>
              <span className="detail-price">
                Rs. {Number(product.price).toFixed(2)}
              </span>
            </div>

            <div className="detail-info-item">
              <span className="detail-label">Stock Quantity</span>
              <span className="detail-value">{product.stock}</span>
            </div>
          </div>

          {!isAdmin && (
            <div className="detail-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={product.stock === 0}
                onClick={handleAddToCart}
              >
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default ProductDetail;

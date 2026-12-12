import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";
import Loader from "../components/Loader";
import Message from "../components/Message";

/**
 * Customer shopping cart and checkout page (/cart).
 */
const Cart = () => {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async () => {
    try {
      setLoading(true);
      setError("");

      const orderItems = items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));

      await placeOrder(orderItems);
      clearCart();
      navigate("/orders", {
        state: { success: "Order placed successfully!" },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Shopping Cart ({totalItems})</h1>
        <p className="subtitle">Review your items and checkout</p>
      </div>

      <Message type="error" text={error} />
      {loading && <Loader text="Placing your order..." />}

      {items.length === 0 ? (
        <div className="empty-state card">
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: "1rem" }}>
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="card table-card">
          <div className="table-responsive">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.productId}>
                    <td>
                      <Link to={`/products/${item.productId}`} className="nav-link">
                        {item.name}
                      </Link>
                    </td>
                    <td>Rs. {Number(item.price).toFixed(2)}</td>
                    <td>
                      <div className="qty-controls">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={item.quantity <= 1 || loading}
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                        >
                          -
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={item.quantity >= item.stock || loading}
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>Rs. {(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        disabled={loading}
                        onClick={() => removeFromCart(item.productId)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-summary">
            <div className="cart-total">
              Total: <span>Rs. {totalPrice.toFixed(2)}</span>
            </div>
            <div className="cart-actions">
              <button
                type="button"
                className="btn btn-outline"
                disabled={loading}
                onClick={clearCart}
              >
                Clear Cart
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={loading}
                onClick={handleCheckout}
              >
                {loading ? "Processing..." : "Buy Now / Checkout"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

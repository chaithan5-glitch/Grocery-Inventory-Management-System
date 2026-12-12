import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getMyOrders } from "../services/orderService";
import Loader from "../components/Loader";
import Message from "../components/Message";

/**
 * Customer order history page (/orders).
 */
const MyOrders = () => {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success] = useState(location.state?.success || "");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>My Orders</h1>
        <p className="subtitle">View your past and recent grocery orders</p>
      </div>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      {loading ? (
        <Loader text="Loading your orders..." />
      ) : orders.length === 0 ? (
        <div className="empty-state card">
          <p>You haven&apos;t placed any orders yet.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: "1rem" }}>
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="card order-card">
              <div className="order-header">
                <div>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <span className="badge badge-success">{order.status}</span>
              </div>

              <ul className="order-items-list">
                {order.items.map((item, idx) => (
                  <li key={`${order._id}-${idx}`} className="order-item-row">
                    <span>
                      {item.name} &times; {item.quantity}
                    </span>
                    <span>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>

              <div className="order-footer">
                <strong>Total: Rs. {Number(order.total).toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;

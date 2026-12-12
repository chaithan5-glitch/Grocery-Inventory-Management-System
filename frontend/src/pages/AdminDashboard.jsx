import { useCallback, useEffect, useState } from "react";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../services/productService";
import { getAllOrders } from "../services/orderService";
import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import Message from "../components/Message";

/**
 * Admin Dashboard for full CRUD management of grocery products.
 */
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const fetchOrders = useCallback(async () => {
    try {
      setOrdersLoading(true);
      setError("");
      const data = await getAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders.");
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "orders") {
      fetchOrders();
    }
  }, [activeTab, fetchOrders]);

  const handleFormSubmit = async (formData) => {
    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      if (editingProduct) {
        await updateProduct(editingProduct._id, formData);
        setSuccess(`Product "${formData.name}" updated successfully.`);
        setEditingProduct(null);
      } else {
        await createProduct(formData);
        setSuccess(`Product "${formData.name}" added successfully.`);
      }

      await fetchProducts();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );
    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");
      await deleteProduct(product._id);
      setSuccess(`Product "${product.name}" deleted successfully.`);

      // If deleting the item currently being edited, reset the form
      if (editingProduct?._id === product._id) {
        setEditingProduct(null);
      }

      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product.");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p className="subtitle">Add, update, and remove grocery inventory</p>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={`btn ${activeTab === "products" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setActiveTab("products")}
        >
          Products
        </button>
        <button
          type="button"
          className={`btn ${activeTab === "orders" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setActiveTab("orders")}
        >
          Orders
        </button>
      </div>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      {activeTab === "orders" ? (
        <div className="card table-card">
          <h2>Customer Orders ({orders.length})</h2>

          {ordersLoading ? (
            <Loader text="Loading orders..." />
          ) : orders.length === 0 ? (
            <div className="empty-state">
              <p>No customer orders placed yet.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="product-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total (Rs.)</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td>
                        <div>{order.user?.name || "Unknown"}</div>
                        {order.user?.email && (
                          <div className="subtitle" style={{ fontSize: "0.8rem" }}>
                            {order.user.email}
                          </div>
                        )}
                      </td>
                      <td>
                        {order.items
                          .map((i) => `${i.name} x ${i.quantity}`)
                          .join(", ")}
                      </td>
                      <td>Rs. {Number(order.total).toFixed(2)}</td>
                      <td>
                        <span className="badge badge-success">{order.status}</span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <>

      <ProductForm
        initialData={editingProduct}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingProduct(null)}
        submitting={submitting}
      />

      <div className="card table-card">
        <h2>Inventory List ({products.length})</h2>

        {loading ? (
          <Loader text="Loading inventory..." />
        ) : products.length === 0 ? (
          <div className="empty-state">
            <p>No products in inventory yet. Add one above!</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price (Rs.)</th>
                  <th>Stock</th>
                  <th>Created</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>{product.name}</td>
                    <td>{product.category || "General"}</td>
                    <td>Rs. {Number(product.price).toFixed(2)}</td>
                    <td>
                      {product.stock === 0 ? (
                        <span className="badge badge-danger">Out of stock (0)</span>
                      ) : product.stock <= 5 ? (
                        <span className="badge badge-warning">
                          Low ({product.stock})
                        </span>
                      ) : (
                        product.stock
                      )}
                    </td>
                    <td>
                      {product.createdAt
                        ? new Date(product.createdAt).toLocaleString()
                        : "-"}
                    </td>
                    <td>
                      {product.updatedAt
                        ? new Date(product.updatedAt).toLocaleString()
                        : "-"}
                    </td>
                    <td className="table-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setEditingProduct(product);
                          setSuccess("");
                          setError("");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(product)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;

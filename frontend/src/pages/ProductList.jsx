import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Message from "../components/Message";

/**
 * Customer product catalog view.
 * Supports debounced search by name and category filtering via the backend API.
 */
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedMsg, setAddedMsg] = useState("");

  useEffect(() => {
    // Debounce API calls by 300ms while typing in search
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProducts({ search, category });
        setProducts(data);

        // Populate category dropdown from unfiltered results
        if (!search.trim() && category === "All") {
          const uniqueCategories = Array.from(
            new Set(data.map((p) => p.category || "General"))
          ).sort();
          setCategories(["All", ...uniqueCategories]);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load products.");
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Grocery Products</h1>
        <p className="subtitle">Browse available items, prices, and live stock</p>
      </div>

      <div className="filters-bar card">
        <div className="form-group filter-search">
          <label htmlFor="search-input">Search Products</label>
          <input
            id="search-input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name..."
          />
        </div>

        <div className="form-group filter-category">
          <label htmlFor="category-select">Category</label>
          <select
            id="category-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Message type="success" text={addedMsg} />
      <Message type="error" text={error} />

      {loading ? (
        <Loader text="Loading products..." />
      ) : products.length === 0 ? (
        <div className="empty-state card">
          <p>No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <Link
              key={product._id}
              to={`/products/${product._id}`}
              className="product-card-link"
            >
              <ProductCard
                product={product}
                onAdded={(name) => setAddedMsg(`Added "${name}" to cart.`)}
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;

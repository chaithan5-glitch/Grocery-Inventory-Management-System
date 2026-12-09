/**
 * Displays a single grocery product in the customer catalog grid.
 * Shows "Out of stock" when stock === 0 and "Low stock" when stock <= 5.
 */
const ProductCard = ({ product }) => {
  const { name, category, price, stock } = product;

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
    </div>
  );
};

export default ProductCard;

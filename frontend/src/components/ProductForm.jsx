import { useEffect, useState } from "react";
import Message from "./Message";

const INITIAL_FORM = {
  name: "",
  category: "General",
  price: "",
  stock: "0",
};

/**
 * Reusable form for adding a new product or editing an existing product.
 */
const ProductForm = ({ initialData, onSubmit, onCancel, submitting }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name ?? "",
        category: initialData.category ?? "General",
        price: String(initialData.price ?? ""),
        stock: String(initialData.stock ?? "0"),
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setValidationError("");
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    const trimmedName = formData.name.trim();
    const trimmedCategory = formData.category.trim() || "General";
    const parsedPrice = Number(formData.price);
    const parsedStock = Number(formData.stock);

    if (!trimmedName) {
      setValidationError("Product name is required.");
      return;
    }

    if (formData.price === "" || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setValidationError("Price must be a valid number >= 0.");
      return;
    }

    if (formData.stock === "" || Number.isNaN(parsedStock) || parsedStock < 0) {
      setValidationError("Stock must be a valid number >= 0.");
      return;
    }

    const succeeded = await onSubmit({
      name: trimmedName,
      category: trimmedCategory,
      price: parsedPrice,
      stock: parsedStock,
    });

    // Clear the form after a successful add (not when editing)
    if (succeeded && !initialData) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <form className="card product-form" onSubmit={handleSubmit} noValidate>
      <h2>{initialData ? "Edit Product" : "Add Product"}</h2>

      <Message type="error" text={validationError} />

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="product-name">Product Name *</label>
          <input
            id="product-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Fresh Red Apples"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="product-category">Category</label>
          <input
            id="product-category"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Fruits, Dairy, Bakery"
          />
        </div>

        <div className="form-group">
          <label htmlFor="product-price">Price (Rs.) *</label>
          <input
            id="product-price"
            type="number"
            name="price"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="product-stock">Stock Quantity *</label>
          <input
            id="product-stock"
            type="number"
            name="stock"
            min="0"
            step="1"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? "Saving..."
            : initialData
            ? "Update Product"
            : "Add Product"}
        </button>

        {initialData && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProductForm;

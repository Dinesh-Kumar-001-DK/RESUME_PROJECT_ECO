import { useState } from "react";
import { formatPrice } from "../helpers";

// Returns a friendly emoji for each product category.
function getCategoryIcon(category) {
  if (category === "Electronics") return "🎧";
  if (category === "Fashion") return "👕";
  if (category === "Home") return "🛋️";
  if (category === "Books") return "📚";
  if (category === "Fitness") return "🏋️";
  return "🛍️";
}

// Displays one product with its price, stock, and add-to-cart button.
function ProductCard({ product, onAddToCart }) {
  const [adding, setAdding] = useState(false);
  const inStock = product.stockQuantity > 0;

  // Disables the button while the add-to-cart request is running.
  async function handleAddClick() {
    setAdding(true);
    await onAddToCart(product);
    setAdding(false);
  }

  return (
    <article className="product-card h-100">
      <div className="product-art">
        <span className="product-category">{product.category}</span>
        <span className="product-emoji">{getCategoryIcon(product.category)}</span>
      </div>
      <div className="product-body">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h3>{product.name}</h3>
          <span className={inStock ? "stock-pill in-stock" : "stock-pill out-stock"}>
            {inStock ? product.stockQuantity + " left" : "Sold out"}
          </span>
        </div>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <strong>{formatPrice(product.price)}</strong>
          <button
            className="btn btn-brand btn-sm"
            onClick={handleAddClick}
            disabled={!inStock || adding}
          >
            {adding ? "Adding..." : inStock ? "Add to cart" : "Sold out"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

import { useEffect, useState } from "react";
import api from "../api";
import { getErrorMessage } from "../helpers";
import ProductCard from "./ProductCard";

// Shows the shop header, search box, category filters, and product cards.
function ProductList({ onCartChanged, onNavigate }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Loads all products and categories once when the page opens.
  useEffect(() => {
    loadProducts("", "");
    loadCategories();
  }, []);

  // Gets products from the API using the current search text and category.
  async function loadProducts(searchText, category) {
    setLoading(true);
    setError("");
    try {
      let url = "/products?keyword=" + encodeURIComponent(searchText);
      if (category) {
        url = url + "&category=" + encodeURIComponent(category);
      }
      const response = await api.get(url);
      setProducts(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load products."));
    } finally {
      setLoading(false);
    }
  }

  // Gets the category names for the filter buttons.
  async function loadCategories() {
    try {
      const response = await api.get("/categories");
      setCategories(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load categories."));
    }
  }

  // Searches with the text typed in the search box.
  function handleSearch(event) {
    event.preventDefault();
    setMessage("");
    loadProducts(keyword, selectedCategory);
  }

  // Filters products by category and keeps the current search text.
  function handleCategoryClick(category) {
    setSelectedCategory(category);
    setMessage("");
    loadProducts(keyword, category);
  }

  // Clears the search box and category filter.
  function handleClearFilters() {
    setKeyword("");
    setSelectedCategory("");
    setMessage("");
    loadProducts("", "");
  }

  // Adds one product to the session cart through the backend.
  async function handleAddToCart(product) {
    setMessage("");
    setError("");
    try {
      await api.post("/cart/items", { productId: product.id, quantity: 1 });
      onCartChanged();
      setMessage(product.name + " was added to your cart.");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not add this product."));
    }
  }

  return (
    <>
      <section className="store-hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="eyebrow">MINI E-COMMERCE PROJECT</span>
              <h1>Useful things.<br />Honest prices.</h1>
              <p>
                A small store built with React, Spring Boot and MySQL.
                Browse products, add them to a session cart, and place an order.
              </p>
              <div className="hero-points">
                <span>✓ Simple checkout</span>
                <span>✓ Real order history</span>
                <span>✓ Secure passwords</span>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="hero-panel">
                <div className="hero-panel-icon">🛍️</div>
                <h2>Your everyday cart</h2>
                <p>
                  Cart items stay with your session. Log in only when you are
                  ready to place the order.
                </p>
                <button className="btn btn-brand" onClick={() => onNavigate("cart")}>
                  View my cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container shop-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE CATALOG</span>
            <h2>Find something good</h2>
          </div>
          <p>{products.length} product{products.length === 1 ? "" : "s"} shown</p>
        </div>

        <form className="row g-2 search-row" onSubmit={handleSearch}>
          <div className="col-md">
            <label className="visually-hidden" htmlFor="product-search">Search products</label>
            <input
              id="product-search"
              type="text"
              className="form-control form-control-lg"
              placeholder="Search by name or description..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
          </div>
          <div className="col-md-auto d-flex gap-2">
            <button type="submit" className="btn btn-brand btn-lg">Search</button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-lg"
              onClick={handleClearFilters}
            >
              Clear
            </button>
          </div>
        </form>

        <div className="category-row">
          <button
            className={selectedCategory === "" ? "category-chip active" : "category-chip"}
            onClick={() => handleCategoryClick("")}
          >
            All products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "category-chip active" : "category-chip"}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {error && <div className="alert alert-danger mt-4">{error}</div>}
        {message && <div className="alert alert-success mt-4">{message}</div>}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-panel">
            <div className="empty-icon">🔎</div>
            <h3>No products found</h3>
            <p>Try another keyword or show all products.</p>
            <button className="btn btn-brand" onClick={handleClearFilters}>
              Show all products
            </button>
          </div>
        ) : (
          <div className="row g-4 mt-1">
            {products.map((product) => (
              <div className="col-sm-6 col-lg-4" key={product.id}>
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default ProductList;

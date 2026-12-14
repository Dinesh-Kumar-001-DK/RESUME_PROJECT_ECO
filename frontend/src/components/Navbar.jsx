import React from "react";

// Shows the brand, page links, cart count, and login status.
function Navbar({ page, user, cartCount, onNavigate, onLogout }) {
  return (
    <nav className="navbar app-navbar">
      <div className="container py-2">
        <button className="brand-button" onClick={() => onNavigate("products")}>
          <span className="brand-mark">S</span>
          <span>
            ShopNest
            <small>everyday finds</small>
          </span>
        </button>

        <div className="nav-actions">
          <button
            className={page === "products" ? "nav-link-button active" : "nav-link-button"}
            onClick={() => onNavigate("products")}
          >
            Products
          </button>

          <button
            className={page === "cart" ? "nav-link-button active" : "nav-link-button"}
            onClick={() => onNavigate("cart")}
          >
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          {user && (
            <button
              className={page === "orders" ? "nav-link-button active" : "nav-link-button"}
              onClick={() => onNavigate("orders")}
            >
              My Orders
            </button>
          )}

          {user ? (
            <div className="user-area">
              <span className="user-name">Hi, {user.name.split(" ")[0]}</span>
              <button className="btn btn-sm btn-outline-light" onClick={onLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="user-area">
              <button className="nav-link-button" onClick={() => onNavigate("login")}>
                Login
              </button>
              <button
                className="btn btn-sm btn-light"
                onClick={() => onNavigate("register")}
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

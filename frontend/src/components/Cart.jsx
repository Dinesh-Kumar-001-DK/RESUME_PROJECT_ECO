import { useEffect, useState } from "react";
import api from "../api";
import { formatPrice, getErrorMessage } from "../helpers";

// Shows session cart items and the checkout form.
function Cart({ user, onCartChanged, onNavigate, onCheckoutSuccess }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [workingProductId, setWorkingProductId] = useState(null);
  const [shippingAddress, setShippingAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  // Loads the cart from the session when the page opens.
  useEffect(() => {
    loadCart();
  }, []);

  // Gets the latest cart items and keeps the navbar count in sync.
  async function loadCart() {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/cart");
      setItems(response.data);
      onCartChanged();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load your cart."));
    } finally {
      setLoading(false);
    }
  }

  // Calculates the total price of all cart items.
  function calculateTotal() {
    let total = 0;
    for (let index = 0; index < items.length; index++) {
      total = total + Number(items[index].subtotal);
    }
    return total;
  }

  // Changes one item's quantity by the given amount.
  async function changeQuantity(item, amount) {
    const newQuantity = item.quantity + amount;
    if (newQuantity < 1 || newQuantity > item.stockQuantity) {
      return;
    }

    setError("");
    setWorkingProductId(item.productId);
    try {
      const response = await api.put("/cart/items/" + item.productId, {
        quantity: newQuantity
      });
      setItems(response.data);
      onCartChanged();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not update the quantity."));
    } finally {
      setWorkingProductId(null);
    }
  }

  // Removes one item from the cart.
  async function handleRemove(item) {
    setError("");
    setWorkingProductId(item.productId);
    try {
      const response = await api.delete("/cart/items/" + item.productId);
      setItems(response.data);
      onCartChanged();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not remove the item."));
    } finally {
      setWorkingProductId(null);
    }
  }

  // Validates the delivery form and places the order.
  async function handleCheckout(event) {
    event.preventDefault();
    setError("");

    if (shippingAddress.trim().length < 10) {
      setError("Please enter a complete delivery address.");
      return;
    }
    if (phone.replace(/[^0-9]/g, "").length < 10) {
      setError("Please enter a valid phone number with at least 10 digits.");
      return;
    }

    setPlacingOrder(true);
    try {
      await api.post("/orders", { shippingAddress, phone });
      setItems([]);
      onCartChanged();
      onCheckoutSuccess();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not place the order."));
    } finally {
      setPlacingOrder(false);
    }
  }

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container page-section">
        <div className="empty-panel">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add something useful and it will appear here.</p>
          <button className="btn btn-brand" onClick={() => onNavigate("products")}>
            Browse products
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR SESSION CART</span>
          <h1>Shopping cart</h1>
        </div>
        <button className="btn btn-outline-secondary" onClick={() => onNavigate("products")}>
          Continue shopping
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4 mt-1">
        <div className="col-lg-7">
          <div className="cart-list">
            {items.map((item) => (
              <article className="cart-item" key={item.productId}>
                <div className="cart-icon">🛍️</div>
                <div className="cart-item-info">
                  <h3>{item.productName}</h3>
                  <p>{formatPrice(item.price)} each</p>
                  <button
                    className="remove-button"
                    onClick={() => handleRemove(item)}
                    disabled={workingProductId === item.productId}
                  >
                    Remove
                  </button>
                </div>
                <div className="quantity-box">
                  <button
                    onClick={() => changeQuantity(item, -1)}
                    disabled={item.quantity <= 1 || workingProductId === item.productId}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => changeQuantity(item, 1)}
                    disabled={
                      item.quantity >= item.stockQuantity ||
                      workingProductId === item.productId
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <strong className="cart-subtotal">{formatPrice(item.subtotal)}</strong>
              </article>
            ))}
          </div>
        </div>

        <div className="col-lg-5">
          <aside className="checkout-panel">
            <span className="eyebrow">CHECKOUT</span>
            <h2>Order summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(calculateTotal())}</strong>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span className="text-success">Free</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(calculateTotal())}</strong>
            </div>

            {user ? (
              <form onSubmit={handleCheckout} noValidate>
                <p className="signed-in-text">
                  Ordering as <strong>{user.name}</strong> ({user.email})
                </p>
                <div className="mb-3">
                  <label className="form-label" htmlFor="shipping-address">
                    Delivery address
                  </label>
                  <textarea
                    id="shipping-address"
                    className="form-control"
                    rows="3"
                    placeholder="House number, street, city, state and PIN code"
                    value={shippingAddress}
                    onChange={(event) => setShippingAddress(event.target.value)}
                  ></textarea>
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="phone">Phone number</label>
                  <input
                    id="phone"
                    type="tel"
                    className="form-control"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-brand w-100 btn-lg" disabled={placingOrder}>
                  {placingOrder ? "Placing order..." : "Place order"}
                </button>
              </form>
            ) : (
              <div className="login-prompt">
                <p>Please log in before placing your order.</p>
                <button className="btn btn-brand w-100" onClick={() => onNavigate("login")}>
                  Login to checkout
                </button>
                <button
                  className="btn btn-link w-100"
                  onClick={() => onNavigate("register")}
                >
                  Create a new account
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Cart;

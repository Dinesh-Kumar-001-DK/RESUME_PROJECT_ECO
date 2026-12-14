import { useEffect, useState } from "react";
import api from "../api";
import { formatDate, formatPrice, getErrorMessage } from "../helpers";

// Shows the logged-in user's orders and the items in each order.
function Orders({ user, onNavigate }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Loads order history when the page opens or the user changes.
  useEffect(() => {
    if (user) {
      loadOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  // Gets all orders for the logged-in user from the backend.
  async function loadOrders() {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/orders");
      setOrders(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load your orders."));
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <section className="container page-section">
        <div className="empty-panel">
          <div className="empty-icon">🔐</div>
          <h2>Login to see your orders</h2>
          <p>Your order history is private to your account.</p>
          <button className="btn btn-brand" onClick={() => onNavigate("login")}>
            Go to login
          </button>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  }

  return (
    <section className="container page-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">ORDER HISTORY</span>
          <h1>My orders</h1>
        </div>
        <button className="btn btn-outline-secondary" onClick={() => onNavigate("products")}>
          Shop again
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {orders.length === 0 ? (
        <div className="empty-panel">
          <div className="empty-icon">📦</div>
          <h2>No orders yet</h2>
          <p>When you place an order, it will show up here with its status.</p>
          <button className="btn btn-brand" onClick={() => onNavigate("products")}>
            Start shopping
          </button>
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <span className="order-label">ORDER #{order.id}</span>
                  <h3>{formatDate(order.orderDate)}</h3>
                </div>
                <span className="status-badge">{order.status}</span>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item-row" key={item.id}>
                    <div>
                      <strong>{item.product.name}</strong>
                      <span>
                        {formatPrice(item.unitPrice)} × {item.quantity}
                      </span>
                    </div>
                    <strong>{formatPrice(item.subtotal)}</strong>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <p>
                  <strong>Delivery:</strong> {order.shippingAddress}
                  <br />
                  <strong>Phone:</strong> {order.phone}
                </p>
                <div>
                  <span>Order total</span>
                  <strong>{formatPrice(order.totalAmount)}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;

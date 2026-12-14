import { useEffect, useState } from "react";
import api from "./api";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Login from "./components/Login";
import Register from "./components/Register";
import Cart from "./components/Cart";
import Orders from "./components/Orders";

function App() {
  const [page, setPage] = useState("products");
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [checkingLogin, setCheckingLogin] = useState(true);

  // Checks the session and loads the cart badge when the app opens.
  useEffect(() => {
    checkLogin();
  }, []);

  // Asks the backend whether a user is already logged in.
  async function checkLogin() {
    try {
      const response = await api.get("/auth/me");
      if (response.data) {
        setUser(response.data);
        await refreshCartCount();
      }
    } catch (error) {
      setUser(null);
    } finally {
      setCheckingLogin(false);
    }
  }

  // Loads the cart and updates the number shown in the navbar.
  async function refreshCartCount() {
    try {
      const response = await api.get("/cart");
      let count = 0;
      for (let index = 0; index < response.data.length; index++) {
        count = count + response.data[index].quantity;
      }
      setCartCount(count);
    } catch (error) {
      setCartCount(0);
    }
  }

  // Changes the visible page and scrolls back to the top.
  function goToPage(nextPage) {
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  // Saves the user after login and loads their cart count.
  function handleLogin(userData) {
    setUser(userData);
    refreshCartCount();
    goToPage("products");
  }

  // Calls the logout API and clears local login state.
  async function handleLogout() {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      // The local state is still cleared so the user is not stuck.
    }
    setUser(null);
    setCartCount(0);
    goToPage("products");
  }

  // Shows a small loading screen until the login check finishes.
  if (checkingLogin) {
    return (
      <div className="page-loading">
        <div className="spinner-border text-success" role="status"></div>
        <p className="mt-3">Opening the shop...</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Navbar
        page={page}
        user={user}
        cartCount={cartCount}
        onNavigate={goToPage}
        onLogout={handleLogout}
      />

      <main>
        {page === "products" && (
          <ProductList
            onCartChanged={refreshCartCount}
            onNavigate={goToPage}
          />
        )}
        {page === "login" && (
          <Login onLogin={handleLogin} onNavigate={goToPage} />
        )}
        {page === "register" && <Register onNavigate={goToPage} />}
        {page === "cart" && (
          <Cart
            user={user}
            onCartChanged={refreshCartCount}
            onNavigate={goToPage}
            onCheckoutSuccess={() => goToPage("orders")}
          />
        )}
        {page === "orders" && (
          <Orders user={user} onNavigate={goToPage} />
        )}
      </main>

      <footer className="app-footer">
        <div className="container d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>ShopNest is a student learning project.</span>
          <span>Built with React, Spring Boot and MySQL.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

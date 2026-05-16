import { useEffect, useState } from "react";
import axios from "axios";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user?.customer_id) {
      fetchCartCount();
    }
  }, []);

  const fetchCartCount = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/cart/${user.customer_id}`
      );

      const totalItems = res.data.length;

      setCartCount(totalItems);
    } catch (err) {
      console.log("Cart fetch error:", err);
    }
  };

  return (
    <nav style={styles.nav}>

      {/* LEFT - BRAND */}
      <div style={styles.logo}>
        🛍️ ShopSphere
      </div>

      {/* CENTER - SEARCH */}
      <div style={styles.searchBox}>
        <input
          placeholder="Search products..."
          style={styles.searchInput}
        />
      </div>

      {/* CENTER LINKS */}
      <div style={styles.links}>
      <a href="/home" style={styles.link}>Home</a>
      <a href="/cart" style={styles.link}>
        Cart
        {cartCount > 0 && (
          <span style={styles.badge}>{cartCount}</span>
        )}
      </a>
      <a href="/orders" style={styles.link}>Orders</a>
    </div>

      {/* RIGHT - AUTH / USER */}
      <div style={styles.auth}>

        {user ? (
          <>
            <a href="/profile" style={styles.user}>
              👤 {user.name || "User"}
            </a>

            <button
              style={styles.logout}
              onClick={() => {
                localStorage.removeItem("user");
                window.location.href = "/login";
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/" style={styles.login}>Login</a>
            <a href="/register" style={styles.register}>Register</a>
          </>
        )}

      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#0f172a",
    color: "#fff",
    gap: "15px",
  },

  logo: {
    fontSize: "18px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  },

  searchBox: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },

  searchInput: {
    width: "60%",
    padding: "8px 12px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },

  links: {
    display: "flex",
    gap: "18px",
    alignItems: "center",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "14px",
    position: "relative",
  },

  badge: {
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "10px",
    marginLeft: "4px",
  },

  auth: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },

  login: {
    color: "white",
    border: "1px solid white",
    padding: "6px 10px",
    borderRadius: "6px",
    textDecoration: "none",
  },

  register: {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    textDecoration: "none",
  },

  user: {
    fontSize: "14px",
  },

  logout: {
    background: "transparent",
    border: "1px solid white",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Navbar;
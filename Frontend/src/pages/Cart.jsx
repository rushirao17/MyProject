import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/cart/${user.customer_id}`
      );

      setCartItems(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const increaseQty = async (id) => {
    await axios.put("http://localhost:5000/api/cart/increase", {
      customer_id: user.customer_id,
      product_id: id,
    });

    fetchCart();
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = async (id) => {
    await axios.delete("http://localhost:5000/api/cart", {
      data: {
        customer_id: user.customer_id,
        product_id: id,
      },
    });

    fetchCart();
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Your Cart 🛒</h1>

      <div style={styles.wrapper}>
        {/* LEFT - CART ITEMS */}
        <div style={styles.itemsSection}>
          {cartItems.length === 0 ? (
            <h3>Your cart is empty</h3>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} style={styles.card}>
                <img src={item.image} alt={item.name} style={styles.image} />

                <div style={styles.details}>
                  <h3>{item.name}</h3>
                  <p>₹ {item.price}</p>

                  <div style={styles.qtyBox}>
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={styles.removeBtn}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT - SUMMARY */}
        <div style={styles.summary}>
          <h2>Order Summary</h2>

          <p>Total Items: {cartItems.length}</p>
          <h3>Total: ₹ {totalPrice}</h3>

          <button style={styles.checkoutBtn}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },

  wrapper: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  itemsSection: {
    flex: 2,
  },

  card: {
    display: "flex",
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "10px",
    alignItems: "center",
    gap: "15px",
  },

  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "10px",
  },

  details: {
    flex: 1,
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },

  removeBtn: {
    marginTop: "10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  summary: {
    flex: 1,
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    height: "fit-content",
  },

  checkoutBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Cart;
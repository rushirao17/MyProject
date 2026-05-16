import { useState } from "react";

function Checkout() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment_method: "cod",
  });

  // Dummy cart total (later from context or backend)
  const cartTotal = 3999;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Order Placed:", formData);
    alert("Order Placed Successfully 🚀");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Checkout</h1>

      <div style={styles.wrapper}>
        {/* LEFT - FORM */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2>Shipping Details</h2>

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
            required
            style={styles.textarea}
          />

          <div style={styles.row}>
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* PAYMENT */}
          <h3>Payment Method</h3>

          <label style={styles.radio}>
            <input
              type="radio"
              name="payment_method"
              value="cod"
              checked={formData.payment_method === "cod"}
              onChange={handleChange}
            />
            Cash on Delivery
          </label>

          <label style={styles.radio}>
            <input
              type="radio"
              name="payment_method"
              value="card"
              checked={formData.payment_method === "card"}
              onChange={handleChange}
            />
            Credit / Debit Card
          </label>

          <button type="submit" style={styles.button}>
            Place Order
          </button>
        </form>

        {/* RIGHT - SUMMARY */}
        <div style={styles.summary}>
          <h2>Order Summary</h2>

          <p>Subtotal: ₹{cartTotal}</p>
          <p>Shipping: Free</p>

          <hr />

          <h3>Total: ₹{cartTotal}</h3>

          <button style={styles.payBtn}>Pay Now</button>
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

  form: {
    flex: 2,
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  textarea: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "80px",
  },

  row: {
    display: "flex",
    gap: "10px",
  },

  radio: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },

  summary: {
    flex: 1,
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    height: "fit-content",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  payBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Checkout;
import { useState } from "react";

function ProductRegister() {
  const [productData, setProductData] = useState({
    product_name: "",
    category: "",
    brand: "",
    description: "",
    price: "",
    image_url: "",
  });

  const handleChange = (e) => {
    setProductData({
      ...productData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(productData);

    alert("Product Added Successfully!");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Product Registration</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="product_name"
            placeholder="Product Name"
            value={productData.product_name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={productData.category}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={productData.brand}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={productData.description}
            onChange={handleChange}
            style={styles.textarea}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={productData.price}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="image_url"
            placeholder="Image URL"
            value={productData.image_url}
            onChange={handleChange}
            style={styles.input}
            required
          />

          {productData.image_url && (
            <img
              src={productData.image_url}
              alt="Preview"
              style={styles.imagePreview}
            />
          )}

          <button type="submit" style={styles.button}>
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "500px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "25px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    minHeight: "100px",
    resize: "none",
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#000",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },

  imagePreview: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },
};

export default ProductRegister;
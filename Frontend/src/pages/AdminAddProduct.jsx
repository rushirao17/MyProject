import { useState } from "react";
import axios from "axios";

function AdminAddProduct() {
  const [form, setForm] = useState({
    product_name: "",
    category: "",
    brand: "",
    description: "",
    price: "",
    image_url: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/products", form);
      alert(res.data.message);

      setForm({
        product_name: "",
        category: "",
        brand: "",
        description: "",
        price: "",
        image_url: "",
      });
    } catch (err) {
      alert(err.response?.data?.error || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <h2>Create Product</h2>
        <p>Add new item to your store catalog</p>
      </div>

      <form onSubmit={handleSubmit} className="grid">

        {/* LEFT FORM */}
        <div className="form">

          <input
            name="product_name"
            placeholder="Product Name"
            value={form.product_name}
            onChange={handleChange}
          />

          <div className="row">
            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
            />

            <input
              name="brand"
              placeholder="Brand"
              value={form.brand}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <div className="row">
            <input
              name="price"
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
            />

            <input
              name="image_url"
              placeholder="Image URL"
              value={form.image_url}
              onChange={handleChange}
            />
          </div>

          <button disabled={loading}>
            {loading ? "Saving..." : "Publish Product"}
          </button>
        </div>

        {/* RIGHT PREVIEW */}
        <div className="preview">

          <h3>Live Preview</h3>

          <div className="card">
            {form.image_url ? (
              <img src={form.image_url} alt="" />
            ) : (
              <div className="placeholder">No Image</div>
            )}

            <h4>{form.product_name || "Product Name"}</h4>
            <p>{form.brand || "Brand"}</p>
            <strong>₹{form.price || "0"}</strong>
          </div>

        </div>

      </form>

      <style>{`
        .container {
          padding: 20px;
        }

        .header h2 {
          margin: 0;
        }

        .header p {
          color: gray;
          margin-bottom: 20px;
        }

        .grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
        }

        .form {
          background: white;
          padding: 20px;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        input, textarea {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 10px;
          outline: none;
        }

        textarea {
          min-height: 120px;
        }

        .row {
          display: flex;
          gap: 10px;
        }

        button {
          background: #2563eb;
          color: white;
          padding: 12px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
        }

        .preview {
          background: white;
          padding: 20px;
          border-radius: 12px;
          height: fit-content;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        .card img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          border-radius: 10px;
        }

        .placeholder {
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f3f4f6;
          border-radius: 10px;
          color: gray;
        }

        @media (max-width: 900px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminAddProduct;
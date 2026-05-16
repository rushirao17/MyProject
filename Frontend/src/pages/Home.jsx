import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };
  
  const addToCart = async (productId) => {
    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        customer_id: user.customer_id,
        product_id: productId,
      });

      alert("Added to cart");
    } catch (err) {
      console.log(err);
      alert("Failed to add to cart");
    }
  };
  return (
    <div className="home">

      {/* HEADER */}
      <div className="header">
        <h1>ShopSphere</h1>
        <input placeholder="Search products..." />
      </div>

      {/* CONTENT */}
      {loading ? (
        <p className="loading">Loading products...</p>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <div key={p.product_id} className="card">
              <img src={p.image_url} alt={p.product_name} />

              <h3>{p.product_name}</h3>
              <p className="brand">{p.brand}</p>

              <div className="bottom">
                <span className="price">₹{p.price}</span>
                <button onClick={() => addToCart(p.product_id)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STYLES */}
      <style>{`
        .home {
          padding: 20px;
          font-family: Arial;
          background: #f5f7fb;
          min-height: 100vh;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .header h1 {
          color: #2563eb;
        }

        .header input {
          padding: 10px 14px;
          width: 300px;
          border: 1px solid #ddd;
          border-radius: 10px;
          outline: none;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .card {
          background: white;
          border-radius: 12px;
          padding: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          transition: 0.2s;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .card img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          border-radius: 10px;
        }

        .card h3 {
          margin: 10px 0 5px;
          font-size: 16px;
        }

        .brand {
          color: gray;
          font-size: 13px;
        }

        .bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 10px;
        }

        .price {
          font-weight: bold;
          color: #111827;
        }

        button {
          background: #2563eb;
          color: white;
          border: none;
          padding: 8px 10px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 12px;
        }

        button:hover {
          background: #1d4ed8;
        }

        .loading {
          text-align: center;
          margin-top: 50px;
          color: gray;
        }

        @media (max-width: 600px) {
          .header input {
            width: 160px;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;
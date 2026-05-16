import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(formData);

      console.log("LOGIN SUCCESS:", res.data);

      localStorage.setItem("user", JSON.stringify(res.data));

      // 👇 ROLE CHECK
      if (res.data.is_admin) {
        navigate("/admin-dashboard");
      } else {
        navigate("/home");
      }

    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data);
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="left-section">
        <div className="overlay">
          <h1>ShopSphere</h1>

          <p>
            Welcome back. Login to continue shopping amazing products with
            seamless experience.
          </p>
        </div>
      </div>

      <div className="right-section">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>

          <p className="subtitle">
            Please login to your account
          </p>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <div className="options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <span>Forgot Password?</span>
          </div>

          <button type="submit">Login</button>

          <p className="register-text">
            Don’t have an account? <span>Create Account</span>
          </p>
        </form>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        .login-container {
          width: 100%;
          height: 100vh;
          display: flex;
          overflow: hidden;
          background: #f5f7fb;
        }

        .left-section {
          flex: 1;
          background: linear-gradient(135deg, #0f172a, #2563eb);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 60px;
          color: white;
        }

        .overlay {
          max-width: 450px;
        }

        .overlay h1 {
          font-size: 56px;
          margin-bottom: 20px;
          font-weight: bold;
        }

        .overlay p {
          font-size: 18px;
          line-height: 1.8;
          color: rgba(255,255,255,0.9);
        }

        .right-section {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
        }

        .login-card {
          width: 100%;
          max-width: 430px;
          background: white;
          padding: 45px;
          border-radius: 22px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);

          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .login-card h2 {
          font-size: 34px;
          color: #111827;
        }

        .subtitle {
          color: #6b7280;
          margin-top: -10px;
          margin-bottom: 10px;
        }

        .login-card input[type="email"],
        .login-card input[type="password"] {
          width: 100%;
          padding: 15px 16px;
          border: 1px solid #d1d5db;
          border-radius: 12px;
          font-size: 15px;
          outline: none;
          transition: 0.3s;
          background: #fafafa;
        }

        .login-card input:focus {
          border-color: #2563eb;
          background: white;
          box-shadow: 0 0 0 4px rgba(37,99,235,0.1);
        }

        .options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 14px;
          color: #6b7280;
        }

        .options label {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .options span {
          color: #2563eb;
          cursor: pointer;
          font-weight: 500;
        }

        button {
          background: #2563eb;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 12px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
          margin-top: 10px;
        }

        button:hover {
          background: #1d4ed8;
        }

        .register-text {
          text-align: center;
          color: #6b7280;
          margin-top: 10px;
        }

        .register-text span {
          color: #2563eb;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .left-section {
            display: none;
          }

          .right-section {
            width: 100%;
          }

          .login-card {
            padding: 35px;
          }
        }
      `}</style>
    </div>
  );
}

export default Login;
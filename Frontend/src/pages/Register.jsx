import { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    gender: "",
    date_of_birth: "",
    city: "",
    state: "",
    country: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const payload = {
      ...formData,
      date_of_birth: formData.date_of_birth || null,
    };

    const res = await registerUser(payload);

    alert(res.data.message);

    // ✅ REDIRECT AFTER SUCCESS
    navigate("/");

  } catch (err) {
    console.log(err.response?.data);

    if (err.response?.status === 409) {
      alert("Email or phone already exists");
    } else {
      alert(err.response?.data?.error || "Registration failed");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="auth-page">
      <div className="auth-container">

        {/* LEFT INFO PANEL */}
        <div className="auth-left">
          <h1>ShopSphere</h1>
          <p>Join thousands of users discovering global products, deals, and experiences.</p>
        </div>

        {/* RIGHT FORM */}
        <div className="auth-right">
          <form className="auth-card" onSubmit={handleSubmit}>
            <h2>Create Account</h2>
            <p className="subtext">Start your journey in seconds</p>

            <div className="grid-2">
              <input name="first_name" placeholder="First name" onChange={handleChange} required />
              <input name="last_name" placeholder="Last name" onChange={handleChange} required />
            </div>

            <input type="email" name="email" placeholder="Email address" onChange={handleChange} required />
            <input type="tel" name="phone" placeholder="Phone number" onChange={handleChange} required />

            <div className="password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <div className="grid-2">
              <select name="gender" value={formData.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <input type="date" name="date_of_birth" onChange={handleChange} required />
            </div>

            <div className="grid-2">
              <input name="city" placeholder="City" onChange={handleChange} required />
              <input name="state" placeholder="State" onChange={handleChange} required />
            </div>

            <input name="country" placeholder="Country" onChange={handleChange} required />

            <button disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <p className="login">
              Already have an account? <span>Login</span>
            </p>
          </form>
        </div>
      </div>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui; }

        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at top, #eef2ff, #f8fafc);
          padding: 20px;
        }

        .auth-container {
          width: 100%;
          max-width: 1100px;
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
        }

        .auth-left {
          background: linear-gradient(135deg, #1e3a8a, #2563eb);
          color: white;
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .auth-left h1 {
          font-size: 42px;
          margin-bottom: 16px;
        }

        .auth-left p {
          opacity: 0.9;
          line-height: 1.6;
        }

        .auth-right {
          background: white;
          padding: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-card {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .auth-card h2 {
          font-size: 28px;
        }

        .subtext {
          color: #6b7280;
          margin-bottom: 10px;
        }

        input, select {
          padding: 12px 14px;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: 0.2s;
        }

        input:focus, select:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
        }

        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .password-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .password-wrap span {
          font-size: 12px;
          cursor: pointer;
          color: #2563eb;
          user-select: none;
        }

        button {
          background: #2563eb;
          color: white;
          padding: 13px;
          border: none;
          border-radius: 12px;
          font-size: 15px;
          cursor: pointer;
          transition: 0.2s;
          margin-top: 10px;
        }

        button:hover {
          background: #1d4ed8;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login {
          text-align: center;
          margin-top: 10px;
          color: #6b7280;
        }

        .login span {
          color: #2563eb;
          cursor: pointer;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .auth-container {
            grid-template-columns: 1fr;
          }

          .auth-left {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default Register;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import ProductRegister from "../pages/ProductRegister";
import Checkout from "../pages/Checkout";
import AdminDashboard from "../pages/Admin-Dashboard";
import UserProfile from "../pages/UserProfile";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/product-register" element={<ProductRegister />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/profile" element={<UserProfile />} />
          
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
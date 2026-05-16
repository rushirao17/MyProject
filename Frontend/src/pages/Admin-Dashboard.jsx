import { useState } from "react";
import { LayoutDashboard, ShoppingBag, Users, LogOut } from "lucide-react";
import AdminAddProduct from "./AdminAddProduct";
import UsersPanel from "./AdminUserPanel";


function AdminDashboard() {
  const [active, setActive] = useState("dashboard");

  const menu = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { key: "products", label: "Products", icon: <ShoppingBag size={18} /> },
    { key: "users", label: "Users", icon: <Users size={18} /> },
  ];

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">ShopSphere</h2>

        <div className="menu">
          {menu.map((item) => (
            <div
              key={item.key}
              className={`menu-item ${active === item.key ? "active" : ""}`}
              onClick={() => setActive(item.key)}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="logout">
          <LogOut size={18} />
          <span>Logout</span>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">

        {active === "dashboard" && (
          <>
            <h1>Dashboard</h1>

            <div className="cards">
              <div className="card">
                <p>Total Users</p>
                <h2>1,245</h2>
              </div>

              <div className="card">
                <p>Products</p>
                <h2>320</h2>
              </div>

              <div className="card">
                <p>Orders</p>
                <h2>89</h2>
              </div>
            </div>
          </>
        )}

        {active === "products" && (
          <div className="panel">
            <AdminAddProduct />
          </div>
        )}

        {active === "users" && (
          <div className="panel">
            <UsersPanel />
          </div>
        )}

      </main>

      <style>{`
        .admin-layout {
          display: flex;
          height: 100vh;
          background: #f4f6fb;
          font-family: system-ui;
        }

        /* SIDEBAR */
        .sidebar {
          width: 260px;
          background: #0f172a;
          color: white;
          display: flex;
          flex-direction: column;
          padding: 20px;
          position: sticky;
          top: 0;
        }

        .logo {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 30px;
        }

        .menu {
          flex: 1;
        }

        .menu-item {
          display: flex;
          gap: 10px;
          padding: 12px;
          border-radius: 10px;
          cursor: pointer;
          transition: 0.2s;
          margin-bottom: 6px;
          align-items: center;
        }

        .menu-item:hover {
          background: #1e293b;
        }

        .menu-item.active {
          background: #2563eb;
        }

        .logout {
          display: flex;
          gap: 10px;
          padding: 12px;
          border-top: 1px solid #1e293b;
          cursor: pointer;
        }

        /* MAIN */
        .main {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
        }

        h1 {
          margin-bottom: 20px;
        }

        /* CARDS */
        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        .card p {
          color: #6b7280;
          margin-bottom: 8px;
        }

        .card h2 {
          font-size: 26px;
        }

        /* PANEL */
        .panel {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        @media (max-width: 900px) {
          .cards {
            grid-template-columns: 1fr;
          }

          .sidebar {
            width: 200px;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminDashboard;
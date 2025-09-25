import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Sales from "./pages/Sales";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import { 
  FaTachometerAlt, 
  FaWarehouse, 
  FaShoppingCart, 
  FaBoxOpen, 
  FaChartBar 
} from "react-icons/fa";
import "./styles/App.css"; // Make sure your CSS is ready for sidebar & main content

function App() {
  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/" },
    { name: "Products", icon: <FaBoxOpen />, path: "/products" },
    { name: "Orders", icon: <FaShoppingCart />, path: "/orders" },
    { name: "Inventory", icon: <FaWarehouse />, path: "/inventory" },
    { name: "Sales", icon: <FaChartBar />, path: "/sales" },
    { name: "Reports", icon: <FaChartBar />, path: "/reports" },
  ];

  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="logo">Wings Cafe</div>
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <span className="icon">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Main content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Sales />} /> {/* Products table page */}
            <Route path="/orders" element={<Orders />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

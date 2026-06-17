import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Sidebar from "./components/navbar/Sidebar";
import ProductionOrders from "./modules/production_orders/ProductionOrders";
import WorkOrders from "./modules/work_orders/WorkOrders";
import ProductionStatus from "./modules/production_status/ProductionStatus";
import "./App.css";
import Home from "./modules/home/Home";




export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="main-section">
        {sidebarOpen && <Sidebar isOpen={sidebarOpen} />}
        <div className="content">
          <Routes>
            {/* <Route path="/" element={<h1>Welcome to Manufacturing App</h1>} /> */}
            <Route path="/" element={<Home />} />
            <Route path="/production-orders" element={<ProductionOrders />} />
            <Route path="/work-orders" element={<WorkOrders />} />
            <Route path="/production-status" element={<ProductionStatus />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

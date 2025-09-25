import "../styles/Dashboard.css";
import InventoryChart from "../components/InventoryChart";
import ExpenseChart from "../components/ExpenseChart";
import TopStores from "../components/TopStores";
import React, { useState, useRef, useEffect } from "react";


const cards = [
  { title: "Total Products", value: 120, color: "#38bdf8" },
  { title: "Orders", value: 75, color: "#34d399" },
  { title: "Low Stock", value: 9, color: "#facc15" },
  { title: "Out of Stock", value: 4, color: "#f87171" },
];

function OverviewCards() {
  return (
    <div className="dashboard">
      {/* Cards Section */}
      <div className="card-grid">
        {cards.map((card, idx) => (
          <div
            className="dashboard-card"
            key={idx}
            style={{ borderLeft: `5px solid ${card.color}` }}
          >
            <h4>{card.title}</h4>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="dashboard-charts">
        <div className="chart-box"><InventoryChart /></div>
        <div className="chart-box"><ExpenseChart /></div>
      </div>

      {/* Full-width chart */}
      <div className="chart-box full-width">
        <TopStores />
      </div>
    </div>
  );
}

export default OverviewCards;

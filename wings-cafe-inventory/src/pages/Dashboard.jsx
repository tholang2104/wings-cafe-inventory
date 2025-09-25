import React from "react";
import InventoryChart from "../components/InventoryChart"; 
import ExpenseChart from "../components/ExpenseChart";     
import TopStores from "../components/TopStores";           
import "../styles/Dashboard.css";

const cards = [
  { title: "Total Products", value: 120, color: "#38bdf8" },
  { title: "Orders", value: 75, color: "#34d399" },
  { title: "Low Stock", value: 9, color: "#d3e08aff" },
  { title: "Out of Stock", value: 4, color: "#f87171" },
];

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      {/* Overview Cards */}
      <div className="card-grid">
        {cards.map((card, idx) => (
          <div
            className="dashboard-card"
            key={idx}
            style={{
              borderLeft: `5px solid ${card.color}`,
              backgroundColor:
                card.title === "Low Stock"
                  ? "#fef08a" // light yellow
                  : card.title === "Out of Stock"
                  ? "#fee2e2" // light red
                  : "white",
            }}
          >
            <h4>{card.title}</h4>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="dashboard-charts">
        <div className="chart-box">
          <InventoryChart />
        </div>
        <div className="chart-box">
          <ExpenseChart />
        </div>
      </div>

      <div className="chart-box full-width">
        <TopStores />
      </div>
    </div>
  );
}

export default Dashboard;

import React, { useState, useRef, useEffect } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";

const lineData = [
  { month: "Jan", expense: 4000, profit: 2400 },
  { month: "Feb", expense: 3000, profit: 1398 },
  { month: "Mar", expense: 2000, profit: 9800 },
  { month: "Apr", expense: 2780, profit: 3908 },
  { month: "May", expense: 1890, profit: 4800 },
  { month: "Jun", expense: 2390, profit: 3800 },
  { month: "Jul", expense: 3490, profit: 4300 },
];

const pieData = [
  { name: "Sold Units", value: 400 },
  { name: "Total Units", value: 600 },
];

const COLORS = ["#0088FE", "#00C49F"];

function DashboardCharts() {
  return (
    <div className="charts-container" style={{ display: "flex", gap: 50 }}>
      {/* Line Chart */}
      <div>
        <h3>Expense vs Profit</h3>
        <LineChart
          width={500}
          height={300}
          data={lineData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="expense" stroke="#8884d8" />
          <Line type="monotone" dataKey="profit" stroke="#82ca9d" />
        </LineChart>
      </div>

      {/* Pie Chart */}
      <div>
        <h3>Inventory Sold vs Total</h3>
        <PieChart width={400} height={300}>
          <Pie
            data={pieData}
            cx={200}
            cy={150}
            innerRadius={60}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            label
          >
            {pieData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}

export default DashboardCharts;

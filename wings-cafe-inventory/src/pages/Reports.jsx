import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const lineData = [
  { month: "Jan", expense: 4000, profit: 2400 },
  { month: "Feb", expense: 3000, profit: 1398 },
  { month: "Mar", expense: 2000, profit: 9800 },
  { month: "Apr", expense: 2780, profit: 3908 },
];

const pieData = [
  { name: "Sold Units", value: 400 },
  { name: "Remaining Units", value: 600 },
];

const COLORS = ["#0088FE", "#00C49F"];

function Reports() {
  return (
    <div>
      <h2>Reports</h2>

      <div style={{ width: "100%", height: 300, marginBottom: 50 }}>
        <h3>Expense vs Profit</h3>
        <ResponsiveContainer>
          <LineChart data={lineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="expense" stroke="#8884d8" />
            <Line type="monotone" dataKey="profit" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ width: "100%", height: 300 }}>
        <h3>Inventory Status</h3>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Reports;

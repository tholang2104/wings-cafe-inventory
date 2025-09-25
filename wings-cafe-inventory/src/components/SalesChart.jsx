import React, { useState, useRef, useEffect } from "react";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 3000, returns: 400 },
  { month: "Feb", sales: 2000, returns: 500 },
  { month: "Mar", sales: 2780, returns: 300 },
  { month: "Apr", sales: 1890, returns: 200 },
  { month: "May", sales: 2390, returns: 450 },
  { month: "Jun", sales: 3490, returns: 600 },
  { month: "Jul", sales: 4000, returns: 350 },
];
function SalesChart() {
  return (
    <div>
      <h3>Monthly Sales vs Returns</h3>
      <LineChart
        width={700}
        height={350}
        data={salesData}
        margin={{ top: 20, right: 50, left: 20, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="sales" stroke="#8884d8" />
        <Line type="monotone" dataKey="returns" stroke="#82ca9d" />
      </LineChart>
    </div>
  );
  }

export default SalesChart;



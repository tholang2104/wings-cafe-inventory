import React, { useState, useRef, useEffect } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

const storeData = [
  { name: "Store A", sales: 2400 },
  { name: "Store B", sales: 1900 },
  { name: "Store C", sales: 3000 },
  { name: "Store D", sales: 2200 },
  { name: "Store E", sales: 2800 },
];

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#00C49F"];

function TopStores() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Top Stores by Sales</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          layout="vertical"
          data={storeData}
          margin={{ top: 20, right: 30, left: 50, bottom: 10 }}
        >
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" />
          <Tooltip />
          <Bar dataKey="sales" barSize={20}>
            {storeData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TopStores;

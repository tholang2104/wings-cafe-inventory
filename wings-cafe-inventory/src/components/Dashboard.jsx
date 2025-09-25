import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";
import { inventoryData } from "../mockData/inventoryData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer as ResponsiveBar, CartesianGrid } from "recharts";
import { topStoresData } from "../mockData/topStoresData";
import React, { useState, useRef, useEffect } from "react";


const InventoryPieChart = () => {
  return (
    <div className="chart-container">
      {/* Top Stores Chart */}
      <h3>Top Stores by Sales</h3>
      <ResponsiveBar width="100%" height={300}>
        <BarChart
          data={topStoresData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="store" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#82ca9d" />
        </BarChart>
      </ResponsiveBar>

      {/* Inventory Status Chart */}
      <h3>Inventory Status</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={inventoryData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {inventoryData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 0 ? "#0088FE" : "#00C49F"}
              />
            ))}
          </Pie>
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InventoryPieChart;

import React, { useState, useRef, useEffect } from "react";

import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
const data = [
  { month: 'Jan', expense: 20000, profit: 25000 },
  { month: 'Feb', expense: 22000, profit: 26000 },
  { month: 'Mar', expense: 21000, profit: 27000 },
  { month: 'Apr', expense: 23000, profit: 29000 },
  { month: 'May', expense: 25000, profit: 32000 },
  { month: 'Jun', expense: 27000, profit: 36000 },
];
const ExpenseChart = () => (
  <ResponsiveContainer width="100%" height={250}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="expense" stroke="#FF8042" />
      <Line type="monotone" dataKey="profit" stroke="#00C49F" />
    </LineChart>
  </ResponsiveContainer>
);

export default ExpenseChart;


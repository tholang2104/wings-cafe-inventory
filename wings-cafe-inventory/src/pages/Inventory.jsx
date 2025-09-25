import React from "react";
import EditableTable from "../components/EditableTable";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "../styles/App.css"; 

const tableData = [
  { id: 1, productName: "Wings", quantity: 100, location: "Warehouse A" },
  { id: 2, productName: "Sauce", quantity: 50, location: "Warehouse B" },
  { id: 3, productName: "Drinks", quantity: 200, location: "Warehouse A" },
];

const tableColumns = [
  { key: "productName", label: "Product Name" },
  { key: "quantity", label: "Quantity" },
  { key: "location", label: "Location" },
];

const pieDataItems = [
  { id: 1, item: "Wings", total: 100, sold: 65 },
  { id: 2, item: "Sauce", total: 50, sold: 20 },
  { id: 3, item: "Drinks", total: 200, sold: 120 },
];

const COLORS = ["#00C49F", "#FF8042"];

function Inventory() {
  return (
    <div className="inventory-page">
      {/* Inventory Table */}
      <h2 className="inventory-title">Inventory Table</h2>
      <div className="inventory-table-container">
        <EditableTable
          initialData={tableData}
          columns={tableColumns}
          tableClassName="inventory-table"
        />
      </div>

     
      <h2 className="inventory-title">Inventory Status</h2>
      <div className="inventory-charts-wrapper">
        {pieDataItems.map((item) => {
          const pieData = [
            { name: "Sold", value: item.sold },
            { name: "Remaining", value: item.total - item.sold },
          ];
          return (
            <div key={item.id} className="inventory-chart-card">
              <h4>{item.item}</h4>
              <ResponsiveContainer width="100%" height={250}>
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
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Inventory;
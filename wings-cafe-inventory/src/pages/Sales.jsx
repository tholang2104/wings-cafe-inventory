import React from "react";
import EditableTable from "../components/EditableTable";

const salesData = [
  { id: 1, product: "Wings", quantity: 20, total: 200 },
  { id: 2, product: "Sauce", quantity: 10, total: 150 },
  { id: 3, product: "Drinks", quantity: 15, total: 120 },
];

const salesColumns = [
  { key: "product", label: "Product" },
  { key: "quantity", label: "Quantity Sold" },
  { key: "total", label: "Total Sale" },
];

function Sales() {
  return (
    <div>
      <h2>Sales Records</h2>
      <EditableTable initialData={salesData} columns={salesColumns} />
    </div>
  );
}

export default Sales;

import React from "react";
import EditableTable from "../components/EditableTable";


const ordersData = [
  { id: 1, orderNumber: "1001", customer: "Tholang", status: "Pending" },
  { id: 2, orderNumber: "1002", customer: "Malelu", status: "Shipped" },
  { id: 3, orderNumber: "1003", customer: "Lekoatsa", status: "Delivered" },
]
const ordersColumns = [
  { key: "orderNumber", label: "Order #" },
  { key: "customer", label: "Customer" },
  { key: "status", label: "Status" },
];

function Orders() {
  return (
    <div className="orders-page">
      <h2>Orders</h2>
      <EditableTable initialData={ordersData} columns={ordersColumns} />
    </div>
  );
}

export default Orders;

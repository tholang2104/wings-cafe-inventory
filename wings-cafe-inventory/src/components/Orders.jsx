import React, { useState, useRef, useEffect } from "react";


const Orders = () => {
  const [orders, setOrders] = useState([
    { id: 1, name: 'Latte', quantity: 5 },
    { id: 2, name: 'Cappuccino', quantity: 3 },
  ]);

  const handleEdit = (id) => {
    const updatedName = prompt('New name:');
    if (updatedName) {
      setOrders(prev =>
        prev.map(order => (order.id === id ? { ...order, name: updatedName } : order))
      );
    }
  };

  const handleDelete = (id) => {
    setOrders(prev => prev.filter(order => order.id !== id));
  };

  return (
    <div>
      <h2>Orders</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.name}</td>
              <td>{order.quantity}</td>
              <td>
                <button onClick={() => handleEdit(order.id)}>Edit</button>
                <button onClick={() => handleDelete(order.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;

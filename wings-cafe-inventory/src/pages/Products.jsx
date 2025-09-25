import React, { useState } from "react";

function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Product A", price: 100 },
    { id: 2, name: "Product B", price: 200 },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", price: "" });

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setEditFormData({ name: product.name, price: product.price });
  };

  const handleDeleteClick = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveClick = () => {
    setProducts(
      products.map((product) =>
        product.id === editingId ? { ...product, ...editFormData } : product
      )
    );
    setEditingId(null);
  };

  return (
    <div className="products-container">
      <table className="products-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price (M)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                {editingId === product.id ? (
                  <input
                    type="text"
                    name="name"
                    value={editFormData.name}
                    onChange={handleInputChange}
                  />
                ) : (
                  product.name
                )}
              </td>
              <td>
                {editingId === product.id ? (
                  <input
                    type="number"
                    name="price"
                    value={editFormData.price}
                    onChange={handleInputChange}
                  />
                ) : (
                  `M{product.price}`
                )}
              </td>
              <td>
                {editingId === product.id ? (
                  <button className="edit" onClick={handleSaveClick}>
                    Save
                  </button>
                ) : (
                  <>
                    <button
                      className="edit"
                      onClick={() => handleEditClick(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDeleteClick(product.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;

import WorkspaceDialog from "../../components/workspace/WorkspaceDialog";
import React, { useState } from "react";
import { FaPlus, FaSearch, FaEdit, FaTrash } from "react-icons/fa";
import { menuData } from "../../constants"; // from constants(index.js)

export default function Inventory() {
  // Combine all menu categories from constants
  const allItems = [...menuData.lunch, ...menuData.dinner, ...menuData.dessert, ...menuData.drinks];

  // Initialize inventory dynamically
  const [inventory, setInventory] = useState(allItems.map(item => ({
    name: item.name,
    quantity: Math.floor(Math.random() * 100),
    // random stock
    price: `₹${item.price}`,
    status: ["In Stock", "Low Stock", "Out of Stock"][Math.floor(Math.random() * 3)]
  })));
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    price: "",
    status: "In Stock"
  });

  //Derived counts (real-time)
  const totalItems = inventory.length;
  const inStock = inventory.filter(i => i.status === "In Stock").length;
  const lowStock = inventory.filter(i => i.status === "Low Stock").length;
  const outOfStock = inventory.filter(i => i.status === "Out of Stock").length;

  //Filtered data for search
  const filteredItems = inventory.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));

  // Input handlers
  const handleChange = e => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Add or update item
  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.name || !formData.quantity || !formData.price) {
      alert("Please fill all fields!");
      return;
    }
    if (editIndex !== null) {
      const updated = [...inventory];
      updated[editIndex] = formData;
      setInventory(updated);
      setEditIndex(null);
    } else {
      setInventory([...inventory, formData]);
    }
    setFormData({
      name: "",
      quantity: "",
      price: "",
      status: "In Stock"
    });
    setShowModal(false);
  };

  // Delete item
  const handleDelete = index => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setInventory(inventory.filter((_, i) => i !== index));
    }
  };

  // Edit item
  const handleEdit = index => {
    setFormData(inventory[index]);
    setEditIndex(index);
    setShowModal(true);
  };
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between ws-page-heading">
        <div>
          <h1 className="text-4xl font-bold mb-1 ws-page-title">The stockroom.</h1>
          <p className="text-white/90 text-sm">
            Manage your restaurant’s stock, track availability, and pricing.
          </p>
        </div>
        <button onClick={() => {
        setFormData({
          name: "",
          quantity: "",
          price: "",
          status: "In Stock"
        });
        setEditIndex(null);
        setShowModal(true);
      }} className="mt-4 sm:mt-0 flex items-center gap-2 bg-white text-[#B83D27] font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition-all">
          <FaPlus /> Add Item
        </button>
      </div>

      {/* ✅ Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 ws-stats">
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-200 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">Total Items</h2>
          <p className="text-3xl font-bold text-gray-800">{totalItems}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-200 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">In Stock</h2>
          <p className="text-3xl font-bold text-green-600">{inStock}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-200 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">Low Stock</h2>
          <p className="text-3xl font-bold text-yellow-500">{lowStock}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-200 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">Out of Stock</h2>
          <p className="text-3xl font-bold text-red-600">{outOfStock}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full sm:w-1/3">
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
        <input type="text" placeholder="Search item..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-[#B83D27] focus:border-[#B83D27] transition-all duration-200" aria-label="Search item..." />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-300 overflow-hidden ws-panel ws-table-wrap">
        <table className="w-full border-collapse">
          <thead className="bg-red-50 text-red-600 uppercase text-sm tracking-wider border-b-2 border-gray-300">
            <tr>
              <th className="p-3 text-left border-r border-gray-200">Item</th>
              <th className="p-3 text-left border-r border-gray-200">Quantity</th>
              <th className="p-3 text-left border-r border-gray-200">Price</th>
              <th className="p-3 text-left border-r border-gray-200">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredItems.length > 0 ? filteredItems.map((item, i) => <tr key={i} className="hover:bg-red-50/40 transition-all duration-200">
                  <td className="p-4 font-medium text-gray-800 border-r border-gray-100">{item.name}</td>
                  <td className="p-4 text-gray-700 border-r border-gray-100">{item.quantity}</td>
                  <td className="p-4 text-gray-700 border-r border-gray-100">{item.price}</td>
                  <td className="p-4 border-r border-gray-100">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${item.status === "In Stock" ? "bg-green-100 text-green-700" : item.status === "Low Stock" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center items-center gap-3">
                    <button className="text-[#B83D27] hover:text-red-600 ws-icon-button" onClick={() => handleEdit(inventory.indexOf(item))} aria-label="Edit item">
                      <FaEdit />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600 ws-icon-button" onClick={() => handleDelete(inventory.indexOf(item))} aria-label="Delete item">
                      <FaTrash />
                    </button>
                  </td>
                </tr>) : <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500 italic bg-gray-50">
                  No matching items found.
                </td>
              </tr>}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit */}
      {showModal && <WorkspaceDialog label="Inventory editor" onClose={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-md relative ws-panel">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {editIndex !== null ? "Edit Item" : "Add New Item"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="name" placeholder="Item name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Item name" />
              <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Quantity" />
              <input type="text" name="price" placeholder="Price (₹)" value={formData.price} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Price (₹)" />
              <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="status">
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </select>

              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-full bg-[#e8ebde] text-[#24382c] hover:bg-[#dde1d0] text-xs font-medium transition">
                  Cancel
                </button>
                <button type="submit" className="ws-primary">
                  {editIndex !== null ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </WorkspaceDialog>}
    </div>;
}

import WorkspaceDialog from "../../components/workspace/WorkspaceDialog";
import React, { useState } from "react";
import { FaPlus, FaSearch, FaTrash } from "react-icons/fa";
export default function Users() {
  const [users, setUsers] = useState([{
    name: "Aryan Penta",
    email: "aryan@gmail.com",
    status: "Active"
  }, {
    name: "Paras Sadafule",
    email: "paras@yahoo.com",
    status: "Blocked"
  }, {
    name: "Yashraj Sargam",
    email: "yashraj@mail.com",
    status: "Active"
  }, {
    name: "Sahil Boss",
    email: "sahil@mail.com",
    status: "Blocked"
  }, {
    name: "Priya Nair",
    email: "priyanair@outlook.com",
    status: "Active"
  }, {
    name: "Rohit Verma",
    email: "rohitv@gmail.com",
    status: "Active"
  }, {
    name: "Aisha Khan",
    email: "aisha.khan@yahoo.com",
    status: "Blocked"
  }, {
    name: "Kunal Mehta",
    email: "kunalm@gmail.com",
    status: "Active"
  }, {
    name: "Sneha Patil",
    email: "snehapatil@live.com",
    status: "Blocked"
  }, {
    name: "Ramesh Babu",
    email: "rameshbabu@gmail.com",
    status: "Active"
  }]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    status: "Active"
  });

  //Filtered users (for search)
  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  //Derived counts
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === "Active").length;
  const blockedUsers = users.filter(u => u.status === "Blocked").length;

  //Handle form input
  const handleChange = e => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  //Add User
  const handleAddUser = e => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill all fields!");
      return;
    }
    setUsers([...users, formData]);
    setFormData({
      name: "",
      email: "",
      status: "Active"
    });
    setShowModal(false);
  };

  //Delete User
  const handleDeleteUser = index => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((_, i) => i !== index));
    }
  };

  // Toggle User Status (Active ↔ Blocked)
  const toggleUserStatus = index => {
    const updated = [...users];
    updated[index].status = updated[index].status === "Active" ? "Blocked" : "Active";
    setUsers(updated);
  };
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between ws-page-heading">
        <div>
          <h1 className="text-4xl font-bold mb-1 ws-page-title">Guests & users.</h1>
          <p className="text-white/90 text-sm">
            Manage your registered users, track their activity, and maintain access control.
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="mt-4 sm:mt-0 flex items-center gap-2 bg-white text-[#B83D27] font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition-all">
          <FaPlus /> Add User
        </button>
      </div>

      {/*Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 ws-stats">
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">
            Total Users
          </h2>
          <p className="text-3xl font-bold text-gray-800">{totalUsers}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">
            Active Users
          </h2>
          <p className="text-3xl font-bold text-green-600">{activeUsers}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 hover:shadow-md transition ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">
            Blocked Users
          </h2>
          <p className="text-3xl font-bold text-red-600">{blockedUsers}</p>
        </div>
      </div>

      {/*Search */}
      <div className="relative w-full sm:w-1/3">
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
        <input type="text" placeholder="Search user..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B83D27] focus:border-[#B83D27] transition-all duration-200" aria-label="Search user..." />
      </div>

      {/*Users Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-300 overflow-hidden ws-panel ws-table-wrap">
        <table className="w-full border-collapse">
          <thead className="bg-red-50 text-red-600 uppercase text-sm tracking-wider border-b-2 border-gray-300">
            <tr>
              <th className="p-4 text-left border-r border-gray-200">Name</th>
              <th className="p-4 text-left border-r border-gray-200">Email</th>
              <th className="p-4 text-left border-r border-gray-200">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredUsers.length > 0 ? filteredUsers.map((u, i) => <tr key={i} className="hover:bg-red-50/40 transition-all duration-200">
                  <td className="p-4 font-medium text-gray-800 border-r border-gray-100">
                    {u.name}
                  </td>
                  <td className="p-4 text-gray-700 border-r border-gray-100">
                    {u.email}
                  </td>
                  <td className="p-4 border-r border-gray-100 text-center">
                    <span onClick={() => toggleUserStatus(users.indexOf(u))} title="Click to toggle status" className={`px-3 py-1 text-xs font-semibold rounded-full cursor-pointer transition ${u.status === "Active" ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-red-100 text-red-700 hover:bg-red-200"}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button onClick={() => handleDeleteUser(users.indexOf(u))} className="text-red-500 hover:text-red-600 transition ws-icon-button" aria-label="Delete item">
                      <FaTrash />
                    </button>
                  </td>
                </tr>) : <tr>
                <td colSpan="4" className="text-center p-6 text-gray-500 italic bg-gray-50">
                  No matching users found.
                </td>
              </tr>}
          </tbody>
        </table>
      </div>

      {/*Add User Modal */}
      {showModal && <WorkspaceDialog label="Users editor" onClose={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-md relative ws-panel">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New User</h2>
            <form onSubmit={handleAddUser} className="space-y-4">
              <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27] focus:outline-none" aria-label="Full Name" />
              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27] focus:outline-none" aria-label="Email Address" />
              <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27] focus:outline-none" aria-label="status">
                <option>Active</option>
                <option>Blocked</option>
              </select>

              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-full bg-[#e8ebde] text-[#24382c] hover:bg-[#dde1d0] text-xs font-medium transition">
                  Cancel
                </button>
                <button type="submit" className="ws-primary">
                  Add User
                </button>
              </div>
            </form>
          </div>
        </WorkspaceDialog>}
    </div>;
}

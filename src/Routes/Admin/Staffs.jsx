import WorkspaceDialog from "../../components/workspace/WorkspaceDialog";
import React, { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
export default function Staffs() {
  const [staffs, setStaffs] = useState([{
    name: "Rahul Sharma",
    role: "Manager",
    contact: "9876543210",
    onLeave: false,
    leaves: 2
  }, {
    name: "Priya Deshmukh",
    role: "Head Chef",
    contact: "9876123456",
    onLeave: false,
    leaves: 1
  }, {
    name: "Amit Patil",
    role: "Waiter",
    contact: "9867543120",
    onLeave: true,
    leaves: 3
  }, {
    name: "Rohit Mehta",
    role: "Sous Chef",
    contact: "9898765432",
    onLeave: false,
    leaves: 0
  }, {
    name: "Sneha Iyer",
    role: "Cashier",
    contact: "9822334455",
    onLeave: false,
    leaves: 1
  }, {
    name: "Vikas Reddy",
    role: "Cleaner",
    contact: "9856214578",
    onLeave: true,
    leaves: 4
  }, {
    name: "Karan Joshi",
    role: "Waiter",
    contact: "9834567890",
    onLeave: false,
    leaves: 2
  }, {
    name: "Anjali Verma",
    role: "Pastry Chef",
    contact: "9865327410",
    onLeave: false,
    leaves: 0
  }, {
    name: "Ramesh Nair",
    role: "Dishwasher",
    contact: "9845789654",
    onLeave: false,
    leaves: 3
  }, {
    name: "Pooja Singh",
    role: "Front Desk",
    contact: "9812345678",
    onLeave: true,
    leaves: 5
  }, {
    name: "Sanjay Gupta",
    role: "Barista",
    contact: "9876547890",
    onLeave: false,
    leaves: 1
  }, {
    name: "Nidhi Tiwari",
    role: "Hostess",
    contact: "9823456781",
    onLeave: false,
    leaves: 2
  }, {
    name: "Harish Shetty",
    role: "Cleaner",
    contact: "9812233445",
    onLeave: true,
    leaves: 6
  }]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    contact: "",
    onLeave: false,
    leaves: 0
  });

  //Summary calculations
  const totalStaff = staffs.length;
  const onLeave = staffs.filter(s => s.onLeave).length;
  const onDuty = totalStaff - onLeave;

  //Handle form input
  const handleChange = e => {
    const {
      name,
      value,
      type,
      checked
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  //Add or update staff
  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.contact) {
      alert("Please fill all fields!");
      return;
    }
    if (editIndex !== null) {
      const updated = [...staffs];
      updated[editIndex] = formData;
      setStaffs(updated);
      setEditIndex(null);
    } else {
      setStaffs([...staffs, formData]);
    }
    setFormData({
      name: "",
      role: "",
      contact: "",
      onLeave: false,
      leaves: 0
    });
    setShowModal(false);
  };

  //Delete staff
  const handleDelete = index => {
    if (window.confirm("Remove this staff member?")) {
      setStaffs(staffs.filter((_, i) => i !== index));
    }
  };

  //Edit staff
  const handleEdit = index => {
    setFormData(staffs[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  //Toggle leave
  const toggleLeave = index => {
    const updated = [...staffs];
    updated[index].onLeave = !updated[index].onLeave;
    setStaffs(updated);
  };

  // Filtered staff for search
  const filteredStaffs = staffs.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()) || s.contact.toLowerCase().includes(search.toLowerCase()));
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between ws-page-heading">
        <div>
          <h1 className="text-4xl font-bold mb-1 ws-page-title">Your people.</h1>
          <p className="text-white/90 text-sm">
            Manage staff roles, leaves, and contact info.
          </p>
        </div>
        <button onClick={() => {
        setFormData({
          name: "",
          role: "",
          contact: "",
          onLeave: false,
          leaves: 0
        });
        setEditIndex(null);
        setShowModal(true);
      }} className="mt-4 sm:mt-0 flex items-center gap-2 bg-white text-[#B83D27] font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition-all">
          <FaPlus /> Add Staff
        </button>
      </div>

      {/*Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 ws-stats">
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">Total Staff</h2>
          <p className="text-3xl font-bold text-gray-800">{totalStaff}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">On Duty</h2>
          <p className="text-3xl font-bold text-green-600">{onDuty}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase mb-1">On Leave</h2>
          <p className="text-3xl font-bold text-yellow-500">{onLeave}</p>
        </div>
      </div>

      {/*Search */}
      <div className="relative w-full sm:w-1/3">
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
        <input type="text" placeholder="Search staff by name, role or contact..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B83D27] focus:border-[#B83D27] transition-all duration-200" aria-label="Search staff by name, role or contact..." />
      </div>

      {/*Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-300 overflow-hidden ws-panel ws-table-wrap">
        <table className="w-full border-collapse">
          <thead className="bg-red-50 text-red-600 uppercase text-sm tracking-wider border-b-2 border-gray-300">
            <tr>
              <th className="p-3 text-left border-r border-gray-200">Name</th>
              <th className="p-3 text-left border-r border-gray-200">Role</th>
              <th className="p-3 text-left border-r border-gray-200">Contact</th>
              <th className="p-3 text-center border-r border-gray-200">Status</th>
              <th className="p-3 text-center border-r border-gray-200">Leaves</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredStaffs.length > 0 ? filteredStaffs.map((s, i) => <tr key={i} className="hover:bg-red-50/40 transition-all duration-200">
                  <td className="p-4 font-medium text-gray-800 border-r border-gray-100">{s.name}</td>
                  <td className="p-4 text-gray-700 border-r border-gray-100">{s.role}</td>
                  <td className="p-4 text-gray-700 border-r border-gray-100">{s.contact}</td>
                  <td className="p-4 text-center border-r border-gray-100">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full cursor-pointer ${s.onLeave ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200" : "bg-green-100 text-green-700 hover:bg-green-200"}`} onClick={() => toggleLeave(i)} title="Click to toggle status">
                      {s.onLeave ? "On Leave" : "Active"}
                    </span>
                  </td>
                  <td className="p-4 text-center border-r border-gray-100">{s.leaves}</td>
                  <td className="p-4 flex justify-center items-center gap-3">
                    <button className="text-red-500 hover:text-red-600 ws-icon-button" onClick={() => handleEdit(staffs.indexOf(s))} aria-label="Edit item">
                      <FaEdit />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600 ws-icon-button" onClick={() => handleDelete(staffs.indexOf(s))} aria-label="Delete item">
                      <FaTrash />
                    </button>
                  </td>
                </tr>) : <tr>
                <td colSpan="6" className="text-center p-6 text-gray-500 italic bg-gray-50">
                  No matching staff found.
                </td>
              </tr>}
          </tbody>
        </table>
      </div>

      {/*Modal for Add/Edit */}
      {showModal && <WorkspaceDialog label="Staffs editor" onClose={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-md relative ws-panel">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {editIndex !== null ? "Edit Staff" : "Add New Staff"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Name" />
              <input type="text" name="role" placeholder="Role" value={formData.role} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Role" />
              <input type="text" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Contact Number" />
              <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <input type="checkbox" name="onLeave" checked={formData.onLeave} onChange={handleChange} aria-label="onLeave" />
                Mark as On Leave
              </label>
              <input type="number" name="leaves" placeholder="Leaves Taken" value={formData.leaves} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#B83D27]" aria-label="Leaves Taken" />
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

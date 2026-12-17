import React, { useEffect, useMemo, useState } from "react";
import { FaFire, FaHourglassHalf, FaCheckCircle, FaUtensils } from "react-icons/fa";

// Mock incoming kitchen orders (replace with API/WebSocket later)
const initialOrders = [{
  id: "ORD-101",
  table: 5,
  items: ["Margherita Pizza", "Caesar Salad"],
  status: "pending",
  placedAt: new Date(Date.now() - 5 * 60 * 1000),
  prepMinutes: 0
}, {
  id: "ORD-102",
  table: 2,
  items: ["Pasta Alfredo"],
  status: "in-progress",
  placedAt: new Date(Date.now() - 15 * 60 * 1000),
  prepMinutes: 10
}, {
  id: "ORD-103",
  table: 8,
  items: ["Grilled Salmon", "Lemon Tart"],
  status: "pending",
  placedAt: new Date(Date.now() - 2 * 60 * 1000),
  prepMinutes: 0
}, {
  id: "ORD-104",
  table: 3,
  items: ["Tandoori Chicken", "Butter Naan"],
  status: "in-progress",
  placedAt: new Date(Date.now() - 25 * 60 * 1000),
  prepMinutes: 14
}, {
  id: "ORD-105",
  table: 6,
  items: ["Paneer Tikka", "Jeera Rice"],
  status: "pending",
  placedAt: new Date(Date.now() - 11 * 60 * 1000),
  prepMinutes: 0
}, {
  id: "ORD-106",
  table: 1,
  items: ["Veg Hakka Noodles", "Spring Rolls"],
  status: "completed",
  placedAt: new Date(Date.now() - 45 * 60 * 1000),
  prepMinutes: 20
}, {
  id: "ORD-107",
  table: 10,
  items: ["Mutton Biryani", "Onion Raita"],
  status: "in-progress",
  placedAt: new Date(Date.now() - 30 * 60 * 1000),
  prepMinutes: 18
}, {
  id: "ORD-108",
  table: 12,
  items: ["Greek Salad", "Tomato Soup"],
  status: "pending",
  placedAt: new Date(Date.now() - 6 * 60 * 1000),
  prepMinutes: 0
}];
function KitchenDashboard() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState("all");

  // Simulate progression of orders (pending -> in-progress -> completed)
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prev => prev.map(o => {
        if (o.status === "pending") return {
          ...o,
          status: "in-progress",
          prepMinutes: 0
        };
        if (o.status === "in-progress") return {
          ...o,
          status: "completed"
        };
        return o;
      }));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  // Increment prepMinutes for in-progress orders every minute (mock timer)
  useEffect(() => {
    const t = setInterval(() => {
      setOrders(prev => prev.map(o => o.status === "in-progress" ? {
        ...o,
        prepMinutes: o.prepMinutes + 1
      } : o));
    }, 60000);
    return () => clearInterval(t);
  }, []);
  const handleAdvance = id => {
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      if (o.status === "pending") return {
        ...o,
        status: "in-progress",
        prepMinutes: 0
      };
      if (o.status === "in-progress") return {
        ...o,
        status: "completed"
      };
      return o;
    }));
  };
  const filtered = orders.filter(o => filter === "all" ? true : o.status === filter);
  const stats = useMemo(() => {
    const pending = orders.filter(o => o.status === "pending").length;
    const inProgress = orders.filter(o => o.status === "in-progress").length;
    const completed = orders.filter(o => o.status === "completed").length;
    const avgPrep = (() => {
      const done = orders.filter(o => o.status === "completed" && o.prepMinutes > 0);
      if (!done.length) return 0;
      return Math.round(done.reduce((s, o) => s + o.prepMinutes, 0) / done.length);
    })();
    return [{
      label: "Pending",
      value: pending,
      icon: <FaHourglassHalf />,
      color: "#B83D27"
    }, {
      label: "In-Progress",
      value: inProgress,
      icon: <FaFire />,
      color: "#B83D27"
    }, {
      label: "Completed",
      value: completed,
      icon: <FaCheckCircle />,
      color: "#B83D27"
    }, {
      label: "Avg Prep (m)",
      value: avgPrep,
      icon: <FaUtensils />,
      color: "#B83D27"
    }];
  }, [orders]);
  return <div className="space-y-10 ">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg ws-page-heading">
        <h1 className="text-4xl font-bold mb-2 ws-page-title">Good things on the pass.</h1>
        <p className="text-white/90 text-lg">Real-time overview of active restaurant orders.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ws-stats">
        {stats.map((s, i) => <div key={i} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300  p-6 flex items-center gap-5 ws-panel">
            <div className="p-4 rounded-xl bg-gray-50 flex items-center justify-center" style={{
          color: s.color
        }}>
              <div className="text-2xl">{s.icon}</div>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{s.label}</p>
              <h2 className="text-2xl font-bold text-gray-800">{s.value}</h2>
            </div>
          </div>)}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {["all", "pending", "in-progress", "completed"].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors duration-200 ${filter === f ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}>
            {f.replace("-", " ").toUpperCase()}
          </button>)}
      </div>

      {/* Orders Board */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 overflow-hidden border border-gray-100 ws-panel">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Orders Board</h2>
          <span className="text-sm text-gray-500">Showing {filtered.length} / {orders.length}</span>
        </div>
        <div className="overflow-x-auto w-full ws-table-wrap">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-red-50 text-red-600 uppercase text-sm tracking-wider border-b border-gray-200">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Table</th>
                <th className="p-3 w-1/2 sm:w-1/3">Items</th>
                <th className="p-3">Status</th>
                <th className="p-3">Placed</th>
                <th className="p-3">Prep</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 && <tr>
                  <td colSpan={7} className="text-center p-6 text-gray-500 italic bg-gray-50">No orders match filter.</td>
                </tr>}
              {filtered.map(o => <tr key={o.id} className="hover:bg-red-50/40 transition-all duration-200">
                  <td className="p-3 font-medium text-gray-800 whitespace-nowrap">{o.id}</td>
                  <td className="p-3 text-gray-700">{o.table}</td>
                  <td className="p-3 text-gray-700 align-top whitespace-normal break-words max-w-[320px]">
                    <ul className="list-disc list-inside space-y-1 break-words">
                      {o.items.map(it => <li key={it}>{it}</li>)}
                    </ul>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold tracking-wide inline-flex items-center gap-1 ${o.status === "pending" ? "bg-yellow-100 text-yellow-700" : o.status === "in-progress" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>{o.status.toUpperCase()}</span>
                  </td>
                  <td className="p-3 text-gray-600 whitespace-nowrap">{timeAgo(o.placedAt)} ago</td>
                  <td className="p-3 text-gray-600">{o.status === "in-progress" || o.status === "completed" ? o.prepMinutes : "-"}</td>
                  <td className="p-3">
                    {o.status !== "completed" && <button onClick={() => handleAdvance(o.id)} className="text-xs font-semibold px-3 py-2 rounded-lg bg-[var(--button)] text-white hover:bg-[#36503D] transition-colors">
                        {o.status === "pending" ? "Start" : "Complete"}
                      </button>}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}
function timeAgo(date) {
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `${days}d`;
}
export default KitchenDashboard;

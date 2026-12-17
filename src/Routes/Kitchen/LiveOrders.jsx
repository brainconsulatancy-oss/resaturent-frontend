import React, { useMemo, useState } from "react";
import { FaClock, FaCheckCircle, FaConciergeBell, FaExclamationTriangle } from "react-icons/fa";
const initialLiveOrders = [{
  id: "ORD-201",
  table: 3,
  items: ["Chicken Tikka", "Butter Naan", "Sweet Lassi"],
  note: "Allergy: peanuts — no peanut oil, please.",
  status: "preparing",
  placedAt: new Date(Date.now() - 7 * 60 * 1000)
}, {
  id: "ORD-202",
  table: 6,
  items: ["Paneer Butter Masala", "Garlic Naan"],
  note: "Less butter on naan.",
  status: "ready",
  placedAt: new Date(Date.now() - 15 * 60 * 1000)
}, {
  id: "ORD-203",
  table: 1,
  items: ["Veg Biryani", "Raita"],
  note: "Extra spicy biryani.",
  status: "preparing",
  placedAt: new Date(Date.now() - 2 * 60 * 1000)
}, {
  id: "ORD-204",
  table: 9,
  items: ["Margarita", "Fries", "Bruschetta"],
  status: "ready",
  placedAt: new Date(Date.now() - 22 * 60 * 1000)
}, {
  id: "ORD-205",
  table: 4,
  items: ["Dal Tadka", "Jeera Rice", "Papad"],
  status: "served",
  placedAt: new Date(Date.now() - 35 * 60 * 1000)
}, {
  id: "ORD-206",
  table: 7,
  items: ["Tandoori Roti", "Kadai Paneer", "Gulab Jamun"],
  note: "No onions in gravy.",
  status: "preparing",
  placedAt: new Date(Date.now() - 9 * 60 * 1000)
}, {
  id: "ORD-207",
  table: 11,
  items: ["Grilled Chicken", "Mashed Potatoes"],
  note: "Allergy: dairy — use oil instead of butter.",
  status: "preparing",
  placedAt: new Date(Date.now() - 4 * 60 * 1000)
}, {
  id: "ORD-208",
  table: 12,
  items: ["Caesar Salad", "Minestrone Soup"],
  note: "Gluten-free croutons if available.",
  status: "ready",
  placedAt: new Date(Date.now() - 18 * 60 * 1000)
}];
const statusStyles = {
  preparing: {
    chip: "bg-yellow-100 text-yellow-700",
    icon: <FaClock className="text-yellow-600" />,
    label: "Preparing"
  },
  ready: {
    chip: "bg-blue-100 text-blue-700",
    icon: <FaConciergeBell className="text-blue-600" />,
    label: "Ready"
  },
  served: {
    chip: "bg-green-100 text-green-700",
    icon: <FaCheckCircle className="text-green-600" />,
    label: "Served"
  }
};
export default function LiveOrders() {
  const [orders, setOrders] = useState(initialLiveOrders);
  const [filter, setFilter] = useState("all");
  const handleAdvance = id => {
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      if (o.status === "preparing") return {
        ...o,
        status: "ready"
      };
      if (o.status === "ready") return {
        ...o,
        status: "served"
      };
      return o;
    }));
  };
  const visible = useMemo(() => {
    if (filter === "all") {
      return orders.filter(o => o.status !== "served");
    }
    return orders.filter(o => o.status === filter);
  }, [orders, filter]);
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg ws-page-heading">
        <h1 className="text-4xl font-bold mb-2 ws-page-title">The live order board.</h1>
        <p className="text-white/90 text-lg">Track active orders in real-time.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {["all", "preparing", "ready", "served"].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors duration-200 ${filter === f ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}>
            {f === "all" ? "ACTIVE" : f.replace("-", " ").toUpperCase()}
          </button>)}
      </div>

      {/* Cards Board */}
      <div className="bg-white rounded-2xl shadow-lg p-8 overflow-hidden border border-gray-100 ws-panel">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Active Orders</h2>
          <span className="text-sm text-gray-500">Showing {visible.length} / {orders.length}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.length === 0 && <div className="col-span-full text-center text-gray-500 bg-white rounded-2xl p-12 border border-gray-100 ws-panel">
              No orders to show.
            </div>}

          {visible.map(o => <div key={o.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300  p-6 flex flex-col gap-4 ws-panel ws-kitchen-card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase">Order</div>
                  <div className="text-lg font-bold text-gray-900">{o.id}</div>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${statusStyles[o.status].chip}`}>
                  {statusStyles[o.status].icon}
                  {statusStyles[o.status].label}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div>
                  <span className="font-semibold text-gray-800">Table:</span> {o.table}
                </div>
                <div className="whitespace-nowrap">Placed {timeAgo(o.placedAt)} ago</div>
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Items</div>
                <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                  {o.items.map(it => <li key={it} className="break-words">{it}</li>)}
                </ul>
              </div>

              {o.note && <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-3 text-sm text-yellow-800 flex items-start gap-2">
                  <FaExclamationTriangle className="mt-0.5 text-yellow-600" />
                  <div>
                    <div className="text-xs uppercase font-semibold tracking-wide text-yellow-700">Note</div>
                    <div className="whitespace-pre-wrap break-words">{o.note}</div>
                  </div>
                </div>}

              <div className="mt-auto flex gap-2">
                {o.status !== "served" && <button onClick={() => handleAdvance(o.id)} className="text-xs font-semibold px-3 py-2 rounded-lg bg-[var(--button)] text-white hover:bg-[#36503D] transition-colors">
                    {o.status === "preparing" ? "Mark Ready" : "Mark Served"}
                  </button>}
                {o.status === "served" && <span className="text-xs text-green-600 font-semibold">Served</span>}
              </div>
            </div>)}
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

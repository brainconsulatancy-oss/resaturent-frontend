import React, { useMemo } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ComposedChart, Area } from "recharts";
import { FaUsers, FaMoneyBill, FaShoppingCart, FaChartLine } from "react-icons/fa";
import { orders, menuData, trendingDishes } from "../../constants"; // from constants(index.js)
export default function AdminDashboard() {
  // calculate the dashboard stats
  const totalUsers = 2350; // Placeholder (can be replaced with backend count)
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const growth = "+12%"; // Mocked for now
  const ordersToday = Math.floor(Math.random() * 200) + 250; // Simulate today's data

  const stats = [{
    label: "Total Users",
    value: totalUsers.toLocaleString(),
    icon: <FaUsers />,
    color: "#B83D27"
  }, {
    label: "Revenue",
    value: `₹${totalRevenue.toLocaleString()}`,
    icon: <FaMoneyBill />,
    color: "#B83D27"
  }, {
    label: "Orders Today",
    value: ordersToday,
    icon: <FaShoppingCart />,
    color: "#B83D27"
  }, {
    label: "Growth",
    value: growth,
    icon: <FaChartLine />,
    color: "#B83D27"
  }];

  // Performance Graph (Dynamic using random simulation)
  const performanceData = useMemo(() => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map(day => ({
      day,
      orders: Math.floor(Math.random() * 400) + 200,
      revenue: Math.floor(Math.random() * 50000) + 30000
    }));
  }, []);
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg ws-page-heading">
        <h1 className="text-4xl font-bold mb-2 ws-page-title">Your restaurant, in rhythm.</h1>
        <p className="text-white/90 text-lg">
          Here’s an overview of today’s performance and activity.
        </p>
      </div>

      {/* Stats Cards */}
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

      {/* Performance Graph */}
      <div className="bg-white/80 rounded-2xl shadow p-8 border border-gray-100 ws-panel">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Performance Overview
        </h2>

        <div className="w-full h-100">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={performanceData} margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0
          }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#B83D27" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#B83D27" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" tick={{
              fill: "#6b7280"
            }} />
              <YAxis tick={{
              fill: "#6b7280"
            }} yAxisId="revenue" /><YAxis yAxisId="secondary" orientation="right" axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px"
            }} />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#B83D27" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue (₹)" isAnimationActive={false} yAxisId="revenue" />
              <Line type="monotone" dataKey="orders" stroke="#738560" strokeWidth={3} name="Orders" dot={{
              fill: "#738560",
              r: 5
            }} isAnimationActive={false} yAxisId="secondary" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trending Section (from index.js) */}
      <div className="py-4">
        <h2 className="text-2xl font-semibold mb-8 text-gray-800">
          Trending Dishes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {trendingDishes.slice(0, 6).map(dish => <div key={dish.id} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ws-panel">
              <img src={dish.image} alt={dish.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {dish.name}
                </h3>
                <p className="text-sm text-gray-500">{dish.category}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="font-bold text-[#B83D27]">₹{dish.price}</span>
                  <span className="text-yellow-500 text-sm">⭐ {dish.rating}</span>
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </div>;
}

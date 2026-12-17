import React, { useMemo } from "react";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { orders, menuData } from "../../constants"; // from constants(index.js)

export default function DailySales() {
  //Generate Weekly Sales Data (from constants)
  const salesData = useMemo(() => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map(day => ({
      name: day,
      sales: Math.floor(Math.random() * 10000) + 2000 // mock dynamic data
    }));
  }, []);

  // Calculate summary stats from orders
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const avgOrderValue = totalRevenue / totalOrders;
  const returningCustomers = 65 + Math.floor(Math.random() * 10); // mock data

  //Dynamically compute top categories from menuData
  const categories = ["lunch", "dinner", "dessert", "drinks"];
  const topItems = categories.map(cat => {
    const items = menuData[cat];
    const qty = Math.floor(Math.random() * 60) + 20;
    const total = items.reduce((sum, i) => sum + i.price, 0);
    return {
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
      qty,
      revenue: `₹${(total * qty * 0.5).toFixed(0)}`
    };
  });
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg ws-page-heading">
        <h1 className="text-4xl font-bold mb-2 ws-page-title">Your daily sales.</h1>
        <p className="text-white/90 text-lg">
          Track your restaurant’s daily sales performance and key insights.
        </p>
      </div>

      {/* Sales Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ws-stats">
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between border border-gray-200 hover:shadow-lg transition ws-panel">
          <h2 className="text-gray-500 text-sm font-semibold uppercase">
            Today’s Orders
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">{totalOrders}</p>
          <span className="text-sm text-[#B83D27] font-semibold mt-1">
            +8% from yesterday
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between border border-gray-200 hover:shadow-lg transition ws-panel">
          <h2 className="text-gray-500 text-sm font-semibold uppercase">
            Total Revenue
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            ₹{totalRevenue.toLocaleString()}
          </p>
          <span className="text-sm text-[#B83D27] font-semibold mt-1">
            +12% from yesterday
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between border border-gray-200 hover:shadow-lg transition ws-panel">
          <h2 className="text-gray-500 text-sm font-semibold uppercase">
            Avg. Order Value
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            ₹{avgOrderValue.toFixed(0)}
          </p>
          <span className="text-sm text-[#B83D27] font-semibold mt-1">
            Stable
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between border border-gray-200 hover:shadow-lg transition ws-panel">
          <h2 className="text-gray-500 text-sm font-semibold uppercase">
            Returning Customers
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {returningCustomers}%
          </p>
          <span className="text-sm text-[#B83D27] font-semibold mt-1">
            +5% growth
          </span>
        </div>
      </div>

      {/*Weekly Sales Bar Graph */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 ws-panel">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Weekly Sales Trend
        </h2>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#B83D27" radius={[8, 8, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/*Top Items Table */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 ws-panel ws-table-wrap">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Top Selling Categories
        </h2>
        <table className="w-full text-left border-collapse">
          <thead className="bg-red-50 text-red-600 uppercase text-sm border-b border-gray-200">
            <tr>
              <th className="p-3">Category</th>
              <th className="p-3">Quantity Sold</th>
              <th className="p-3">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {topItems.map((item, idx) => <tr key={idx} className="hover:bg-red-50/50 transition-all duration-200">
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3">{item.qty}</td>
                <td className="p-3 font-semibold text-[#B83D27]">
                  {item.revenue}
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
}

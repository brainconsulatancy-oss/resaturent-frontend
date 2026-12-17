import React, { useMemo } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { orders } from "../../constants"; //  from constants(index.js)

export default function Analytics() {
  //Generate monthly sales analytics from orders constant
  const monthlyData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    return months.map((month, idx) => {
      const monthlyOrders = orders.slice(0, Math.floor(Math.random() * orders.length));
      const sales = monthlyOrders.reduce((sum, o) => sum + o.total, 0) + idx * 5000;
      return {
        month,
        sales
      };
    });
  }, []);

  //Summary stats
  const totalSales = monthlyData.reduce((sum, d) => sum + d.sales, 0);
  const avgSales = Math.round(totalSales / monthlyData.length);
  const highestMonth = monthlyData.reduce((max, d) => d.sales > max.sales ? d : max);
  const growthPercent = (monthlyData[monthlyData.length - 1].sales - monthlyData[0].sales) / monthlyData[0].sales * 100;
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between ws-page-heading">
        <div>
          <h1 className="text-4xl font-bold mb-1 ws-page-title">The bigger picture.</h1>
          <p className="text-white/90 text-sm">
            Gain insights into your restaurant’s performance over the last 6 months.
          </p>
        </div>
      </div>

      {/*Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ws-stats">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase">
            Total Sales
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            ₹{totalSales.toLocaleString()}
          </p>
          <span className="text-sm text-[#B83D27] font-semibold">
            +{growthPercent.toFixed(1)}% since January
          </span>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase">
            Average Monthly Sales
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            ₹{avgSales.toLocaleString()}
          </p>
          <span className="text-sm text-[#B83D27] font-semibold">Last 6 months</span>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase">
            Highest Month
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">{highestMonth.month}</p>
          <span className="text-sm text-green-600 font-semibold">
            ₹{highestMonth.sales.toLocaleString()}
          </span>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 ws-panel">
          <h2 className="text-sm text-gray-500 font-semibold uppercase">
            Growth Rate
          </h2>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {growthPercent.toFixed(1)}%
          </p>
          <span className="text-sm text-gray-500 font-semibold">From Jan to Jun</span>
        </div>
      </div>

      {/*Chart Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 ws-panel">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Monthly Sales Trend
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{
            fill: "#6b7280"
          }} />
            <YAxis tick={{
            fill: "#6b7280"
          }} />
            <Tooltip contentStyle={{
            backgroundColor: "#fff",
            borderRadius: "10px",
            border: "1px solid #e5e7eb"
          }} />
            <Line type="monotone" dataKey="sales" stroke="#B83D27" strokeWidth={3} dot={{
            r: 5,
            fill: "#B83D27"
          }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>;
}

import React, { useMemo } from "react";
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Bar, Legend, ResponsiveContainer } from "recharts";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { orders } from "../../constants"; // from constants(index.js)

export default function RevenueReports() {
  //Generate monthly report dynamically based on orders data
  const reports = useMemo(() => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // Simulated revenue + growth data derived from order totals
    return months.slice(0, 6).map((month, idx) => {
      const monthlyOrders = orders.slice(0, Math.floor(Math.random() * orders.length));
      const revenue = monthlyOrders.reduce((sum, o) => sum + o.total, 0) + idx * 10000;
      const growth = Math.floor(Math.random() * 20) + 5; // 5–25% growth range
      return {
        month,
        revenue,
        growth
      };
    });
  }, []);

  //Calculate totals
  const totalRevenue = reports.reduce((sum, r) => sum + r.revenue, 0);
  const avgGrowth = (reports.reduce((sum, r) => sum + r.growth, 0) / reports.length).toFixed(1);
  const bestMonth = reports.reduce((max, r) => r.revenue > max.revenue ? r : max);
  return <div className="space-y-10">
      {/* Header */}
      <div className="bg-[var(--button)] text-white rounded-2xl p-8 shadow-lg ws-page-heading">
        <h1 className="text-4xl font-bold mb-2 ws-page-title">Your revenue, at a glance.</h1>
        <p className="text-white/90 text-lg">
          Track monthly revenue, growth, and trends at a glance.
        </p>
      </div>

      {/*Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ws-stats">
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex flex-col gap-2 ws-panel">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">
            Total Revenue
          </h2>
          <p className="text-3xl font-bold text-gray-800">
            ₹{totalRevenue.toLocaleString()}
          </p>
          <span className="text-sm text-[#B83D27] font-semibold">
            +{avgGrowth}% Avg. Growth
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex flex-col gap-2 ws-panel">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">
            Best Month
          </h2>
          <p className="text-3xl font-bold text-gray-800">{bestMonth.month}</p>
          <span className="text-sm text-green-600 font-semibold">
            ₹{bestMonth.revenue.toLocaleString()}
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex flex-col gap-2 ws-panel">
          <h2 className="text-sm font-semibold text-gray-500 uppercase">
            Average Growth
          </h2>
          <p className="text-3xl font-bold text-gray-800">{avgGrowth}%</p>
          <span className="text-sm text-gray-500 font-semibold">
            Across 6 months
          </span>
        </div>
      </div>

      {/*Chart Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 ws-panel">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Revenue Trend
        </h2>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={reports}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="revenue" /><YAxis yAxisId="secondary" orientation="right" axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#B83D27" radius={[5, 5, 0, 0]} isAnimationActive={false} yAxisId="revenue" />
              <Line type="monotone" dataKey="growth" stroke="#738560" strokeWidth={3} dot={{
              fill: "#738560",
              r: 6
            }} isAnimationActive={false} yAxisId="secondary" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/*Table Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 overflow-hidden border border-gray-100 ws-panel ws-table-wrap">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Monthly Breakdown
        </h2>
        <table className="w-full text-left border-collapse">
          <thead className="bg-red-50 text-red-600 uppercase text-sm tracking-wider border-b border-gray-200">
            <tr>
              <th className="p-3">Month</th>
              <th className="p-3">Revenue</th>
              <th className="p-3">Growth</th>
              <th className="p-3">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reports.map(r => <tr key={r.month} className="hover:bg-red-50/40 transition-all duration-200">
                <td className="p-3 font-medium text-gray-800">{r.month}</td>
                <td className="p-3 font-semibold text-gray-700">
                  ₹{r.revenue.toLocaleString()}
                </td>
                <td className={`p-3 font-semibold ${r.growth >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {r.growth >= 0 ? <span className="flex items-center gap-1">
                      <FaArrowUp /> +{r.growth}%
                    </span> : <span className="flex items-center gap-1">
                      <FaArrowDown /> {r.growth}%
                    </span>}
                </td>
                <td className="p-3">
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--button)]" style={{
                  width: `${r.growth + 20}%`
                }}></div>
                  </div>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
}

import React from "react";
import { orders } from "../../constants";
const STATUS_STYLES = {
  Completed: "bg-green-100 text-green-800 ring-green-200",
  Processing: "bg-blue-100 text-blue-800 ring-blue-200",
  Rejected: "bg-red-100 text-red-800 ring-red-200",
  Delivered: "bg-green-100 text-green-800 ring-green-200",
  "In Progress": "bg-blue-100 text-blue-800 ring-blue-200"
};
function formatCurrency(n) {
  return n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD"
  });
}
export const OrderHistory = () => {
  return <div className="px-6 py-6 min-h-screen text-gray-900">
      <h1 className="text-4xl md:text-5xl text-center mb-8 ws-page-title">Your orders.</h1>
      <div className="grid grid-cols-2 gap-6 ws-order-grid">
        {orders.map(order => <article key={order.number} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-7 ws-panel">
            <div className="flex flex-col gap-6 md:grid md:grid-cols-12 md:items-center">
              <div className="md:col-span-3">
                <div className="text-gray-900 font-semibold">Order {order.number}</div>
                <div className="text-sm text-gray-500">
                  {order.date} • {order.time}
                </div>
              </div>

              <div className="md:col-span-6 flex items-start gap-4">
                <div className="min-w-0">
                  <div className="font-semibold text-gray-900">
                    {order.product.title}
                  </div>
                  <div className="text-sm text-gray-500">
                    {order.product.subtitle}
                  </div>
                  <div className="text-sm text-gray-700 mt-1">
                    {formatCurrency(order.product.price)} • Qty {order.product.qty}
                  </div>
                  {order.product.extraItems > 0 && <div className="text-sm text-gray-500">+ {order.product.extraItems} item{order.product.extraItems > 1 ? "s" : ""}</div>}
                </div>
              </div>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                <div className="text-right">
                  <div className="text-sm text-gray-500">Total</div>
                  <div className="text-2xl font-semibold text-gray-900">
                    {formatCurrency(order.total)}
                  </div>
                </div>
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ring-1 ${STATUS_STYLES[order.status] || "bg-gray-100 text-gray-700 ring-gray-200"}`}>
                  {order.status}
                </span>
              </div>
            </div>
          </article>)}
      </div>
    </div>;
};

import { useState } from "react";
import { FaClock, FaCheckCircle, FaDollarSign } from "react-icons/fa";

// Local lightweight Card/Button implementations (inlined per-page)
const Card = ({
  children,
  className = "",
  style,
  ...props
}) => <div className={`bg-white rounded-2xl ${className} ws-panel`} style={style} {...props}>
    {children}
  </div>;
const CardHeader = ({
  children,
  className = ""
}) => <div className={className}>{children}</div>;
const CardTitle = ({
  children,
  className = ""
}) => <h3 className={className}>{children}</h3>;
const CardContent = ({
  children,
  className = ""
}) => <div className={className}>{children}</div>;
const Button = ({
  children,
  className = "",
  ...props
}) => <button className={`px-4 py-2 rounded ${className}`} {...props}>
    {children}
  </button>;
const initialOrders = [{
  id: "ORD-001",
  tableNumber: 5,
  items: ["Margherita Pizza", "Caesar Salad", "Iced Tea x2"],
  status: "New",
  time: "10:30 AM",
  total: 45.99
}, {
  id: "ORD-002",
  tableNumber: 12,
  items: ["Grilled Chicken", "French Fries", "Coca Cola"],
  status: "Preparing",
  time: "10:45 AM",
  total: 32.5
}, {
  id: "ORD-003",
  tableNumber: 8,
  items: ["Pasta Carbonara", "Garlic Bread", "Red Wine"],
  status: "Ready",
  time: "10:15 AM",
  total: 52.0
}, {
  id: "ORD-004",
  tableNumber: 3,
  items: ["Burger Deluxe", "Onion Rings", "Milkshake"],
  status: "Preparing",
  time: "10:50 AM",
  total: 38.75
}];
const statusConfig = {
  New: {
    variant: "info",
    nextStatus: "Preparing"
  },
  Preparing: {
    variant: "warning",
    nextStatus: "Ready"
  },
  Ready: {
    variant: "success",
    nextStatus: "Served"
  },
  Served: {
    variant: "default",
    nextStatus: null
  }
};
export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const updateOrderStatus = orderId => {
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        const nextStatus = statusConfig[order.status].nextStatus;
        if (nextStatus) {
          return {
            ...order,
            status: nextStatus
          };
        }
      }
      return order;
    }));
  };
  const getStatusVariant = status => {
    switch (status) {
      case "New":
        return "bg-info text-info-foreground shadow-[0_0_15px_hsl(217_91%_60%/0.3)] ";
      case "Preparing":
        return "bg-warning text-warning-foreground shadow-[0_0_12px_hsl(45_93%_47%/0.3)]";
      case "Ready":
        return "bg-success text-success-foreground shadow-[0_0_12px_hsl(142_71%_45%/0.3)]";
      case "Served":
        return "bg-muted text-muted-foreground";
    }
  };
  const getStatusIcon = status => {
    switch (status) {
      case "New":
        return <FaClock />;
      case "Preparing":
        return <FaClock />;
      case "Ready":
        return <FaCheckCircle />;
      case "Served":
        return <FaCheckCircle />;
    }
  };
  const activeOrders = orders.filter(o => o.status !== "Served");
  return <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-warm bg-clip-text text-black-transparent ws-page-title">Every order, in view.</h1>
          <p className="text-muted-foreground">Manage and track all restaurant orders</p>
        </div>
        <div className="flex items-center gap-4 px-6 py-3 bg-card rounded-lg shadow-soft border ws-panel">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{activeOrders.length}</div>
            <div className="text-xs text-muted-foreground">Active</div>
          </div>
          <div className="h-10 w-px bg-border"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {orders.filter(o => o.status === "Served").length}
            </div>
            <div className="text-xs text-muted-foreground">Served</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {orders.map((order, index) => <Card key={order.id} className="group shadow-soft hover:shadow-strong transition-all duration-300  border-2 hover:border-primary/20 overflow-hidden animate-scale-in ws-order-card" style={{
        animationDelay: `${index * 50}ms`
      }}>
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-warm opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <span className="text-2xl">{getStatusIcon(order.status)}</span>
                  {order.id}
                </CardTitle>
                <div className={`${getStatusVariant(order.status)} font-semibold px-3 py-1 transition-all`}>
                  {order.status}
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                <span className="flex items-center gap-1.5 px-2 py-1 bg-muted/50 rounded">
                  <FaClock className="h-3.5 w-3.5" />
                  {order.time}
                </span>
                <span className="font-semibold px-2 py-1 bg-primary/10 text-primary rounded">
                  Table {order.tableNumber}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/30 rounded-lg p-3">
                <h4 className="text-sm font-semibold mb-2 text-foreground">Order Items:</h4>
                <ul className="text-sm space-y-1.5">
                  {order.items.map((item, idx) => <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-warm" />
                      {item}
                    </li>)}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-dashed">
                <div className="flex items-center gap-1.5">
                  <FaDollarSign className="h-5 w-5 text-success" />
                  <span className="text-2xl font-bold text-success">${order.total.toFixed(2)}</span>
                </div>
                {statusConfig[order.status].nextStatus && <Button size="sm" onClick={() => updateOrderStatus(order.id)} className="bg-gradient-warm hover:shadow-medium transition-all ">
                    <FaCheckCircle className="h-4 w-4 mr-1.5" />
                    {statusConfig[order.status].nextStatus}
                  </Button>}
              </div>
            </CardContent>
          </Card>)}
      </div>
    </div>;
}

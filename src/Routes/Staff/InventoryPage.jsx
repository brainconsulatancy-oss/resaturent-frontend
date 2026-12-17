import { FaExclamationTriangle, FaCheckCircle, FaBox } from "react-icons/fa";
// Local lightweight Card components (styled to match app)
const Card = ({
  children,
  className = "",
  style,
  ...props
}) => <div className={`rounded-2xl border border-gray-200 bg-white/90 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_6px_28px_rgba(0,0,0,0.1)] ${className} ws-panel`} style={style} {...props}>
    {children}
  </div>;
const CardHeader = ({
  children,
  className = ""
}) => <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>;
const CardTitle = ({
  children,
  className = ""
}) => <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const CardContent = ({
  children,
  className = ""
}) => <div className={`p-6 pt-0 ${className}`}>{children}</div>;
const inventory = [{
  id: 1,
  name: "Tomatoes",
  quantity: 45,
  unit: "kg",
  minStock: 20,
  maxStock: 100
}, {
  id: 2,
  name: "Chicken Breast",
  quantity: 18,
  unit: "kg",
  minStock: 15,
  maxStock: 50
}, {
  id: 3,
  name: "Pasta",
  quantity: 12,
  unit: "kg",
  minStock: 10,
  maxStock: 40
}, {
  id: 4,
  name: "Mozzarella Cheese",
  quantity: 8,
  unit: "kg",
  minStock: 10,
  maxStock: 30
}, {
  id: 5,
  name: "Lettuce",
  quantity: 25,
  unit: "kg",
  minStock: 15,
  maxStock: 50
}, {
  id: 6,
  name: "Olive Oil",
  quantity: 35,
  unit: "L",
  minStock: 20,
  maxStock: 60
}, {
  id: 7,
  name: "Flour",
  quantity: 5,
  unit: "kg",
  minStock: 20,
  maxStock: 100
}, {
  id: 8,
  name: "Ground Beef",
  quantity: 42,
  unit: "kg",
  minStock: 25,
  maxStock: 80
}, {
  id: 9,
  name: "Onions",
  quantity: 30,
  unit: "kg",
  minStock: 15,
  maxStock: 60
}, {
  id: 10,
  name: "Garlic",
  quantity: 15,
  unit: "kg",
  minStock: 10,
  maxStock: 40
}];
export default function InventoryPage() {
  const getStockStatus = item => {
    const percentage = item.quantity / item.maxStock * 100;
    if (item.quantity <= item.minStock) {
      return {
        status: "low",
        icon: FaExclamationTriangle
      };
    } else if (percentage >= 70) {
      return {
        status: "good",
        icon: FaCheckCircle
      };
    } else {
      return {
        status: "medium",
        icon: FaBox
      };
    }
  };
  return <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight ws-page-title">Ingredients, in order.</h1>
        <p className="text-muted-foreground">Monitor stock levels and manage ingredients</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {inventory.map(item => {
        const stockStatus = getStockStatus(item);
        const percentage = item.quantity / item.maxStock * 100;
        const StatusIcon = stockStatus.icon;
        return <Card key={item.id} className="shadow-soft hover:shadow-medium transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{item.name}</CardTitle>
                  <StatusIcon className={`h-5 w-5 ${stockStatus.status === "low" ? "text-destructive" : stockStatus.status === "good" ? "text-success" : "text-warning"}`} />
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current Stock</span>
                    <span className="font-bold text-lg">
                      {item.quantity} {item.unit}
                    </span>
                  </div>

                  {/* <Progress value={percentage} className="h-2" /> */}

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      Min: {item.minStock} {item.unit}
                    </span>
                    <span>
                      Max: {item.maxStock} {item.unit}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  {item.quantity <= item.minStock ? <span variant="destructive" className="w-full justify-center">
                      <FaExclamationTriangle className="h-3 w-3 mr-1" />
                      Low Stock - Reorder Required
                    </span> : percentage >= 70 ? <span className="w-full justify-center bg-success text-success-foreground">
                      <FaCheckCircle className="h-3 w-3 mr-1" />
                      Stock Level Good
                    </span> : <span className="w-full justify-center bg-warning text-warning-foreground">
                      <FaBox className="h-3 w-3 mr-1" />
                      Stock Level Moderate
                    </span>}
                </div>
              </CardContent>
            </Card>;
      })}
      </div>
    </div>;
}

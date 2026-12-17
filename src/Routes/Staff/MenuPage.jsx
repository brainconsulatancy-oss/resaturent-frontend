import { useState } from "react";
import { FaDollarSign } from "react-icons/fa";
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
const initialMenu = [{
  id: 1,
  name: "Margherita Pizza",
  category: "Main Course",
  price: 15.99,
  available: true
}, {
  id: 2,
  name: "Caesar Salad",
  category: "Appetizer",
  price: 8.99,
  available: true
}, {
  id: 3,
  name: "Grilled Chicken",
  category: "Main Course",
  price: 18.5,
  available: true
}, {
  id: 4,
  name: "Pasta Carbonara",
  category: "Main Course",
  price: 16.99,
  available: false
}, {
  id: 5,
  name: "French Fries",
  category: "Side Dish",
  price: 4.99,
  available: true
}, {
  id: 6,
  name: "Garlic Bread",
  category: "Appetizer",
  price: 5.99,
  available: true
}, {
  id: 7,
  name: "Burger Deluxe",
  category: "Main Course",
  price: 14.99,
  available: true
}, {
  id: 8,
  name: "Chocolate Cake",
  category: "Dessert",
  price: 7.99,
  available: false
}, {
  id: 9,
  name: "Iced Tea",
  category: "Beverage",
  price: 3.5,
  available: true
}, {
  id: 10,
  name: "Red Wine",
  category: "Beverage",
  price: 12.99,
  available: true
}];
export default function MenuPage() {
  const [menu, setMenu] = useState(initialMenu);

  // const toggleAvailability = (itemId) => {
  //   setMenu(
  //     menu.map((item) =>
  //       item.id === itemId ? { ...item, available: !item.available } : item
  //     )
  //   );
  // };

  const categories = Array.from(new Set(menu.map(item => item.category)));
  return <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight ws-page-title">Your menu.</h1>
        <p className="text-muted-foreground">
          Manage menu items and availability
        </p>
      </div>

      <div className="space-y-8">
        {categories.map(category => <Card key={category} className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-xl">{category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {menu.filter(item => item.category === category).map(item => <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors ws-panel">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h4 className="font-medium">{item.name}</h4>
                          {!item.available && <span className="border-transparent bg-primary text-primary-foreground hover:bg-primary/80" variant="destructive">Out of Stock</span>}
                        </div>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <FaDollarSign className="h-3 w-3" />
                          {item.price.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="text-sm text-muted-foreground">
                          {item.available ? "Available" : "Unavailable"}
                        </label>
                      
                      </div>
                    </div>)}
              </div>
            </CardContent>
          </Card>)}
      </div>
    </div>;
}

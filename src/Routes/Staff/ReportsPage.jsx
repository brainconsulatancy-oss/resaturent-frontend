import { FaDollarSign, FaShoppingCart, FaUsers, FaChartLine } from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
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
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
const dailySalesData = [{
  day: "Mon",
  sales: 4200,
  orders: 45
}, {
  day: "Tue",
  sales: 3800,
  orders: 38
}, {
  day: "Wed",
  sales: 5100,
  orders: 52
}, {
  day: "Thu",
  sales: 4600,
  orders: 48
}, {
  day: "Fri",
  sales: 6800,
  orders: 68
}, {
  day: "Sat",
  sales: 8200,
  orders: 82
}, {
  day: "Sun",
  sales: 7500,
  orders: 75
}];
const stats = [{
  title: "Total Sales",
  value: "$40,200",
  change: "+12.5%",
  icon: FaDollarSign,
  color: "text-success"
}, {
  title: "Total Orders",
  value: "408",
  change: "+8.2%",
  icon: FaShoppingCart,
  color: "text-info"
}, {
  title: "Reservations",
  value: "124",
  change: "+15.3%",
  icon: FaUsers,
  color: "text-warning"
}, {
  title: "Avg Order Value",
  value: "$98.50",
  change: "+4.1%",
  icon: FaChartLine,
  color: "text-primary"
}];
export default function ReportsPage() {
  return <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight ws-page-title">Your service, in numbers.</h1>
        <p className="text-muted-foreground">Track performance and business insights</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 ws-stats">
        {stats.map(stat => {
        const Icon = stat.icon;
        return <Card key={stat.title} className="shadow-soft hover:shadow-medium transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-success mt-1">
                  {stat.change} from last week
                </p>
              </CardContent>
            </Card>;
      })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Daily Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip contentStyle={{
                backgroundColor: '#FCFAF4',
                border: '1px solid #D4D6C9',
                borderRadius: '8px'
              }} />
                <Bar dataKey="sales" fill="#B83D27" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Order Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip contentStyle={{
                backgroundColor: '#FCFAF4',
                border: '1px solid #D4D6C9',
                borderRadius: '8px'
              }} />
                <Line type="monotone" dataKey="orders" stroke="#738560" strokeWidth={3} dot={{
                fill: '#738560',
                r: 5
              }} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>;
}

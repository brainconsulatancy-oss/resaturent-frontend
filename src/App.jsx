import { lazy, Suspense } from 'react';
import { Route, Routes, BrowserRouter, useLocation } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import ScrollToTop from './components/ScrollToTop';

const namedPage = (load, name) => lazy(() => load().then(module => ({ default: module[name] })));
const CustomerLayout = lazy(() => import('./components/workspace/WorkspaceLayout'));
const Landing = lazy(() => import('./Routes/Landing/Landing'));
const Login = lazy(() => import('./Routes/Auth/User/Login'));
const Register = lazy(() => import('./Routes/Auth/User/Register'));
const StaffLogin = lazy(() => import('./Routes/Auth/Staff/Login'));
const StaffRegister = lazy(() => import('./Routes/Auth/Staff/Register'));
const Home = namedPage(() => import('./Routes/User/Home'), 'Home');
const UserProfile = namedPage(() => import('./Routes/User/UserProfile'), 'UserProfile');
const Menu = namedPage(() => import('./Routes/User/Menu'), 'Menu');
const Feedback = namedPage(() => import('./Routes/User/Feedback'), 'Feedback');
const OrderHistory = namedPage(() => import('./Routes/User/OrderHistory'), 'OrderHistory');
const Checkout = namedPage(() => import('./Routes/User/Checkout'), 'Checkout');
const Payment = namedPage(() => import('./Routes/User/Payment'), 'Payment');
const Error = namedPage(() => import('./Routes/Error'), 'Error');
const AdminLayout = lazy(() => import('./Routes/Admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./Routes/Admin/AdminDashboard'));
const Inventory = lazy(() => import('./Routes/Admin/Inventory'));
const Users = lazy(() => import('./Routes/Admin/Users'));
const Analytics = lazy(() => import('./Routes/Admin/Analytics'));
const Staffs = lazy(() => import('./Routes/Admin/Staffs'));
const DailySales = lazy(() => import('./Routes/Admin/DailySales'));
const RevenueReports = lazy(() => import('./Routes/Admin/RevenueReports'));
const KitchenDashboard = lazy(() => import('./Routes/Kitchen/KitchenDashboard'));
const KitchenLayout = lazy(() => import('./Routes/Kitchen/KitchenLayout'));
const LiveOrders = lazy(() => import('./Routes/Kitchen/LiveOrders'));
const DashboardLayout = namedPage(() => import('./Routes/Staff/DashboardLayout'), 'DashboardLayout');
const OrdersPage = lazy(() => import('./Routes/Staff/OrdersPage'));
const ReservationsPage = lazy(() => import('./Routes/Staff/ReservationsPage'));
const BillingPage = lazy(() => import('./Routes/Staff/BillingPage'));
const MenuPage = lazy(() => import('./Routes/Staff/MenuPage'));
const InventoryPage = lazy(() => import('./Routes/Staff/InventoryPage'));
const ReportsPage = lazy(() => import('./Routes/Staff/ReportsPage'));

function AppWrapper() {
  const location = useLocation();

  const isLandingRoute = location.pathname === '/' || location.pathname === '/welcome';

  // Keep dashboard navigation within authenticated customer pages.
  const isAuthRoute = ["/login", "/register", "/restaurant/login", "/restaurant/register", "/forgot-password"].includes(location.pathname);
  const isUserRoute = ["/home", "/user-profile", "/menu", "/feedback", "/my-order", "/checkout", "/payment"].includes(location.pathname);
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isKitchenRoute = location.pathname.startsWith("/kitchen");
  const isStaffRoute = location.pathname.startsWith("/staff");
  const isErrorRoute = !isAuthRoute && !isAdminRoute && !isKitchenRoute && !isStaffRoute && !isUserRoute && !isLandingRoute;
  const ContentWrapper = isAuthRoute || isErrorRoute ? 'main' : 'div';

  return (
    <div className={isAuthRoute || isErrorRoute || isLandingRoute ? "" : "bg-[var(--bg)]"}>
      <CartProvider>
        <ScrollToTop />

        <ContentWrapper className="min-h-screen"><Suspense fallback={<div role="status" className="min-h-[70vh] grid place-items-center text-sm">One moment...</div>}>
          <Routes>
            <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
            <Route path="/welcome" element={<Landing />} />
            {/* ------------------- AUTH ROUTES ------------------- */}
            <Route path="/login" element={<PublicRoute><Login/></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register/></PublicRoute>} />
            <Route path="/restaurant/login" element={<PublicRoute><StaffLogin/></PublicRoute>} />
            <Route path="/restaurant/register" element={<PublicRoute><StaffRegister/></PublicRoute>} />

            <Route element={<ProtectedRoute><CustomerLayout /></ProtectedRoute>}>
            {/* ------------------- USER ROUTES ------------------- */}
            <Route path="/home" element={<Home/>} />
            <Route path="/user-profile" element={<UserProfile/>} />
            <Route path="/menu" element={<Menu/>} />
            <Route path="/feedback" element={<Feedback/>} />
            <Route path="/my-order" element={<OrderHistory/>} />
            <Route path="/checkout" element={<Checkout/>} />
            <Route path="/payment" element={<Payment/>} />

            </Route>

            {/* ------------------- ADMIN ROUTES ------------------- */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} redirectTo="/restaurant/login"><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="daily-sales" element={<DailySales />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="revenue-reports" element={<RevenueReports />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="staffs" element={<Staffs />} />
              <Route path="users" element={<Users />} />
            </Route>

            {/* ------------------- KITCHEN ROUTES ------------------- */}
            <Route path="/kitchen" element={<ProtectedRoute allowedRoles={['kitchen']}><KitchenLayout /></ProtectedRoute>}>
              <Route index element={<KitchenDashboard />} />
              <Route path="live-orders" element={<LiveOrders />} />
            </Route>

            {/* ------------------- STAFF ROUTES ------------------- */}
            <Route path="/staff" element={<ProtectedRoute allowedRoles={['staff']}><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<OrdersPage />} />
              <Route path="reservations" element={<ReservationsPage />} />
              <Route path="billing" element={<BillingPage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="inventory" element={<InventoryPage />} />
              <Route path="reports" element={<ReportsPage />} />
            </Route>

            {/* ------------------- ERROR ROUTE ------------------- */}
            <Route path="*" element={<Error />} />
          </Routes>
        </Suspense></ContentWrapper>

      </CartProvider>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppWrapper />
      </AuthProvider>
    </BrowserRouter>
  );
}

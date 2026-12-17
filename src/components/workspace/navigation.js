import { FiGrid, FiBarChart2, FiBox, FiUsers, FiUser, FiTrendingUp, FiClipboard, FiCalendar, FiFileText, FiCoffee, FiLayers, FiCreditCard, FiMessageSquare, FiShoppingBag } from 'react-icons/fi';

export const workspaces = {
  admin: { label: 'Owner workspace', kicker: 'THE BIGGER PICTURE', items: [
    ['/admin', 'Overview', FiGrid], ['/admin/daily-sales', 'Daily sales', FiTrendingUp], ['/admin/inventory', 'Inventory', FiBox],
    ['/admin/revenue-reports', 'Revenue reports', FiFileText], ['/admin/analytics', 'Analytics', FiBarChart2],
    ['/admin/staffs', 'Your team', FiUsers], ['/admin/users', 'Guests & users', FiUser],
  ] },
  staff: { label: 'Floor workspace', kicker: 'A SERVICE IN SYNC', items: [
    ['/staff', 'Orders', FiClipboard], ['/staff/reservations', 'Tables & reservations', FiCalendar],
    ['/staff/billing', 'Billing', FiCreditCard], ['/staff/menu', 'Menu', FiCoffee],
    ['/staff/inventory', 'Inventory', FiBox], ['/staff/reports', 'Reports', FiBarChart2],
  ] },
  kitchen: { label: 'Kitchen workspace', kicker: 'FIND YOUR RHYTHM', items: [
    ['/kitchen', 'Kitchen overview', FiGrid], ['/kitchen/live-orders', 'Live orders', FiLayers],
  ] },
  customer: { label: 'Your table', kicker: 'MAKE YOURSELF AT HOME', items: [
    ['/home', 'Your overview', FiGrid], ['/menu', 'Discover the menu', FiCoffee], ['/my-order', 'Your orders', FiShoppingBag],
    ['/payment', 'Payments', FiCreditCard], ['/feedback', 'Share feedback', FiMessageSquare], ['/user-profile', 'Your profile', FiUser],
  ] },
};

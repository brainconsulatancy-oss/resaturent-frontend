const dashboards = { admin: '/admin', customer: '/home', staff: '/staff', kitchen: '/kitchen' };

export function getDashboardRole(user) {
  const role = user?.dashboard_role || user?.role;
  return Object.hasOwn(dashboards, role) ? role : null;
}

export function getDashboardPath(user) {
  return dashboards[getDashboardRole(user)] || '/login';
}

// import React, { useState } from "react";
// import { FaHome, FaUtensils, FaChartPie, FaUsers, FaCog, FaTimes, } from "react-icons/fa";
// import { NavLink } from "react-router-dom";

// const menuItems = [
//   { name: "Dashboard", icon: <FaHome />, path: "/", end: true },
//   { name: "Orders", icon: <FaUtensils />, path: "/orders" },
//   { name: "Reservation", icon: <FaChartPie />, path: "/reservation" },
//   { name: "Customers", icon: <FaUsers />, path: "/customers" },
//   { name: "Settings", icon: <FaCog />, path: "/settings" },
// ];

// const Sidebar = ({ isMobileSidebarOpen, setIsMobileSidebarOpen }) => {
//   const [isDesktopExpanded, setIsDesktopExpanded] = useState(false);

//   return (
//     <>
//       {isMobileSidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 z-40 md:hidden"
//           onClick={() => setIsMobileSidebarOpen(false)}
//         ></div>
//       )}
//       <aside
        // className={`fixed top-0 h-screen bg-[var(--bg)] bg-white/80 backdrop-blur-sm shadow-[var(--shadow)] rounded-r-2xl md:rounded-2xl z-50 transition-transform md:transition-all duration-300 ease-in-out flex flex-col
        // ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        // md:translate-x-0 w-64 md:w-20 ${isDesktopExpanded && "md:w-64"}`}
        // onMouseEnter={() => setIsDesktopExpanded(true)}
        // onMouseLeave={() => setIsDesktopExpanded(false)}
//       >
//         <div className="py-6 px-4 flex items-center justify-center relative">
//           <span className="text-3xl font-extrabold text-[var(--primary)]">🍽️</span>
//           {(isMobileSidebarOpen || isDesktopExpanded) && (
//             <span className="ml-3 text-xl font-bold text-[var(--dark)] whitespace-nowrap overflow-hidden">
//               Restaurant
//             </span>
//           )}
//           <button onClick={() => setIsMobileSidebarOpen(false)} className="md:hidden absolute right-2 top-2 p-2">
//             <FaTimes />
//           </button>
//         </div>
//         <ul className="flex-1 px-3 space-y-2 list-none overflow-y-auto">
//           {menuItems.map((item, idx) => (
//             <li key={idx}>
//               <NavLink
//                 to={item.path}
//                 end={item.end}
//                 className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-[var(--radius)] transition-colors group ${isActive ? "bg-[var(--primary)]/10 text-[var(--primary)]" : "text-[var(--secondary)] hover:bg-[var(--light)]"}`}
//                 onClick={() => isMobileSidebarOpen && setIsMobileSidebarOpen(false)}
//               >
//                 <span className="text-xl min-w-[2rem] text-center">{item.icon}</span>
//                 {(isMobileSidebarOpen || isDesktopExpanded) && <span className="font-medium whitespace-nowrap">{item.name}</span>}
//               </NavLink>
//             </li>
//           ))}
//         </ul>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;

import React, { useState } from "react";
import {  FaTachometerAlt, FaShoppingBag, FaList, FaCreditCard, FaStar, FaTimes, FaUtensils, FaSignOutAlt } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

const defaultMenuItems = [
  { name: "Dashboard", icon: <FaTachometerAlt />, path: "/home" },
  { name: "Menu", icon: <FaList />, path: "/menu" },
  { name: "My Orders", icon: <FaShoppingBag />, path: "/my-order" },
  { name: "Payment", icon: <FaCreditCard />, path: "/payment" },
  { name: "Feedback", icon: <FaStar />, path: "/feedback" },
];

const Sidebar = ({ 
  isOpen, 
  setIsOpen, 
  menuItems = defaultMenuItems, 
  headerTitle = "DineFlow", 
  headerIconBg = "bg-orange-100", 
  headerIconColor = "text-[var(--primary)]" 
}) => {
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate('/login', { replace: true });
    setLoggingOut(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <aside
        className={`fixed top-0 h-screen bg-[var(--bg)] bg-white/80 backdrop-blur-sm shadow-[var(--shadow)] rounded-r-3xl md:rounded-r-3xl z-50 transition-transform md:transition-all duration-300 ease-in-out flex flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 w-64 md:w-20 ${isDesktopExpanded && "md:w-64"}`}
        onMouseEnter={() => setIsDesktopExpanded(true)}
        onMouseLeave={() => setIsDesktopExpanded(false)}
      >
        <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-200 relative">
          <div className={`${headerIconBg} p-2 rounded-xl`}>
            <FaUtensils className={`${headerIconColor} text-xl`} />
          </div>
          {(isOpen || isDesktopExpanded) && (<h1 className="text-xl font-semibold text-gray-800">{headerTitle}</h1>)}
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden absolute right-3 top-4 text-gray-600">
            <FaTimes />
          </button>
        </div>

        <ul className="flex-1 px-4 py-3 space-y-3 overflow-y-auto">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <NavLink
                to={item.path}
                aria-label={item.name}
                end
                className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-[var(--radius)] transition-colors group ${isActive ? "bg-[var(--primary)]/10 text-[var(--primary)]" : "text-[var(--secondary)] hover:bg-[var(--light)]"}`}
                onClick={() =>
                  isOpen && setIsOpen(false)
                }>
                <span className="text-xl min-w-[2rem] text-center">{item.icon}</span>
                 {(isOpen || isDesktopExpanded) && <span className="font-medium whitespace-nowrap">{item.name}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Log out" title="Log out" onClick={handleLogout} disabled={loggingOut}
          className="flex items-center gap-4 px-6 py-4 text-gray-700 hover:text-orange-600 border-t border-gray-200 disabled:opacity-50">
          <FaSignOutAlt className="text-xl shrink-0" />
          {(isOpen || isDesktopExpanded) && <span>{loggingOut ? 'Logging out...' : 'Log out'}</span>}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;

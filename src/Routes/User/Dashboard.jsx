import React, { useState } from "react";
import Sidebar from '../../components/Sidebar';
import Navbar from "../../components/Navbar";
import Home from "./Home";
import Footer from "../../components/Footer";

export const Dashboard = () => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="app">
      <Sidebar
        isMobileSidebarOpen={isMobileSidebarOpen}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
      />
      <div className="content-area md:ml-22 transition-all duration-400 ease-in-out">
        <Navbar onMenuClick={() => setIsMobileSidebarOpen(true)} />
        <main className="p-4 md:p-6 min-h-screen">
          <Home />
        </main>
        <Footer />
      </div>
    </div>
  );
};

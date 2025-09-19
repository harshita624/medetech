import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import InsuranceSidebar from "../components/InsuranceSidebar";
import { dummyUserData } from "../assets/data";
import Loading from "../components/Loading";

const InsuranceLayout = () => {
  const user = dummyUserData; // Replace with real auth later
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return <Loading />;

  return (
    <div className="w-full flex h-screen overflow-hidden">
      <InsuranceSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
      />

      {/* Main Content */}
      <div className="flex-1 bg-slate-50 overflow-y-auto">
        {sidebarOpen ? (
          <X
            className="absolute top-3 right-3 p-2 z-50 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        ) : (
          <Menu
            className="absolute top-3 right-3 p-2 z-50 bg-white rounded-md shadow w-10 h-10 text-gray-600 sm:hidden"
            onClick={() => setSidebarOpen(true)}
          />
        )}
        <Outlet />
      </div>
    </div>
  );
};

export default InsuranceLayout;

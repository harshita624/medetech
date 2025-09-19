import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, FileText, Shield, History, Settings, Hospital, HandCoins } from "lucide-react";

const PatientSidebar = ({ sidebarOpen, setSidebarOpen, user }) => {
  const navigate = useNavigate();

  const items = [
    { name: "Dashboard", path: "/patient/dashboard", icon: Home },
    { name: "Medical History", path: "/patient/medical-history", icon: FileText },
    { name: "Insurances", path: "/patient/insurance", icon:HandCoins },
    { name: "Insurance Claims", path: "/patient/insurance-claims", icon: Shield },
    { name: "Reports", path: "/patient/reports", icon: History },
    { name: "Profile Settings", path: "/patient/profile", icon: Settings },
    { name: "Doctor Info", path: "/patient/doctor", icon:Hospital },
  ];

  return (
    <div
      className={`w-60 xl:w-72 bg-white border-r border-gray-200 flex flex-col justify-between
        max-sm:absolute top-0 bottom-0 z-40 transition-all duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "max-sm:-translate-x-full"}`}
    >
      <div className="w-full">
        {/* Logo */}
        <div className="flex items-center p-4">
          <img
            onClick={() => navigate("/")}
            alt="logo"
            className="w-14 cursor-pointer"
            src="/logo.png"
          />
          <p className="ml-3 font-bold bg-gradient-to-r from-indigo-950 to-indigo-800 bg-clip-text text-transparent">
            Med-E-Tech.
          </p>
        </div>

        <hr className="border-gray-300 mb-6" />

        {/* Menu */}
        <nav className="flex flex-col gap-2 px-4">
          {items.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-indigo-50 transition"
            >
              <item.icon className="w-5 h-5 text-indigo-600" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* User Info */}
      <div className="border-t border-gray-200 p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center font-bold text-indigo-700">
          {user.full_name?.[0]}
        </div>
        <div>
          <h1 className="text-sm font-medium">{user.full_name}</h1>
          <p className="text-xs text-gray-500">@{user.username}</p>
        </div>
      </div>
    </div>
  );
};

export default PatientSidebar;

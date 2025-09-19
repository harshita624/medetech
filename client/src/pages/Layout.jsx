import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const location = useLocation();

  const menuItems = {
    patient: [
      { path: "/patient/dashboard", label: "Dashboard" },
      { path: "/patient/medical-history", label: "Medical History" },
      { path: "/patient/insurance-claims", label: "Insurance Claims" },
      { path: "/patient/reports", label: "Reports" },
      { path: "/patient/profile", label: "Profile Settings" },
    ],
    doctor: [
      { path: "/doctor/dashboard", label: "Dashboard" },
      { path: "/doctor/scan-ecard", label: "Scan E-Card" },
      { path: "/doctor/upload-report", label: "Upload Report" },
      { path: "/doctor/patient-history", label: "Patient History" },
    ],
    insurance: [
      { path: "/insurance/dashboard", label: "Dashboard" },
      { path: "/insurance/verify", label: "Verify Records" },
      { path: "/insurance/claims", label: "Claim Verification" },
    ],
  };

  // Detect user role from URL (patient/doctor/insurance)
  const role =
    location.pathname.startsWith("/patient") ? "patient" :
    location.pathname.startsWith("/doctor") ? "doctor" :
    location.pathname.startsWith("/insurance") ? "insurance" : null;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-purple-900 text-white p-5">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <img src="/d57573a7-08ac-4930-96e2-d4e5339ec00e.png" alt="Logo" className="h-16 w-auto" />
        </div>

        {/* Dynamic Navigation */}
        {role && (
          <nav className="space-y-3">
            {menuItems[role].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2 rounded-lg transition ${
                  location.pathname === item.path
                    ? "bg-purple-700 font-semibold"
                    : "hover:bg-purple-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

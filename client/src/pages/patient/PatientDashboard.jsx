import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  History,
  FileText,
  Shield,
  User,
  RefreshCw,
  Download,
  Copy,
} from "lucide-react";

const PatientDashboard = () => {
  // Using consistent patient data from insurance claims
  const patientInfo = {
    id: "EC-2024-7841",
    name: "Rajesh Kumar Sharma",
    age: 45,
    gender: "Male",
    phone: "+91 9876543210",
    email: "rajesh.sharma@email.com",
    address: "123, MG Road, Bhubaneswar, Odisha - 751001",
    policyNumber: "HDFC-ERGO-789456",
    policyType: "Family Floater Health Insurance",
    coverageAmount: "₹5,00,000",
    validTill: "2025-03-15"
  };

  const [ecard, setEcard] = useState({
    id: patientInfo.id,
    qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${patientInfo.id}`,
  });

  const [isGenerating, setIsGenerating] = useState(false);

  // Generate New Card
  const handleNewEcard = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const newId = "EC-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 10000);
      setEcard({
        id: newId,
        qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${newId}`,
      });
      setIsGenerating(false);
      showToast("New e-Card generated successfully!");
    }, 1500);
  };

  // Copy ID
  const handleCopyId = () => {
    navigator.clipboard.writeText(ecard.id);
    showToast("E-Card ID copied to clipboard!");
  };

  // Download QR Code
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = ecard.qrCode;
    link.download = `${ecard.id}.png`;
    link.click();
  };

  // Toast Notification
  const showToast = (msg) => {
    const toast = document.createElement("div");
    toast.className =
      "fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full";
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.remove("translate-x-full"), 100);
    setTimeout(() => {
      toast.classList.add("translate-x-full");
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2500);
  };

  const dashboardLinks = [
    {
      to: "/patient/medical-history",
      title: "Medical History",
      description: "View your complete medical records",
      icon: <History className="w-6 h-6 text-blue-600" />,
      gradient: "from-blue-500 to-cyan-500",
      iconBg: "bg-blue-100",
    },
    {
      to: "/patient/reports",
      title: "Download Reports",
      description: "Access and download your reports",
      icon: <FileText className="w-6 h-6 text-purple-600" />,
      gradient: "from-purple-500 to-pink-500",
      iconBg: "bg-purple-100",
    },
    {
      to: "/patient/insurance-claims",
      title: "Insurance Claims",
      description: "Manage your insurance claims",
      icon: <Shield className="w-6 h-6 text-green-600" />,
      gradient: "from-green-500 to-emerald-500",
      iconBg: "bg-green-100",
    },
    {
      to: "/patient/profile",
      title: "Profile Settings",
      description: "Update your personal information",
      icon: <User className="w-6 h-6 text-orange-600" />,
      gradient: "from-orange-500 to-red-500",
      iconBg: "bg-orange-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Patient Dashboard
          </h1>
          <p className="text-gray-600 mt-2">Welcome back, {patientInfo.name} 👋</p>
          <p className="text-sm text-gray-500 mt-1">Policy: {patientInfo.policyNumber} | Coverage: {patientInfo.coverageAmount}</p>
        </div>

        {/* E-Card Focus Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1 rounded-3xl shadow-2xl">
          <div className="bg-white p-8 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Card Info */}
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Your Digital Health Card
              </h3>
              <p className="text-gray-600 text-lg">
                Scan or share this QR code for secure access to your health
                data and insurance information.
              </p>

              {/* Patient Info Summary */}
              <div className="bg-gray-50 p-4 rounded-2xl space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Patient Name:</span>
                  <span className="font-semibold text-gray-800">{patientInfo.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Age/Gender:</span>
                  <span className="font-semibold text-gray-800">{patientInfo.age} years, {patientInfo.gender}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Policy Type:</span>
                  <span className="font-semibold text-gray-800">{patientInfo.policyType}</span>
                </div>
              </div>

              {/* E-Card ID */}
              <div className="bg-gray-50 p-4 rounded-2xl flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">E-Card ID</p>
                  <p className="text-2xl font-mono font-bold text-gray-800">{ecard.id}</p>
                </div>
                <button
                  onClick={handleCopyId}
                  className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
                >
                  <Copy className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleNewEcard}
                  disabled={isGenerating}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition disabled:opacity-50"
                >
                  <RefreshCw className="w-5 h-5" />
                  {isGenerating ? "Generating..." : "New e-Card"}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-xl font-semibold text-gray-700 shadow-md"
                >
                  <Download className="w-5 h-5" /> Download
                </button>
              </div>
            </div>

            {/* QR Code */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-white p-6 rounded-3xl shadow-lg">
                <img
                  src={ecard.qrCode}
                  alt="e-card QR"
                  className={`w-48 h-48 rounded-xl transition-all duration-500 ${
                    isGenerating ? "opacity-50 blur-sm" : "opacity-100"
                  }`}
                />
                <div className="text-center mt-4">
                  <p className="text-sm font-medium text-gray-700">Scan for Health Data</p>
                  <p className="text-xs text-gray-500">Valid till {patientInfo.validTill}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{patientInfo.coverageAmount}</p>
                <p className="text-gray-600">Coverage Amount</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">4</p>
                <p className="text-gray-600">Family Members</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">Active</p>
                <p className="text-gray-600">Policy Status</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardLinks.map((link, index) => (
              <Link
                key={index}
                to={link.to}
                className="group relative bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 hover:scale-105"
              >
                <div
                  className={`w-16 h-16 ${link.iconBg} rounded-2xl flex items-center justify-center mb-4`}
                >
                  {link.icon}
                </div>
                <h4
                  className={`text-xl font-bold bg-gradient-to-r ${link.gradient} bg-clip-text text-transparent`}
                >
                  {link.title}
                </h4>
                <p className="text-gray-600 mt-2">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
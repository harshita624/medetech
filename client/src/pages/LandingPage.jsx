import React, { useState, useEffect } from "react";
import {
  User,
  Stethoscope,
  Building,
  Shield,
  Zap,
  Smartphone,
  CreditCard,
  CheckCircle,
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { useNavigate } from "react-router-dom";
const LandingPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const navigate = useNavigate();  
    const handleRoleClick = (route) => {
    navigate(route); // ✅ navigate to route
  };

  const roles = [
    {
      name: "Patient Portal",
      icon: <User className="w-7 h-7" />,
      description: "Access your medical records and manage insurance claims",
      route: "/patient-login",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      name: "Doctor Portal",
      icon: <Stethoscope className="w-7 h-7" />,
      description: "Manage patient records and medical documentation",
      route: "/doctor-login",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
    },
    {
      name: "Insurance Portal",
      icon: <Building className="w-7 h-7" />,
      description: "Process claims and verify medical documentation",
      route: "/insurance-login",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const features = [
    {
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      title: "Secure & Encrypted",
      description: "Bank-level security for your medical data",
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: "Instant Access",
      description: "Real-time access to medical records",
    },
    {
      icon: <Smartphone className="w-6 h-6 text-blue-600" />,
      title: "Digital QR Cards",
      description: "Paperless verification system",
    },
    {
      icon: <CreditCard className="w-6 h-6 text-blue-600" />,
      title: "Unified Platform",
      description: "All stakeholders in one system",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Medical E-Card</h1>
                <p className="text-xs text-gray-500">Digital Healthcare Platform</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</a>
              <a href="#portals" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Portals</a>
              <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Features</a>
            </nav>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-3 pt-4">
                <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
                <a href="#portals" className="text-gray-700 hover:text-blue-600 font-medium">Portals</a>
                <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium">Features</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center space-y-8">
            <div className={`space-y-6 transform transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}>
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                <CheckCircle className="w-4 h-4" />
                <span>Trusted by Healthcare Professionals</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Smart Medical{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  E-Card System
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Secure digital healthcare platform connecting patients, doctors, and insurance providers 
                with seamless medical record management and QR-based verification.
              </p>
            </div>

            {/* Hero Image/Visual */}
            <div className="relative max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <User className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Patients</h3>
                    <p className="text-gray-600 text-sm">Access records & claims</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Stethoscope className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Doctors</h3>
                    <p className="text-gray-600 text-sm">Manage patient data</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Building className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">Insurance</h3>
                    <p className="text-gray-600 text-sm">Process claims fast</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portal Selection */}
      <section id="portals" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Portal</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select your role to access the appropriate dashboard with tailored features for your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role) => (
              <div
                key={role.name}
                onClick={() => handleRoleClick(role.route)}
                className="group cursor-pointer bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="text-center space-y-4">
                  <div className={`w-16 h-16 ${role.bgColor} rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}>
                    <div className="text-gray-700">{role.icon}</div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900">{role.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{role.description}</p>
                  
                  <button className={`w-full bg-gradient-to-r ${role.color} text-white py-3 px-6 rounded-xl font-semibold flex items-center justify-center space-x-2 group-hover:shadow-md transition-all`}>
                    <span>Access Portal</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Platform</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advanced features designed for modern healthcare management with security and efficiency at the core.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="space-y-6 text-white">
            <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
            <p className="text-xl opacity-90">
              Join thousands of healthcare professionals and patients using our secure digital platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handleRoleClick('/patient-login')}
                className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Patient Login
              </button>
              <button 
                onClick={() => handleRoleClick('/doctor-login')}
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Healthcare Provider
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-6 h-6 text-blue-400" />
                <span className="font-bold">Medical E-Card</span>
              </div>
              <p className="text-gray-400 text-sm">
                Secure digital healthcare platform for the modern world.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Patient Portal</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Doctor Portal</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Insurance Portal</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@medicalecard.com</li>
                <li>+1 (555) 123-4567</li>
                <li>24/7 Support Available</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Medical E-Card System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
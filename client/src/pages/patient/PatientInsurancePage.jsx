import React, { useState } from "react";
import {
  Shield,
  User,
  Calendar,
  CreditCard,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Plus,
  Eye,
  Download,
  Phone,
  Mail,
  Building,
  Heart,
  Car,
  Home,
  Briefcase,
  Activity,
  IndianRupee,
  Award,
  Users,
  MapPin
} from "lucide-react";

const PatientInsurancePage = () => {
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [showPolicyDetails, setShowPolicyDetails] = useState(false);


 const patientInfo = {
    name: "Rajesh Kumar Sharma",
    email: "rajesh.sharma@email.com",
    phone: "+91 9876543210",
    address: "123, MG Road, Bhubaneswar, Odisha - 751001",
    id: "EC-2024-7841",
  }

  const insurancePolicies = [
    {
      policyId: "POL-55678",
      type: "Health Insurance",
      provider: "Star Health Insurance",
      planName: "Super Surplus Individual Plan",
      premium: "₹12,500",
      premiumFrequency: "Annual",
      coverage: "₹5,00,000",
      startDate: "2024-01-15",
      endDate: "2025-01-14",
      status: "Active",
      icon: Heart,
      color: "blue",
      renewalDate: "2025-01-14",
      benefits: [
        "Hospitalization Coverage up to ₹5L",
        "Pre & Post Hospitalization (30/60 days)",
        "Day Care Procedures",
        "Ambulance Charges up to ₹2,000",
        "Annual Health Check-up",
        "Maternity Coverage (after 2 years)"
      ],
      exclusions: [
        "Pre-existing diseases (first 2 years)",
        "Cosmetic surgeries",
        "Dental treatment (unless due to accident)"
      ],
      contact: {
        phone: "1800-102-4477",
        email: "claims@starhealth.in",
        website: "www.starhealth.in"
      },
      nominee: "Rajesh Kumar Sharma (Father)",
      agentName: "Amit Gupta",
      agentPhone: "+91 9876543211"
    },
    {
      policyId: "POL-78901",
      type: "Critical Illness Insurance",
      provider: "HDFC ERGO",
      planName: "Critical Illness Protect Plan",
      premium: "₹8,000",
      premiumFrequency: "Annual",
      coverage: "₹10,00,000",
      startDate: "2024-03-01",
      endDate: "2025-02-28",
      status: "Active",
      icon: Activity,
      color: "red",
      renewalDate: "2025-02-28",
      benefits: [
        "Cancer Coverage (all stages)",
        "Heart Attack & Bypass Surgery",
        "Stroke Coverage",
        "Kidney Failure Treatment",
        "Major Organ Transplant",
        "Lump sum payout on diagnosis"
      ],
      exclusions: [
        "Self-inflicted injuries",
        "Pre-existing critical illness",
        "War and nuclear risks"
      ],
      contact: {
        phone: "1800-266-9330",
        email: "support@hdfcergo.com",
        website: "www.hdfcergo.com"
      },
      nominee: "Priya Sharma (Mother)",
      agentName: "Neha Singh",
      agentPhone: "+91 9876543212"
    },
    {
      policyId: "POL-34567",
      type: "Personal Accident Insurance",
      provider: "Bajaj Allianz",
      planName: "Personal Guard Policy",
      premium: "₹2,500",
      premiumFrequency: "Annual",
      coverage: "₹2,00,000",
      startDate: "2023-06-15",
      endDate: "2024-06-14",
      status: "Expired",
      icon: Shield,
      color: "orange",
      renewalDate: "2024-06-14",
      benefits: [
        "Accidental Death Benefit ₹2L",
        "Permanent Total Disability ₹2L",
        "Permanent Partial Disability up to ₹1L",
        "Temporary Total Disability ₹1,000/week",
        "Medical Expenses up to ₹25,000"
      ],
      exclusions: [
        "Under influence of alcohol/drugs",
        "Participation in criminal acts",
        "War and similar risks"
      ],
      contact: {
        phone: "1800-209-5858",
        email: "bagic.help@bajajallianz.co.in",
        website: "www.bajajallianz.com"
      },
      nominee: "Rajesh Kumar Sharma (Father)",
      agentName: "Vikram Patel",
      agentPhone: "+91 9876543213"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Active": return "text-green-600 bg-green-100";
      case "Expired": return "text-red-600 bg-red-100";
      case "Lapsed": return "text-gray-600 bg-gray-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Active": return CheckCircle;
      case "Expired": return XCircle;
      case "Lapsed": return AlertTriangle;
      default: return Clock;
    }
  };

  const getPolicyColor = (color) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      red: "from-red-500 to-red-600",
      orange: "from-orange-500 to-orange-600",
      green: "from-green-500 to-green-600"
    };
    return colors[color] || colors.blue;
  };

  const handleViewPolicy = (policy) => {
    setSelectedPolicy(policy);
    setShowPolicyDetails(true);
  };

  const activePolicies = insurancePolicies.filter(policy => policy.status === "Active");
  const totalCoverage = activePolicies.reduce((sum, policy) => {
    return sum + parseInt(policy.coverage.replace(/[₹,]/g, ''));
  }, 0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white">
                <Shield className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Insurance Portfolio</h1>
                <p className="text-gray-600">Manage and view your insurance policies</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Patient</p>
              <p className="font-semibold text-gray-900">{patientInfo.name}</p>
              <p className="text-sm text-gray-500">{patientInfo.id}</p>
            </div>
          </div>
        </div>

        {/* Insurance Summary */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Active Policies</p>
                <p className="text-2xl font-bold text-gray-900">{activePolicies.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <IndianRupee className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Coverage</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalCoverage)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Policies</p>
                <p className="text-2xl font-bold text-gray-900">{insurancePolicies.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Insurance Policies */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Your Insurance Policies</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Policy</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {insurancePolicies.map((policy) => {
              const IconComponent = policy.icon;
              const StatusIcon = getStatusIcon(policy.status);
              
              return (
                <div key={policy.policyId} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  {/* Policy Header */}
                  <div className={`bg-gradient-to-r ${getPolicyColor(policy.color)} text-white p-6`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{policy.type}</h3>
                          <p className="opacity-90 text-sm">{policy.provider}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(policy.status)} bg-opacity-20 border border-white border-opacity-30`}>
                        <div className="flex items-center space-x-1">
                          <StatusIcon className="w-3 h-3" />
                          <span className="text-green">{policy.status}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Policy Details */}
                  <div className="p-6">
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-1">{policy.planName}</h4>
                      <p className="text-sm text-gray-500">Policy ID: {policy.policyId}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-sm text-gray-500">Coverage Amount</p>
                        <p className="text-xl font-bold text-gray-900">{policy.coverage}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Premium</p>
                        <p className="text-lg font-semibold text-gray-900">{policy.premium}</p>
                        <p className="text-xs text-gray-500">{policy.premiumFrequency}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          Valid: {policy.startDate} to {policy.endDate}
                        </span>
                      </div>
                      {policy.status === "Active" && (
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-orange-500" />
                          <span className="text-sm text-gray-600">
                            Renewal Due: {policy.renewalDate}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleViewPolicy(policy)}
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                      <button className="bg-gray-100 text-gray-600 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Policy Details Modal */}
        {showPolicyDetails && selectedPolicy && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              
              {/* Modal Header */}
              <div className={`bg-gradient-to-r ${getPolicyColor(selectedPolicy.color)} text-white p-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                      <selectedPolicy.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedPolicy.planName}</h2>
                      <p className="opacity-90">{selectedPolicy.provider}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowPolicyDetails(false)}
                    className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                
                {/* Policy Overview */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Policy Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Policy Number</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.policyId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Coverage Amount</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.coverage}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Premium</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.premium} / {selectedPolicy.premiumFrequency}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Policy Period</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.startDate} to {selectedPolicy.endDate}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Nominee</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.nominee}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Agent</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.agentName}</p>
                        <p className="text-sm text-gray-600">{selectedPolicy.agentPhone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Customer Care</p>
                        <p className="font-semibold text-gray-900">{selectedPolicy.contact.phone}</p>
                        <p className="text-sm text-gray-600">{selectedPolicy.contact.email}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits & Coverage</h3>
                  <div className="bg-green-50 rounded-xl p-4">
                    <ul className="space-y-2">
                      {selectedPolicy.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span className="text-green-800">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Exclusions */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Exclusions</h3>
                  <div className="bg-red-50 rounded-xl p-4">
                    <ul className="space-y-2">
                      {selectedPolicy.exclusions.map((exclusion, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                          <span className="text-red-800">{exclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientInsurancePage;
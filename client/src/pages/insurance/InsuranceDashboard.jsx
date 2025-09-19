import React, { useState } from "react";
import { 
  Shield, 
  FileCheck, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle,
  Search,
  Filter,
  Bell,
  Download,
  Eye,
  Brain,
  Activity
} from "lucide-react";

const InsuranceDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock data
  const stats = {
    totalClaims: 1247,
    pendingClaims: 23,
    approvedClaims: 1180,
    rejectedClaims: 44,
    fraudAlerts: 3,
    totalAmount: "₹2,45,67,890"
  };

  const recentClaims = [
    { id: "CLM-1001", patient: "Rajesh Kumar", amount: "₹45,000", status: "approved", risk: "low", date: "2024-11-20" },
    { id: "CLM-1002", patient: "Harshita Sharma", amount: "₹8,500", status: "rejected", risk: "high", date: "2024-09-08" },
    { id: "CLM-1003", patient: "Amit Patel", amount: "₹12,800", status: "pending", risk: "medium", date: "2024-12-01" },
    { id: "CLM-1004", patient: "Priya Singh", amount: "₹3,200", status: "approved", risk: "low", date: "2024-11-30" }
  ];

  const fraudAlerts = [
    { id: "FA-001", patient: "John Doe", reason: "Duplicate claim detected", severity: "high" },
    { id: "FA-002", patient: "Jane Smith", reason: "Unusual expense pattern", severity: "medium" },
    { id: "FA-003", patient: "Bob Johnson", reason: "Document inconsistency", severity: "low" }
  ];

  const StatusBadge = ({ status, risk }) => {
    const getStatusColor = (status) => {
      switch (status) {
        case 'approved': return 'bg-green-100 text-green-800';
        case 'rejected': return 'bg-red-100 text-red-800';
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    const getRiskColor = (risk) => {
      switch (risk) {
        case 'low': return 'bg-blue-100 text-blue-800';
        case 'medium': return 'bg-orange-100 text-orange-800';
        case 'high': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    return (
      <div className="flex gap-2">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
          {status}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(risk)}`}>
          {risk} risk
        </span>
      </div>
    );
  };

  const StatCard = ({ icon: Icon, title, value, color, trend }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold" style={{ color }}>{value}</p>
          {trend && (
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">{trend}</span>
            </div>
          )}
        </div>
        <Icon className="w-8 h-8" style={{ color }} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Insurance Portal</h1>
              <p className="text-gray-600">Smart Medical E-Card System</p>
            </div>
            <div className="flex items-center gap-4">
              <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-purple-600" />
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">I</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="px-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'claims', label: 'Claims', icon: FileCheck },
              { id: 'verification', label: 'Verification', icon: Shield },
              { id: 'fraud', label: 'Fraud Detection', icon: Brain }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-3 py-4 text-sm font-medium border-b-2 ${
                  activeTab === id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={FileCheck}
                title="Total Claims"
                value={stats.totalClaims}
                color="#8B5CF6"
                trend="+12% this month"
              />
              <StatCard
                icon={Clock}
                title="Pending Review"
                value={stats.pendingClaims}
                color="#F59E0B"
              />
              <StatCard
                icon={CheckCircle}
                title="Approved"
                value={stats.approvedClaims}
                color="#10B981"
              />
              <StatCard
                icon={AlertTriangle}
                title="Fraud Alerts"
                value={stats.fraudAlerts}
                color="#EF4444"
              />
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Recent Claims</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Claim ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentClaims.map((claim) => (
                      <tr key={claim.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{claim.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{claim.patient}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{claim.amount}</td>
                        <td className="px-6 py-4">
                          <StatusBadge status={claim.status} risk={claim.risk} />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{claim.date}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <Eye className="w-4 h-4 text-blue-600 cursor-pointer hover:text-blue-800" />
                            <Download className="w-4 h-4 text-green-600 cursor-pointer hover:text-green-800" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'claims' && (
          <div className="space-y-6">
            {/* Search and Filters */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search claims..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
              </div>
            </div>

            {/* Claims Processing */}
            <div className="bg-white rounded-xl shadow-lg">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Claims Processing</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-500 cursor-pointer">
                    <FileCheck className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-gray-900">Quick Review</h3>
                    <p className="text-sm text-gray-600">Review pending claims</p>
                  </div>
                  <div className="text-center p-4 border-2 border-dashed border-blue-300 rounded-lg hover:border-blue-500 cursor-pointer">
                    <Brain className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-gray-900">AI Analysis</h3>
                    <p className="text-sm text-gray-600">ML-powered verification</p>
                  </div>
                  <div className="text-center p-4 border-2 border-dashed border-green-300 rounded-lg hover:border-green-500 cursor-pointer">
                    <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-gray-900">Bulk Approve</h3>
                    <p className="text-sm text-gray-600">Process multiple claims</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center">
                <Shield className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Document Verification</h2>
                <p className="text-gray-600 mb-6">Verify medical records and documents using QR codes and digital signatures</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">QR Code Verification</h3>
                    <p className="text-sm text-gray-600 mb-4">Scan QR codes from medical documents</p>
                    <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
                      Start QR Scan
                    </button>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">Digital Authentication</h3>
                    <p className="text-sm text-gray-600 mb-4">Verify JWT tokens and signatures</p>
                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                      Verify Token
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fraud' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Fraud Detection Alerts
                </h2>
              </div>
              <div className="p-6 space-y-4">
                {fraudAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-red-900">{alert.patient}</h3>
                      <p className="text-sm text-red-700">{alert.reason}</p>
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium mt-2 ${
                        alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                        alert.severity === 'medium' ? 'bg-orange-100 text-orange-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {alert.severity} priority
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                        Investigate
                      </button>
                      <button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InsuranceDashboard;
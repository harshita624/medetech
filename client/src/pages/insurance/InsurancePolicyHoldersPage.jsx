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
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  MapPin,
  Heart,
  Activity,
  Users,
  IndianRupee,
  TrendingUp,
  Building,
  Eye,
  Edit,
  MoreVertical,
  RefreshCw
} from "lucide-react";

const InsurancePolicyholdersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [selectedPolicyholder, setSelectedPolicyholder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Insurance Company Info
  const companyInfo = {
    name: "Star Health Insurance",
    id: "INS-STAR-001",
    license: "IRDA/NL-HLT/SHI/P-H/V.I/317/13-14",
    totalPolicies: 15847,
    activePolicies: 12356,
    totalCoverage: "₹2,847 Crores"
  };

  // Policyholders data
  const policyholders = [
    {
      id: "PH-001",
      name: "Harshita Sharma",
      patientId: "PT-2024-5678",
      phone: "+91 9876543210",
      email: "harshita.sharma@email.com",
      address: "Sector 15, Dwarka, New Delhi - 110078",
      age: 28,
      gender: "Female",
      policies: [
        {
          policyId: "POL-55678",
          type: "Health Insurance",
          planName: "Super Surplus Individual Plan",
          premium: "₹12,500",
          coverage: "₹5,00,000",
          startDate: "2024-01-15",
          endDate: "2025-01-14",
          status: "Active",
          lastPremiumPaid: "2024-01-15"
        }
      ],
      totalCoverage: "₹5,00,000",
      totalPremium: "₹12,500",
      joinDate: "2024-01-15",
      lastActivity: "2024-11-20",
      riskProfile: "Low",
      nominee: "Rajesh Kumar Sharma (Father)",
      kycStatus: "Completed"
    },
    {
      id: "PH-002",
      name: "Rajesh Kumar Sharma",
      patientId: "EC-2024-7841",
      phone: "+91 9876543211",
      email: "rajesh.patel@email.com",
      address: "123, MG Road, Bhubaneswar, Odisha - 751001",
      age: 45,
      gender: "Male",
      policies: [
        {
          policyId: "POL-78901",
          type: "Health Insurance",
          planName: "Family Floater Plan",
          premium: "₹18,000",
          coverage: "₹8,00,000",
          startDate: "2023-06-10",
          endDate: "2024-06-09",
          status: "Renewed",
          lastPremiumPaid: "2024-06-10"
        },
        {
          policyId: "POL-78902",
          type: "Critical Illness",
          planName: "Critical Care Plus",
          premium: "₹15,000",
          coverage: "₹15,00,000",
          startDate: "2023-08-15",
          endDate: "2024-08-14",
          status: "Active",
          lastPremiumPaid: "2024-08-15"
        }
      ],
      totalCoverage: "₹23,00,000",
      totalPremium: "₹33,000",
      joinDate: "2023-06-10",
      lastActivity: "2024-10-15",
      riskProfile: "Medium",
      nominee: "Priya Patel (Wife)",
      kycStatus: "Completed"
    },
    {
      id: "PH-003",
      name: "Priya Nair",
      patientId: "PT-2024-1234",
      phone: "+91 9876543212",
      email: "priya.nair@email.com",
      address: "Koramangala, Bangalore - 560034",
      age: 34,
      gender: "Female",
      policies: [
        {
          policyId: "POL-34567",
          type: "Health Insurance",
          planName: "Women Special Plan",
          premium: "₹14,500",
          coverage: "₹6,00,000",
          startDate: "2024-03-20",
          endDate: "2025-03-19",
          status: "Active",
          lastPremiumPaid: "2024-03-20"
        }
      ],
      totalCoverage: "₹6,00,000",
      totalPremium: "₹14,500",
      joinDate: "2024-03-20",
      lastActivity: "2024-11-10",
      riskProfile: "Low",
      nominee: "Suresh Nair (Husband)",
      kycStatus: "Completed"
    },
    {
      id: "PH-004",
      name: "Amit Singh Chauhan",
      patientId: "PT-2024-7890",
      phone: "+91 9876543213",
      email: "amit.chauhan@email.com",
      address: "Gomti Nagar, Lucknow - 226010",
      age: 52,
      gender: "Male",
      policies: [
        {
          policyId: "POL-45678",
          type: "Health Insurance",
          planName: "Senior Citizen Plan",
          premium: "₹25,000",
          coverage: "₹10,00,000",
          startDate: "2023-12-01",
          endDate: "2024-11-30",
          status: "Due for Renewal",
          lastPremiumPaid: "2023-12-01"
        }
      ],
      totalCoverage: "₹10,00,000",
      totalPremium: "₹25,000",
      joinDate: "2023-12-01",
      lastActivity: "2024-09-15",
      riskProfile: "High",
      nominee: "Sunita Chauhan (Wife)",
      kycStatus: "Pending"
    },
    {
      id: "PH-005",
      name: "Deepika Reddy",
      patientId: "PT-2024-5555",
      phone: "+91 9876543214",
      email: "deepika.reddy@email.com",
      address: "Banjara Hills, Hyderabad - 500034",
      age: 29,
      gender: "Female",
      policies: [
        {
          policyId: "POL-56789",
          type: "Health Insurance",
          planName: "Young Professional Plan",
          premium: "₹11,000",
          coverage: "₹4,00,000",
          startDate: "2024-01-01",
          endDate: "2024-12-31",
          status: "Lapsed",
          lastPremiumPaid: "2024-01-01"
        }
      ],
      totalCoverage: "₹4,00,000",
      totalPremium: "₹11,000",
      joinDate: "2024-01-01",
      lastActivity: "2024-08-20",
      riskProfile: "Low",
      nominee: "Ramesh Reddy (Father)",
      kycStatus: "Completed"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Active": return "text-green-600 bg-green-100";
      case "Renewed": return "text-blue-600 bg-blue-100";
      case "Due for Renewal": return "text-orange-600 bg-orange-100";
      case "Lapsed": return "text-red-600 bg-red-100";
      case "Expired": return "text-gray-600 bg-gray-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case "Low": return "text-green-600 bg-green-100";
      case "Medium": return "text-yellow-600 bg-yellow-100";
      case "High": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getKYCColor = (status) => {
    switch (status) {
      case "Completed": return "text-green-600 bg-green-100";
      case "Pending": return "text-orange-600 bg-orange-100";
      case "Rejected": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  // Filter logic
  const filteredPolicyholders = policyholders.filter(holder => {
    const matchesSearch = holder.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         holder.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         holder.phone.includes(searchTerm);
    
    const matchesStatus = filterStatus === "all" || 
                         holder.policies.some(policy => policy.status.toLowerCase().replace(/\s+/g, '') === filterStatus);
    
    const matchesType = filterType === "all" || 
                       holder.policies.some(policy => policy.type.toLowerCase().replace(/\s+/g, '') === filterType);
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleViewDetails = (policyholder) => {
    setSelectedPolicyholder(policyholder);
    setShowDetails(true);
  };

  const stats = {
    totalPolicyholders: policyholders.length,
    activePolicyholders: policyholders.filter(h => h.policies.some(p => p.status === "Active")).length,
    dueForRenewal: policyholders.filter(h => h.policies.some(p => p.status === "Due for Renewal")).length,
    totalPremiumCollection: policyholders.reduce((sum, h) => sum + parseInt(h.totalPremium.replace(/[₹,]/g, '')), 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white">
                <Building className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Policyholders Dashboard</h1>
                <p className="text-gray-600">{companyInfo.name} - Manage all policyholders</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">License</p>
              <p className="font-semibold text-gray-900 text-sm">{companyInfo.license}</p>
              <p className="text-xs text-gray-500">IRDA Approved</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Policyholders</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPolicyholders}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Active Policies</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activePolicyholders}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Due for Renewal</p>
                <p className="text-2xl font-bold text-gray-900">{stats.dueForRenewal}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Premium Collection</p>
                <p className="text-2xl font-bold text-gray-900">₹{(stats.totalPremiumCollection / 100000).toFixed(1)}L</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, patient ID, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="renewed">Renewed</option>
                <option value="dueforrenewal">Due for Renewal</option>
                <option value="lapsed">Lapsed</option>
              </select>
              
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="healthinsurance">Health Insurance</option>
                <option value="criticalillness">Critical Illness</option>
                <option value="personalaccident">Personal Accident</option>
              </select>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Policyholders Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Policyholder</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Patient ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Policies</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Total Coverage</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Premium</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Risk Profile</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">KYC Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPolicyholders.map((holder) => (
                  <tr key={holder.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{holder.name}</p>
                          <p className="text-sm text-gray-500">{holder.age}Y, {holder.gender}</p>
                          <p className="text-xs text-gray-400">{holder.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm font-mono text-gray-900">{holder.patientId}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="space-y-1">
                        {holder.policies.map((policy, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(policy.status)}`}>
                              {policy.status}
                            </span>
                            <span className="text-xs text-gray-600">{policy.type}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-gray-900">{holder.totalCoverage}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-gray-900">{holder.totalPremium}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(holder.riskProfile)}`}>
                        {holder.riskProfile}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getKYCColor(holder.kycStatus)}`}>
                        {holder.kycStatus}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewDetails(holder)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="More">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredPolicyholders.length} of {policyholders.length} policyholders
            </p>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Previous</button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Next</button>
            </div>
          </div>
        </div>

        {/* Policyholder Details Modal */}
        {showDetails && selectedPolicyholder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedPolicyholder.name}</h2>
                      <p className="opacity-90">Patient ID: {selectedPolicyholder.patientId}</p>
                      <p className="opacity-80 text-sm">Member since {selectedPolicyholder.joinDate}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">{selectedPolicyholder.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">{selectedPolicyholder.email}</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                        <span className="text-gray-900">{selectedPolicyholder.address}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">Nominee: {selectedPolicyholder.nominee}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Summary</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Total Coverage</p>
                        <p className="text-xl font-bold text-green-600">{selectedPolicyholder.totalCoverage}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Annual Premium</p>
                        <p className="text-lg font-semibold text-gray-900">{selectedPolicyholder.totalPremium}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Risk Profile</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(selectedPolicyholder.riskProfile)}`}>
                          {selectedPolicyholder.riskProfile}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">KYC Status</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getKYCColor(selectedPolicyholder.kycStatus)}`}>
                          {selectedPolicyholder.kycStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Policies */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Policies</h3>
                  <div className="space-y-4">
                    {selectedPolicyholder.policies.map((policy, index) => (
                      <div key={index} className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-900">{policy.planName}</h4>
                            <p className="text-sm text-gray-600">{policy.type}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(policy.status)}`}>
                            {policy.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Policy ID</p>
                            <p className="font-mono text-sm text-gray-900">{policy.policyId}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Coverage</p>
                            <p className="font-semibold text-gray-900">{policy.coverage}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Premium</p>
                            <p className="font-semibold text-gray-900">{policy.premium}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Validity</p>
                            <p className="text-sm text-gray-900">{policy.startDate} to {policy.endDate}</p>
                          </div>
                        </div>
                      </div>
                    ))}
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

export default InsurancePolicyholdersPage;
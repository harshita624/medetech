import React, { useState, useEffect } from "react";
import { 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  FileText,
  User,
  Calendar,
  DollarSign,
  Building2,
  X,
  TrendingUp,
  BarChart3
} from "lucide-react";

// Import data from your data.js file
const CLAIMS_DATA = [
  {
    claimId: "CLM-1001",
    policyNumber: "POL-55678",
    patient: "Harshita Sharma",
    hospital: "AIIMS Delhi",
    date: "2024-11-20",
    type: "Surgery",
    amount: "₹45,000",
    status: "Approved",
    settlementDate: "2024-12-05",
    priority: "High",
    attachments: 3,
    description: "Arthroscopic knee surgery with post-operative care"
  },
  {
    claimId: "CLM-1002", 
    policyNumber: "POL-55678",
    patient: "Harshita Sharma",
    hospital: "Medanta Hospital",
    date: "2024-09-08",
    type: "Emergency",
    amount: "₹8,500",
    status: "Rejected",
    settlementDate: null,
    reason: "Not covered under emergency benefit",
    priority: "Critical",
    attachments: 2,
    description: "Emergency room visit for chest pain evaluation"
  },
  {
    claimId: "CLM-1003",
    policyNumber: "POL-55678", 
    patient: "Harshita Sharma",
    hospital: "Fortis Hospital",
    date: "2024-11-15",
    type: "Prescription",
    amount: "₹800",
    status: "Pending",
    settlementDate: null,
    priority: "Medium",
    attachments: 1,
    description: "Monthly medication refill for hypertension management"
  },
  {
    claimId: "CLM-1004",
    policyNumber: "POL-55679",
    patient: "Rajesh Kumar Sharma", 
    hospital: "Apollo Hospital",
    date: "2024-12-01",
    type: "Consultation",
    amount: "₹2,200",
    status: "Pending",
    settlementDate: null,
    priority: "Low",
    attachments: 2,
    description: "Comprehensive diabetes management consultation"
  }
];

const ClaimVerification = () => {
  const [claims, setClaims] = useState(CLAIMS_DATA);
  const [filteredClaims, setFilteredClaims] = useState(claims);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let filtered = [...claims];
    
    if (searchTerm) {
      filtered = filtered.filter(claim => 
        claim.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
        claim.claimId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        claim.hospital.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (statusFilter !== "all") {
      filtered = filtered.filter(claim => claim.status.toLowerCase() === statusFilter);
    }
    
    setFilteredClaims(filtered);
  }, [claims, searchTerm, statusFilter]);

  const handleAction = (claimId, action) => {
    setClaims(claims.map(claim => 
      claim.claimId === claimId 
        ? { ...claim, status: action, settlementDate: action === "Approved" ? new Date().toISOString().split('T')[0] : null }
        : claim
    ));
    setShowModal(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'Rejected': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'Pending': return <Clock className="w-4 h-4 text-yellow-600" />;
      default: return <AlertTriangle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      "Pending": "bg-yellow-50 border-yellow-200 text-yellow-800",
      "Approved": "bg-green-50 border-green-200 text-green-800", 
      "Rejected": "bg-red-50 border-red-200 text-red-800"
    };
    return colors[status] || "bg-gray-50 border-gray-200 text-gray-800";
  };

  const getPriorityColor = (priority) => {
    const colors = {
      "Critical": "bg-red-500",
      "High": "bg-orange-500", 
      "Medium": "bg-yellow-500",
      "Low": "bg-green-500"
    };
    return colors[priority] || "bg-gray-500";
  };

  const stats = {
    total: claims.length,
    pending: claims.filter(c => c.status === "Pending").length,
    approved: claims.filter(c => c.status === "Approved").length,
    rejected: claims.filter(c => c.status === "Rejected").length,
    totalValue: claims.reduce((sum, c) => sum + parseInt(c.amount.replace(/[₹,]/g, '')), 0)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Claim Verification</h1>
                <p className="text-gray-600">Review and process insurance claims</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <BarChart3 className="w-4 h-4" />
              <span>Smart Medical E-Card System</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-sm text-gray-600">Total Claims</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-yellow-600" />
              <div>
                <p className="text-xl font-bold text-gray-900">{stats.pending}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-xl font-bold text-gray-900">{stats.approved}</p>
                <p className="text-sm text-gray-600">Approved</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <XCircle className="w-8 h-8 text-red-600" />
              <div>
                <p className="text-xl font-bold text-gray-900">{stats.rejected}</p>
                <p className="text-sm text-gray-600">Rejected</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-xl font-bold text-gray-900">₹{stats.totalValue.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Value</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search claims, patients, or hospitals..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Claims List */}
        <div className="space-y-4">
          {filteredClaims.map((claim) => (
            <div key={claim.claimId} className="bg-white rounded-xl shadow-lg border hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{claim.patient}</h3>
                      <p className="text-sm text-gray-600">{claim.claimId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(claim.priority)}`} />
                    <div className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(claim.status)} flex items-center gap-1`}>
                      {getStatusIcon(claim.status)}
                      {claim.status}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-purple-600" />
                    <div>
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="font-semibold text-purple-600">{claim.amount}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Hospital</p>
                      <p className="font-medium text-gray-900">{claim.hospital}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-medium text-gray-900">{claim.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-orange-600" />
                    <div>
                      <p className="text-sm text-gray-600">Type</p>
                      <p className="font-medium text-gray-900">{claim.type}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{claim.attachments} attachments</span>
                    <span>Priority: {claim.priority}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedClaim(claim);
                        setShowModal(true);
                      }}
                      className="flex items-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    
                    {claim.status === "Pending" && (
                      <>
                        <button
                          onClick={() => handleAction(claim.claimId, "Approved")}
                          className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleAction(claim.claimId, "Rejected")}
                          className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClaims.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No claims found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedClaim && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedClaim.patient}</h2>
                  <p className="text-gray-600">{selectedClaim.claimId}</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Amount</p>
                    <p className="text-xl font-bold text-purple-600">{selectedClaim.amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <div className={`inline-flex px-2 py-1 rounded-full text-sm ${getStatusColor(selectedClaim.status)}`}>
                      {selectedClaim.status}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Description</p>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedClaim.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Hospital</p>
                    <p className="font-medium">{selectedClaim.hospital}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-medium">{selectedClaim.type}</p>
                  </div>
                </div>
              </div>

              {selectedClaim.status === "Pending" && (
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <button
                    onClick={() => handleAction(selectedClaim.claimId, "Rejected")}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                  <button
                    onClick={() => handleAction(selectedClaim.claimId, "Approved")}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClaimVerification;
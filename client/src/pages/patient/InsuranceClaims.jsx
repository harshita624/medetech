import React, { useState } from "react";
import { 
  CreditCard, 
  Search, 
  Filter, 
  Plus, 
  CheckCircle, 
  Clock, 
  XCircle, 
  AlertTriangle, 
  Upload,
  Eye,
  Calendar,
  DollarSign,
  Activity,
  Stethoscope,
  ShieldCheck,
  Lightbulb,
  BarChart3,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  Download,
  Share2,
  History,
  RefreshCw,
  Copy,
  QrCode
} from "lucide-react";

// Unified E-Card Insurance Claims Data
const ECARD_DATA = {
  patientInfo: {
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
    validTill: "2025-03-15",
    dependents: [
      { name: "Sunita Sharma", relation: "Spouse", age: 42 },
      { name: "Arjun Sharma", relation: "Son", age: 18 },
      { name: "Priya Sharma", relation: "Daughter", age: 15 }
    ]
  },
  
  claims: [
    {
      id: "IC-2024-001",
      disease: "Diabetes Type 2 Management",
      status: "Approved",
      amount: "₹15,000",
      claimedAmount: "₹18,500",
      date: "2024-12-15",
      type: "Treatment",
      description: "Regular diabetes check-up, HbA1c test, and 3-month medication supply",
      provider: "Apollo Hospital, Bhubaneswar",
      doctorName: "Dr. Priya Nayak",
      policyNumber: "HDFC-ERGO-789456",
      submittedDate: "2024-12-10",
      processedDate: "2024-12-15",
      approvalCode: "APR-2024-15001",
      documents: ["prescription.pdf", "lab_reports.pdf", "bills.pdf"],
      medicalHistory: "Patient with 8-year history of Type 2 diabetes, well controlled",
      previousClaims: 3,
      priority: "Medium",
      cashlessTreatment: false
    },
    {
      id: "IC-2024-002",
      disease: "Hypertension Consultation",
      status: "Processing",
      amount: "₹8,500",
      claimedAmount: "₹8,500",
      date: "2024-12-20",
      type: "Consultation",
      description: "Routine BP monitoring and medication adjustment consultation",
      provider: "AIIMS Bhubaneswar",
      doctorName: "Dr. Santosh Panda",
      policyNumber: "HDFC-ERGO-789456",
      submittedDate: "2024-12-18",
      processedDate: null,
      approvalCode: null,
      documents: ["consultation_report.pdf", "prescription.pdf"],
      medicalHistory: "Hypertensive since 2019, currently on Amlodipine 5mg",
      previousClaims: 2,
      priority: "Low",
      cashlessTreatment: true
    },
    {
      id: "IC-2024-003",
      disease: "Emergency Cardiac Checkup",
      status: "Pending Review",
      amount: "₹45,000",
      claimedAmount: "₹52,000",
      date: "2024-12-22",
      type: "Emergency",
      description: "Emergency admission for chest pain, ECG, Echo, and cardiac enzymes",
      provider: "Kalinga Hospital, Bhubaneswar",
      doctorName: "Dr. Rajesh Mohapatra",
      policyNumber: "HDFC-ERGO-789456",
      submittedDate: "2024-12-22",
      processedDate: null,
      approvalCode: null,
      documents: ["emergency_report.pdf", "ecg.pdf", "echo_report.pdf", "bills.pdf"],
      medicalHistory: "Family history of cardiac issues, first cardiac emergency",
      previousClaims: 0,
      priority: "Critical",
      cashlessTreatment: true
    },
    {
      id: "IC-2024-004",
      disease: "Annual Health Checkup",
      status: "Rejected",
      amount: "₹0",
      claimedAmount: "₹12,000",
      date: "2024-11-30",
      type: "Preventive",
      description: "Comprehensive annual health screening package",
      provider: "Max Healthcare, Bhubaneswar",
      doctorName: "Dr. Meera Das",
      policyNumber: "HDFC-ERGO-789456",
      submittedDate: "2024-12-01",
      processedDate: "2024-12-05",
      approvalCode: null,
      rejectionReason: "Preventive care not covered under current policy",
      documents: ["health_report.pdf"],
      medicalHistory: "Regular annual checkups, generally healthy",
      previousClaims: 0,
      priority: "Low",
      cashlessTreatment: false
    }
  ],

  medicalHistory: [
    {
      date: "2024-12-15",
      condition: "Diabetes Type 2",
      treatment: "Metformin 500mg, Diet counseling",
      provider: "Apollo Hospital",
      cost: "₹15,000",
      status: "Ongoing"
    },
    {
      date: "2024-11-20",
      condition: "Hypertension",
      treatment: "Amlodipine 5mg, lifestyle modifications",
      provider: "AIIMS Bhubaneswar",
      cost: "₹8,500",
      status: "Controlled"
    },
    {
      date: "2023-08-15",
      condition: "Kidney Stones",
      treatment: "ESWL procedure, medication",
      provider: "Kalinga Hospital",
      cost: "₹35,000",
      status: "Resolved"
    }
  ]
};

const InsuranceClaims = () => {
  const [claims, setClaims] = useState(ECARD_DATA.claims);
  const [patientInfo] = useState(ECARD_DATA.patientInfo);
  const [medicalHistory] = useState(ECARD_DATA.medicalHistory);
  
  // E-Card State
  const [ecard, setEcard] = useState({
    id: patientInfo.id,
    qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${patientInfo.id}-${patientInfo.policyNumber}`,
  });
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);
  
  const [form, setForm] = useState({ 
    disease: "", 
    amount: "", 
    type: "Treatment",
    description: "",
    documents: null,
    provider: "",
    doctorName: "",
    cashlessTreatment: false
  });

  const [activeTab, setActiveTab] = useState("all");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showECard, setShowECard] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // E-Card Functions
  const handleNewEcard = () => {
    setIsGeneratingCard(true);
    setTimeout(() => {
      const newId = "EC-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 10000);
      setEcard({
        id: newId,
        qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${newId}-${patientInfo.policyNumber}`,
      });
      setIsGeneratingCard(false);
      showNotification("New E-Card Generated!", "Your digital health card has been updated", "success");
    }, 1500);
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(ecard.id);
    showNotification("E-Card ID Copied!", "ID copied to clipboard successfully", "success");
  };

  const handleDownloadQR = () => {
    const link = document.createElement("a");
    link.href = ecard.qrCode;
    link.download = `${ecard.id}-qr-code.png`;
    link.click();
    showNotification("QR Code Downloaded!", "E-Card QR code saved to downloads", "success");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newClaim = {
        id: `IC-2024-${String(claims.length + 5).padStart(3, '0')}`,
        disease: form.disease,
        status: "Pending Review",
        amount: "₹0",
        claimedAmount: `₹${form.amount}`,
        date: new Date().toISOString().split('T')[0],
        type: form.type,
        description: form.description,
        provider: form.provider,
        doctorName: form.doctorName,
        policyNumber: patientInfo.policyNumber,
        submittedDate: new Date().toISOString().split('T')[0],
        processedDate: null,
        approvalCode: null,
        documents: form.documents ? Array.from(form.documents).map(f => f.name) : [],
        medicalHistory: "New claim under review",
        previousClaims: 0,
        priority: form.type === "Emergency" ? "Critical" : "Medium",
        cashlessTreatment: form.cashlessTreatment
      };
      
      setClaims([newClaim, ...claims]);
      setForm({ 
        disease: "", 
        amount: "", 
        type: "Treatment", 
        description: "", 
        documents: null,
        provider: "",
        doctorName: "",
        cashlessTreatment: false
      });
      setIsSubmitting(false);
      
      // Success notification
      showNotification("Claim Submitted Successfully!", "Your claim is now under review", "success");
    }, 2000);
  };

  const showNotification = (title, message, type) => {
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-blue-500';
    toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-4 rounded-xl shadow-2xl z-50 transform transition-all duration-300 translate-x-full`;
    toast.innerHTML = `
      <div class="flex items-center space-x-3">
        <span class="text-xl">${type === 'success' ? '✅' : 'ℹ️'}</span>
        <div>
          <div class="font-semibold">${title}</div>
          <div class="text-sm opacity-90">${message}</div>
        </div>
      </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.remove('translate-x-full'), 100);
    setTimeout(() => {
      toast.classList.add('translate-x-full');
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 4000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved": return <CheckCircle className="w-4 h-4" />;
      case "Processing": return <Clock className="w-4 h-4" />;
      case "Rejected": return <XCircle className="w-4 h-4" />;
      case "Pending Review": return <AlertTriangle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved": return "text-green-700 bg-green-50 border-green-200";
      case "Processing": return "text-blue-700 bg-blue-50 border-blue-200";
      case "Rejected": return "text-red-700 bg-red-50 border-red-200";
      case "Pending Review": return "text-yellow-700 bg-yellow-50 border-yellow-200";
      default: return "text-gray-700 bg-gray-50 border-gray-200";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "Treatment": return <Stethoscope className="w-5 h-5" />;
      case "Emergency": return <AlertTriangle className="w-5 h-5" />;
      case "Consultation": return <User className="w-5 h-5" />;
      case "Preventive": return <ShieldCheck className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical": return "bg-red-500";
      case "High": return "bg-orange-500";
      case "Medium": return "bg-yellow-500";
      case "Low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const filteredClaims = claims.filter(claim => {
    const matchesTab = activeTab === "all" || claim.status.toLowerCase().includes(activeTab.toLowerCase());
    const matchesSearch = claim.disease.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.provider.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const stats = {
    total: claims.length,
    approved: claims.filter(c => c.status === "Approved").length,
    pending: claims.filter(c => c.status === "Processing" || c.status === "Pending Review").length,
    rejected: claims.filter(c => c.status === "Rejected").length,
    totalApproved: claims.filter(c => c.status === "Approved").reduce((sum, c) => sum + parseInt(c.amount.replace(/[₹,]/g, '') || 0), 0),
    totalClaimed: claims.reduce((sum, c) => sum + parseInt(c.claimedAmount.replace(/[₹,]/g, '') || 0), 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header with E-Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white">
                <CreditCard className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Medical E-Card System</h1>
                <p className="text-gray-600">Insurance Claims & Medical History Management</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowECard(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <CreditCard className="w-4 h-4" />
                <span>View E-Card</span>
              </button>
              <button
                onClick={() => setShowHistory(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <History className="w-4 h-4" />
                <span>Medical History</span>
              </button>
            </div>
          </div>
        </div>

        {/* Patient Quick Info Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-sm text-white p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{patientInfo.name}</h2>
                <p className="opacity-90">E-Card ID: {ecard.id}</p>
                <p className="opacity-90">Policy: {patientInfo.policyNumber}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{patientInfo.coverageAmount}</div>
              <p className="opacity-90">Coverage Amount</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-gray-600 text-sm">Total Claims</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.approved}</div>
            <div className="text-gray-600 text-sm">Approved</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.pending}</div>
            <div className="text-gray-600 text-sm">Pending</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.rejected}</div>
            <div className="text-gray-600 text-sm">Rejected</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-xl font-bold text-gray-900">₹{stats.totalApproved.toLocaleString()}</div>
            <div className="text-gray-600 text-sm">Approved Amount</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-xl font-bold text-gray-900">₹{stats.totalClaimed.toLocaleString()}</div>
            <div className="text-gray-600 text-sm">Total Claimed</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Claims List */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search and Filter */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search claims by ID, disease, or provider..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <Filter className="w-5 h-5 text-gray-400 sm:mt-3" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["all", "approved", "processing", "pending", "rejected"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === tab
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Claims Cards */}
            <div className="space-y-4">
              {filteredClaims.map((claim, index) => (
                <div
                  key={claim.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-blue-600">
                          {getTypeIcon(claim.type)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{claim.disease}</h3>
                          <p className="text-sm text-gray-500">{claim.provider}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(claim.priority)}`}></div>
                        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(claim.status)}`}>
                          {getStatusIcon(claim.status)}
                          <span>{claim.status}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="text-xs font-medium text-gray-500">Claim Amount</label>
                        <p className="text-lg font-bold text-blue-600">{claim.claimedAmount}</p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Approved</label>
                        <p className="font-semibold text-gray-900">{claim.amount}</p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Date</label>
                        <p className="font-medium text-gray-700">{claim.date}</p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Type</label>
                        <p className="font-medium text-gray-700">{claim.type}</p>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4">{claim.description}</p>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center space-x-1">
                          <FileText className="w-3 h-3" />
                          <span>{claim.id}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span>{claim.doctorName}</span>
                        </span>
                        {claim.cashlessTreatment && (
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                            Cashless
                          </span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedClaim(claim)}
                          className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredClaims.length === 0 && (
              <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Claims Found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>

          {/* New Claim Form */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-3">
                  <Plus className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Submit New Claim</h2>
                <p className="text-gray-600 text-sm">Fill out the form to request a new insurance claim</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Disease/Condition *</label>
                  <input
                    type="text"
                    value={form.disease}
                    onChange={(e) => setForm({ ...form, disease: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Diabetes Management"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Claim Amount (₹) *</label>
                  <input
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter amount"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Healthcare Provider *</label>
                  <input
                    type="text"
                    value={form.provider}
                    onChange={(e) => setForm({ ...form, provider: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Apollo Hospital"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Doctor Name *</label>
                  <input
                    type="text"
                    value={form.doctorName}
                    onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Dr. Priya Sharma"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Claim Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Treatment">Treatment</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Preventive">Preventive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Treatment Description *</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief description of the treatment/consultation"
                    rows="3"
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="cashless"
                    checked={form.cashlessTreatment}
                    onChange={(e) => setForm({ ...form, cashlessTreatment: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="cashless" className="text-gray-700 font-medium">Cashless Treatment</label>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Supporting Documents</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">
                      Drop files here or <span className="text-blue-600 hover:underline cursor-pointer">browse</span>
                    </p>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.png,.doc,.docx"
                      onChange={(e) => setForm({ ...form, documents: e.target.files })}
                      className="hidden"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg shadow-sm hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting Claim...</span>
                    </div>
                  ) : (
                    "Submit Claim Request"
                  )}
                </button>
              </form>
            </div>

            {/* Quick Guidelines */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-sm text-white p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Lightbulb className="w-5 h-5" />
                <h3 className="font-semibold">Claim Guidelines</h3>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-200">•</span>
                  <span>Keep all medical receipts and prescriptions safe</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-200">•</span>
                  <span>Submit claims within 30 days of treatment</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-200">•</span>
                  <span>Use cashless treatment when available</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-200">•</span>
                  <span>Check policy coverage before treatment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* E-Card Modal with QR Code functionality */}
        {showECard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowECard(false)}>
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Medical E-Card</h2>
                  <button
                    onClick={() => setShowECard(false)}
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Enhanced E-Card Design */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white mb-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-10 rounded-full -ml-12 -mb-12"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-8 h-8" />
                        <div>
                          <h3 className="text-xl font-bold">Digital Health E-Card</h3>
                          <p className="opacity-90">Medical Insurance Card</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm opacity-90">Valid Till</p>
                        <p className="font-bold">{patientInfo.validTill}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                      <div className="md:col-span-2">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-3">Patient Information</h4>
                            <div className="space-y-2 text-sm">
                              <p><span className="opacity-75">Name:</span> {patientInfo.name}</p>
                              <p><span className="opacity-75">Age:</span> {patientInfo.age} years</p>
                              <p><span className="opacity-75">Gender:</span> {patientInfo.gender}</p>
                              <p><span className="opacity-75">Card ID:</span> {ecard.id}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-3">Policy Details</h4>
                            <div className="space-y-2 text-sm">
                              <p><span className="opacity-75">Policy No:</span> {patientInfo.policyNumber}</p>
                              <p><span className="opacity-75">Type:</span> {patientInfo.policyType}</p>
                              <p><span className="opacity-75">Coverage:</span> {patientInfo.coverageAmount}</p>
                              <p><span className="opacity-75">Status:</span> Active</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* QR Code Section */}
                      <div className="flex flex-col items-center">
                        <div className="bg-white p-4 rounded-xl mb-4">
                          <img
                            src={ecard.qrCode}
                            alt="E-Card QR Code"
                            className={`w-32 h-32 transition-all duration-500 ${
                              isGeneratingCard ? "opacity-50 blur-sm" : "opacity-100"
                            }`}
                          />
                        </div>
                        <p className="text-sm text-center opacity-90">Scan for instant access</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* QR Code Actions */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <QrCode className="w-5 h-5" />
                    <span>E-Card QR Code Management</span>
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={handleNewEcard}
                      disabled={isGeneratingCard}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-4 h-4 ${isGeneratingCard ? 'animate-spin' : ''}`} />
                      <span>{isGeneratingCard ? "Generating..." : "Generate New QR"}</span>
                    </button>
                    <button
                      onClick={handleCopyId}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copy E-Card ID</span>
                    </button>
                    <button
                      onClick={handleDownloadQR}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download QR Code</span>
                    </button>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Contact Information</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-blue-600" />
                        <span className="text-gray-700">{patientInfo.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <span className="text-gray-700">{patientInfo.email}</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                        <span className="text-gray-700">{patientInfo.address}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Family Members</h4>
                    <div className="space-y-3">
                      {patientInfo.dependents.map((dependent, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <User className="w-4 h-4 text-gray-500" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{dependent.name}</p>
                            <p className="text-sm text-gray-600">{dependent.relation}, {dependent.age} years</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Download Card</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>Share E-Card</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Medical History Modal */}
        {showHistory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowHistory(false)}>
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <History className="w-8 h-8 text-blue-600" />
                    <h2 className="text-2xl font-bold text-gray-900">Medical History</h2>
                  </div>
                  <button
                    onClick={() => setShowHistory(false)}
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  {medicalHistory.map((record, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{record.condition}</h3>
                          <p className="text-gray-600">{record.provider}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-blue-600">{record.cost}</p>
                          <p className="text-sm text-gray-500">{record.date}</p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-500 mb-1">Treatment</label>
                          <p className="text-gray-900">{record.treatment}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-500 mb-1">Status</label>
                          <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                            record.status === 'Ongoing' ? 'bg-yellow-100 text-yellow-800' :
                            record.status === 'Controlled' ? 'bg-green-100 text-green-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {record.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Claim Detail Modal */}
        {selectedClaim && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedClaim(null)}>
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {getTypeIcon(selectedClaim.type)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedClaim.disease}</h2>
                      <p className="text-gray-600">Claim ID: {selectedClaim.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedClaim(null)}
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Claim Status</label>
                      <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg border ${getStatusColor(selectedClaim.status)}`}>
                        {getStatusIcon(selectedClaim.status)}
                        <span className="font-semibold">{selectedClaim.status}</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Amount Details</label>
                      <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span>Claimed Amount:</span>
                          <span className="font-semibold">{selectedClaim.claimedAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Approved Amount:</span>
                          <span className="font-semibold text-green-600">{selectedClaim.amount}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Treatment Details</label>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-900">{selectedClaim.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Provider Information</label>
                      <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                        <p className="font-semibold text-gray-900">{selectedClaim.provider}</p>
                        <p className="text-gray-600">{selectedClaim.doctorName}</p>
                        <p className="text-sm text-gray-500">{selectedClaim.type} Treatment</p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Important Dates</label>
                      <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span>Treatment Date:</span>
                          <span className="font-medium">{selectedClaim.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Submitted:</span>
                          <span className="font-medium">{selectedClaim.submittedDate}</span>
                        </div>
                        {selectedClaim.processedDate && (
                          <div className="flex justify-between">
                            <span>Processed:</span>
                            <span className="font-medium">{selectedClaim.processedDate}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Additional Information</label>
                      <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                          <span>Priority:</span>
                          <div className="flex items-center space-x-2">
                            <div className={`w-3 h-3 rounded-full ${getPriorityColor(selectedClaim.priority)}`}></div>
                            <span className="font-medium">{selectedClaim.priority}</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span>Documents:</span>
                          <span className="font-medium">{selectedClaim.documents.length} files</span>
                        </div>
                        {selectedClaim.cashlessTreatment && (
                          <div className="flex justify-between">
                            <span>Treatment Type:</span>
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                              Cashless
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {selectedClaim.medicalHistory && (
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-500 mb-2">Medical History Context</label>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-900">{selectedClaim.medicalHistory}</p>
                    </div>
                  </div>
                )}

                {selectedClaim.rejectionReason && (
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-500 mb-2">Rejection Reason</label>
                    <div className="bg-red-50 p-4 rounded-lg">
                      <p className="text-red-800">{selectedClaim.rejectionReason}</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Download Report</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <FileText className="w-4 h-4" />
                    <span>View Documents</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InsuranceClaims;
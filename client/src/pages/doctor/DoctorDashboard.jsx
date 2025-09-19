import React, { useState } from "react";
import {
  Stethoscope,
  QrCode,
  FileText,
  Upload,
  Users,
  Calendar,
  Clock,
  Bell,
  Search,
  CheckCircle,
  User,
  Phone,
  AlertTriangle,
  Heart,
  X,
  Eye,
  Activity,
  Pill,
  Download,
  Plus
} from "lucide-react";

// Using the dummy data structure from assets/data.js
const dummyUserData = {
  id: "EC-2024-7841",
  full_name: "Rajesh Kumar Sharma",
  username: "rajesh1604",
  role: "patient"
};

const medicalHistoryData = [
  { 
    id: "MH-001",
    date: "2025-01-10",
    type: "Consultation",
    doctor: "Dr. Priya Mehta",
    specialization: "Endocrinologist",
    hospital: "Apollo Hospital",
    notes: "Comprehensive diabetes management consultation with HbA1c review",
    status: "Completed",
    symptoms: ["Fatigue", "Increased thirst"],
    medications: ["Metformin 500mg", "Insulin"],
    priority: "Medium",
    cost: "₹1,200"
  },
  { 
    id: "MH-002",
    date: "2024-12-02",
    type: "Lab Test",
    doctor: "Dr. Rajesh Rao",
    specialization: "Pathologist",
    hospital: "Max Healthcare",
    notes: "Comprehensive blood panel including lipid profile and liver function",
    status: "Completed",
    priority: "Low",
    cost: "₹2,800"
  },
  {
    id: "MH-003",
    date: "2024-11-15",
    type: "Prescription",
    doctor: "Dr. Anita Sharma",
    specialization: "Cardiologist",
    hospital: "Fortis Hospital",
    notes: "Hypertension management with new medication regimen",
    status: "Completed",
    symptoms: ["Headache", "Dizziness"],
    medications: ["Amlodipine 5mg", "Losartan 50mg"],
    priority: "High",
    cost: "₹800"
  }
];

const appointmentsData = [
  {
    id: "APT-001",
    doctor: "Dr. Priya Mehta",
    specialization: "Endocrinologist",
    hospital: "Apollo Hospital",
    date: "2025-02-10",
    time: "10:30 AM",
    purpose: "Diabetes management follow-up",
    status: "Upcoming"
  },
  {
    id: "APT-002",
    doctor: "Dr. Anita Sharma",
    specialization: "Cardiologist",
    hospital: "Fortis Hospital",
    date: "2025-01-15",
    time: "2:00 PM",
    purpose: "Hypertension check-up",
    status: "Upcoming"
  }
];

const DoctorDashboard = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [scannedPatient, setScannedPatient] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Doctor info
  const doctorInfo = {
    name: "Dr. Priya Nayak",
    specialization: "Internal Medicine",
    hospital: "Apollo Hospital, Bhubaneswar",
    license: "MED-2019-7841"
  };

  // Convert medical history to patient data
  const recentPatients = [
    {
      id: dummyUserData.id,
      name: dummyUserData.full_name,
      age: 45,
      condition: "Diabetes Type 2",
      status: "Stable",
      lastVisit: "2025-01-10",
      bloodGroup: "B+",
      phone: "+91 9876543210",
      allergies: ["Penicillin"],
      medications: ["Metformin 500mg", "Insulin"]
    },
    {
      id: "EC-2024-002",
      name: "Sunita Sharma", 
      age: 42,
      condition: "Hypertension",
      status: "Under Review",
      lastVisit: "2024-11-15",
      bloodGroup: "O+",
      phone: "+91 9876543211",
      allergies: ["Aspirin"],
      medications: ["Amlodipine 5mg", "Losartan 50mg"]
    },
    {
      id: "EC-2024-003",
      name: "Arjun Sharma",
      age: 18,
      condition: "Routine Checkup",
      status: "Healthy",
      lastVisit: "2024-12-02",
      bloodGroup: "B+",
      phone: "+91 9876543212",
      allergies: ["None"],
      medications: ["Multivitamin"]
    }
  ];

  const todaySchedule = [
    { time: "10:30 AM", patient: dummyUserData.full_name, type: "Follow-up" },
    { time: "2:00 PM", patient: "Sunita Sharma", type: "Consultation" },
    { time: "4:30 PM", patient: "New Patient", type: "Check-up" }
  ];

  const stats = {
    todayAppointments: todaySchedule.length,
    totalPatients: recentPatients.length,
    reportsUploaded: 12,
    pendingReviews: recentPatients.filter(p => p.status === "Under Review").length
  };

  const handleScan = () => {
    setShowScanner(true);
    setIsScanning(true);
    
    setTimeout(() => {
      const randomPatient = recentPatients[0]; // Use main patient data
      setScannedPatient(randomPatient);
      setIsScanning(false);
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Stable": return "text-green-700 bg-green-50 border-green-200";
      case "Under Review": return "text-yellow-700 bg-yellow-50 border-yellow-200";
      case "Healthy": return "text-blue-700 bg-blue-50 border-blue-200";
      default: return "text-gray-700 bg-gray-50 border-gray-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-red-500";
      case "Medium": return "bg-yellow-500";
      case "Low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center text-white">
                <Stethoscope className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{doctorInfo.name}</h1>
                <p className="text-gray-600">{doctorInfo.specialization}</p>
                <p className="text-sm text-gray-500">{doctorInfo.hospital}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">License</p>
                <p className="font-mono font-semibold text-gray-900">{doctorInfo.license}</p>
              </div>
              <button className="relative p-3 bg-green-100 rounded-lg hover:bg-green-200 transition-colors">
                <Bell className="w-5 h-5 text-green-600" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{stats.todayAppointments}</p>
            <p className="text-gray-600 text-sm">Today's Appointments</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{stats.totalPatients}</p>
            <p className="text-gray-600 text-sm">Total Patients</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{stats.reportsUploaded}</p>
            <p className="text-gray-600 text-sm">Reports Uploaded</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{stats.pendingReviews}</p>
            <p className="text-gray-600 text-sm">Pending Reviews</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid md:grid-cols-3 gap-4">
                
                <button
                  onClick={handleScan}
                  className="group p-6 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-200"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200">
                    <QrCode className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Scan E-Card</h3>
                  <p className="text-sm text-gray-600">Quick patient access via QR</p>
                </button>

                <button className="group p-6 border-2 border-gray-200 rounded-xl hover:border-green-300 hover:shadow-md transition-all duration-200">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200">
                    <FileText className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Patient History</h3>
                  <p className="text-sm text-gray-600">View medical records</p>
                </button>

                <button className="group p-6 border-2 border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-md transition-all duration-200">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200">
                    <Upload className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Upload Report</h3>
                  <p className="text-sm text-gray-600">Add new medical reports</p>
                </button>
              </div>
            </div>

            {/* Recent Patients */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Patients</h2>
                <div className="flex items-center space-x-2">
                  <Search className="w-5 h-5 text-gray-400" />
                  <Plus className="w-5 h-5 text-gray-400" />
                </div>
              </div>
              
              <div className="space-y-4">
                {recentPatients.map((patient) => (
                  <div
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-all duration-200"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                        <p className="text-sm text-gray-600">{patient.condition} • Age {patient.age}</p>
                        <p className="text-xs text-gray-500">Last visit: {patient.lastVisit}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(patient.status)}`}>
                        {patient.status}
                      </span>
                      <Eye className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Today's Schedule */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h3>
              <div className="space-y-3">
                {todaySchedule.map((appointment, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Clock className="w-4 h-4 text-green-600" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{appointment.time}</p>
                      <p className="text-sm text-gray-600">{appointment.patient}</p>
                      <p className="text-xs text-gray-500">{appointment.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical History Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Medical History</h3>
              <div className="space-y-3">
                {medicalHistoryData.slice(0, 3).map((record) => (
                  <div key={record.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-900">{record.type}</span>
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(record.priority)}`}></div>
                    </div>
                    <p className="text-xs text-gray-600">{record.doctor}</p>
                    <p className="text-xs text-gray-500">{record.date}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl shadow-sm text-white p-6">
              <h3 className="text-lg font-semibold mb-4">This Week</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Consultations</span>
                  <span className="font-bold">25</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-90">Reports Generated</span>
                  <span className="font-bold">18</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-90">E-Card Scans</span>
                  <span className="font-bold">32</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* QR Scanner Modal */}
        {showScanner && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">E-Card Scanner</h3>
                
                {isScanning ? (
                  <div>
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Scanning QR code...</p>
                  </div>
                ) : scannedPatient && (
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <span className="text-green-900 font-semibold">Scan Successful!</span>
                    </div>
                    
                    {/* Patient E-Card Display */}
                    <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg p-4 mb-4">
                      <div className="text-left space-y-2">
                        <h4 className="font-bold text-lg">{scannedPatient.name}</h4>
                        <p className="text-sm opacity-90">ID: {scannedPatient.id}</p>
                        <p className="text-sm opacity-90">Age: {scannedPatient.age} • Blood: {scannedPatient.bloodGroup}</p>
                        <p className="text-sm opacity-90">Condition: {scannedPatient.condition}</p>
                      </div>
                    </div>

                    {/* Critical Info */}
                    <div className="grid grid-cols-1 gap-3 mb-6">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-1">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                          <span className="text-xs font-bold text-red-900">ALLERGIES</span>
                        </div>
                        <p className="text-sm text-red-800">{scannedPatient.allergies.join(", ")}</p>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-1">
                          <Pill className="w-4 h-4 text-green-600" />
                          <span className="text-xs font-bold text-green-900">CURRENT MEDICATIONS</span>
                        </div>
                        <div className="space-y-1">
                          {scannedPatient.medications.map((med, index) => (
                            <p key={index} className="text-sm text-green-800">{med}</p>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => {
                          setSelectedPatient(scannedPatient);
                          setShowScanner(false);
                          setScannedPatient(null);
                        }}
                        className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => console.log("Upload report")}
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Upload Report
                      </button>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={() => {
                    setShowScanner(false);
                    setScannedPatient(null);
                    setIsScanning(false);
                  }}
                  className="absolute top-4 right-4 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Patient Details Modal */}
        {selectedPatient && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <User className="w-8 h-8 text-blue-600" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedPatient.name}</h2>
                    <p className="text-gray-600">Patient ID: {selectedPatient.id}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Patient Information</label>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <p className="font-semibold text-gray-900">{selectedPatient.condition}</p>
                      <p className="text-sm text-gray-600">Age: {selectedPatient.age} years</p>
                      <p className="text-sm text-gray-600">Blood Group: {selectedPatient.bloodGroup}</p>
                      <p className="text-sm text-gray-600">Last Visit: {selectedPatient.lastVisit}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Contact Information</label>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">{selectedPatient.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Allergies</label>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span className="text-red-800 font-medium">{selectedPatient.allergies.join(", ")}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Current Medications</label>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                      {selectedPatient.medications.map((medication, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Pill className="w-4 h-4 text-green-600" />
                          <span className="text-green-800 text-sm">{medication}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 pt-4 border-t border-gray-200">
                <button className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
                  <Upload className="w-4 h-4" />
                  <span>Upload Report</span>
                </button>
                <button className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>View History</span>
                </button>
                <button className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
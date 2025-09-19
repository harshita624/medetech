import React, { useState } from "react";
import {
  FileText,
  Calendar,
  Stethoscope,
  Hospital,
  Pill,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Download,
  IndianRupee,
  User,
  Shield,
  Hash,
  Search,
  Filter,
  Clock,
  Activity,
  Heart,
  Eye,
  X
} from "lucide-react";

// Sample data structure - Multiple patients with their medical histories
const PATIENTS_DATA = {
  "EC-2024-001": {
    id: "EC-2024-001",
    name: "Rajesh Kumar Sharma",
    username: "rajesh1604",
    role: "patient",
    age: 45,
    bloodGroup: "B+",
    phone: "+91 9876543210",
    medicalHistory: [
      {
        id: "MH-001",
        date: "2025-01-10",
        type: "Consultation",
        doctor: "Dr. Priya Mehta",
        specialization: "Endocrinologist",
        hospital: "Apollo Hospital",
        notes: "Diabetes management consultation with HbA1c review",
        status: "Completed",
        symptoms: ["Fatigue", "Increased thirst"],
        medications: ["Metformin 500mg", "Insulin"],
        nextAppointment: "2025-02-10",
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
        notes: "Comprehensive blood panel including lipid profile",
        status: "Completed",
        symptoms: [],
        medications: [],
        priority: "Low",
        cost: "₹2,800"
      },
      {
        id: "MH-003",
        date: "2024-11-15",
        type: "Emergency",
        doctor: "Dr. Sarah Khan",
        specialization: "Emergency Medicine",
        hospital: "Medanta Hospital",
        notes: "Emergency visit for chest pain - cardiac event ruled out",
        status: "Completed",
        symptoms: ["Chest pain", "Shortness of breath"],
        medications: ["Aspirin", "Antacid"],
        priority: "Critical",
        cost: "₹8,500"
      }
    ]
  },
  "EC-2024-002": {
    id: "EC-2024-002",
    name: "Sunita Sharma",
    username: "sunita_s",
    role: "patient",
    age: 42,
    bloodGroup: "O+",
    phone: "+91 9876543211",
    medicalHistory: [
      {
        id: "MH-004",
        date: "2024-12-14",
        type: "Consultation",
        doctor: "Dr. Anita Sharma",
        specialization: "Cardiologist",
        hospital: "Fortis Hospital",
        notes: "Hypertension management with medication adjustment",
        status: "Completed",
        symptoms: ["Headache", "Dizziness"],
        medications: ["Telmisartan 40mg"],
        nextAppointment: "2025-01-15",
        priority: "High",
        cost: "₹800"
      },
      {
        id: "MH-005",
        date: "2024-11-20",
        type: "Lab Test",
        doctor: "Dr. Priya Mehta",
        specialization: "Endocrinologist",
        hospital: "Apollo Hospital",
        notes: "Thyroid function test - TSH levels elevated",
        status: "Completed",
        symptoms: ["Fatigue", "Weight gain"],
        medications: ["Levothyroxine 50mcg"],
        priority: "Medium",
        cost: "₹1,500"
      }
    ]
  },
  "EC-2024-003": {
    id: "EC-2024-003",
    name: "Arjun Sharma",
    username: "arjun_18",
    role: "patient",
    age: 18,
    bloodGroup: "B+",
    phone: "+91 9876543212",
    medicalHistory: [
      {
        id: "MH-006",
        date: "2024-12-13",
        type: "Consultation",
        doctor: "Dr. Vikram Singh",
        specialization: "General Medicine",
        hospital: "AIIMS Delhi",
        notes: "Annual health checkup - all vitals normal",
        status: "Completed",
        symptoms: [],
        medications: ["Multivitamin"],
        nextAppointment: "2025-06-15",
        priority: "Low",
        cost: "₹500"
      }
    ]
  }
};

const PatientHistoryView = () => {
  const [selectedPatientId, setSelectedPatientId] = useState("EC-2024-001");
  const [expanded, setExpanded] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const selectedPatient = PATIENTS_DATA[selectedPatientId];
  
  // Filter medical history based on search and type
  const filteredHistory = selectedPatient?.medicalHistory?.filter(record => {
    const matchesSearch = record.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || record.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesType;
  }) || [];

  const priorityColors = {
    Critical: "bg-red-100 text-red-700 border-red-200",
    High: "bg-orange-100 text-orange-700 border-orange-200",
    Medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    Low: "bg-green-100 text-green-700 border-green-200",
  };

  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case "consultation": return <Stethoscope className="w-5 h-5 text-blue-600" />;
      case "lab test": return <Activity className="w-5 h-5 text-green-600" />;
      case "emergency": return <AlertCircle className="w-5 h-5 text-red-600" />;
      case "surgery": return <Heart className="w-5 h-5 text-purple-600" />;
      default: return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Patient Selector */}
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <h1 className="text-xl font-bold text-gray-900 mb-4">Select Patient</h1>
          <div className="grid md:grid-cols-3 gap-3">
            {Object.values(PATIENTS_DATA).map((patient) => (
              <button
                key={patient.id}
                onClick={() => setSelectedPatientId(patient.id)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  selectedPatientId === patient.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{patient.name}</p>
                    <p className="text-sm text-gray-500">{patient.id}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Patient Info */}
        {selectedPatient && (
          <>
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-xl font-bold text-blue-700">
                  {selectedPatient.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedPatient.name}</h2>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center space-x-1">
                      <Hash className="w-3 h-3" />
                      <span>{selectedPatient.id}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>Age {selectedPatient.age}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Shield className="w-3 h-3" />
                      <span>{selectedPatient.bloodGroup}</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">
                    {filteredHistory.length} Records
                  </p>
                  <p className="text-sm text-gray-500">Medical History</p>
                </div>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-xl shadow-sm border p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search by type, doctor, or hospital..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="consultation">Consultation</option>
                    <option value="lab test">Lab Test</option>
                    <option value="emergency">Emergency</option>
                    <option value="surgery">Surgery</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Medical Records */}
            <div className="space-y-4">
              {filteredHistory.length > 0 ? (
                filteredHistory.map((record, idx) => (
                  <div
                    key={record.id}
                    className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-all"
                  >
                    {/* Record Header */}
                    <div
                      className="flex items-center justify-between p-4 cursor-pointer"
                      onClick={() => setExpanded(expanded === idx ? null : idx)}
                    >
                      <div className="flex items-center space-x-4">
                        {getTypeIcon(record.type)}
                        <div>
                          <h3 className="font-semibold text-gray-900">{record.type}</h3>
                          <p className="text-sm text-gray-600">
                            {record.date} • {record.doctor}
                          </p>
                          <p className="text-xs text-gray-500">{record.hospital}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium border ${priorityColors[record.priority]}`}>
                          {record.priority}
                        </span>
                        <span className="text-sm font-medium text-gray-700">{record.cost}</span>
                        {expanded === idx ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expanded === idx && (
                      <div className="px-4 pb-4 space-y-4 border-t border-gray-100">
                        <div className="pt-4">
                          <h4 className="font-medium text-gray-900 mb-2 flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-gray-600" />
                            <span>Clinical Notes</span>
                          </h4>
                          <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{record.notes}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          {record.symptoms?.length > 0 && (
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2 flex items-center space-x-2">
                                <AlertCircle className="w-4 h-4 text-orange-600" />
                                <span>Symptoms</span>
                              </h4>
                              <div className="space-y-1">
                                {record.symptoms.map((symptom, i) => (
                                  <span key={i} className="inline-block bg-orange-50 text-orange-700 text-xs px-2 py-1 rounded-full mr-1">
                                    {symptom}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {record.medications?.length > 0 && (
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2 flex items-center space-x-2">
                                <Pill className="w-4 h-4 text-green-600" />
                                <span>Medications</span>
                              </h4>
                              <div className="space-y-1">
                                {record.medications.map((med, i) => (
                                  <span key={i} className="inline-block bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full mr-1">
                                    {med}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <Hospital className="w-3 h-3" />
                              <span>{record.specialization}</span>
                            </span>
                            {record.nextAppointment && (
                              <span className="flex items-center space-x-1">
                                <Calendar className="w-3 h-3" />
                                <span>Next: {record.nextAppointment}</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="flex items-center space-x-1 text-sm font-medium">
                              <IndianRupee className="w-3 h-3" />
                              <span>{record.cost}</span>
                            </span>
                            <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm">
                              <Download className="w-3 h-3" />
                              <span>Report</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Records Found</h3>
                  <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PatientHistoryView;
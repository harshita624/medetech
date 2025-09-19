import React, { useState, useEffect } from "react";
import { medicalHistoryData } from "../../assets/data";
import {
  FileText, Stethoscope, TestTube2, Pill, Hospital, AlertCircle,
  Calendar, User, Wallet, Search, Download, Share2, X, ClipboardList
} from "lucide-react";

const MedicalHistory = () => {
  const [history, setHistory] = useState(medicalHistoryData);
  const [filteredHistory, setFilteredHistory] = useState(history);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Stats
  const stats = {
    total: history.length,
    consultations: history.filter(h => h.type === "Consultation").length,
    labTests: history.filter(h => h.type === "Lab Test").length,
    prescriptions: history.filter(h => h.type === "Prescription").length,
    totalCost: history.reduce((sum, h) => sum + parseInt(h.cost.replace(/[₹,]/g, "")), 0),
  };

  // Filter + Search + Sort
  useEffect(() => {
    let filtered = [...history];

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.notes.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== "all") {
      filtered = filtered.filter(item => item.type.toLowerCase() === filterType);
    }

    filtered.sort((a, b) => {
      if (sortBy === "date") return new Date(b.date) - new Date(a.date);
      const order = { Critical: 4, High: 3, Medium: 2, Low: 1 };
      return order[b.priority] - order[a.priority];
    });

    setFilteredHistory(filtered);
  }, [history, searchTerm, filterType, sortBy]);

  // Icon mapping
  const getIcon = (type) => {
    switch (type) {
      case "Consultation": return <Stethoscope className="text-blue-500 w-6 h-6" />;
      case "Lab Test": return <TestTube2 className="text-purple-500 w-6 h-6" />;
      case "Prescription": return <Pill className="text-green-500 w-6 h-6" />;
      case "Surgery": return <Hospital className="text-red-500 w-6 h-6" />;
      case "Emergency": return <AlertCircle className="text-orange-500 w-6 h-6" />;
      default: return <FileText className="text-gray-500 w-6 h-6" />;
    }
  };

  // Priority badge
  const priorityBadge = (priority) => {
    const colors = {
      Critical: "bg-red-100 text-red-700",
      High: "bg-orange-100 text-orange-700",
      Medium: "bg-yellow-100 text-yellow-700",
      Low: "bg-green-100 text-green-700",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[priority]}`}>
        {priority}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-blue-700 flex items-center justify-center gap-2">
            <ClipboardList className="w-7 h-7 text-blue-600" /> Medical History
          </h1>
          <p className="text-gray-600">Track your complete healthcare journey</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <p className="text-gray-600 text-sm">Total Records</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <div className="text-2xl font-bold text-green-600">{stats.consultations}</div>
            <p className="text-gray-600 text-sm">Consultations</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.labTests}</div>
            <p className="text-gray-600 text-sm">Lab Tests</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.prescriptions}</div>
            <p className="text-gray-600 text-sm">Prescriptions</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <div className="text-lg font-bold text-red-600">₹{stats.totalCost.toLocaleString()}</div>
            <p className="text-gray-600 text-sm">Total Spent</p>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="bg-white shadow p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search doctor, hospital, notes..."
              className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border rounded-xl"
          >
            <option value="all">All Types</option>
            <option value="consultation">Consultation</option>
            <option value="lab test">Lab Test</option>
            <option value="prescription">Prescription</option>
            <option value="surgery">Surgery</option>
            <option value="emergency">Emergency</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-xl"
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>

        {/* Records */}
        <div className="grid gap-6">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="flex items-start gap-4">
                {getIcon(item.type)}
                <div>
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    {item.type} {priorityBadge(item.priority)}
                  </h3>
                  <p className="text-sm text-gray-600">
                    <User className="inline w-4 h-4 mr-1" /> {item.doctor} ({item.specialization})
                  </p>
                  <p className="text-sm text-gray-600">
                    <Calendar className="inline w-4 h-4 mr-1" /> {new Date(item.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    <Wallet className="inline w-4 h-4 mr-1" /> {item.cost}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 self-end md:self-center">
                <button
                  onClick={() => setSelectedRecord(item)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" /> View
                </button>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg flex items-center gap-2">
                  <Download className="w-4 h-4" /> Report
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Records */}
        {filteredHistory.length === 0 && (
          <div className="bg-white p-12 rounded-2xl shadow-lg text-center">
            <div className="text-5xl mb-3">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Records Found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Modal */}
        {selectedRecord && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-2xl max-w-xl w-full relative shadow-2xl">
              <button
                onClick={() => setSelectedRecord(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-600" /> Record Details
              </h2>
              <div className="space-y-2 text-gray-700">
                <p><strong>Doctor:</strong> {selectedRecord.doctor} ({selectedRecord.specialization})</p>
                <p><strong>Hospital:</strong> {selectedRecord.hospital}</p>
                <p><strong>Date:</strong> {new Date(selectedRecord.date).toLocaleDateString()}</p>
                <p><strong>Notes:</strong> {selectedRecord.notes}</p>
                <p><strong>Cost:</strong> {selectedRecord.cost}</p>
              </div>
              <div className="mt-6 flex gap-3">
                <button className="flex-1 bg-green-500 text-white py-2 rounded-lg flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> Download
                </button>
                <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg flex items-center justify-center gap-2">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default MedicalHistory;

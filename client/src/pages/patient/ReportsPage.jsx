import React, { useState, useEffect } from "react";
import {
  Download,
  Share2,
  FileText,
  Activity,
  Calendar,
  User,
  Hospital,
  Tag,
  AlertCircle
} from "lucide-react";

// Import the reports data from assets/data.js
import { reportsData } from "../../assets/data";

const ReportsPage = () => {
  // Use the imported data instead of hardcoded defaultReports
  const [reports, setReports] = useState(reportsData);
  const [filteredReports, setFilteredReports] = useState(reportsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    let filtered = [...reports];

    if (searchTerm) {
      filtered = filtered.filter(
        (report) =>
          report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (report.tags &&
            report.tags.some((tag) =>
              tag.toLowerCase().includes(searchTerm.toLowerCase())
            ))
      );
    }

    if (filterType !== "all") {
      filtered = filtered.filter(
        (report) =>
          report.type &&
          report.type.toLowerCase().includes(filterType.toLowerCase())
      );
    }

    if (filterCategory !== "all") {
      filtered = filtered.filter(
        (report) =>
          report.category && report.category.toLowerCase() === filterCategory
      );
    }

    filtered.sort((a, b) => {
      if (sortBy === "date") return new Date(b.date) - new Date(a.date);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

    setFilteredReports(filtered);
  }, [reports, searchTerm, filterType, filterCategory, sortBy]);

  const getStatusColor = (status) => {
    const colors = {
      Normal: "bg-green-50 border-green-200 text-green-700",
      "Needs Review": "bg-yellow-50 border-yellow-200 text-yellow-800",
      High: "bg-red-50 border-red-200 text-red-700",
    };
    return colors[status] || "bg-gray-50 border-gray-200 text-gray-700";
  };

  const handleDownload = (report) => {
    alert(`Downloading ${report.name}...`);
  };

  const handleShare = (report) => {
    alert(`${report.name} shared successfully!`);
  };
  const getPriorityColor = (priority) => {
  const colors = {
    Critical: "bg-red-500",
    High: "bg-orange-500",
    Medium: "bg-yellow-400",
    Low: "bg-green-500",
  };
  return colors[priority] || "bg-gray-400";
};


  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Medical Reports</h1>
          <p className="text-gray-500">Manage and view your health reports securely</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl p-6 shadow-md flex flex-wrap gap-4 items-center">
          <input
            type="text"
            placeholder="Search reports, doctors, hospitals..."
            className="flex-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select className="px-4 py-3 border rounded-xl" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="lab">Lab Reports</option>
            <option value="imaging">Imaging Reports</option>
            <option value="consultation">Consultation Reports</option>
            <option value="diagnostic">Diagnostic Reports</option>
          </select>
          <select className="px-4 py-3 border rounded-xl" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="blood work">Blood Work</option>
            <option value="endocrinology">Endocrinology</option>
            <option value="radiology">Radiology</option>
            <option value="cardiology">Cardiology</option>
            <option value="neurology">Neurology</option>
            <option value="preventive">Preventive</option>
          </select>
          <select className="px-4 py-3 border rounded-xl" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map(report => (
            <div key={report.id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all cursor-pointer" onClick={() => setSelectedReport(report)}>
              
              {/* Header */}
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full ${getPriorityColor(report.priority)} text-white`}>
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{report.name}</h3>
                    <p className="text-sm text-gray-500">{report.type}</p>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full ${getPriorityColor(report.priority)}`}></div>
              </div>

              {/* Status */}
              <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border mt-3 ${getStatusColor(report.status)}`}>
                {report.status} {report.status === "Attention Required" && <AlertCircle size={14} className="inline ml-1" />}
              </div>

              {/* Details */}
              <div className="mt-4 space-y-1 text-gray-600 text-sm">
                <p><User size={14} className="inline mr-1" /> {report.doctor}</p>
                <p><Hospital size={14} className="inline mr-1" /> {report.hospital}</p>
                <p><Calendar size={14} className="inline mr-1" /> {new Date(report.date).toLocaleDateString()}</p>
                <p><Activity size={14} className="inline mr-1" /> {report.fileSize} ({report.format})</p>
              </div>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-2">
                {report.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-purple-50 text-purple-600 rounded-full text-xs flex items-center">
                    <Tag size={12} className="mr-1" /> {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-4 flex justify-between items-center">
                <div className="flex items-center space-x-3 text-gray-500 text-sm">
                  <span><Download size={14} /> {report.downloadCount}</span>
                  {report.shared && <span><Share2 size={14} /> Shared</span>}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDownload(report); }}
                    className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-1"
                  >
                    <Download size={16} /> Download
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleShare(report); }}
                    className="px-3 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-1"
                  >
                    <Share2 size={16} /> {report.shared ? 'Unshare' : 'Share'}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <FileText size={48} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No reports found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Modal code remains similar, can also replace icons there */}
      </div>
    </div>
  );
};

export default ReportsPage;

import React, { useState } from "react";
import {
  Upload,
  FileText,
  User,
  Stethoscope,
  Pill,
  Brain,
  CheckCircle,
  AlertTriangle,
  Clock,
  Plus,
  X,
  Loader2
} from "lucide-react";

// Mock data based on your project
const patientsData = [
  {
    id: "EC-2024-7841",
    full_name: "Rajesh Kumar Sharma",
    age: 45,
    gender: "Male"
  },
  {
    id: "EC-2024-7842", 
    full_name: "Harshita Sharma",
    age: 21,
    gender: "Female"
  }
];

const UploadReport = () => {
  const [form, setForm] = useState({
    patientId: "",
    diagnosis: "",
    prescriptions: [""],
    file: null,
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Mock ML disease code suggestions
  const diseaseCodes = ["DIA-23054", "DIA-23067", "DIA-23100"];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File size should be less than 10MB");
        return;
      }
      setForm({ ...form, file });
    }
  };

  const addPrescription = () => {
    setForm({ ...form, prescriptions: [...form.prescriptions, ""] });
  };

  const removePrescription = (index) => {
    const newPrescriptions = form.prescriptions.filter((_, i) => i !== index);
    setForm({ ...form, prescriptions: newPrescriptions });
  };

  const updatePrescription = (index, value) => {
    const newPrescriptions = [...form.prescriptions];
    newPrescriptions[index] = value;
    setForm({ ...form, prescriptions: newPrescriptions });
  };

  const handleSubmit = () => {
    if (!form.patientId || !form.diagnosis || !form.file) {
      alert("Please fill all required fields");
      return;
    }

    setUploading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          alert(`Report uploaded successfully for Patient ID: ${form.patientId}`);
          setForm({ patientId: "", diagnosis: "", prescriptions: [""], file: null });
        }
        return prev + 10;
      });
    }, 200);
  };

  const selectedPatient = patientsData.find(p => p.id === form.patientId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Upload Medical Report</h1>
              <p className="text-gray-600">Add new reports with diagnosis and prescriptions</p>
            </div>
          </div>
        </div>

        {/* Patient Selection */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Patient Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Patient</label>
              <select
                value={form.patientId}
                onChange={(e) => setForm({ ...form, patientId: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Choose Patient</option>
                {patientsData.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.full_name} ({patient.id})
                  </option>
                ))}
              </select>
            </div>

            {selectedPatient && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-900">{selectedPatient.full_name}</h3>
                <p className="text-sm text-gray-600">Age: {selectedPatient.age} | Gender: {selectedPatient.gender}</p>
                <p className="text-sm text-gray-600">ID: {selectedPatient.id}</p>
              </div>
            )}
          </div>
        </div>

        {/* Diagnosis Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Stethoscope className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Diagnosis</h2>
          </div>
          
          <div>
            <textarea
              value={form.diagnosis}
              onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows="4"
              placeholder="Enter patient diagnosis and observations..."
            />
          </div>

          {/* ML Suggestions */}
          {form.diagnosis && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">AI Suggested Disease Codes</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {diseaseCodes.map((code) => (
                  <span key={code} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                    {code}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Prescriptions and File Upload Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Prescriptions Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-orange-600" />
                <h2 className="text-lg font-semibold text-gray-900">Prescriptions</h2>
              </div>
              <button
                onClick={addPrescription}
                className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {form.prescriptions.map((prescription, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={prescription}
                    onChange={(e) => updatePrescription(index, e.target.value)}
                    placeholder={`Prescription ${index + 1} (e.g., Metformin 500mg - Twice daily)`}
                    className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                  />
                  {form.prescriptions.length > 1 && (
                    <button
                      onClick={() => removePrescription(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* File Upload Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">Upload Report</h2>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.png"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PDF, DOC, DOCX, JPG, PNG (max 10MB)
                  </p>
                </label>
              </div>

              {form.file && (
                <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <FileText className="w-5 h-5 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-800">{form.file.name}</p>
                    <p className="text-xs text-green-600">
                      {(form.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <button
            onClick={handleSubmit}
            disabled={uploading || !form.patientId || !form.diagnosis || !form.file}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {uploading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Uploading... {progress}%
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Upload Report
              </>
            )}
          </button>

          {uploading && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>Processing...</span>
                <span>{progress}% Complete</span>
              </div>
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-900">Upload Guidelines</h3>
          </div>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Select the patient from the dropdown menu</li>
            <li>• Provide detailed diagnosis with observations</li>
            <li>• Add multiple prescriptions with dosage instructions</li>
            <li>• Upload supporting documents (reports, scans, etc.)</li>
            <li>• AI will suggest relevant disease codes automatically</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UploadReport;
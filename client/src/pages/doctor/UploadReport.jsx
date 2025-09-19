import React, { useState } from "react";
import { patientsData } from "../../assets/data"; // Assume you have multiple patients

const UploadReport = () => {
  const [form, setForm] = useState({
    patientId: "",
    diagnosis: "",
    file: null,
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Mock ML disease code suggestions
  const diseaseCodes = ["DIA-23054", "DIA-23067", "DIA-23100"];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Optional: Validate file type and size (example: max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert("❌ File size should be less than 10MB");
        return;
      }
      setForm({ ...form, file });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.diagnosis || !form.file) return;

    setUploading(true);
    setProgress(0);

    // Simulate file upload
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          alert(`✅ Report uploaded for Patient ID: ${form.patientId}`);
          setForm({ patientId: "", diagnosis: "", file: null });
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-purple-700">📤 Upload Report</h1>
      <p className="mt-2 text-gray-600">
        Add new reports and suggested disease codes for a patient.
      </p>

      <form
        className="mt-6 space-y-6 border rounded-lg p-6 bg-white shadow-md"
        onSubmit={handleSubmit}
      >
        {/* Patient Selection */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Select Patient</label>
          <select
            value={form.patientId}
            onChange={(e) => setForm({ ...form, patientId: e.target.value })}
            className="w-full p-2 border rounded-lg"
            required
          >
            <option value="">-- Choose Patient --</option>
            {patientsData.map((p) => (
              <option key={p.id} value={p.id}>
                {p.full_name} ({p.id})
              </option>
            ))}
          </select>
        </div>

        {/* Diagnosis Input */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Diagnosis</label>
          <textarea
            value={form.diagnosis}
            onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
            className="w-full p-2 border rounded-lg"
            placeholder="Type patient diagnosis"
            required
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Upload Report</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full p-2 border rounded-lg"
            accept=".pdf,.doc,.docx,.jpg,.png"
            required
          />
          {form.file && (
            <p className="mt-2 text-sm text-gray-600">
              📄 Selected File: <span className="font-medium">{form.file.name}</span> (
              {(form.file.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
        </div>

        {/* ML Suggestions */}
        {form.diagnosis && (
          <div className="mt-2 p-2 bg-purple-50 rounded-lg text-purple-700">
            🤖 ML Suggestion - Possible Disease Codes:
            <ul className="list-disc ml-6 mt-1">
              {diseaseCodes.map((code) => (
                <li key={code}>{code}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Upload Button & Progress */}
        <button
          type="submit"
          className={`w-full py-2 rounded-lg text-white ${
            uploading ? "bg-gray-400 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
          }`}
          disabled={uploading}
        >
          {uploading ? `Uploading... ${progress}%` : "Upload Report"}
        </button>

        {uploading && (
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </form>
    </div>
  );
};

export default UploadReport;

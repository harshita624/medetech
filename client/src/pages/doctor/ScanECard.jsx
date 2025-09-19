import React, { useState } from "react";
import { patientsData } from "../../assets/data";
import { User, Hash, Calendar, Stethoscope, Search } from "lucide-react";

const ScanECard = () => {
  const [ecardId, setEcardId] = useState("");
  const [patient, setPatient] = useState(null);

  const handleScan = () => {
    const found = patientsData.find((p) => p.id === ecardId);
    if (found) {
      setPatient(found);
    } else {
      alert("❌ Patient not found!");
      setPatient(null);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-purple-700 flex items-center gap-2">
        <Stethoscope className="w-7 h-7 text-purple-600" /> Scan E-Card
      </h1>
      <p className="mt-2 text-gray-600">
        Enter or scan the patient’s E-Card ID to fetch details.
      </p>

      <div className="mt-6 flex gap-2 max-w-md">
        <input
          type="text"
          value={ecardId}
          onChange={(e) => setEcardId(e.target.value)}
          placeholder="Enter E-Card ID"
          className="flex-1 p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none"
        />
        <button
          onClick={handleScan}
          className="flex items-center gap-2 bg-purple-600 text-white py-3 px-5 rounded-lg hover:bg-purple-700 shadow-md"
        >
          <Search className="w-5 h-5" /> Fetch
        </button>
      </div>

      {patient && (
        <div className="mt-6 bg-white rounded-xl shadow-md p-6 max-w-lg border border-gray-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-xl font-bold text-purple-700">
              {patient.full_name[0]}
            </div>
            <div>
              <h2 className="text-xl font-bold text-purple-700 flex items-center gap-2">
                <User className="w-5 h-5 text-purple-600" />
                {patient.full_name}
              </h2>
              <p className="text-gray-600 flex items-center gap-2">
                <Hash className="w-4 h-4 text-gray-500" /> {patient.id}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-gray-700 mb-4">
            <p className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-500" />
              Age: {patient.age || "-"}
            </p>
            <p className="flex items-center gap-2">
              <User className="w-4 h-4 text-purple-500" />
              Gender: {patient.gender || "-"}
            </p>
            {patient.condition && (
              <p className="flex items-center gap-2 col-span-2">
                <Stethoscope className="w-4 h-4 text-purple-500" />
                Condition: {patient.condition}
              </p>
            )}
          </div>

          {patient.medicalHistory?.length > 0 && (
            <div>
              <h3 className="font-semibold text-purple-700 mb-2 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-purple-600" /> Medical History
              </h3>
              <ul className="list-disc ml-6 text-gray-600 space-y-1">
                {patient.medicalHistory.map((record) => (
                  <li key={record.id}>
                    <span className="font-medium">{record.type}</span> ({record.date}) - {record.doctor} at {record.hospital}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScanECard;

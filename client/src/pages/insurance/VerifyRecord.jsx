import React, { useState } from "react";
import { 
  Shield, 
  Search, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  QrCode,
  FileText,
  Eye,
  Download,
  Clock,
  User,
  Building2,
  Loader2
} from "lucide-react";

// Mock verification data based on your project
const mockRecords = {
  "MH-001": {
    id: "MH-001",
    patient: "Rajesh Kumar Sharma", 
    doctor: "Dr. Priya Mehta",
    hospital: "Apollo Hospital",
    date: "2025-01-10",
    type: "Consultation",
    status: "Valid",
    qrVerified: true,
    jwtValid: true,
    report: "diabetes_consultation_jan2025.pdf"
  },
  "MH-002": {
    id: "MH-002",
    patient: "Harshita Sharma",
    doctor: "Dr. Anita Sharma", 
    hospital: "Fortis Hospital",
    date: "2025-01-20",
    type: "Prescription",
    status: "Valid",
    qrVerified: true,
    jwtValid: true,
    report: "hypertension_jan2025.pdf"
  },
  "RPT-001": {
    id: "RPT-001",
    patient: "Rajesh Kumar Sharma",
    doctor: "Dr. Neha Kapoor",
    hospital: "Apollo Hospital", 
    date: "2024-12-18",
    type: "X-Ray",
    status: "Invalid",
    qrVerified: false,
    jwtValid: false,
    report: "chest_xray_dec2024.pdf"
  }
};

const VerifyRecord = () => {
  const [recordId, setRecordId] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleVerify = async () => {
    if (!recordId.trim()) return;
    
    setIsVerifying(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const result = mockRecords[recordId.toUpperCase()] || {
      id: recordId,
      status: "Not Found",
      error: "Record not found in system"
    };
    
    setVerificationResult(result);
    setIsVerifying(false);
  };

  const handleQRScan = () => {
    setShowQRScanner(true);
    // Simulate QR scan result
    setTimeout(() => {
      setRecordId("MH-001");
      setShowQRScanner(false);
    }, 2000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Valid': return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'Invalid': return <XCircle className="w-6 h-6 text-red-600" />;
      default: return <AlertTriangle className="w-6 h-6 text-yellow-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Valid': return 'bg-green-50 border-green-200 text-green-800';
      case 'Invalid': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-yellow-50 border-yellow-200 text-yellow-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Medical Record Verification</h1>
              <p className="text-gray-600">Verify authenticity using QR codes and digital signatures</p>
            </div>
          </div>
        </div>

        {/* Verification Input */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Record ID or QR Code
                </label>
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter Record ID (e.g., MH-001, RPT-001)"
                    value={recordId}
                    onChange={(e) => setRecordId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleQRScan}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <QrCode className="w-4 h-4" />
                  Scan QR
                </button>
                <button
                  onClick={handleVerify}
                  disabled={!recordId.trim() || isVerifying}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                  {isVerifying ? 'Verifying...' : 'Verify'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* QR Scanner Modal */}
        {showQRScanner && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center">
              <QrCode className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Scanning QR Code...</h3>
              <p className="text-gray-600 mb-4">Position the QR code within the camera frame</p>
              <div className="w-48 h-48 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              </div>
              <button
                onClick={() => setShowQRScanner(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Verification Result */}
        {verificationResult && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className={`p-4 border-l-4 ${verificationResult.status === 'Valid' ? 'border-green-500 bg-green-50' : verificationResult.status === 'Invalid' ? 'border-red-500 bg-red-50' : 'border-yellow-500 bg-yellow-50'}`}>
              <div className="flex items-center gap-3">
                {getStatusIcon(verificationResult.status)}
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Verification {verificationResult.status}
                  </h3>
                  <p className="text-sm text-gray-600">Record ID: {verificationResult.id}</p>
                </div>
              </div>
            </div>

            {verificationResult.status !== 'Not Found' && !verificationResult.error && (
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Patient</p>
                        <p className="font-medium text-gray-900">{verificationResult.patient}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Building2 className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Hospital</p>
                        <p className="font-medium text-gray-900">{verificationResult.hospital}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Type</p>
                        <p className="font-medium text-gray-900">{verificationResult.type}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Doctor</p>
                        <p className="font-medium text-gray-900">{verificationResult.doctor}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Date</p>
                        <p className="font-medium text-gray-900">{verificationResult.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Digital Signature</p>
                        <div className="flex items-center gap-2">
                          {verificationResult.jwtValid ? 
                            <CheckCircle className="w-4 h-4 text-green-600" /> : 
                            <XCircle className="w-4 h-4 text-red-600" />
                          }
                          <span className={`text-sm font-medium ${verificationResult.jwtValid ? 'text-green-600' : 'text-red-600'}`}>
                            {verificationResult.jwtValid ? 'Valid JWT' : 'Invalid JWT'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Verification Details</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                      <span className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-blue-600" />
                        QR Code Authentication
                      </span>
                      <div className="flex items-center gap-1">
                        {verificationResult.qrVerified ? 
                          <CheckCircle className="w-4 h-4 text-green-600" /> : 
                          <XCircle className="w-4 h-4 text-red-600" />
                        }
                        <span className={`text-sm font-medium ${verificationResult.qrVerified ? 'text-green-600' : 'text-red-600'}`}>
                          {verificationResult.qrVerified ? 'Verified' : 'Failed'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                      <span className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-600" />
                        Digital Certificate
                      </span>
                      <div className="flex items-center gap-1">
                        {verificationResult.jwtValid ? 
                          <CheckCircle className="w-4 h-4 text-green-600" /> : 
                          <XCircle className="w-4 h-4 text-red-600" />
                        }
                        <span className={`text-sm font-medium ${verificationResult.jwtValid ? 'text-green-600' : 'text-red-600'}`}>
                          {verificationResult.jwtValid ? 'Valid' : 'Invalid'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <Eye className="w-4 h-4" />
                    View Report
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            )}

            {(verificationResult.status === 'Not Found' || verificationResult.error) && (
              <div className="p-6">
                <div className="text-center py-8">
                  <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Record Not Found</h3>
                  <p className="text-gray-600">The record ID you entered could not be found in our system.</p>
                  <p className="text-sm text-gray-500 mt-2">Please check the ID and try again, or contact support.</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2">How to Verify Records</h3>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Enter the Record ID (e.g., MH-001, RPT-001) or scan the QR code</li>
            <li>• The system will verify QR authentication and digital signatures</li>
            <li>• Valid records show green status with verified certificates</li>
            <li>• Invalid or tampered records will be flagged in red</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VerifyRecord;
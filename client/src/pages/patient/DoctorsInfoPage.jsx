import React, { useState } from "react";
import {
  Stethoscope,
  User,
  Building,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  CheckCircle,
  X,
  AlertTriangle,
  Star,
  Award,
  Users,
  FileText,
  UserX,
  Plus
} from "lucide-react";

const DoctorInfoPage = () => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationAction, setConfirmationAction] = useState(null);
  const [hasCurrentDoctor, setHasCurrentDoctor] = useState(true);

  // Current doctor information based on your SIH project
  const currentDoctor = {
    name: "Dr. Priya Nayak",
    specialization: "Internal Medicine",
    hospital: "Apollo Hospital, Bhubaneswar",
    license: "MED-2019-7841",
    phone: "+91 9876543220",
    email: "dr.priya@apollohospital.com",
    experience: "15 years",
    qualification: "MBBS, MD (Internal Medicine)",
    consultationFee: "₹800",
    rating: 4.8,
    totalPatients: 2500,
    nextAvailable: "Tomorrow, 10:30 AM",
    address: "Apollo Hospital, Unit-1, Bhubaneswar, Odisha - 751005",
    languages: ["English", "Hindi", "Odia"],
    specialties: ["Diabetes Management", "Hypertension", "Preventive Medicine"],
    lastConsultation: "2025-01-10"
  };

  const patientInfo = {
    name: "Rajesh Kumar Sharma",
    id: "EC-2024-7841"
  };

  const handleConfirmation = (action) => {
    setConfirmationAction(action);
    setShowConfirmation(true);
  };

  const handleConfirmationResponse = (isCurrentDoctor) => {
    if (confirmationAction === "confirm") {
      if (isCurrentDoctor) {
        showNotification("Dr. Priya Nayak confirmed as your current doctor", "success");
      } else {
        setHasCurrentDoctor(false);
        showNotification("Doctor removed from your current care team", "info");
      }
    }
    setShowConfirmation(false);
    setConfirmationAction(null);
  };

  const handleAddDoctor = () => {
    setHasCurrentDoctor(true);
    showNotification("Doctor information restored", "success");
  };

  const showNotification = (message, type) => {
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : type === 'info' ? 'bg-blue-500' : 'bg-gray-500';
    toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-4 rounded-xl shadow-2xl z-50 transform transition-all duration-300 translate-x-full`;
    toast.innerHTML = `
      <div class="flex items-center space-x-3">
        <span class="text-xl">${type === 'success' ? '✅' : 'ℹ️'}</span>
        <span class="font-medium">${message}</span>
      </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.remove('translate-x-full'), 100);
    setTimeout(() => {
      toast.classList.add('translate-x-full');
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white">
              <Stethoscope className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Your Current Doctor</h1>
              <p className="text-gray-600">Manage your primary healthcare provider information</p>
            </div>
          </div>
        </div>

        {/* Conditional rendering based on hasCurrentDoctor */}
        {hasCurrentDoctor ? (
          /* Doctor Profile Card */
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            
            {/* Doctor Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <User className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{currentDoctor.name}</h2>
                    <p className="text-lg opacity-90">{currentDoctor.specialization}</p>
                    <p className="opacity-80">{currentDoctor.hospital}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-xl font-bold">{currentDoctor.rating}</span>
                  </div>
                  <p className="text-sm opacity-80">{currentDoctor.totalPatients}+ patients</p>
                </div>
              </div>
            </div>

            {/* Doctor Details */}
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                
                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">{currentDoctor.phone}</p>
                        <p className="text-sm text-gray-500">Phone</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">{currentDoctor.email}</p>
                        <p className="text-sm text-gray-500">Email</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">{currentDoctor.address}</p>
                        <p className="text-sm text-gray-500">Hospital Address</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Professional Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Professional Details</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900">{currentDoctor.license}</p>
                        <p className="text-sm text-gray-500">Medical License</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900">{currentDoctor.qualification}</p>
                        <p className="text-sm text-gray-500">Qualifications</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900">{currentDoctor.experience}</p>
                        <p className="text-sm text-gray-500">Experience</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation Info */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Consultation Information</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{currentDoctor.consultationFee}</p>
                    <p className="text-sm text-gray-600">Consultation Fee</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-600">{currentDoctor.nextAvailable}</p>
                    <p className="text-sm text-gray-600">Next Available</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-purple-600">{currentDoctor.lastConsultation}</p>
                    <p className="text-sm text-gray-600">Last Consultation</p>
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Areas of Specialization</h3>
                <div className="flex flex-wrap gap-2">
                  {currentDoctor.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Languages Spoken</h3>
                <div className="flex flex-wrap gap-2">
                  {currentDoctor.languages.map((language, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-gray-200">
                <button
                  onClick={() => handleConfirmation("confirm")}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Confirm Current Doctor Status</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* No Doctor State */
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <UserX className="w-12 h-12 text-gray-400" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Current Doctor Assigned</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              You don't currently have a primary doctor assigned to your care. You can add a doctor to manage your ongoing healthcare needs.
            </p>
            
            <div className="space-y-4">
              <button
                onClick={handleAddDoctor}
                className="bg-blue-600 text-white py-3 px-8 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 mx-auto"
              >
                <Plus className="w-5 h-5" />
                <span>Add Current Doctor</span>
              </button>
              
              <p className="text-sm text-gray-500">
                Patient: {patientInfo.name} (ID: {patientInfo.id})
              </p>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-blue-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Doctor Information</h3>
                <p className="text-gray-600 mb-6">
                  Is <strong>{currentDoctor.name}</strong> currently your primary doctor for ongoing medical care?
                </p>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-700">
                    <strong>Patient:</strong> {patientInfo.name}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Patient ID:</strong> {patientInfo.id}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Doctor:</strong> {currentDoctor.name} ({currentDoctor.specialization})
                  </p>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleConfirmationResponse(true)}
                    className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Yes, Current Doctor
                  </button>
                  <button
                    onClick={() => handleConfirmationResponse(false)}
                    className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                  >
                    No, Remove Doctor
                  </button>
                </div>

                <button
                  onClick={() => setShowConfirmation(false)}
                  className="mt-4 text-gray-500 hover:text-gray-700 text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorInfoPage;
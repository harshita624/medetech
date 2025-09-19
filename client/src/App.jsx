import React from "react";
import { Routes, Route } from "react-router-dom";

// Common Pages
import LandingPage from "./pages/LandingPage";

// Layouts
import PatientLayout from "./layouts/PatientLayout";
import DoctorLayout from "./layouts/DoctorLayout";
import InsuranceLayout from "./layouts/InsuranceLayout";

// Patient Pages
import PatientLogin from "./pages/patient/PatientLogin";
import PatientSignup from "./pages/patient/PatientSignup";
import PatientDashboard from "./pages/patient/PatientDashboard";
import MedicalHistory from "./pages/patient/MedicalHistory";
import InsuranceClaims from "./pages/patient/InsuranceClaims";
import ProfileSettings from "./pages/patient/ProfileSettings";
import ReportsPage from "./pages/patient/ReportsPage";

// Doctor Pages
import DoctorLogin from "./pages/doctor/DoctorLogin";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import ScanECard from "./pages/doctor/ScanECard";
import UploadReport from "./pages/doctor/UploadReport";
import PatientHistoryView from "./pages/doctor/PatientHistoryView";

// Insurance Pages
import InsuranceLogin from "./pages/insurance/InsuranceLogin";
import InsuranceDashboard from "./pages/insurance/InsuranceDashboard";
import VerifyRecord from "./pages/insurance/VerifyRecord";
import ClaimVerification from "./pages/insurance/ClaimVerification";
import DoctorInfoPage from "./pages/patient/DoctorsInfoPage";
import PatientInsurancePage from "./pages/patient/PatientInsurancePage";
import InsurancePolicyholdersPage from "./pages/insurance/InsurancePolicyHoldersPage";

const App = () => {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Patient Routes */}
      <Route path="/patient-login" element={<PatientLogin />} />
      <Route path="/patient-signup" element={<PatientSignup />} />
      <Route element={<PatientLayout />}>
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/medical-history" element={<MedicalHistory />} />
        <Route path="/patient/insurance-claims" element={<InsuranceClaims />} />
        <Route path="/patient/reports" element={<ReportsPage />} />
        <Route path="/patient/profile" element={<ProfileSettings />} />
        <Route path="/patient/doctor" element={<DoctorInfoPage />} />
        <Route path="/patient/insurance" element={<PatientInsurancePage />} />
      </Route>

      {/* Doctor Routes */}
      <Route path="/doctor-login" element={<DoctorLogin />} />
      <Route element={<DoctorLayout />}>
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/scan-ecard" element={<ScanECard />} />
        <Route path="/doctor/upload-report" element={<UploadReport />} />
        <Route path="/doctor/patient-history" element={<PatientHistoryView />} />
      </Route>

      {/* Insurance Routes */}
      <Route path="/insurance-login" element={<InsuranceLogin />} />
      <Route element={<InsuranceLayout />}>
        <Route path="/insurance/dashboard" element={<InsuranceDashboard />} />
        <Route path="/insurance/verify" element={<VerifyRecord />} />
        <Route path="/insurance/claims" element={<ClaimVerification />} />
        <Route path="/insurance/placeholders" element={<InsurancePolicyholdersPage/>} />
      </Route>
    </Routes>
  );
};

export default App;

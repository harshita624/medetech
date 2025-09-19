// src/assets/data.js
// assets/data.js

export const dummyUserData={
    id: "EC-2024-7841",
    full_name: "Rajesh Kumar Sharma",
    username:"rajesh1604",
    role:"patient"
   /* age: 45,
    gender: "Male",
    phone: "+91 9876543210",
    email: "rajesh.sharma@email.com",
    address: "123, MG Road, Bhubaneswar, Odisha - 751001",
    policyNumber: "HDFC-ERGO-789456",
    policyType: "Family Floater Health Insurance",
    coverageAmount: "₹5,00,000",
    validTill: "2025-03-15"*/
  };
  export const dummyDoctor={
    full_name: "Dr. Priya Nayak",
    username:"priya1604",
    specialization: "Internal Medicine",
    hospital: "Apollo Hospital, Bhubaneswar",
    id: "MED-2019-7841"
  };
export const assets = {
  logo: "/logo.png", // or wherever your logo is
};
export const medicalHistoryData = [
  { 
    id: "MH-001",
    date: "2025-01-10",
    type: "Consultation",
    doctor: "Dr. Priya Mehta",
    specialization: "Endocrinologist",
    hospital: "Apollo Hospital",
    notes: "Comprehensive diabetes management consultation with HbA1c review",
    report: "diabetes_consultation_jan2025.pdf",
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
    notes: "Comprehensive blood panel including lipid profile and liver function",
    report: "blood_test_comprehensive_dec2024.pdf",
    status: "Completed",
    symptoms: [],
    medications: [],
    nextAppointment: null,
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
    report: "hypertension_prescription_nov2024.pdf",
    status: "Completed",
    symptoms: ["Headache", "Dizziness"],
    medications: ["Amlodipine 5mg", "Losartan 50mg"],
    nextAppointment: "2025-01-15",
    priority: "High",
    cost: "₹800"
  },
  {
    id: "MH-004",
    date: "2024-10-20",
    type: "Surgery",
    doctor: "Dr. Vikram Singh",
    specialization: "Orthopedic Surgeon",
    hospital: "AIIMS Delhi",
    notes: "Minor arthroscopic knee surgery - meniscus repair",
    report: "knee_surgery_report_oct2024.pdf",
    status: "Completed",
    symptoms: ["Knee pain", "Limited mobility"],
    medications: ["Paracetamol", "Physiotherapy"],
    nextAppointment: "2025-01-20",
    priority: "High",
    cost: "₹45,000"
  },
  {
    id: "MH-005",
    date: "2024-09-08",
    type: "Emergency",
    doctor: "Dr. Sarah Khan",
    specialization: "Emergency Medicine",
    hospital: "Medanta Hospital",
    notes: "Emergency visit for chest pain - ruled out cardiac event",
    report: "emergency_chest_pain_sep2024.pdf",
    status: "Completed",
    symptoms: ["Chest pain", "Shortness of breath"],
    medications: ["Aspirin", "Antacid"],
    nextAppointment: null,
    priority: "Critical",
    cost: "₹8,500"
  }
];
// src/assets/data.js

// Reports Data
export const reportsData = [
  {
    id: "RPT-001",
    name: "Chest X-Ray",
    type: "Radiology",
    doctor: "Dr. Neha Kapoor",
    hospital: "Apollo Hospital",
    date: "2024-12-18",
    file: "chest_xray_dec2024.pdf",
    status: "Normal",
    description: "No abnormal findings. Lungs clear.",
    tags: ["X-ray", "Chest"],
    size: "2.4 MB"
  },
  {
    id: "RPT-002",
    name: "MRI Brain Scan",
    type: "Neurology",
    doctor: "Dr. Arjun Patel",
    hospital: "Fortis Hospital",
    date: "2024-11-05",
    file: "mri_brain_nov2024.dcm",
    status: "Needs Review",
    description: "Mild white matter changes. Recommend neurologist follow-up.",
    tags: ["MRI", "Brain"],
    size: "20 MB"
  },
  {
    id: "RPT-003",
    name: "Blood Glucose Report",
    type: "Lab Test",
    doctor: "Dr. Rajesh Rao",
    hospital: "Max Healthcare",
    date: "2024-10-22",
    file: "blood_glucose_oct2024.pdf",
    status: "High",
    description: "Fasting glucose level above normal range (140 mg/dL).",
    tags: ["Blood", "Diabetes"],
    size: "1.1 MB"
  }
];

// Insurance Claims
export const insuranceClaimsData = [
  {
    claimId: "CLM-1001",
    policyNumber: "POL-55678",
    patient: "Harshita Sharma",
    hospital: "AIIMS Delhi",
    date: "2024-11-20",
    type: "Surgery",
    amount: "₹45,000",
    status: "Approved",
    settlementDate: "2024-12-05"
  },
  {
    claimId: "CLM-1002",
    policyNumber: "POL-55678",
    patient: "Harshita Sharma",
    hospital: "Medanta Hospital",
    date: "2024-09-08",
    type: "Emergency",
    amount: "₹8,500",
    status: "Rejected",
    settlementDate: null,
    reason: "Not covered under emergency benefit"
  },
  {
    claimId: "CLM-1003",
    policyNumber: "POL-55678",
    patient: "Harshita Sharma",
    hospital: "Fortis Hospital",
    date: "2024-11-15",
    type: "Prescription",
    amount: "₹800",
    status: "Pending",
    settlementDate: null
  }
];

// Active Prescriptions
export const prescriptionsData = [
  {
    id: "RX-001",
    medication: "Metformin 500mg",
    dosage: "Twice daily after meals",
    prescribedBy: "Dr. Priya Mehta",
    startDate: "2025-01-10",
    endDate: "2025-04-10",
    status: "Active"
  },
  {
    id: "RX-002",
    medication: "Losartan 50mg",
    dosage: "Once daily in the morning",
    prescribedBy: "Dr. Anita Sharma",
    startDate: "2024-11-15",
    endDate: "2025-05-15",
    status: "Active"
  },
  {
    id: "RX-003",
    medication: "Paracetamol 650mg",
    dosage: "As needed for pain",
    prescribedBy: "Dr. Vikram Singh",
    startDate: "2024-10-20",
    endDate: "2024-11-05",
    status: "Expired"
  }
];

// Appointments
export const appointmentsData = [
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
  },
  {
    id: "APT-003",
    doctor: "Dr. Rajesh Rao",
    specialization: "Pathologist",
    hospital: "Max Healthcare",
    date: "2024-12-02",
    time: "9:00 AM",
    purpose: "Comprehensive blood test review",
    status: "Completed"
  }
];
// src/assets/data.js

export const patientsData = [
  {
    id: "EC-2024-7841",
    full_name: "Rajesh Kumar Sharma",
    username: "rajesh1604",
    role: "patient",
     age:45,
    gender:"Male",
    medicalHistory: [
      {
        id: "MH-001",
        date: "2025-01-10",
        type: "Consultation",
        doctor: "Dr. Priya Mehta",
        specialization: "Endocrinologist",
        hospital: "Apollo Hospital",
        notes: "Comprehensive diabetes management consultation with HbA1c review",
        report: "diabetes_consultation_jan2025.pdf",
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
        notes: "Comprehensive blood panel including lipid profile and liver function",
        report: "blood_test_comprehensive_dec2024.pdf",
        status: "Completed",
        symptoms: [],
        medications: [],
        nextAppointment: null,
        priority: "Low",
        cost: "₹2,800"
      },
    ],
  },
  {
    id: "EC-2024-7842",
    full_name: "Harshita Sharma",
    age:21,
    gender:"Female",
    username: "harshita1604",
    role: "patient",
    medicalHistory: [
      {
        id: "MH-101",
        date: "2025-01-20",
        type: "Prescription",
        doctor: "Dr. Anita Sharma",
        specialization: "Cardiologist",
        hospital: "Fortis Hospital",
        notes: "Hypertension management",
        report: "hypertension_jan2025.pdf",
        status: "Completed",
        symptoms: ["Headache"],
        medications: ["Losartan 50mg"],
        nextAppointment: "2025-02-15",
        priority: "High",
        cost: "₹800"
      },
    ],
  },
];

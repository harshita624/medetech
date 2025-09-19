import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Calendar, Phone, MapPin, Mail, Lock } from "lucide-react";

const PatientSignup = () => {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    contact: "",
    address: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/patient/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 via-white to-white">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-lg">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Patient Signup
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <User className="text-blue-500 mr-2" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full outline-none"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <Calendar className="text-blue-500 mr-2" />
            <input
              type="date"
              className="w-full outline-none"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              required
            />
          </div>
          <select
            className="w-full p-4 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-300"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <Phone className="text-blue-500 mr-2" />
            <input
              type="text"
              placeholder="Contact Number"
              className="w-full outline-none"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              required
            />
          </div>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <MapPin className="text-blue-500 mr-2" />
            <input
              type="text"
              placeholder="Address"
              className="w-full outline-none"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
          </div>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <Mail className="text-blue-500 mr-2" />
            <input
              type="email"
              placeholder="Email"
              className="w-full outline-none"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <Lock className="text-blue-500 mr-2" />
            <input
              type="password"
              placeholder="Password"
              className="w-full outline-none"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/patient-login")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default PatientSignup;

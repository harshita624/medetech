import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Stethoscope } from "lucide-react";

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.email && form.password) {
      navigate("/doctor/dashboard");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="flex items-center justify-center text-3xl font-bold text-blue-700">
          <Stethoscope className="mr-2" /> Doctor Login
        </h1>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <Mail className="text-blue-500 mr-2" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full outline-none"
              placeholder="doctor@example.com"
              required
            />
          </div>
          <div className="flex items-center border border-blue-200 rounded-lg p-3">
            <Lock className="text-blue-500 mr-2" />
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full outline-none"
              placeholder="Enter password"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorLogin;

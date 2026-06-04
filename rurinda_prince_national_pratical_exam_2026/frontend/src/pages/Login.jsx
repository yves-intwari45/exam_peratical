import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [UserName, setUserName] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    axios.post("http://localhost:5000/login", {
      UserName,
      Password
    }).then(res => {
      if (res.data.success) {
        navigate("/dashboard");
      } else {
        alert("Invalid login");
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-md">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          HRMS Login
        </h1>

        <div className="space-y-4">

          <input
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Username"
            onChange={(e) => setUserName(e.target.value)}
          />

          <input
            type="password"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={login}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Login
          </button>

        </div>

        <p className="text-center text-gray-400 text-sm mt-6">
          HR Management System
        </p>

      </div>
    </div>
  );
}
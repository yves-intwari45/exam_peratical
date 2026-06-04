import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [onLeave, setOnLeave] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/employees")
      .then(res => setEmployees(res.data));

    axios.get("http://localhost:5000/departments")
      .then(res => setDepartments(res.data));

    axios.get("http://localhost:5000/report/onleave")
      .then(res => setOnLeave(res.data));
  }, []);

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Departments",
      value: departments.length,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "On Leave",
      value: onLeave.length,
      color: "from-red-500 to-rose-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          HRMS Dashboard
        </h1>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {stats.map((item, index) => (
            <div
              key={index}
              className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300`}
            >
              <h2 className="text-lg font-medium">
                {item.title}
              </h2>

              <p className="text-4xl font-bold mt-2">
                {item.value}
              </p>
            </div>
          ))}

        </div>

        {/* QUICK ACTIONS */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-4">

            <Link
              to="/employee"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              Manage Employees
            </Link>

            <Link
              to="/department"
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              Manage Departments
            </Link>

            <Link
              to="/position"
              className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-5 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              Manage Positions
            </Link>

            <Link
              to="/report"
              className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-5 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
            >
              View Reports
            </Link>

          </div>

        </div>

        {/* SYSTEM OVERVIEW */}
        <div className="mt-8 bg-white rounded-xl shadow-md overflow-hidden">

          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">
              System Overview
            </h2>
          </div>

          <table className="w-full">

            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4">Module</th>
                <th className="p-4">Count</th>
              </tr>
            </thead>

            <tbody>

              <tr className="text-center border-b hover:bg-gray-50 transition">
                <td className="p-4">Employees</td>
                <td className="font-semibold">{employees.length}</td>
              </tr>

              <tr className="text-center border-b hover:bg-gray-50 transition">
                <td className="p-4">Departments</td>
                <td className="font-semibold">{departments.length}</td>
              </tr>

              <tr className="text-center hover:bg-gray-50 transition">
                <td className="p-4">On Leave Employees</td>
                <td className="font-semibold text-red-600">
                  {onLeave.length}
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
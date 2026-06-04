import { useEffect, useState } from "react";
import axios from "axios";



export default function Report() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:5000/report/onleave")
      .then(res => setData(res.data));

    axios.get("http://localhost:5000/report/onleave/total")
      .then(res => setTotal(res.data.total));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          On Leave Employees Report
        </h1>

        {/* SUMMARY CARD */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-lg text-gray-600">
                Total Employees Currently On Leave
              </h2>

              <p className="text-4xl font-bold text-red-600 mt-2">
                {total}
              </p>
            </div>

            <div className="bg-red-100 text-red-600 px-6 py-4 rounded-xl font-semibold">
              On Leave Status
            </div>

          </div>

        </div>

        {/* TABLE CARD */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4">Department</th>
                <th className="p-4">Employee Name</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>

              {data.map(e => (
                <tr
                  key={e.EmpID}
                  className="text-center border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    {e.DepartName}
                  </td>

                  <td className="p-4">
                    {e.EmpFirstName} {e.EmpLastName}
                  </td>

                  <td className="p-4">
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                      {e.EmpStatus}
                    </span>
                  </td>
                </tr>
              ))}

              {data.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="p-6 text-center text-gray-500"
                  >
                    No employees currently on leave.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
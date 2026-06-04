import { useEffect, useState } from "react";
import axios from "axios";

export default function Position() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    PosName: "",
    RequiredQualification: ""
  });

  const load = () => {
    axios.get("http://localhost:5000/positions")
      .then(res => setList(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    axios.post("http://localhost:5000/positions", form)
      .then(() => {
        setForm({ PosName: "", RequiredQualification: "" });
        load();
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Position Management
        </h1>

        {/* FORM CARD */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">

          <div className="flex flex-col md:flex-row gap-4">

            <input
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              name="PosName"
              value={form.PosName}
              onChange={handleChange}
              placeholder="Position Name"
            />

            <input
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              name="RequiredQualification"
              value={form.RequiredQualification}
              onChange={handleChange}
              placeholder="Required Qualification"
            />

            <button
              onClick={save}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
            >
              Save Position
            </button>

          </div>

        </div>

        {/* TABLE CARD */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4">ID</th>
                <th className="p-4">Position</th>
                <th className="p-4">Qualification</th>
              </tr>
            </thead>

            <tbody>

              {list.map((p) => (
                <tr
                  key={p.PosID}
                  className="text-center border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    {p.PosID}
                  </td>

                  <td className="p-4">
                    {p.PosName}
                  </td>

                  <td className="p-4">
                    {p.RequiredQualification}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
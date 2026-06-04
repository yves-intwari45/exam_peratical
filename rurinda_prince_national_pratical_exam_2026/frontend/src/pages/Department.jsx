import { useEffect, useState } from "react";
import axios from "axios";

export default function Department() {
  const [list, setList] = useState([]);
  const [DepartName, setDepartName] = useState("");

  const load = () => {
    axios.get("http://localhost:5000/departments")
      .then(res => setList(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const add = () => {
    axios.post("http://localhost:5000/departments", { DepartName })
      .then(() => {
        setDepartName("");
        load();
      });
  };

  const del = (id) => {
    axios.delete(`http://localhost:5000/departments/${id}`)
      .then(() => load());
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Department Management
        </h1>

        <div className="flex gap-3 mb-6">

          <input
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Department Name"
            value={DepartName}
            onChange={(e) => setDepartName(e.target.value)}
          />

          <button
            onClick={add}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold"
          >
            Add
          </button>

        </div>

        <div className="space-y-3">

          {list.map((d) => (
            <div
              key={d.DepartID}
              className="flex justify-between items-center bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all duration-300"
            >

              <span className="font-medium text-gray-700">
                {d.DepartName}
              </span>

              <button
                onClick={() => del(d.DepartID)}
                className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium"
              >
                Delete
              </button>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}
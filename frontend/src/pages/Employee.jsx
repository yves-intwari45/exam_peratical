import { useEffect, useState } from "react";
import axios from "axios";

export default function Employee() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);

  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    EmpFirstName: "",
    EmpLastName: "",
    EmpGender: "",
    EmpDateOfBirth: "",
    EmpEmail: "",
    EmpTelephone: "",
    EmpAddress: "",
    EmpHireDate: "",
    EmpStatus: "",
    DepartID: "",
    PosID: ""
  });

  const loadData = () => {
    axios.get("http://localhost:5000/employees")
      .then(res => setEmployees(res.data));

    axios.get("http://localhost:5000/departments")
      .then(res => setDepartments(res.data));

    axios.get("http://localhost:5000/positions")
      .then(res => setPositions(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const reset = () => {
    setForm({
      EmpFirstName: "",
      EmpLastName: "",
      EmpGender: "",
      EmpDateOfBirth: "",
      EmpEmail: "",
      EmpTelephone: "",
      EmpAddress: "",
      EmpHireDate: "",
      EmpStatus: "",
      DepartID: "",
      PosID: ""
    });
    setEditId(null);
  };

  const save = () => {
    if (editId === null) {
      axios.post("http://localhost:5000/employees", form)
        .then(() => {
          loadData();
          reset();
        });
    } else {
      axios.put(`http://localhost:5000/employees/${editId}`, form)
        .then(() => {
          loadData();
          reset();
        });
    }
  };

  const remove = (id) => {
    axios.delete(`http://localhost:5000/employees/${id}`)
      .then(() => loadData());
  };

  const edit = (emp) => {
    setForm(emp);
    setEditId(emp.EmpID);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Employee Management
        </h1>

        {/* FORM CARD */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              name="EmpFirstName"
              value={form.EmpFirstName}
              onChange={handleChange}
              placeholder="First Name"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="EmpLastName"
              value={form.EmpLastName}
              onChange={handleChange}
              placeholder="Last Name"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="EmpGender"
              value={form.EmpGender}
              onChange={handleChange}
              placeholder="Gender"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="date"
              name="EmpDateOfBirth"
              value={form.EmpDateOfBirth}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="EmpEmail"
              value={form.EmpEmail}
              onChange={handleChange}
              placeholder="Email"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="EmpTelephone"
              value={form.EmpTelephone}
              onChange={handleChange}
              placeholder="Phone"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="EmpAddress"
              value={form.EmpAddress}
              onChange={handleChange}
              placeholder="Address"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="date"
              name="EmpHireDate"
              value={form.EmpHireDate}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              name="EmpStatus"
              value={form.EmpStatus}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Status</option>
              <option value="On Leave">On Leave</option>
              <option value="Left">Left</option>
              <option value="Blacklisted">Blacklisted</option>
              <option value="Deceased">Deceased</option>
              <option value="On Mission">On Mission</option>
            </select>

            <select
              name="DepartID"
              value={form.DepartID}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Department</option>

              {departments.map(d => (
                <option key={d.DepartID} value={d.DepartID}>
                  {d.DepartName}
                </option>
              ))}
            </select>

            <select
              name="PosID"
              value={form.PosID}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Position</option>

              {positions.map(p => (
                <option key={p.PosID} value={p.PosID}>
                  {p.PosName}
                </option>
              ))}
            </select>

          </div>

          {/* BUTTONS */}
          <div className="mt-6 flex gap-3">

            <button
              onClick={save}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
            >
              {editId ? "Update Employee" : "Save Employee"}
            </button>

            <button
              onClick={reset}
              className="bg-gradient-to-r from-gray-500 to-gray-700 text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
            >
              Reset
            </button>

          </div>

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-4">Name</th>
                <th className="p-4">Department</th>
                <th className="p-4">Position</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>

              {employees.map(e => (
                <tr
                  key={e.EmpID}
                  className="text-center border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4">
                    {e.EmpFirstName} {e.EmpLastName}
                  </td>

                  <td>{e.DepartName}</td>

                  <td>{e.PosName}</td>

                  <td>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {e.EmpStatus}
                    </span>
                  </td>

                  <td className="space-x-2">

                    <button
                      onClick={() => edit(e)}
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => remove(e.EmpID)}
                      className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                      Delete
                    </button>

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
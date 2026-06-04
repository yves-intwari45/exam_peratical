import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    axios.get("http://localhost:5000/logout").then(() => {
      navigate("/");
    });
  };

  return (
    <div className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center shadow">

      <div className="flex gap-4">
        <Link className="hover:bg-blue-500 px-3 py-1 rounded" to="/dashboard">Dashboard</Link>
        <Link className="hover:bg-blue-500 px-3 py-1 rounded" to="/department">Department</Link>
        <Link className="hover:bg-blue-500 px-3 py-1 rounded" to="/position">Position</Link>
        <Link className="hover:bg-blue-500 px-3 py-1 rounded" to="/employee">Employee</Link>
        <Link className="hover:bg-blue-500 px-3 py-1 rounded" to="/report">Report</Link>
      </div>

      <button onClick={logout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
        Logout
      </button>

    </div>
  );
}
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Department from "./pages/Department";
import Position from "./pages/Position";
import Employee from "./pages/Employee";
import Report from "./pages/Report";
import Navbar from "./components/Navbar";

function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <div className="p-4">{children}</div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/department" element={<Layout><Department /></Layout>} />
        <Route path="/position" element={<Layout><Position /></Layout>} />
        <Route path="/employee" element={<Layout><Employee /></Layout>} />
        <Route path="/report" element={<Layout><Report /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
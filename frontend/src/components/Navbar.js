import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isAdminPage =
    location.pathname === "/admin" || location.pathname === "/create-course";
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="glass" style={{
  display:"flex",
  justifyContent: "space-between",
  padding: "10px 20px",
  position: "sticky",
  top: 0,
  zIndex: 10, 
}}>
  <div style={{ fontWeight: 700, cursor: "pointer" }} onClick={() => navigate("/")}>
    ACADEMIC
  </div>

  <div style={{ display: "flex", gap: "10px" }}>
    {!token && (
      <>
        <button className="btn btn-primary  " onClick={() => navigate("/register")}>Signup</button>
        <button className="btn btn-primary" onClick={() => navigate("/login")}>Login</button>
      </>
    )}

    {token && role === "admin" && (location.pathname === "/admin" || location.pathname === "/create-course") && (
      <button className="btn btn-primary" onClick={() => navigate("/create-course")}>
        Create Course
      </button>
    )}

    {token && (
      <button className="btn btn-primary" onClick={handleLogout}>Logout</button>
    )}
  </div>
</div>
  );
}

export default Navbar;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/ServicePage";
import "./Login.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      alert("Login successful");

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="title">Login</div>

        <form onSubmit={handleSubmit} className="form">
          <input
            className="input"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <input
            className="input"
            name="password"
            placeholder="Password"
            type="password"
            onChange={handleChange}
          />
        </form>

        <div className="button-container">
          <button className="button" onClick={handleSubmit}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
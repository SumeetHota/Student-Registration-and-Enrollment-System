import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/ServicePage";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    rollNumber: "",
    branch: "",
    semester: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let data = { ...form };

    if (data.role !== "student") {
      delete data.rollNumber;
      delete data.branch;
      delete data.semester;
    }

    try {
      await registerUser(data);
      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="title">Create Account</div>

        <form onSubmit={handleSubmit} className="form">
          <input
            className="input"
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />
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
            onChange={handleChange}
          />

          <select className="select" name="role" onChange={handleChange}>
            <option value="">-- Select Your Role --</option>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          {form.role === "student" && (
            <>
              <input
                className="input"
                name="rollNumber"
                placeholder="Roll Number"
                onChange={handleChange}
              />
              <select className="select" name="branch" onChange={handleChange}>
                <option value="">-- Select Department--</option>
                <option value="School of Computer Science">
                  School of Computer Science
                </option>
                <option value="School of Computer Science (AI & ML)">
                  School of Computer Science (AI & ML)
                </option>
                <option value="School of Information Technology">
                  School of Information Technology
                </option>
              </select>
              <input
                className="input full-width"
                name="semester"
                placeholder="Semester"
                onChange={handleChange}
              />
            </>
          )}
        </form>

        <div className="button-container">
          <button className="button" onClick={handleSubmit}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;

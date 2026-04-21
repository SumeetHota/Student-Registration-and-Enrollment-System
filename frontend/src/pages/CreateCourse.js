import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCourse } from "../services/ServicePage";
import "./CreateCourse.css";

function CreateCourse() {
  const [form, setForm] = useState({
    courseName: "",
    courseCode: "",
    credits: "",
    department: "",
    semester: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createCourse(form);
      alert("Course created");
      navigate("/admin"); // ✅ redirect back
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="title">Create Course</div>

        <form onSubmit={handleSubmit} className="form">
          <input className="input" name="courseName" placeholder="Course Name" onChange={handleChange} />
          <input className="input" name="courseCode" placeholder="Code" onChange={handleChange} />
          <input className="input" name="credits" placeholder="Credits" onChange={handleChange} />

          <select className="select" name="department" onChange={handleChange}>
            <option value="">-- Select Department--</option>
            <option>School of Computer Science</option>
            <option>School of Information Technology</option>
            <option>School of Computer Science (AI & ML)</option>
          </select>

          <input className="input" name="semester" placeholder="Semester" onChange={handleChange} />
        </form>

        <div className="button-container">
          <button className="button" onClick={handleSubmit}>Create</button>
        </div>
      </div>
    </div>
  );
}

export default CreateCourse;
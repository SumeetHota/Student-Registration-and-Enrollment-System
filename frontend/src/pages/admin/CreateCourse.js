import { useState } from "react";
import { createCourse } from "../../services/ServicePage";
import "./AdminDashboard.css";
function CreateCourse() {
  const [form, setForm] = useState({
    courseName: "",
    courseCode: "",
    credits: "",
    department: "",
    semester: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCourse(form);
    alert("Course created");
  };

  return (
  <div className="page">
    <div className="container">
      <div className="section">
        <h3>Create Course</h3>

        <form onSubmit={handleSubmit}>
          <input name="courseName" placeholder="Course Name" onChange={handleChange} />
          <input name="courseCode" placeholder="Code" onChange={handleChange} />
          <input name="credits" placeholder="Credits" onChange={handleChange} />
          <input name="department" placeholder="Department" onChange={handleChange} />
          <input name="semester" placeholder="Semester" onChange={handleChange} />

          <button className="button">Create</button>
        </form>
      </div>
    </div>
  </div>
);
}

export default CreateCourse;
import { useEffect, useState } from "react";
import { getCourses } from "../../services/ServicePage";

function CourseList() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
  try {
    const res = await getCourses();
    setCourses(res.data.data);
  } catch (err) {
    alert("Failed to load courses");
  }
};

  return (
  <div className="glass" style={{ padding: 20, marginBottom: 20 }}>
      <h3 className="h2">Courses</h3>

      <div className="grid grid-3" style={{ marginTop: 10 }}>
        {courses.map((c) => (
          <div className="glass" key={c._id} style={{ padding: 14 }}>
            <div style={{ fontWeight: 600 }}>{c.courseName}</div>

            <div style={{ opacity: 0.7, fontSize: 13 }}>
              {c.department} • Sem {c.semester}
            </div>

            <div className="badge" style={{ marginTop: 6 }}>
              {c.credits} credits
            </div>
          </div>
        ))}
      </div>
    </div>
);
}

export default CourseList;
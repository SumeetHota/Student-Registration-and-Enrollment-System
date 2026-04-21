import { useEffect, useState } from "react";
import { getEnrollments } from "../../services/ServicePage";
import EnrollButton from "./EnrollButton";
import EnrolledCourses from "./EnrolledCourses";
import { getCourses } from "../../services/ServicePage";
import "./StudentDashboard.css";
function StudentDashboard() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  const fetchEnrollments = async () => {
    try {
      const res = await getEnrollments();
      setEnrollments(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchData = async () => {
    try {
      const courseRes = await getCourses();
      const enrollRes = await getEnrollments();

      console.log("Courses:", courseRes.data); // ✅ HERE
      console.log("Enrollments:", enrollRes.data);

      setCourses(courseRes.data.data);
      setEnrollments(enrollRes.data.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  const isEnrolled = enrollments.length > 0;

  return (
    <div className="page">
      <div className="container">
        <h2 className="title">Student Dashboard</h2>

        {!isEnrolled && (
          <>
            <div className="button-container">
              <EnrollButton onSuccess={fetchData} />
            </div>

            <div className="section">
              <h3>Available Courses</h3>
              {courses.map((c) => (
                <div className="course" key={c._id}>
                  {c.courseName}
                </div>
              ))}
            </div>
          </>
        )}

        {isEnrolled && (
          <div className="section">
            <EnrolledCourses data={enrollments} />
          </div>
        )}
      </div>
    </div>
  );
}
export default StudentDashboard;

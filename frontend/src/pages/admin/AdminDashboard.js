import "./AdminDashboard.css";
import CourseList from "./CourseList";
import EnrollmentList from "./EnrollmentList";

function AdminDashboard() {
  return (
    <div className="page">
      <div className="container">
        <h2 className="title">Admin Dashboard</h2>

        <div className="section">
          <CourseList />
        </div>

        <div className="section">
          <EnrollmentList />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
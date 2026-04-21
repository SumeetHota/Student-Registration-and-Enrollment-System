import { useEffect, useState } from "react";
import { getEnrollments, dropCourse } from "../../services/ServicePage";

function EnrollmentList() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await getEnrollments();
    setData(res.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDrop = async (id) => {
    try {
      await dropCourse(id);
      fetchData(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div>
      <h3>All Enrollments</h3>
      {data.map((e) => (
        <div className="item" key={e._id}>
          <span>{e.course?.courseName || "Course Missing"}</span>

          {e.status !== "dropped" ? (
            <button className="button" onClick={() => handleDrop(e._id)}>
              Drop
            </button>
          ) : (
            <span className="dropped">Dropped</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default EnrollmentList;

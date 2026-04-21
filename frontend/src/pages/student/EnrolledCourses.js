function EnrolledCourses({ data }) {
  return (
    <div className="section">
      <h3>My Courses</h3>
      {data.map((e) => (
        <div className="course" key={e._id}>
          {e.course?.courseName}
        </div>
      ))}
    </div>
  );
}

export default EnrolledCourses;

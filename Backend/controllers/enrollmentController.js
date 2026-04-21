const Enrollment = require("../Models/Enrollment");
const Course = require("../Models/Course");
const Student = require("../Models/Student");

//Enroll all courses (based on department + semester)
exports.enrollAllCourses = async (req, res) => {
  // ✅ Find student using user reference
  const student = await Student.findOne({ user: req.user._id }).select(
    "branch semester",
  );

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const courses = await Course.find({
    department: student.branch,
    semester: student.semester,
  });

  const enrollments = [];

  for (let course of courses) {
    const exists = await Enrollment.findOne({
      student: student._id,
      course: course._id,
    });

    if (!exists) {
      const enrollment = await Enrollment.create({
        student: student._id,
        course: course._id,
        semester: student.semester,
      });

      enrollments.push(enrollment);
    }
  }

  res.json({
    success: true,
    message: "Enrollment completed",
    total: enrollments.length,
  });
};

// Get all enrollments
 exports.getEnrollments = async (req, res) => {
  if (req.user.role === "admin") {
    const data = await Enrollment.find()
      .populate("course")
      .populate("student");

    return res.json({ success: true, data });
  }

  const student = await Student.findOne({ user: req.user._id });

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const data = await Enrollment.find({ student: student._id })
    .populate("course");

  res.json({ success: true, data });
};

// Drop course
 exports.dropCourse = async (req, res) => {
  const { enrollmentId } = req.params;

  const enrollment = await Enrollment.findById(enrollmentId);

  if (!enrollment) {
    return res.status(404).json({ message: "Enrollment not found" });
  }

  const student = await Student.findOne({ user: req.user._id });

  if (
    req.user.role !== "admin" &&
    (!student || enrollment.student.toString() !== student._id.toString())
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }

  if (enrollment.status === "dropped") {
    return res.status(400).json({ message: "Already dropped" });
  }

  await Enrollment.findByIdAndDelete(enrollmentId);

  res.json({ message: "Course removed successfully" });
  res.json({ message: "Course dropped successfully" });
};
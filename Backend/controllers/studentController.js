const Student = require("../Models/Student");

// Get all students
exports.getStudents = async (req, res) => {
  const students = await Student.find().populate("user");
  res.json({
    success: true,
    data: students,
  });
};

// Get single student
exports.getStudent = async (req, res) => {
  const student = await Student.findById(req.params.id).populate("user");
  res.json({
    success: true,
    data: students,
  });
};

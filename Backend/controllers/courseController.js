const Course = require("../Models/Course");

// Create course (Admin)
exports.createCourse = async (req, res) => {
  const course = await Course.create(req.body);

  res.json({
    success: true,
    data: course,
  });
};

// Get all courses
exports.getCourses = async (req, res) => {
  const courses = await Course.find().populate("faculty");
  res.json({
    success: true,
    data: courses,
  });
};

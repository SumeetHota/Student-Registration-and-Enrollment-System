const Joi = require("joi");


// User Register Validation
exports.registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin", "student", "faculty").required(),
  rollNumber: Joi.string().when("role", {
    is: "student",
    then: Joi.required(),
    otherwise: Joi.allow("").optional(),
  }),   
  branch: Joi.string().when("role", {
    is: "student",
    then: Joi.required(),
    otherwise: Joi.allow("").optional(),
  }),
  semester: Joi.number().when("role", {
    is: "student",
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
});

// Course Validation
exports.courseSchema = Joi.object({
  courseName: Joi.string().required(),
  courseCode: Joi.string().required(),
  credits: Joi.number().required(),
  department: Joi.string().required(),
  semester: Joi.number().required(),
});

// Enrollment Validation
exports.enrollmentSchema = Joi.object({
  studentId: Joi.string().required(),
  courseId: Joi.string().required(),
  semester: Joi.number().required(),
});

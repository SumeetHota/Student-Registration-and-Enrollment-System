const express = require("express");
const router = express.Router();
const enrollmentController = require("../controllers/enrollmentController");
const { protect, isStudent } = require("../middleware/authMiddleware");
const { validateEnrollment } = require("../middleware"); 

router.post("/bulk", protect, isStudent, enrollmentController.enrollAllCourses);
router.get("/", protect , enrollmentController.getEnrollments);
router.delete("/:enrollmentId", protect, enrollmentController.dropCourse);

module.exports = router;
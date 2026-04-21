const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");
const { protect, isAdmin } = require("../middleware/authMiddleware");
const { validateCourse } = require("../middleware");

router.post("/", protect, isAdmin, validateCourse, courseController.createCourse);
router.get("/",protect,courseController.getCourses);

module.exports = router;
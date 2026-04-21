const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

router.get("/", protect,isAdmin , studentController.getStudents);
router.get("/:id", protect ,studentController.getStudent);

module.exports = router;
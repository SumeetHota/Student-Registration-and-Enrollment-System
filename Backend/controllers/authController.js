const User = require("../Models/User");
const Student = require("../Models/Student");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
// Register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, rollNumber, branch, semester } =
      req.body;

    const user = await User.create({ name, email, password, role });

    if (role === "student") {
      await Student.create({
        user: user._id,
        rollNumber,
        branch,
        semester,
      });
    }

    res.json({ message: "User registered successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = generateToken(user._id, user.role);

  res.json({
    success: true,
    token,
    user: {
      _id: user._id,
      role: user.role,
    },
  });
};

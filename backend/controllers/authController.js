const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isStudentEmail = (email) => /^\d+@iub\.edu\.bd$/.test(email);

const makeToken = (user) =>
  jwt.sign(
    { id: user._id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

const sendUser = (user) => ({
  token: makeToken(user),
  user: { name: user.name, email: user.email, role: user.role },
});

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    const mail = email.trim().toLowerCase();
    if (!isStudentEmail(mail)) {
      return res.status(400).json({ message: "Use your student email, like 244551@iub.edu.bd" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    if (await User.findOne({ email: mail })) {
      return res.status(400).json({ message: "This email is already registered" });
    }
    const user = await User.create({
      name,
      email: mail,
      password: await bcrypt.hash(password, 10),
      role: "user",
    });
    res.status(201).json(sendUser(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const user = await User.findOne({ email: (email || "").trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Wrong email or password" });
    }
    res.json(sendUser(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
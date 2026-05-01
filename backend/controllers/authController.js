const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || "investai-dev-secret", {
    expiresIn: "7d",
  });
}

function sendAuthResponse(res, user, statusCode = 200) {
  res.status(statusCode).json({
    token: createToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      balance: user.balance,
    },
  });
}

async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      existingUser.name = name || existingUser.name;
      existingUser.password = await bcrypt.hash(password, 10);
      await existingUser.save();
      return sendAuthResponse(res, existingUser);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    sendAuthResponse(res, user, 201);
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
}

async function login(req, res) {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    let user = await User.findOne({ email });

    if (!user) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user = await User.create({
        name: name || email.split("@")[0] || "InvestAI User",
        email,
        password: hashedPassword,
      });

      return sendAuthResponse(res, user, 201);
    }

    user.password = await bcrypt.hash(password, 10);
    await user.save();

    sendAuthResponse(res, user);
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
}

async function me(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, me };

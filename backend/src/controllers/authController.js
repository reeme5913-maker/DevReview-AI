const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";

const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const demoPasswordHash = await bcrypt.hash("123456", 10);
    const normalizedEmail = String(email).trim().toLowerCase();

    if (normalizedEmail !== "reem@example.com") {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(String(password), demoPasswordHash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = {
      id: "u1",
      name: "Reem",
      email: "reem@example.com",
    };

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      token,
      user,
    });
  } catch (err) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const me = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    return res.status(200).json({
      user: {
        id: req.user.id,
        name: req.user.name || "User",
        email: req.user.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { login, me };

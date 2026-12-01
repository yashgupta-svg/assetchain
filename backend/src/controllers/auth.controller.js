const jwt = require("jsonwebtoken");
const authService = require("../services/auth.service");

const login = (req, res) => {
  const { username, password } = req.body;

  const user = authService.authenticateUser(
    username,
    password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid username or password",
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      organization: user.organization,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );

  res.json({
    success: true,
    message: "Login successful",
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      organization: user.organization,
    },
  });
};

module.exports = {
  login,
};
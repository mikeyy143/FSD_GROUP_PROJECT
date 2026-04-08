const jwt = require("jsonwebtoken");

function generateToken(userId, role) {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d"
  });
}

module.exports = generateToken;


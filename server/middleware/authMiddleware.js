const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  try {
    // 1. Read token from header
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "No token, access denied" });
    }

    // 2. Verify token
    const decodedUser = jwt.verify(
      token,
      process.env.JWT_SECRET || "mysecretkey"
    );

    // 3. Attach user data to request
    req.user = decodedUser;

    next(); // move to next route/handler
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = authMiddleware;

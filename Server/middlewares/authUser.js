import jwt from "jsonwebtoken";

// User authentication middleware
const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized. Login again." });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Ensure req.body exists (for POST/PUT)
    if (!req.body) req.body = {};

    // ✅ Attach userId safely
    req.body.userId = decoded.id;

    // ✅ Also attach to req.user (for GET routes)
    req.user = { id: decoded.id };

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export default authUser;

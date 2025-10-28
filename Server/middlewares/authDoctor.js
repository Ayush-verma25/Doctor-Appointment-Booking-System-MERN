import jwt from "jsonwebtoken";

// Doctor authentication middleware
const authDoctor = async (req, res, next) => {
  try {
    const { dtoken } = req.headers;

    if (!dtoken) {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized. Login again." });
    }

    // Verify JWT token
    const decoded = jwt.verify(dtoken, process.env.JWT_SECRET);

    // ✅ Ensure req.body exists (for POST/PUT)
    if (!req.body) req.body = {};

    // ✅ Attach userId safely
    req.body.docId = decoded.id;

    // ✅ Also attach to req.user (for GET routes)
    req.doc = { id: decoded.id };

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export default authDoctor;

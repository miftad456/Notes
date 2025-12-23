import { verifyAccessToken } from "../../infrastructure/services/jwt.service.js";

const isDev = process.env.NODE_ENV !== "production";

// Middleware to protect routes
export const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  console.debug("Auth header:", authHeader); // helpful log for debugging

  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: "Access token missing" });
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = { id: payload.id }; // attach user id to request
    next();
  } catch (err) {
    console.warn("Token verification failed:", err && err.name, err && err.message);
    if (err && err.name === "TokenExpiredError") {
      return res.status(401).json({
        message: isDev ? `Access token expired: ${err.message}` : "Access token expired",
      });
    }
    // Use 401 for invalid token too (more consistent for auth failures)
    return res.status(401).json({
      message: isDev ? `Invalid token: ${err.message}` : "Invalid token",
    });
  }
};

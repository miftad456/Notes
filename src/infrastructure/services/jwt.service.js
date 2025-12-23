import 'dotenv/config'; // ensure .env is available when this module is imported
import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET || "secret";
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || "refresh-secret";
const ACCESS_EXPIRATION = process.env.ACCESS_TOKEN_EXPIRATION || "35m";
const REFRESH_EXPIRATION = process.env.REFRESH_TOKEN_EXPIRATION || "7d";

if (process.env.NODE_ENV !== "production") {
  const mask = (s) => (s ? `${s.slice(0, 4)}...${s.slice(-4)}` : "<none>");
//   console.debug("[jwt] ACCESS_SECRET:", mask(ACCESS_SECRET), "REFRESH_SECRET:", mask(REFRESH_SECRET));
//   console.debug("[jwt] ACCESS_EXP:", ACCESS_EXPIRATION, "REFRESH_EXP:", REFRESH_EXPIRATION);
}

export const generateAccessToken = (payload) => {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRATION });
};

export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRATION });
};

export const verifyAccessToken = (token) => jwt.verify(token, ACCESS_SECRET);
export const verifyRefreshToken = (token) => jwt.verify(token, REFRESH_SECRET);

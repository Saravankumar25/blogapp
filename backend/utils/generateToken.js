import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || "default_jwt_secret", // fallback
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );
};

export default generateToken;

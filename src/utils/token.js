import jwt from "jsonwebtoken";
import crypto from "crypto";
import bcrypt from "bcrypt";

const SECRET = "secret_key";

export const generateAccessToken = (payload) =>
    jwt.sign(payload, SECRET, { expiresIn: "1h", algorithm: "HS256" });

export const generateRefreshToken = async () => {
    const rawToken = crypto.randomBytes(40).toString("hex");
    const hashedToken = await bcrypt.hash(rawToken, 10);
    return { rawToken, hashedToken };
};

export const verifyToken = (token) => jwt.verify(token, SECRET);

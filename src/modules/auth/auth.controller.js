import "dotenv/config";
import { AuthService } from "./auth.service.js";

export class AuthController {
    static async register(req, res) {
        try {
            const result = await AuthService.register(req.body);
            res.cookie("refreshToken", result.refreshToken, {
                maxAge: 15 * 60 * 1000,
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            });
            res.cookie("sessionId", result.sessionId, {
                maxAge: 15 * 60 * 1000,
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            });
            res.json(result);
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    }

    static async login(req, res) {
        try {
            const result = await AuthService.login(req.body);
            console.log(result.sessionId);
            res.cookie("refreshToken", result.refreshToken, {
                maxAge: 15 * 60 * 1000,
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            });
            res.cookie("sessionId", result.sessionId, {
                maxAge: 15 * 60 * 1000,
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            });
            res.json(result);
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    }

    static async logout(req, res) {
        try {
            const sessionId = req.cookies.sessionId;

            await AuthService.logout(sessionId);

            res.clearCookie("sessionId");
            res.clearCookie("refreshToken");

            return res.json({ message: "Logged out successfully" });
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }

    static async refreshTokens(req, res) {
        try {
            const sessionId = req.cookies.sessionId;
            const refreshToken = req.cookies.refreshToken;

            const result = await AuthService.refreshToken({
                sessionId,
                refreshToken,
            });

            res.cookie("refreshToken", result.refreshToken, {
                maxAge: 15 * 60 * 1000,
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            });
            res.cookie("sessionId", result.sessionId, {
                maxAge: 15 * 60 * 1000,
                httpOnly: process.env.NODE_ENV === "production",
                secure: process.env.NODE_ENV === "production",
            });

            return res.json(result);
        } catch (err) {
            return res.status(401).json({
                error: err.message,
            });
        }
    }
}

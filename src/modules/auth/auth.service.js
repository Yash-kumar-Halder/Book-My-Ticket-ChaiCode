import { UserRepository } from "../user/user.repository.js";
import { comparePassword, hashPassword } from "../../utils/hash.js";
import { generateAccessToken } from "../../utils/token.js";
import { SessionService } from "../session/session.service.js";
import { generateRefreshToken } from "../../utils/token.js";
import bcrypt from "bcrypt";

export class AuthService {
    static async register(data) {
        const existing = await UserRepository.findByEmail(data.email);

        if (existing) throw new Error("User already exists");

        const hashed = await hashPassword(data.password);

        const user = await UserRepository.create({
            ...data,
            password: hashed,
        });
        return AuthService._generateAuthResponse(user);
    }
    static async login({ email, password }) {
        const user = await UserRepository.findByEmail(email);
        if (!user) throw new Error("Invalid credentials");

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) throw new Error("Invalid credentials");

        return AuthService._generateAuthResponse(user);
    }

    static async logout(sessionId) {
        if (!sessionId) {
            throw new Error("No session found");
        }

        return await SessionService.deleteSession(sessionId);
    }

    static async refreshToken({ sessionId, refreshToken }) {
        if (!sessionId || !refreshToken) {
            throw new Error("Missing credentials");
        }

        // 1. get session by id (FAST O(1))
        const session = await SessionService.getSessionById(sessionId);

        if (!session) {
            throw new Error("Session not found");
        }

        // 2. verify token
        const isValid = await bcrypt.compare(refreshToken, session.token);

        if (!isValid) {
            throw new Error("Invalid refresh token");
        }

        const user = await UserRepository.findById(session.user_id);

        return await AuthService._generateAuthResponse(user);
    }

    static async _generateAuthResponse(user) {
        const accessToken = await generateAccessToken({
            id: user.id,
            email: user.email,
        });
        const { rawToken, hashedToken } = await generateRefreshToken();

        await SessionService.deleteSessions(user.id);

        const session = await SessionService.createSession(
            user.id,
            hashedToken,
        );
        console.log(session);

        return {
            user,
            accessToken,
            refreshToken: rawToken,
            sessionId: session.id,
        };
    }
}

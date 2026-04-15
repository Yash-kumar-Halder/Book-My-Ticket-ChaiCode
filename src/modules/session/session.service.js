import { SessionRepository } from "./session.repository.js";

export class SessionService {
    static async createSession(userId, token) {
        return await SessionRepository.create(userId, token);
    }
    static async getSessionById(sessionId) {
        return await SessionRepository.findById(sessionId);
    }
    static async deleteSessions(userId) {
        return await SessionRepository.deleteSessions(userId);
    }
    static async deleteSession(sessionId) {
        return await SessionRepository.deleteById(sessionId);
    }
}

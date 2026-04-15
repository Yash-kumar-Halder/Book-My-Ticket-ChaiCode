import { pool } from "../../../index.mjs";

export class SessionRepository {
    static async create(userId, token) {
        const session = await pool.query(
            "INSERT INTO sessions (user_id, token) VALUES ($1,$2) RETURNING *",
            [userId, token],
        );
        return session.rows[0];
    }

    static async findById(sessionId) {
        const result = await pool.query(
            "SELECT * FROM sessions WHERE id = $1",
            [sessionId],
        );

        return result.rows[0];
    }

    static async deleteById(sessionId) {
        const result = await pool.query(
            "DELETE FROM sessions WHERE id = $1 RETURNING *",
            [sessionId],
        );

        return result.rows[0];
    }
    
    static async deleteSessions(userId) {
        const result = await pool.query(
            "DELETE FROM sessions WHERE user_id = $1 RETURNING *",
            [userId],
        );
        return result.rows; // array of deleted sessions
    }
    static async getUserSessions(userId) {
        const result = await pool.query(
            "SELECT * FROM sessions WHERE user_id = $1",
            [userId],
        );
        return result.rows;
    }

    static async deleteSession(userId, token) {
        await pool.query(
            "DELETE FROM sessions WHERE user_id = $1 AND token = $2",
            [userId, token],
        );
    }
}

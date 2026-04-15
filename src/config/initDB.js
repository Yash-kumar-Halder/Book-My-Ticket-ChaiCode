import { pool } from "../../index.mjs";

export const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255) UNIQUE,
                password VARCHAR(255)
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS sessions (
                id SERIAL PRIMARY KEY,
                user_id INT REFERENCES users(id) ON DELETE CASCADE,
                token TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS seats (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255),
                isbooked INT DEFAULT 0
            );
        `);

        console.log("Tables initialized");

        const existing = await pool.query("SELECT COUNT(*) FROM seats");

        if (parseInt(existing.rows[0].count) === 0) {
            await pool.query(`
                INSERT INTO seats (name, isbooked)
                SELECT NULL, 0
                FROM generate_series(1, 96);
            `);

            console.log("Seats seeded (96 records)");
        }
    } catch (err) {
        console.error("DB Init Error:", err);
    }
};

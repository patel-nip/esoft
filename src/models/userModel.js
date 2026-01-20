const pool = require("../config/db");

async function findUserByUsername(username) {
    const [rows] = await pool.query("SELECT * FROM users WHERE username = ?", [
        username,
    ]);
    return rows[0] || null;
}

async function findUserByEmail(email) {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
        email,
    ]);
    return rows[0] || null;
}

async function findUserByPhone(phone) {
    const [rows] = await pool.query("SELECT * FROM users WHERE phone = ?", [
        phone,
    ]);
    return rows[0] || null;
}

async function createUser(username, passwordHash, name = null, email = null, phone = null, role = "ADMIN", branch = "MAIN") {
    const [result] = await pool.query(
        "INSERT INTO users (username, password_hash, name, email, phone, role, branch) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [username, passwordHash, name, email, phone, role, branch]
    );

    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [
        result.insertId,
    ]);
    return rows[0];
}

module.exports = {
    findUserByUsername,
    findUserByEmail,
    findUserByPhone,
    createUser,
};

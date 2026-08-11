const { pool } = require("../config/db");

const findUserByEmail = async (email) => {
    console.log("finde  by email")
    const query = `
        SELECT
            id,
            name,
            email,
            password,
            role,
            is_active,
            created_at,
            updated_at
        FROM users 
        WHERE email = ?
        LIMIT 1
    `;

    const [rows] = await pool.execute(query, [email]);

    return rows[0] || null;
}


const createUser = async (user) => {
    console.log("create user")

    const query = `
        INSERT INTO users
        (
            name,
            email,
            password,
            role
        )
        VALUES(?, ?, ?, ?)
    `;
    const { name, email, password, role } = user;
    const [result] = await pool.execute(query, [name, email, password, role || "USER"]);

    return {
        id: result.insertId,
        ...user
    };
};

module.exports = { findUserByEmail, createUser };
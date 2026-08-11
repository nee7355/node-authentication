

const findUserById = async(id)=>{

    const sql = `
        SELECT
            id,
            name, 
            email,
            role,
            created_at,
            updated_at
        FROM users
        WHERE id = ?
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [id]);

    return rows[0] || null;
}

module.exports = {
    findUserById,
}


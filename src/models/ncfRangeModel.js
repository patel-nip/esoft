const pool = require("../config/db");

async function getAllNCFRanges() {
    const [rows] = await pool.query("SELECT * FROM ncf_ranges WHERE is_active = 'YES' ORDER BY id");
    return rows;
}

async function findNCFRangeByType(ncfType, branch = 'MAIN') {
    const [rows] = await pool.query(
        "SELECT * FROM ncf_ranges WHERE ncf_type = ? AND branch = ? AND is_active = 'YES'",
        [ncfType, branch]
    );
    return rows[0] || null;
}

async function getNextNCF(ncfType, branch = 'MAIN') {
    const range = await findNCFRangeByType(ncfType, branch);

    if (!range) {
        throw new Error(`No active NCF range found for type ${ncfType}`);
    }

    if (range.current_number >= range.last_number) {
        throw new Error(`NCF range exhausted for type ${ncfType}`);
    }

    const nextNumber = range.current_number + 1;
    const ncfCode = `${range.prefix}${String(nextNumber).padStart(8, '0')}`;

    await pool.query(
        "UPDATE ncf_ranges SET current_number = ? WHERE id = ?",
        [nextNumber, range.id]
    );

    return ncfCode;
}

async function createNCFRange(data) {
    const { ncf_type, prefix, initial_number, last_number, branch } = data;

    const [result] = await pool.query(
        `INSERT INTO ncf_ranges (ncf_type, prefix, initial_number, current_number, last_number, branch)
     VALUES (?, ?, ?, ?, ?, ?)`,
        [ncf_type, prefix, initial_number, initial_number - 1, last_number, branch || 'MAIN']
    );

    return result.insertId;
}

module.exports = {
    getAllNCFRanges,
    findNCFRangeByType,
    getNextNCF,
    createNCFRange,
};

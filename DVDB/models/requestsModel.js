const db = require('../config/db');

const Request = {
    create: async (wallet_from, wallet_to, amount) => {
        const [result] = await db.execute(
            'INSERT INTO money_requests (wallet_from_id, wallet_to_id, amount) VALUES (?, ?, ?)',
            [wallet_from, wallet_to, amount]
        );
        return result.insertId;
    },

    get: async (id) => {
        const [rows] = await db.execute(
            'SELECT * FROM money_requests WHERE request_id = ?',
            [id]
        );
        return rows[0];
    },

    delete: async (id) => {
        const [result] = await db.execute(
            'DELETE FROM money_requests WHERE request_id = ?',
            [id]
        );
        return result.affectedRows;
    }
}

module.exports = Request;
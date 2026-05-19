const db = require('../config/db');

const Wallet = {
    create: async (user_id, name, type) => {
        const [result] = await db.execute(
            'INSERT INTO wallets (user_id, name, type) VALUES (?, ?, ?)',
            [user_id, name, type],
        );
        return result.insertId;
    },

    get: async (id) => {
        const [rows] = await db.execute(
            'SELECT * FROM wallets WHERE wallet_id = ?',
            [id],
        );
        return rows[0];
    },

    update: async (id, name) => {
        const [result] = await db.execute(
            'UPDATE wallets SET name = ? WHERE id = ?',
            [name, id]
        );
        return result.affectedRows;
    },

    delete: async (id) => {
        const [result] = await db.execute(
            'DELETE FROM wallets WHERE wallet_id = ?',
            [id]
        );
        return result.affectedRows;
    },

    addTransaction: async (wallet_from, wallet_to, amount) => {
        const [result] = await db.execute(
            'INSERT INTO transactions (wallet_from_id, wallet_to_id, amount) VALUES (?, ?, ?)',
            [wallet_from, wallet_to, amount]
        );
        return result.insertId;
    },

    getTransactions: async (wallet_id) => {
        const [rows] = await db.execute(
            'SELECT * FROM transactions WHERE wallet_from_id = ? OR wallet_to_id = ? ORDER BY transacted_at DESC',
            [wallet_id, wallet_id]);
        return rows;
    }
};

module.exports = Wallet;
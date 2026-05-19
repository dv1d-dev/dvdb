// models/userModel.js
const db = require('../config/db');
const Wallet = require('./walletModel');

const User = {
    create: async (email, password) => {
        const [result] = await db.execute(
            'INSERT INTO users (email, password) VALUES (?, ?)',
            [email, password]
        );
        return result.insertId;
    },

    update: async (id, name, password) => {
        let result = null;
        if (name && !password) {
            console.log('Updating user name only:', name, id);
            [result] = await db.execute(
                'UPDATE users ' +
                'SET name = ? ' +
                'WHERE id = ?', [name, id]
            );
        } else if (!name && password) {
            console.log('Updating user password only:', password, id);
            [result] = await db.execute(
                'UPDATE users ' +
                'SET password = ? ' +
                'WHERE id = ?', [password, id]
            );
        } else {
            console.log('Updating user name and password:', name, password, id);
            [result] = await db.execute(
                'UPDATE users ' +
                'SET name = ?, password = ? ' +
                'WHERE id = ?', [name, password, id]
            );
        }
        return result;
    },

    findById: async (id) => {
        const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    },

    findByWalletId: async (wallet_id) => {
        const [rows] = await db.execute(
            'SELECT users.* FROM users JOIN wallets ON users.id = wallets.user_id WHERE wallets.wallet_id = ?',
            [wallet_id]
        );
        return rows[0];
    },

    findByEmail: async (email) => {
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    },

    getWallets: async (id) => {
        const [rows] = await db.execute('SELECT * FROM wallets WHERE user_id = ?', [id]);
        return rows;
    },

    getTransactions: async (id) => {
        const [transactions] = await db.execute('SELECT t.*\n' +
            'FROM transactions t\n' +
            '         JOIN wallets w ON t.wallet_from_id = w.wallet_id OR t.wallet_to_id = w.wallet_id\n' +
            'WHERE w.user_id = ?\n' +
            'ORDER BY transacted_at DESC;', [id]);
        return transactions;
    },

    getRequests: async (id) => {
        const [requests] = await db.execute('SELECT mr.*\n' +
            'FROM money_requests mr\n' +
            '         JOIN wallets w ON mr.wallet_from_id = w.wallet_id\n' +
            'WHERE w.user_id = ?\n' +
            'ORDER BY created_at DESC;', [id]);
        return requests;
    }
};

module.exports = User;

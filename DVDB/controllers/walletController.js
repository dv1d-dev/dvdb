const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const Wallet = require('../models/walletModel');
dotenv.config();

exports.createWallet = async (req, res) => {
    const { id } = req.params;
    console.log(req.body);
    const { name, type } = req.body;

    try {
        const walletId = await Wallet.create(id, name, type);
        res.status(201).json({ message: 'Кошелек успешно создан', walletId });
    } catch (error) {
        console.error('Ошибка при создании кошелька:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.getWallet = async (req, res) => {
    const { walletId } = req.params;
    try {
        const wallet = await Wallet.get(walletId);
        res.status(200).json( wallet );
    } catch (error) {
        console.error('Ошибка при получении кошелька:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.updateWallet = async (req, res) => {
    const { walletId } = req.params;
    const { name } = req.body;

    try {
        if (!name) {
            return res.status(400).json({ message: 'Необходимо указать имя кошелька' });
        }

        const updatedRows = await Wallet.update(walletId, name);
        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Кошелек не найден' });
        }
        res.status(200).json({ message: 'Кошелек успешно обновлен' });
    } catch (error) {
        console.error('Ошибка при обновлении кошелька:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.deleteWallet = async (req, res) => {
    const { walletId } = req.params;
    console.log(walletId);
    try {
        const deletedRows = await Wallet.delete(walletId);
        if (deletedRows === 0) {
            return res.status(404).json({ message: 'Кошелек не найден' });
        }
        res.status(200).json({ message: 'Кошелек успешно удален' });
    } catch (error) {
        console.error('Ошибка при удалении кошелька:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.getTransactions = async (req, res) => {
    const { walletId } = req.params;

    try {
        const transactions = await Wallet.getTransactions(walletId);
        if (!transactions || transactions.length === 0) {
            return res.status(204).json({ message: 'Транзакции не найдены' });
        }
        res.status(200).json(transactions);
    } catch (error) {
        console.error('Ошибка при получении транзакций:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.addTransaction = async (req, res) => {

    const { walletId } = req.params;
    const { wallet_to, amount } = req.body;

    try {
        if (!walletId || !wallet_to || !amount) {
            return res.status(400).json({ message: 'Необходимы все поля: wallet_from, wallet_to, amount' });
        }

        const amountCents = Number(amount);
        if (!Number.isInteger(amountCents) || amountCents <= 0) {
            return res.status(400).json({ message: 'Сумма должна быть целым числом в копейках' });
        }

        const transactionId = await Wallet.addTransaction(walletId, wallet_to, amountCents);
        res.status(201).json({ message: 'Транзакция успешно добавлена', transactionId });
    } catch (error) {
        console.error('Ошибка при добавлении транзакции:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}
const Request = require('../models/requestsModel');

exports.add = async (req, res) => {
    const { wallet_from_id } = req.params;
    const { wallet_to, amount } = req.body;
    try {
        if (!wallet_from_id || !wallet_to || !amount) {
            return res.status(400).json({ message: 'Необходимы все поля: wallet_from, wallet_to, amount' });
        }

        const amountCents = Number(amount);
        if (!Number.isInteger(amountCents) || amountCents <= 0) {
            return res.status(400).json({ message: 'Сумма должна быть целым числом в копейках' });
        }

        const requestId = await Request.create(wallet_from_id, wallet_to, amountCents);
        res.status(201).json({ message: 'Запрос успешно добавлен', requestId });
    } catch (error) {
        console.error('Ошибка при добавлении запроса:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.get = async (req, res) => {
    const { id } = req.params;
    try {
        const request = await Request.get(id);
        res.status(200).json( request );
    } catch (error) {
        console.error('Ошибка при поиске запроса:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.delete = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedRows = await Request.delete(id);
        if (deletedRows === 0) {
            return res.status(404).json({ message: 'Запрос не найден' });
        }
        res.status(200).json({ message: 'Запрос успешно удален' });
    } catch (error) {
        console.error('Ошибка при удалении запроса:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}
// controllers/userController.js
const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

exports.register = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Проверка, существует ли пользователь с таким email
        const existingUser = await User.findByEmail(email);
        if (existingUser)
            return res.status(400).json({ message: 'Пользователь с таким email уже существует' });

        // Хеширование пароля
        const hashedPassword = await bcrypt.hash(password, 10);

        // Создание нового пользователя
        const userId = await User.create(email, hashedPassword);

        res.status(201).json({ message: 'Пользователь успешно зарегистрирован', userId });
    } catch (error) {
        console.error('Ошибка при регистрации пользователя:', error);
        console.log(email, password);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

exports.getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await User.findById(id);
        if (!user)
            return res.status(404).json({ message: 'Пользователь не найден' });
        res.json(user);
    } catch (error) {
        console.error('Ошибка при получении пользователя:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

exports.getUserByWalletId = async (req, res) => {
    const { walletId } = req.params;
    console.log('WALLET ID:', walletId);
    try {
        const user = await User.findByWalletId(walletId);
        if (!user)
            return res.status(404).json({ message: 'Пользователь не найден' });
        res.json(user);
    } catch (error) {
        console.error('Ошибка при получении пользователя по ID кошелька:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Поиск пользователя по email
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({ message: 'Неверный email или пароль' });
        }

        // Проверка пароля
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Неверный email или пароль' });
        }

        // Генерация JWT
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token, userId: user.id });
    } catch (error) {
        console.error('Ошибка при входе пользователя:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

exports.update = async (req, res) => {
    const { id } = req.params;
    const { name, password } = req.body;
    try {
        let hashedPassword;
        password
            ? hashedPassword = await bcrypt.hash(password, 10)
            : hashedPassword = null;
        const result = await User.update(id, name, hashedPassword);
        if (!result.affectedRows) {
            return res.status(204);
        }
        res.status(200).json({ message: 'Данные пользователя успешно обновлены' });
    } catch (error) {
        console.error('Ошибка при обновлении данных пользователя:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.getWallets = async (req, res) => {
    const { id } = req.params;

    try {
        const wallets = await User.getWallets(id);
        if (!wallets || wallets.length === 0) {
            return res.status(204).json({ message: 'Кошельки не найдены' });
        }
        res.status(200).json(wallets);
    } catch (error) {
        console.error('Ошибка при получении кошельков пользователя:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.getTransactions = async (req, res) => {
    const { id } = req.params;

    try {
        const transactions = await User.getTransactions(id);
        if (!transactions || transactions.length === 0) {
            return res.status(204).json({ message: 'Транзакции не найдены' });
        }
        res.status(200).json(transactions);
    } catch (error) {
        console.error('Ошибка при получении транзакций пользователя:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

exports.getRequests = async (req, res) => {
    const { id } = req.params;

    try {
        const requests = await User.getRequests(id);
        if (!requests || requests.length === 0) {
            return res.status(204).json({ message: 'Запросы не найдены' });
        }
        res.status(200).json(requests);
    } catch (error) {
        console.error('Ошибка при получении запросов:', error);
        res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
}

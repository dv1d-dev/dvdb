import React, { useState } from 'react';
import './LoginForm.css';
import { loginUser } from '../api/auth.js';

const LoginForm = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const data = await loginUser(email, password);

            // Store token and user ID in localStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('userId', data.userId); // Assuming the API response includes userId

            onLogin(email, password);
        } catch (err) {
            setError(err?.response?.data?.message || 'Ошибка входа.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Пароль:</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            {error && <p>{error}</p>}
            <button type="submit">Войти</button>
        </form>
    );
};

export default LoginForm;
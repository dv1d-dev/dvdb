import React, { useState } from 'react';
import './LoginForm.css';
import { signupUser } from "../api/auth.js";
import { validateEmail, validatePassword } from "../helpers/Helpers.js";

const SignUpForm = ({ onSignUp }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            if (!validateEmail(email)) {
                setError('Некорректный email адрес');
                return;
            }
            if (!validatePassword(password)) {
                setError('Некорректный пароль');
                return;
            }
            if (password !== confirmPassword) {
                setError('Пароли не совпадают');
                return;
            }
            const data = await signupUser(email, password);
            onSignUp(email, password);
        } catch (err) {
            setError(err['response']['data']['message']);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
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
                    placeholder="От 8 до 20 латинских и специальных символов"
                    required
                />
            </div>
            <div>
                <label>Подтвердите пароль:</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
            </div>
            {error && <p>{error}</p>}
            <button type="submit">Зарегистрироваться</button>
        </form>
    );
};

export default SignUpForm;
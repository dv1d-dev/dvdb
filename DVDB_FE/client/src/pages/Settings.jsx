import React, { useState } from 'react';
import { updateUser } from '../api/profile.js';
import '../styles/settings_styles.css';

const SettingsTab = ({ userData }) => {
    const [name, setName] = useState(userData.name || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleUpdate = async () => {
        if (!name && !password) {
            setMessage('Заполните хотя бы одно поле для обновления.');
            return;
        }

        if (password && password !== confirmPassword) {
            setMessage('Пароли не совпадают.');
            return;
        }

        try {
            await updateUser(userData.id, name || userData.name, password || null);
            setMessage('Профиль успешно обновлён!');
        } catch (error) {
            setMessage('Ошибка при обновлении профиля. Попробуйте повторить позже.');
            console.error(error);
        }
    };

    return (
        <div className="settings-tab">
            <h2>Настройки профиля</h2>
            <div className="settings-form">
                <label>
                    Имя пользователя:
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={userData.name}
                    />
                </label>
                <label>
                    Пароль:
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Новый пароль (оставьте пустым, если не хотите менять)"
                    />
                </label>
                {password && (
                    <label>
                        Подтвердите пароль:
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Подтвердите новый пароль"
                        />
                    </label>
                )}
                <button onClick={handleUpdate} className="action-btn">Сохранить изменения</button>
                {message && <p className="settings-message">{message}</p>}
            </div>
        </div>
    );
};

export default SettingsTab;
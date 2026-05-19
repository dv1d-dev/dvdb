import React, { useState } from 'react';
import './LoginForm.css';
import {createWallet} from "../api/profile.js";

const WalletForm = ({onCreate}) => {
    const [name, setName] = useState('');
    const [type, setType] = useState('debit');
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const data = await createWallet(localStorage.getItem('userId'), name, type);
            onCreate(name, type);
        } catch (err) {
            setError(err['response']['data']['message']);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Название кошелька:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Вид кошелька:</label>
                <select
                    onChange={(e) => setType(e.target.value)}
                    value={type}
                    required>
                    <option value="debit">Дебитовый кошелёк</option>
                    <option value="credit">Кредитный кошелёк</option>
                </select>
            </div>
            {error && <p>{error}</p>}
            <button type="submit">Создать</button>
        </form>
    );
};

export default WalletForm;

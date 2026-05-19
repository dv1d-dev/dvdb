import React, { useState, useEffect } from 'react';
import { formatCurrency, formatDate } from '../helpers/Helpers.js';
import '../styles/transactions_styles.css';

const TransactionsTab = ({ wallets, transactions }) => {
    const [selectedWallet, setSelectedWallet] = useState('all'); // Default to all wallets
    const [currentPage, setCurrentPage] = useState(1);
    const [filteredTransactions, setFilteredTransactions] = useState([]);

    const transactionsPerPage = 10;


    useEffect(() => {
        const filterTransactions = () => {
            if (selectedWallet === 'all') {
                return transactions;
            }
            return transactions.filter(
                (transaction) => selectedWallet == transaction.wallet_from_id ||
                        selectedWallet == transaction.wallet_to_id
            );
        };

        const updatedFilteredTransactions = filterTransactions();
        setFilteredTransactions(updatedFilteredTransactions);

        setCurrentPage(1);
    }, [selectedWallet, transactions]);

    const currentTransactions = filteredTransactions.slice(
        (currentPage - 1) * transactionsPerPage,
        currentPage * transactionsPerPage
    );

    const totalPages = Math.ceil(filteredTransactions.length / transactionsPerPage);

    const handleWalletChange = (walletId) => {
        setSelectedWallet(walletId);
    };

    return (
        <div className="transactions-tab">
            <h2>Все операции</h2>

            <div className="wallet-filter">
                <label>Фильтр по кошелькам:</label>
                <select
                    value={selectedWallet}
                    onChange={(e) => handleWalletChange(e.target.value)}
                >
                    <option value="all">Все кошельки</option>
                    {wallets.map((wallet) => (
                        <option key={wallet.wallet_id} value={wallet.wallet_id}>
                            {wallet.name} - {wallet.wallet_id}
                        </option>
                    ))}
                </select>
            </div>

            <div className="transactions-list">
                {currentTransactions.map((transaction) => {
                    let amountClass = '';
                    const description = transaction.description;
                    if (description.includes('Перевод с кошелька пользователя')) {
                        amountClass = 'credit';
                    } else if (description.includes('Перевод на кошелёк пользователя')) {
                        amountClass = 'debit';
                    } else if (description.includes('Перевод между своими кошельками')) {
                        amountClass = 'neutral';
                    }
                    return (
                        <div className="transaction-item" key={transaction.id}>
                            <div className="transaction-date">
                                {formatDate(transaction.transacted_at)}
                            </div>
                            <div className="transaction-description">
                                {description}
                            </div>

                            <div
                                className={`transaction-amount ${amountClass}`}
                            >
                                {formatCurrency(transaction.amount)}
                            </div>
                        </div>
                    );
                })}
                {currentTransactions.length === 0 && (
                    <div className="no-transactions">Нет операций для отображения</div>
                )}
            </div>

            <div className="pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                        key={page}
                        className={currentPage === page ? 'active' : ''}
                        onClick={() => setCurrentPage(page)}
                    >
                        {page}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TransactionsTab;
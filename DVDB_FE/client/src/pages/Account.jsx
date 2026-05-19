import React, { useState, useEffect } from 'react';
import TransfersTab from './Transfers.jsx';
import '../styles/account_styles.css';
import '../components/LoginForm.css';
import logo from '../assets/DVDB_logo.png';
import {formatCurrency, formatDate, refreshPage} from "../helpers/Helpers.js";
import {
  getUser,
  getWallets,
  getAllTransactions,
  getTransactionsFromWallet,
  deleteWallet,
  getUserByWallet, getAllRequests
} from '../api/profile';
import WalletForm from "../components/walletForm.jsx";
import SettingsTab from "./Settings.jsx";
import TransactionsTab from "./Transactions.jsx";

const Account = () => {
  const [userData, setUserData] = useState(null);
  const [wallets, setWallets] = useState([]);
  const [showWalletForm, setShowWalletForm] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId'); // Retrieve user ID dynamically

        if (!token || !userId) {
          window.location.href = '/';
          return;
        }

        const user = await getUser(userId);
        let userWallets = await getWallets(userId);
        let userTransactions = await getAllTransactions(userId);
        let userRequests = await getAllRequests(userId);

        for (const wallet of userWallets) {
          wallet.balance = 0;
          wallet.transactions = await getTransactionsFromWallet(wallet.wallet_id);
          for (const transaction of wallet.transactions) {
            transaction.wallet_to_id === wallet.wallet_id
                ? (wallet.balance += transaction.amount)
                : (wallet.balance -= transaction.amount);
          }
        }

        setUserData(user);
        if (!(userTransactions instanceof Array))
          userTransactions = [];
        if (!(userWallets instanceof Array))
          userWallets = [];
        if (!(userRequests instanceof Array))
          userRequests = [];
        setWallets(userWallets);
        setTransactions(userTransactions);
        setRequests(userRequests);

        for (const transaction of userTransactions) {
          const userFrom = await getUserByWallet(transaction.wallet_from_id);
          const userTo = await getUserByWallet(transaction.wallet_to_id);

          if (userFrom.id === userTo.id) {
            transaction.description = 'Перевод между своими кошельками';
          } else if (userFrom.id === user.id) {
            transaction.description = 'Перевод на кошелёк пользователя ' + userTo.name;
          } else {
            transaction.description = 'Перевод с кошелька пользователя ' + userFrom.name;
          }
        }

      } catch (err) {
        setError('Failed to fetch data. Please try again later.');
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const handleCreateWallet = (name, type) => {
    console.log('Create wallet attempt with:', name, type);
    setShowWalletForm(false);
    refreshPage();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId'); // Remove user ID
    window.location.href = '/';
  };

  if (loading) {
    return <div className="loading-animation">Загрузка...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
      <div className="account-page">
        <header className="account-header">
          <div className="header-content">
            <div className="header-left">
              <img className="header-logo" src={logo} alt="Логотип интерфейса банка DVDB" />
              <h1>DVDB</h1>
            </div>
            <nav className="account-nav">
              <ul>
                <li>
                  <button
                      className={activeTab === 'dashboard' ? 'active' : ''}
                      onClick={() => setActiveTab('dashboard')}
                  >
                    Главная
                  </button>
                </li>
                <li>
                  <button
                      className={activeTab === 'transactions' ? 'active' : ''}
                      onClick={() => setActiveTab('transactions')}
                  >
                    Все операции
                  </button>
                </li>
                <li>
                  <button
                      className={activeTab === 'transfers' ? 'active' : ''}
                      onClick={() => setActiveTab('transfers')}
                  >
                    Операции
                  </button>
                </li>
                <li>
                  <button
                      className={activeTab === 'settings' ? 'active' : ''}
                      onClick={() => setActiveTab('settings')}
                  >
                    Настройки
                  </button>
                </li>
              </ul>
            </nav>
            <div className="user-menu">
              <span className="user-name">{userData.name}</span>
              <button className="logout-btn" onClick={handleLogout}>Выйти</button>
            </div>
          </div>
        </header>

        <main className="account-main">

          {showWalletForm && (
              <div className="login-overlay">
                <div className="login-modal">
                  <button className="close-btn" onClick={() => setShowWalletForm(false)}>×</button>
                  <h2>Введите данные нового кошелька</h2>
                  <WalletForm onCreate={handleCreateWallet} />
                </div>
              </div>
          )}

          {activeTab === 'dashboard' && (
              <div className="dashboard">
                <section className="accounts-overview">
                  <h3>Ваши кошельки</h3>
                  <div className="accounts-grid">
                    {wallets.map(wallet => (
                        <div className="account-card" key={wallet.wallet_id}>
                          <div className="account-name">{wallet.name}</div>
                          <div className="account-id">Номер кошелька: {wallet.wallet_id}</div>
                          <div className="account-id">{
                            wallet.type === "debit" ? "Дебитовый кошелёк" : "Кредитный кошелёк"
                          }</div>
                          <div className="account-balance">{formatCurrency(wallet.balance)}</div>
                          <button className="view-all-btn"
                                  onClick={() => {
                                      deleteWallet(wallet.wallet_id);
                                      refreshPage();
                                  }}>
                            Удалить кошелёк
                          </button>
                        </div>
                    ))}
                  </div>
                  <button className="action-btn"
                          onClick={() => setShowWalletForm(true)}>Добавить кошелёк</button>
                </section>
                <section className="transactions-section">
                  <h3>Последние операции</h3>
                  <div className="transactions-list">
                    {transactions.length > 0 && transactions.slice(0, 5).map((transaction, index) => {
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
                            <div className="transaction-date">{formatDate(transaction.transacted_at)}</div>
                            <div className="transaction-description">{description}</div>
                            <div className={`transaction-amount ${amountClass}`}>
                              {formatCurrency(transaction.amount)}
                            </div>
                          </div>
                      );
                    })}
                    {transactions.length > 0 &&
                        <button className="action-btn"
                                onClick={() => setActiveTab('transactions')}
                        >Все транзакции</button>
                    }
                    {transactions.length === 0 && (
                        <div className="no-transactions">
                          У Вас пока нет операций. Как только они появятся, покажем здесь
                        </div>
                    )}
                  </div>
                </section>
              </div>
          )}

          {activeTab === 'transactions' && (
              <TransactionsTab wallets={wallets} transactions={transactions} />
          )}

          {activeTab === 'transfers' && (
              <TransfersTab wallets={wallets} requests={requests} />
          )}

          {activeTab === 'settings' && (
              <SettingsTab userData={userData} />
          )}

        </main>
      </div>
  );
};

export default Account;
import React, { useState } from 'react';
import {addRequest, addTransaction, deleteRequest} from '../api/profile';
import '../styles/transfer_styles.css';
import {formatCurrency, formatDate, parseMoneyToCents} from "../helpers/Helpers.js";

const TransfersTab = ({ wallets, requests }) => {
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [transferForm, setTransferForm] = useState({ walletId: '', amount: '' });
  const [showConfirmationTransfer, setShowConfirmationTransfer] = useState(false);
  const [showConfirmationRequest, setShowConfirmationRequest] = useState(false);

  const handleTransaction = async (walletId, walletToId, amount) => {
      try {
        const amountCents = parseMoneyToCents(amount);
        if (!Number.isInteger(amountCents) || amountCents <= 0) {
          alert('Введите корректную сумму (например, 100.99).');
          return;
        }

        const fromWallet = wallets.find((wallet) => wallet.wallet_id === walletId);
        if (fromWallet && Number.isInteger(fromWallet.balance) && fromWallet.balance < amountCents) {
          alert('На выбранном счёте недостаточно средств для перевода!');
          return;
        }

        const userId = localStorage.getItem('userId'); // Retrieve user ID dynamically
          const data = {
              wallet_to: walletToId,
          amount: amountCents,
          };
          const response = await addTransaction(walletId, data);
          console.log('Transaction successful:', response);
          alert('Операция успешно проведена!');
      } catch (error) {
          console.error('Error while making transaction:', error);
          alert('Не получилось провести операцию. Пожалуйста, попробуйте снова.');
      }
  };
  const handleRequestMoney = async (walletId, walletToId, amount) => {
      try {
        const amountCents = parseMoneyToCents(amount);
        if (!Number.isInteger(amountCents) || amountCents <= 0) {
          alert('Введите корректную сумму (например, 100.99).');
          return;
        }
          const data = {
              wallet_to: walletToId,
          amount: amountCents,
          };
          const response = await addRequest(walletId, data);
          console.log('Transaction successful:', response);
          alert('Операция успешно проведена!');
      } catch (error) {
          console.error('Error while making transaction:', error);
          alert('Не получилось провести операцию. Пожалуйста, попробуйте снова.');
      }
  }

  const handleWalletSelect = (wallet) => {
    setSelectedWallet(wallet);
  };

  const handleTransferSubmit = (submitType) => {
    if (!transferForm.walletId || !transferForm.amount) {
      alert('Заполните все поля!');
      return;
    }
    const amountCents = parseMoneyToCents(transferForm.amount);
    if (!Number.isInteger(amountCents) || amountCents <= 0) {
        alert('Введите корректную сумму (например, 100.99).');
        return;
    }
    if (submitType === 'transfer') {
        setShowConfirmationTransfer(true);
        setShowConfirmationRequest(false);
    } else {
        setShowConfirmationTransfer(false);
        setShowConfirmationRequest(true);
    }
  };

  const confirmTransfer = () => {
    handleTransaction(selectedWallet.wallet_id, transferForm.walletId, transferForm.amount);
    setShowConfirmationTransfer(false);
    setTransferForm({ walletId: '', amount: '' });
  };
  const confirmRequest = () => {
      handleRequestMoney(transferForm.walletId, selectedWallet.wallet_id, transferForm.amount);
      setShowConfirmationRequest(false);
      setTransferForm({ walletId: '', amount: '' });
  };

  const handleAcceptRequest = (request) => {
    const data = {
        'wallet_to': request.wallet_to_id,
        'amount': request.amount,
    }
    addTransaction(request.wallet_from_id, data).then(r => {
        deleteRequest(request.request_id);
        alert('Запрос принят!');
    });
  };

  const handleDenyRequest = (request) => {
    deleteRequest(request.request_id).then(r => alert('Запрос отклонён.'));
  };

  return (
    <div className="transfers-tab">
      <h2>Операции</h2>
      <p>Выберите кошелёк для операции:</p>
      <div className="wallets-list">
        {wallets.map((wallet) => (
          <button
            key={wallet.wallet_id}
            onClick={() => handleWalletSelect(wallet)}
            className={selectedWallet?.wallet_id === wallet.wallet_id ? 'checked' : ''}
          >
            {wallet.name} - {wallet.wallet_id} - Баланс: {formatCurrency(wallet.balance)}
          </button>
        ))}
      </div>

      {selectedWallet && (
          <div className="operations-section">
            <div className="transfer-section">
              <h3>Форма операции</h3>
              <form className="transfer-form"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <label>
                  ID кошелька:
                  <input
                    type="text"
                    value={transferForm.walletId}
                    onChange={(e) =>
                      setTransferForm({ ...transferForm, walletId: e.target.value })
                    }
                  />
                </label>
                <label>
                  Сумма перевода:
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="100.99"
                    value={transferForm.amount}
                    onChange={(e) =>
                      setTransferForm({ ...transferForm, amount: e.target.value })
                    }
                  />
                </label>
                <div className="buttons">
                  <button type="submit" value="transfer"
                          onClick={() => handleTransferSubmit("transfer")}>
                      Отправить перевод
                  </button>
                  <button type="submit" value="request"
                          onClick={() => handleTransferSubmit("request")}>
                      Сделать запрос
                  </button>
                </div>
              </form>

              {showConfirmationTransfer && (
                <div className="confirmation-dialog">
                  <p>
                    Вы уверены что хотите перевести {formatCurrency(parseMoneyToCents(transferForm.amount))} с кошелька {' '}
                    {selectedWallet.wallet_id} на кошелёк {transferForm.walletId}?
                  </p>
                  <button onClick={confirmTransfer}>Да</button>
                  <button onClick={() => setShowConfirmationTransfer(false)}>Нет</button>
                </div>
              )}
              {showConfirmationRequest && (
                  <div className="confirmation-dialog">
                      <p>
                          Вы уверены что хотите отправить запрос на {formatCurrency(parseMoneyToCents(transferForm.amount))} с кошелька {' '}
                          {transferForm.walletId} на кошелёк {selectedWallet.wallet_id}?
                      </p>
                      <button onClick={confirmRequest}>Да</button>
                      <button onClick={() => setShowConfirmationRequest(false)}>Нет</button>
                  </div>
              )}
            </div>
          </div>
      )}

      <div className="notifications-section">
        <h3>Запросы</h3>
        {requests.map((request, index) => (
          <div key={index} className="notification-item">
            <div className="notification-date">{formatDate(request.created_at)}</div>
            <div className="notification-description">
                Запрос перевода {formatCurrency(request.amount)} с кошелька {request.wallet_from_id} на кошелёк {request.wallet_to_id}
            </div>
            <button onClick={() => handleAcceptRequest(request)}>Принять</button>
            <button onClick={() => handleDenyRequest(request)}>Отклонить</button>
          </div>
        ))}
        {requests.length === 0 && (
          <div className="notifications-section">
            <div className="notification-item">
                У вас нет запросов на перевод денег!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransfersTab;
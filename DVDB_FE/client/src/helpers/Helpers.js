export const formatCurrency = (amountCents, currency = 'RUB') => {
    const normalized = Number.isFinite(Number(amountCents)) ? Number(amountCents) / 100 : 0;
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: currency,
    }).format(normalized);
};

export const parseMoneyToCents = (value) => {
    if (value === null || value === undefined) {
        return null;
    }

    const raw = String(value).trim().replace(',', '.');
    if (raw.length === 0) {
        return null;
    }

    if (!/^\d+(\.\d{0,2})?$/.test(raw)) {
        return null;
    }

    const [rublesPart, centsPart = ''] = raw.split('.');
    const rubles = Number(rublesPart);
    const cents = Number(centsPart.padEnd(2, '0').slice(0, 2));

    return rubles * 100 + cents;
};

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export const refreshPage = () => {
    window.location.reload();
};

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password) => {
    const passwordRegex = /^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,20}$/;
    return passwordRegex.test(password);
};

export const validateUsername = (username) => {
    const usernameRegex = /^[A-Za-zА-Яа-яЁё\s]{1,50}$/;
    return usernameRegex.test(username);
};

export const validateWalletName = (walletName) => {
    const walletNameRegex = /^[A-Za-zА-Яа-яЁё\s]{1,30}$/;
    return walletNameRegex.test(walletName);
};
// LoginForm.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/';
import LoginForm from './LoginForm.jsx';

test('Форма входа отправляется с правильными данными', () => {
    const mockLogin = jest.fn();

    render(<LoginForm onLogin={mockLogin} />);

    // Находим элементы формы
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/пароль/i);
    const submitButton = screen.getByRole('button', { name: /войти/i });

    // Заполняем форму
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // Отправляем форму
    fireEvent.click(submitButton);

    // Проверяем, что mockLogin был вызван с правильными данными
    expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
});

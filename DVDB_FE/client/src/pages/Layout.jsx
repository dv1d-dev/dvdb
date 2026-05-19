import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import '../styles/layout_styles.css';
import logo from '../assets/DVDB_logo.png';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignupForm';
import {loginUser} from "../api/auth.js";

const Layout = () => {
    const [showLoginForm, setShowLoginForm] = useState(false);
    const [showSignUpForm, setShowSignUpForm] = useState(false);
    const location = useLocation();
    const isAccountPage = location.pathname === '/profile';

    const handleLogin = (email, password) => {
        console.log('Login attempt with:', email, password);
        setShowLoginForm(false);
        window.location.href = '/profile';
    };

    const handleSignup = async (email, password) => {
        console.log('Signed up with:', email, password);
        const data = await loginUser(email, password);
        localStorage.setItem('token', data.token);
        setShowSignUpForm(false);
        window.location.href = '/profile';
    };

    return (
        <div className="main-page">
            {!isAccountPage && (
                <header className="header">
                    <div className="header-content">
                        <div className="header-left">
                            <Link to="/">
                                <img className="header-logo" src={logo} alt="Логотип интерфейса банка" />
                            </Link>
                            <h1>DVDB</h1>
                        </div>
                        <nav className="header-nav">
                            <ul>
                                <li><a href="#accounts">Счета</a></li>
                                <li><a href="#transfers">Переводы</a></li>
                                <li><a href="#payments">Платежи</a></li>
                                <li><a href="#services">Сервисы</a></li>
                            </ul>
                        </nav>
                        <div className="header-account">
                            <button className="login-btn" onClick={() => setShowLoginForm(true)}>Войти</button>
                            <button className="sign-up-btn" onClick={() => setShowSignUpForm(true)}>Регистрация</button>
                        </div>
                    </div>
                </header>
            )}

            {showLoginForm && (
                <div className="login-overlay">
                    <div className="login-modal">
                        <button className="close-btn" onClick={() => setShowLoginForm(false)}>×</button>
                        <h2>Вход в аккаунт</h2>
                        <LoginForm onLogin={handleLogin} />
                    </div>
                </div>
            )}

            {showSignUpForm && (
                <div className="login-overlay">
                    <div className="login-modal">
                        <button className="close-btn" onClick={() => setShowSignUpForm(false)}>×</button>
                        <h2>Регистрация нового аккаунта</h2>
                        <SignUpForm onSignUp={handleSignup} />
                    </div>
                </div>
            )}


            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
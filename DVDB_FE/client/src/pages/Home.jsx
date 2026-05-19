import React, {useState} from 'react';
import '../styles/main_styles.css';

const Home = () => {


  return (
    <div>
      <main>
        <section className="hero">
          <div className="hero-content">
            <h2>DVD-банк это будущее!</h2>
            <p>Безопасные переводы и лучшая защита кошельков - только у нас!</p>
            <button className="get-started-btn">Завести кошелёк</button>
          </div>
          <div className="hero-image">
            {/* Banking illustration would go here */}
          </div>
        </section>

        <section className="features">
          <h3>Что мы предлагаем</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h4>Защищённые счета</h4>
              <p>Ни одной утечки данных со дня открытия банка</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h4>Работа со Steam</h4>
              <p>Возможность пополнения кошелька Steam и других сервисов</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏦</div>
              <h4>Держите счёт в зарубежной валюте!</h4>
              <p>Наш банк поддерживает различные валюты: USD, RUB, EUR и др.</p>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <h3>Отзывы наших клиентов</h3>
          <div className="testimonial-container">
            <div className="testimonial">
              <p>"Лучший опыт онлайн-банкинга в моей жизни. Просто и безопасно."</p>
              <div className="testimonial-author">- Иван Д.</div>
            </div>
            <div className="testimonial">
              <p>"Их служба поддержки просто исключительна. Проблемы решаются за считанные минуты!"</p>
              <div className="testimonial-author">- Светлана М.</div>
            </div>
          </div>
        </section>

        <section className="cta">
          <h3>Готовы начать?</h3>
          <p>Откройте счёт за пару минут и ощутите все преимущества современного банкинга</p>
          <button className="open-account-btn">Открыть счёт</button>
        </section>
      </main>
    </div>
  );
};

export default Home;
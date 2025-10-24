// Импортируем необходимые модули из React
import React, { useState } from 'react';

// Импортируем компоненты из папки components
import Layout from './components/Layout';
import Container from './components/Container';
import Button from './components/Button.jsx';
import Navigation from './components/Navigation.jsx';
// Основной компонент приложения
function App() {
  // Используем хук useState для создания состояния message с начальным значением 'Hello World!'
  // message - текущее значение, setMessage - функция для его обновления
  const [message, setMessage] = useState('Hello World!');
  

  // Объект styles содержит все CSS-стили в формате JavaScript объектов
  // Это альтернатива CSS файлам - inline-стили в React
  const styles = {
    // Стили для основного контейнера страницы
    heroSection: {
      position: 'relative',          // Относительное позиционирование для дочерних элементов
      minHeight: '100vh',            // Минимальная высота - весь экран
      display: 'flex',               // Flexbox для центрирования содержимого
      alignItems: 'center',          // Вертикальное центрирование
      justifyContent: 'center',      // Горизонтальное центрирование
      background: 'linear-gradient(135deg, #00ced1 0%, #20b2aa 100%)', // Берюзовый градиентный фон
      overflow: 'hidden',            // Скрываем переполнение содержимого
      padding: '20px'                // Внутренние отступы
    },
    
    // Стили для анимированного фона
    animatedBackground: {
      position: 'absolute',  // Абсолютное позиционирование относительно heroSection
      top: 0,                // Прижимаем к верхнему краю
      left: 0,               // Прижимаем к левому краю
      width: '100%',         // Полная ширина родителя
      height: '100%',        // Полная высота родителя
      opacity: 0.3           // Полупрозрачность для фоновых элементов
    },
    
    // Контейнер для плавающих фигур
    floatingShapes: {
      position: 'relative',  // Относительное позиционирование
      width: '100%',         // Полная ширина
      height: '100%'         // Полная высота
    },
    
    // Базовые стили для всех фигур
    shape: {
      position: 'absolute',      // Абсолютное позиционирование
      borderRadius: '50%',       // Круглая форма
      background: 'linear-gradient(45deg, #00ced1, #afeeee)', // Градиентная заливка
      animation: 'float 6s ease-in-out infinite' // Анимация плавания
    },
    
    // Стили для первой фигуры
    shape1: {
      width: '200px',        // Ширина фигуры
      height: '200px',       // Высота фигуры
      top: '10%',           // Позиция сверху
      left: '10%',          // Позиция слева
      animationDelay: '0s'  // Задержка перед началом анимации
    },
    
    // Стили для второй фигуры
    shape2: {
      width: '150px',
      height: '150px',
      top: '60%',
      right: '10%',
      animationDelay: '2s',
      background: 'linear-gradient(45deg, #48d1cc, #e0ffff)' // Другой градиент
    },
    
    // Стили для третьей фигуры
    shape3: {
      width: '100px',
      height: '100px',
      bottom: '20%',
      left: '20%',
      animationDelay: '4s',
      background: 'linear-gradient(45deg, #40e0d0, #b0e0e6)' // Еще один градиент
    },
    
    // Обертка для основного контента
    contentWrapper: {
      position: 'relative',  // Относительное позиционирование
      zIndex: 2,            // z-index для поднятия над фоном
      width: '100%',        // Полная ширина
      maxWidth: '500px'     // Максимальная ширина контента
    },
    
    // Основная карточка с контентом
    greetingCard: {
      background: 'rgba(255, 255, 255, 0.95)',      // Полупрозрачный белый фон
      backdropFilter: 'blur(20px)',                 // Размытие фона за карточкой
      borderRadius: '24px',                         // Закругленные углы
      padding: '40px 30px',                         // Внутренние отступы
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2)', // Тени для объемности
      border: '1px solid rgba(255, 255, 255, 0.3)', // Полупрозрачная граница
      textAlign: 'center'                           // Выравнивание текста по центру
    },
    
    // Заголовок карточки
    cardHeader: {
      marginBottom: '30px'  // Отступ снизу
    },
    
    // Обертка для иконки
    iconWrapper: {
      width: '80px',                               // Ширина круга
      height: '80px',                              // Высота круга
      margin: '0 auto 20px',                       // Центрирование и отступ снизу
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)', // Берюзовый градиент
      borderRadius: '50%',                         // Круглая форма
      display: 'flex',                             // Flexbox для центрирования иконки
      alignItems: 'center',                        // Вертикальное центрирование
      justifyContent: 'center',                    // Горизонтальное центрирование
      boxShadow: '0 10px 20px rgba(0, 206, 209, 0.3)' // Тень для объемности
    },
    
    // Стили для иконки
    icon: {
      fontSize: '2rem'  // Размер шрифта для эмодзи
    },
    
    // Стили для заголовка
    headerText: {
      color: '#2d3748',                           // Темно-серый цвет
      fontSize: '1.8rem',                         // Размер шрифта
      fontWeight: '700',                          // Жирное начертание
      margin: 0,                                  // Убираем внешние отступы
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)', // Градиентный текст
      WebkitBackgroundClip: 'text',               // Обрезка фона по тексту (для Safari)
      WebkitTextFillColor: 'transparent',         // Прозрачный текст (для Safari)
      backgroundClip: 'text'                      // Обрезка фона по тексту
    },
    
    // Контейнер для отображения сообщения
    messageDisplay: {
      margin: '30px 0',     // Вертикальные отступы
      position: 'relative'  // Относительное позиционирование для псевдоэлементов
    },
    
    // Стили для облачка с сообщением
    messageBubble: {
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)', // Градиентный фон
      color: 'white',                           // Белый текст
      padding: '20px 30px',                     // Внутренние отступы
      borderRadius: '50px',                     // Сильно закругленные углы (пузырек)
      display: 'inline-block',                  // Блочно-строчное отображение
      boxShadow: '0 10px 20px rgba(0, 206, 209, 0.3)', // Тень
      position: 'relative',                     // Для позиционирования псевдоэлементов
      animation: 'pulse 2s ease-in-out infinite' // Пульсирующая анимация
    },
    
    // Стили для текста сообщения
    messageText: {
      fontSize: '1.2rem',       // Размер шрифта
      fontWeight: '600',        // Полужирное начертание
      letterSpacing: '0.5px'    // Межбуквенный интервал
    },
    
    // Индикатор "печатания" (анимированная полоска)
    typingIndicator: {
      width: '60px',                                           // Ширина полоски
      height: '4px',                                           // Высота полоски
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)', // Градиентный фон
      margin: '20px auto 0',                                   // Центрирование и отступ сверху
      borderRadius: '2px',                                     // Слегка закругленные углы
      animation: 'typing 1.5s ease-in-out infinite'            // Анимация печатания
    },
    
    // Контейнер для группы кнопок (расположены горизонтально)
    buttonGroup: {
      display: 'flex',           // Flexbox для горизонтального расположения
      flexDirection: 'row',      // Направление - строка (горизонтально)
      gap: '10px',               // Расстояние между кнопками
      margin: '30px 0',          // Вертикальные отступы
      justifyContent: 'center',  // Центрирование кнопок
      flexWrap: 'wrap'           // Перенос на новую строку при нехватке места
    },
    
    // Стили для основной кнопки
    primaryBtn: {
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)', // Градиентный фон
      color: 'white',                   // Белый текст
      boxShadow: '0 5px 15px rgba(0, 206, 209, 0.4)', // Тень
      border: 'none',                   // Без границы
      borderRadius: '12px',             // Закругленные углы
      padding: '12px 20px',             // Внутренние отступы
      cursor: 'pointer',                // Курсор-указатель при наведении
      transition: 'all 0.3s ease'       // Плавные переходы при изменениях
    },
    
    
    // Стили для контурной кнопки
    outlineBtn: {
      background: 'transparent',    // Прозрачный фон
      color: '#00ced1',             // Берюзовый текст
      border: '2px solid #00ced1',  // Берюзовая граница
      borderRadius: '12px',
      padding: '12px 20px',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    
    // Контейнер для содержимого кнопки
    btnContent: {
      display: 'flex',              // Flexbox для иконки и текста
      alignItems: 'center',         // Выравнивание по центру
      justifyContent: 'center',     // Центрирование
      gap: '8px'                    // Расстояние между иконкой и текстом
    },
    
    // Сетка для блока с преимуществами
    featureGrid: {
      display: 'grid',                      // CSS Grid для расположения
      gridTemplateColumns: 'repeat(3, 1fr)', // 3 колонки равной ширины
      gap: '20px',                          // Расстояние между элементами
      marginTop: '30px',                    // Отступ сверху
      paddingTop: '30px',                   // Внутренний отступ сверху
      borderTop: '1px solid rgba(0, 0, 0, 0.1)' // Разделительная линия
    },
    
    // Стили для элемента преимущества
    featureItem: {
      textAlign: 'center'  // Выравнивание текста по центру
    },
    
    // Стили для иконки преимущества
    featureIcon: {
      fontSize: '1.5rem',  // Размер иконки
      marginBottom: '10px' // Отступ снизу
    },
    
    // Стили для заголовка преимущества
    featureTitle: {
      color: '#2d3748',    // Темно-серый цвет
      margin: '0 0 5px 0', // Отступы
      fontSize: '0.9rem',  // Размер шрифта
      fontWeight: '600'    // Полужирное начертание
    },
    
    // Стили для текста преимущества
    featureText: {
      color: '#718096',    // Серый цвет
      margin: 0,           // Убираем отступы
      fontSize: '0.8rem'   // Меньший размер шрифта
    }
  };

  // Возвращаем JSX разметку компонента
  return (
    // Компонент Layout для общей структуры страницы
    <Layout>
      {/* Компонент Container для ограничения ширины контента */}
      <Container>
        {/* Основной контейнер страницы с берюзовым градиентом */}
        <div style={styles.heroSection}>
          
          {/* Анимированный фон с плавающими фигурами */}
          <div style={styles.animatedBackground}>
            <div style={styles.floatingShapes}>
              {/* Три плавающие фигуры с разными позициями и анимациями */}
              <div style={{...styles.shape, ...styles.shape1}}></div>
              <div style={{...styles.shape, ...styles.shape2}}></div>
              <div style={{...styles.shape, ...styles.shape3}}></div>
            </div>
          </div>
          
          {/* Основной контент поверх фона */}
          <div style={styles.contentWrapper}>
            {/* Карточка с приветствием */}
            <div style={styles.greetingCard}>
              
              {/* Заголовок карточки с иконкой */}
              <div style={styles.cardHeader}>
                <div style={styles.iconWrapper}>
                  <span style={styles.icon}>👋</span>
                </div>
                <h2 style={styles.headerText}>Welcome to React App</h2>
              </div>
              
              {/* Блок с отображением сообщения */}
              <div style={styles.messageDisplay}>
                {/* Пузырек с текущим сообщением из состояния */}
                <div style={styles.messageBubble}>
                  <span style={styles.messageText}>{message}</span>
                </div>
                {/* Анимированный индикатор "печатания" */}
                <div style={styles.typingIndicator}></div>
              </div>

              {/* Группа кнопок с горизонтальным расположением */}
              <div style={styles.buttonGroup}>
                {/* Основная кнопка - показывает сообщение в alert */}
                <Button 
                  onClick={() => alert(message)}  // При клике показывает текущее сообщение
                  style={styles.primaryBtn}       // Применяем стили основной кнопки
                >
                  <span style={styles.btnContent}>
                    <span>✨</span>               {/* Иконка кнопки */}
                    Click me                      {/* Текст кнопки */}
                  </span>
                </Button>
                
                {/* Кнопка для изменения сообщения */}
                <Button 
                  onClick={() => setMessage('Have a great day! ⭐️')}  // Обновляет состояние message
                  style={styles.secondaryBtn}     // Стили дополнительной кнопки
                >
                  Change Message
                </Button>
                
                {/* Кнопка сброса сообщения к исходному */}
                <Button 
                  onClick={() => setMessage('Hello World!')}  // Возвращает начальное значение
                  style={styles.outlineBtn}       // Стили контурной кнопки
                >
                  Reset
                </Button>
              </div>

              {/* Сетка с преимуществами приложения */}
              <div style={styles.featureGrid}>
                {/* Первое преимущество */}
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>⚡</div>
                  <h4 style={styles.featureTitle}>Fast</h4>
                  <p style={styles.featureText}>Lightning fast performance</p>
                </div>
                
                {/* Второе преимущество */}
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>🎨</div>
                  <h4 style={styles.featureTitle}>Beautiful</h4>
                  <p style={styles.featureText}>Modern design system</p>
                </div>
                
                {/* Третье преимущество */}
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>🔧</div>
                  <h4 style={styles.featureTitle}>Customizable</h4>
                  <p style={styles.featureText}>Easy to customize</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Layout>
  );
}

// Экспортируем компонент для использования в других файлах
export default App;
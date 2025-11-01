// Импортируем необходимые модули из React
import React, { useState } from 'react';

// Импортируем компоненты из папки components
import Layout from './components/Layout';
import Container from './components/Container';
import Button from './components/Button.jsx';
import Navigation from './components/Navigation.jsx';
import Header from './components/Header';
import Footer from './components/Footer';
import Menu from './components/Menu';
import Content from './components/Content';

// Основной компонент приложения
function App() {
  // Используем хук useState для создания состояния message с начальным значением 'Hello World!'
  const [view, setView] = useState('labs');
  
  const [currentLab, setCurrentLab] = useState(1);

  //  массив labs с описаниями
  const labs = [
    { 
      id: 1, 
      title: "Лабораторная работа 1", 
      content: "Разработка интерактивного приложения с формами и состоянием" 
    },
    { 
      id: 2, 
      title: "Лабораторная работа 2", 
      content: "Создание базового React-приложения с компонентами и навигацией" 
    },
    { 
      id: 3, 
      title: "Лабораторная работа 3", 
      content: "Базовое React-приложение с дополнительными компонентами" 
    },
  ];
  //Компоненты для разных страниц
  const renderView=() =>{
    if (view === 'labs') {
      return (
        <div style={mainContainerStyle}>
          <Menu labs={labs} currentLab={currentLab} onLabSelect={setCurrentLab} />
          <Content lab={labs.find(lab => lab.id === currentLab)} />
        </div>
      );
    }
    //Страницы
    switch (view) {
      case 'home':
        return (
          <div style={pageStyle}>
            <h2>Home</h2>
            <p>Это раздел Home</p>
          </div>
        );
      case 'about':
        return (
          <div style={pageStyle}>
            <h2>About</h2>
            <p>Здесь находится информация о нас</p>
          </div>
        );
      case 'contact':
        return(
          <div style={pageStyle}>
            <h2>Contact</h2>
            <p>Контактная информация и способы связи</p>
          </div>
        );
        default:
          return null;
    }

  };
  //Стили для страниц
  const pageStyle={
    padding: '2rem',
    backgroundColor: 'white',
    flex:1
  }

  //Стили для основного контейнера приложения
  const appStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif'
  };

  //Стили для контейнера основного содержимого - ВЕРНУЛ КАК БЫЛО
  const mainContainerStyle = {
    display: 'flex',
    flex: 1
  };

  // Объект styles содержит все CSS-стили в формате JavaScript объектов
  const styles = {
    // Стили для основного контейнера страницы - ВЕРНУЛ КАК БЫЛО
    heroSection: {
      position: 'relative',
      minHeight: '300px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #00ced1 0%, #20b2aa 100%)',
      overflow: 'hidden',
      padding: '20px'
    },
    
    // Стили для анимированного фона - ВЕРНУЛ КАК БЫЛО
    animatedBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      opacity: 0.3
    },
    
    // Контейнер для плавающих фигур
    floatingShapes: {
      position: 'relative',
      width: '100%',
      height: '100%'
    },
    
    // Базовые стили для всех фигур
    shape: {
      position: 'absolute',
      borderRadius: '50%',
      background: 'linear-gradient(45deg, #00ced1, #afeeee)',
      animation: 'float 6s ease-in-out infinite'
    },
    
    // Стили для первой фигуры
    shape1: {
      width: '200px',
      height: '200px',
      top: '10%',
      left: '10%',
      animationDelay: '0s'
    },
    
    // Стили для второй фигуры
    shape2: {
      width: '150px',
      height: '150px',
      top: '60%',
      right: '10%',
      animationDelay: '2s',
      background: 'linear-gradient(45deg, #48d1cc, #e0ffff)'
    },
    
    // Стили для третьей фигуры
    shape3: {
      width: '100px',
      height: '100px',
      bottom: '20%',
      left: '20%',
      animationDelay: '4s',
      background: 'linear-gradient(45deg, #40e0d0, #b0e0e6)'
    },
    
    // Обертка для основного контента
    contentWrapper: {
      position: 'relative',
      zIndex: 2,
      width: '100%',
      maxWidth: '500px'
    },
    
    // Основная карточка с контентом
    greetingCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      padding: '40px 30px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      textAlign: 'center'
    },
    
    // Заголовок карточки
    cardHeader: {
      marginBottom: '30px'
    },
    
    // Обертка для иконки
    iconWrapper: {
      width: '80px',
      height: '80px',
      margin: '0 auto 20px',
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 10px 20px rgba(0, 206, 209, 0.3)'
    },
    
    // Стили для иконки
    icon: {
      fontSize: '2rem'
    },
    
    // Стили для заголовка
    headerText: {
      color: '#2d3748',
      fontSize: '1.8rem',
      fontWeight: '700pm',
      margin: 0,
      background: 'linear-gradient(135deg, #00ced1, #20b2aa)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    }
  };

  // Возвращаем JSX разметку компонента
  return (
    <div style={appStyle}>
      <Header />
      <Navigation activeView={view} onViewChange={setView} />
      <Layout>
        <Container>
          {/*Показываем герой-баннер Только на главной */}
          {view === 'home' && (
            <div style={styles.heroSection}>
              <div style={styles.animatedBackground}>
                <div style={styles.floatingShapes}>
                  <div style={{...styles.shape, ...styles.shape1}}></div>
                  <div style={{...styles.shape, ...styles.shape2}}></div>
                  <div style={{...styles.shape, ...styles.shape3}}></div>
                  </div>
                  </div>
                  <div style={styles.contentWrapper}>
                    <div style={styles.greetingCard}>
                      <div style={styles.cardHeader}>
                        <div style={styles.iconWrapper}>
                          <span style={styles.icon}>👋</span>
                          </div>
                          <h2 style={styles.headerText}>Лабораторные работы по React</h2>
                          </div>
                          </div>
                          </div>
                          </div>
          )}
          {/* Основной контент - отдельно */}
          {renderView()}
          </Container>
          </Layout>
          <Footer />
          </div>
  );
}

export default App;
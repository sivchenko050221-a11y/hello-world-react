import React from 'react';

// Импортируем компонент Navigation из файла Navigation.js
// Предположительно, это компонент навигационного меню
import Navigation from './Navigation';


const Layout = ({ children }) => {
  // Возвращаем JSX разметку layout'а
  return (
    // Корневой div, который служит оберткой для всей структуры страницы
    <div>
      <Navigation />
      <main>
        {children}
      </main>
    </div>
  );
};

// Экспортируем компонент для использования в других файлах
// Например, в App.js можно будет импортировать: import Layout from './components/Layout'
export default Layout;


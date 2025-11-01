import React from 'react';

const Navigation = ({ activeView, onViewChange }) => {
  return (
    <nav role="navigation" style={{ padding: '10px', backgroundColor: '#eee' }}>
      <a
        href="#home"
        style={{
          marginRight: '15px',
          cursor: 'pointer',
          //динамически задаём стиль текста
          fontWeight: activeView === 'home' ? 'bold' : 'normal',
          textDecoration: 'none',
          color: '#000'
        }}
        //событие клик
        onClick={(e) => {
          e.preventDefault();
          onViewChange('home');
        }}
      >
        Home
      </a>

      <a
        href="#labs"
        style={{
          marginRight: '15px',
          cursor: 'pointer',
          fontWeight: activeView === 'labs' ? 'bold' : 'normal',
          textDecoration: 'none',
          color: '#000'
        }}
        onClick={(e) => {
          e.preventDefault();
          onViewChange('labs');
        }}
      >
        Лаборатории
      </a>

      <a
        href="#about"
        style={{
          marginRight: '15px',
          cursor: 'pointer',
          fontWeight: activeView === 'about' ? 'bold' : 'normal',
          textDecoration: 'none',
          color: '#000'
        }}
        onClick={(e) => {
          e.preventDefault();
          onViewChange('about');
        }}
      >
        About
      </a>

      <a
        href="#contact"
        style={{
          cursor: 'pointer',
          fontWeight: activeView === 'contact' ? 'bold' : 'normal',
          textDecoration: 'none',
          color: '#000'
        }}
        onClick={(e) => {
          e.preventDefault();
          onViewChange('contact');
        }}
      >
        Contact
      </a>
    </nav>
  );
};

export default Navigation;


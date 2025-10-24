
import React, { useState } from 'react';

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('Home');

  const handleClick = (section, e) => {
    e.preventDefault(); // Отменяем стандартное поведение ссылки
    setActiveSection(section); // Сохраняем выбранный раздел
  };

  return (
    <div>
      <nav
        style={{
          padding: '10px',
          backgroundColor: '#eee',
        }}
      >
        <a
          href="#home"
          style={{ marginRight: 15, cursor: 'pointer', fontWeight: activeSection === 'Home' ? 'bold' : 'normal' }}
          onClick={(e) => handleClick('Home', e)}
        >
          Home
        </a>
        <a
          href="#about"
          style={{ marginRight: 15, cursor: 'pointer', fontWeight: activeSection === 'About' ? 'bold' : 'normal' }}
          onClick={(e) => handleClick('About', e)}
        >
          About
        </a>
        <a
          href="#contact"
          style={{ cursor: 'pointer', fontWeight: activeSection === 'Contact' ? 'bold' : 'normal' }}
          onClick={(e) => handleClick('Contact', e)}
        >
          Contact
        </a>
      </nav>

      {/* Отображаем информация на основе выбранного раздела */}
      <div style={{ marginTop: 20, padding: 10, border: '1px solid #ccc' }}>
        <h2>{activeSection}</h2>
        <p>
          {activeSection === 'Home' && 'Это раздел Home с приветственным текстом.'}
          {activeSection === 'About' && 'Здесь находится информация о нас.'}
          {activeSection === 'Contact' && 'Контактная информация и способы связи.'}
        </p>
      </div>
    </div>
  );
};

export default Navigation;

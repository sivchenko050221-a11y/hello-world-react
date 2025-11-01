import React from 'react';

const Menu = ({ labs, currentLab, onLabSelect }) => {
  const menuStyle = {
    width: '250px',
    backgroundColor: '#ecf0f1',
    padding: '1rem',
    borderRight: '2px solid #bdc3c7'
  };

  const titleStyle = {
    color: '#2c3e50',
    marginTop: 0
  };

  // Исправлено: добавлено определение listStyle
  const listStyle = {
    listStyle: 'none',
    padding: 0
  };

  const itemStyle = {
    padding: '0.8rem 1rem',
    margin: '0.5rem 0',
    backgroundColor: 'white',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    borderLeft: '4px solid transparent'
  };

  // Исправлено: добавлено определение activeItemStyle
  const activeItemStyle = {
    ...itemStyle,
    backgroundColor: '#2980b9',
    color: 'white',
    borderLeftColor: '#e74c3c',
    fontWeight: 'bold'
  };

  return (
    <nav style={menuStyle}>
      <h2 style={titleStyle}>Лабораторные работы</h2>
      
      <ul style={listStyle}>
        {labs.map(lab => (
          <li 
            key={lab.id}
            style={lab.id === currentLab ? activeItemStyle : itemStyle}
            onClick={() => onLabSelect(lab.id)}
          >
            {lab.title}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
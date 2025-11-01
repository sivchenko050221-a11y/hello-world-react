import React from 'react';

const Header = () => {
    // Стили для шапки сайта
    const headerStyle = {
        backgroundColor: '#2c3e50',
        color: 'white',  // Белый текст
        padding: '1rem 2rem',  // Внутренние отступы: 1rem сверху-снизу, 2rem слева-справа
        textAlign: 'center'  // Выравнивание текста по центру
    };

    // Стили для заголовка
    const titleStyle = {
        margin: '0 0 0.5rem 0', // Отступы: 0 сверху, 0 справа, 0.5rem снизу, 0 слева
        fontSize: '1.5rem'  // Размер шрифта
    };

    return (
        // Элемент header - семантический тег для шапки сайта
        <header style={headerStyle}>
            {/* Главный заголовок */}
            <h1 style={titleStyle}>Лабораторные работы</h1>
        </header>
    );
};

export default Header;
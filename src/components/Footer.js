import React from 'react';

const Footer =() => {
    //Стили для подвала сайта
    const footerStyle={
        backgroundColor: '#34495e',
        color: 'white',
        textAlign: 'center',  //текст по центру
        padding: '1rem', //Внутренние отступы
        marginTop: 'auto'  //Автоматический отступ сверху - прижимает футер к низу
    };

    return (
        //Элемент footer - семантический тег для подвала сайта
        <footer style={footerStyle}>
        <p>&copy; 2024 Лабораторные работы. Все права защищены.</p>
        </footer>
    );
};
export default Footer;
import React from 'react';

const Content = ({ lab }) => {
  const contentStyle = {
    flex: 1,
    padding: '2rem',
    backgroundColor: 'white'
  };

  const titleStyle = {
    color: '#2c3e50',
    borderBottom: '2px solid #3498db',
    paddingBottom: '0.5rem'
  };

  const bodyStyle = {
    marginTop: '1.5rem',
    lineHeight: '1.6'
  };

  const labContentStyle = {
    backgroundColor: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '8px',
    marginTop: '1rem',
    borderLeft: '4px solid #3498db'
  };

  if (!lab) {
    return <div style={contentStyle}>Выберите лабораторную работу</div>;
  }

  return (
    <main style={contentStyle}>
      <h2 style={titleStyle}>{lab.title}</h2>
      <div style={bodyStyle}>
        
        
        {/* */}
        <div style={labContentStyle}>
          {lab.id === 1 && (
            <>
              <h3 style={{color: '#2c3e50', marginTop: 0}}>Задания лабораторной работы 1:</h3>
              <ul>
                <li>Уведомление о полной загрузке страницы</li>
                <li>Кнопка-счетчик (+1) с выводом значения</li>
                <li>Кнопка-счетчик (-1) через event listener</li>
                <li>Форма аутентификации пользователя</li>
                <li>Скрипт очистки данных формы</li>
                <li>Отправка формы с валидацией (login: "admin", pass: "admin")</li>
                <li>Сохранение данных в localStorage</li>
                <li>Автоподстановка данных из localStorage</li>
              </ul>
              
              <h3 style={{color: '#2c3e50'}}>Результат:</h3>
              <p>Функциональное React-приложение с интерактивными элементами</p>
            </>
          )}
          
          {lab.id === 2 && (
            <>
              <h3 style={{color: '#2c3e50', marginTop: 0}}>Требуемые условия :</h3>
              <ul>
                <li>Создать "Hello World" приложение на основе React</li>
                <li>Для создания можно использовать create-react-app или vite</li>
                <li>Реализовать компонент кнопку, контейнер и использовать их на странице</li>
                <li>Реализовать шаблон страницы и разместить на нем компоненты навигации</li>
                <li>Разместить проект в репозиторий в github</li>
                <li>Прикрепить текстовый файл с ссылкой на проект</li>
              </ul>
              
              <h3 style={{color: '#2c3e50'}}>Результат:</h3>
              <p>Базовое React-приложение с компонентами и навигацией, размещенное в GitHub</p>
            </>
          )}
          {lab.id === 3 && (
            <>
              <h3 style={{color: '#2c3e50', marginTop: 0}}>Требуемые условия:</h3>
              <ul>
                <li>Реализовать компоненты Header, Footer, Menu и Content</li>
                <li>В меню вывести список лабораторных работ</li>
                <li>В Content  вывести содержимое лабораторной работы</li>
                <li>Разместить проект в репозиторий в github</li>
              </ul>
              
              <h3 style={{color: '#2c3e50'}}>Результат:</h3>
              <p>Продолжение задания:добавление Header, Footer, Menu и Content</p>
            </>
          )}
        </div>
        {/* КОНЕЦ ВСТАВКИ */}
      </div>
    </main>
  );
};

export default Content;
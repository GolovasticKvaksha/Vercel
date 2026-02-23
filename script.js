javascript
// Функция для добавления поста
function addPost() {
    // Берём ник и текст
    const nameInput = document.getElementById('nameInput');
    const postInput = document.getElementById('postInput');
    
    const authorName = nameInput.value.trim() || 'Аноним'; // Если ник пустой, пишем "Аноним"
    const postText = postInput.value.trim();
    
    // Проверяем, что пост не пустой
    if (postText === '') {
        alert('Напиши что-нибудь!');
        return;
    }
    
    // Создаём новый элемент поста
    const postElement = document.createElement('div');
    postElement.className = 'post';
    
    // Добавляем внутрь ник, текст и дату
    const currentDate = new Date();
    const dateString = currentDate.toLocaleString('ru-RU');
    
    postElement.innerHTML = `
        <div style="font-weight: bold; color: #00fff9; margin-bottom: 5px;">${authorName}</div>
        <p style="margin: 0 0 10px 0;">${postText}</p>
        <div class="post-date">${dateString}</div>
    `;
    
    // Добавляем пост в ленту
    const newsFeed = document.getElementById('newsFeed');
    newsFeed.insertBefore(postElement, newsFeed.firstChild);
    
    // Очищаем поля
    postInput.value = '';
    // nameInput оставляем заполненным, чтобы не вводить каждый раз
}

// Убираем обработчик Enter (удаляем весь старый)
// Теперь публикация только по кнопке

// Приветственный пост при загрузке страницы
window.onload = function() {
    // Небольшая задержка для красоты
    setTimeout(() => {
        const welcomePost = document.createElement('div');
        welcomePost.className = 'post';
        welcomePost.innerHTML = `
            <p>✨ Добро пожаловать! Это первый пост в твоей соцсети. Пиши что хочешь!</p>
            <div class="post-date">Только что</div>
        `;
        document.getElementById('newsFeed').appendChild(welcomePost);
    }, 500);
};
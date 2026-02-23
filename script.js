javascript
// Функция для добавления поста
function addPost() {
    // Берём текст из текстового поля
    const postInput = document.getElementById('postInput');
    const postText = postInput.value.trim();
    
    // Проверяем, что пост не пустой
    if (postText === '') {
        alert('Напиши что-нибудь!');
        return;
    }
    
    // Создаём новый элемент поста
    const postElement = document.createElement('div');
    postElement.className = 'post';
    
    // Добавляем внутрь текст и дату
    const currentDate = new Date();
    const dateString = currentDate.toLocaleString('ru-RU');
    
    postElement.innerHTML = `
        <p>${postText}</p>
        <div class="post-date">${dateString}</div>
    `;
    
    // Добавляем пост в ленту новостей
    const newsFeed = document.getElementById('newsFeed');
    newsFeed.insertBefore(postElement, newsFeed.firstChild);
    
    // Очищаем поле ввода
    postInput.value = '';
}

// Добавляем возможность публиковать посты по нажатию Enter
document.getElementById('postInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); // Чтобы не было перевода строки
        addPost();
    }
});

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
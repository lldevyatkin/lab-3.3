// Получаем элементы страницы
let itemInput = document.querySelector('#itemInput');
let addBtn = document.querySelector('#addBtn');
let itemList = document.querySelector('#itemList');
let counter = document.querySelector('#counter');
let clearAllBtn = document.querySelector('#clearAllBtn');

// Функция обновления счётчика товаров
function updateCounter() {
    let items = document.querySelectorAll('.item');
    counter.textContent = `Всего товаров: ${items.length}`;
}

// Функция добавления товара
function addItem() {
    // Получаем и очищаем введённый текст
    let itemText = itemInput.value.trim();

    // Проверяем, не пустое ли поле
    if (itemText === '') {
        alert('Введите название товара!');
        return;
    }

    // Создаём новый элемент списка
    let item = document.createElement('li');
    item.className = 'item';

    // Заполняем содержимое элемента
    item.innerHTML = `
    <span class="item-text">${itemText}</span>
    <div class="item-buttons">
      <button class="done-btn">Купил</button>
      <button class="delete-btn">Удалить</button>
    </div>
  `;

    // Добавляем элемент в список
    itemList.appendChild(item);

    // Очищаем поле ввода
    itemInput.value = '';

    // Возвращаем фокус в поле ввода
    itemInput.focus();

    // Обновляем счётчик
    updateCounter();
}

// Обработчик кнопки "Добавить"
addBtn.addEventListener('click', function () {
    addItem();
});

// Делегирование событий для списка
itemList.addEventListener('click', function (event) {
    // Удаление товара
    if (event.target.classList.contains('delete-btn')) {
        let item = event.target.closest('.item');
        item.remove();
        updateCounter();
    }

    // Отметка "Купил"
    if (event.target.classList.contains('done-btn')) {
        let item = event.target.closest('.item');
        item.classList.toggle('completed');
    }
});

// Очистка всего списка
clearAllBtn.addEventListener('click', function () {
    let confirmed = confirm('Вы уверены, что хотите очистить весь список?');

    if (!confirmed) {
        return;
    }

    itemList.innerHTML = '';
    updateCounter();
});

// Добавление товара по Enter
itemInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        addBtn.click();
    }
});
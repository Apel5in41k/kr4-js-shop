# Контрольная работа №4 — JavaScript-магазин

Тема: JavaScript, интерактивность, DOM, события, формы и валидация. Проект создан на основе КР №3 `kr3-responsive-shop`.

## Структура

- HTML-страницы: `index.html`, `catalog.html`, `product.html`, `cart.html`, `order.html`, `contacts.html`.
- Стили: `css/style.css`, `css/responsive.css`.
- JavaScript: `js/data.js`, `catalog.js`, `cart.js`, `modal.js`, `validation.js`, `main.js`.
- Изображения находятся в `images`.

## JavaScript-файлы

- `data.js` — массив из восьми товаров с одинаковой структурой.
- `catalog.js` — генерация карточек, поиск, фильтрация, сортировка, счётчик и пустое состояние.
- `modal.js` — открытие и закрытие окна с информацией о товаре.
- `validation.js` — проверка имени, e-mail и телефона.
- `cart.js` — вывод корзины, изменение количества, удаление товаров и расчёт суммы.
- `main.js` — работа с `localStorage`, добавление товаров, счётчик корзины и товары на главной странице.

Карточки создаются с помощью `createElement`, `classList` и `append`. Данные выводятся через `textContent`, без небезопасного `innerHTML`. События подключены через `addEventListener`.

## Корзина

- Кнопка «Добавить в корзину» находится в каталоге и на главной странице.
- Повторное добавление увеличивает количество товара.
- Товары сохраняются в `localStorage`.
- На странице корзины можно менять количество и удалять позиции.
- Итоговая стоимость рассчитывается методом `reduce`.

## Запуск

Откройте `index.html` через расширение Live Server в VS Code.

GitHub Pages: https://ashurvel-rgb.github.io/kr4-js-shop/

Автор: Велиханов Ашурбег Мадрудинович, группа ЭФБО-17-25.

## Ссылки

- Репозиторий: https://github.com/Apel5in41k/kr4-js-shop
- GitHub Pages: https://apel5in41k.github.io/kr4-js-shop/


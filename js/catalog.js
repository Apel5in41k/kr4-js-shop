import { products, searchProducts, filterProducts, sortProducts } from './data.js';

const list = document.querySelector('#catalog-list');
const searchInput = document.querySelector('#search-input');
const categorySelect = document.querySelector('#category-select');
const sortSelect = document.querySelector('#sort-select');
const summary = document.querySelector('#catalog-summary');

function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
}

function createCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card';
  const title = document.createElement('h2');
  title.className = 'product-card__title';
  title.textContent = product.title;
  const price = document.createElement('p');
  price.textContent = formatPrice(product.price);
  const status = document.createElement('p');
  status.textContent = product.isAvailable ? 'В наличии' : 'Нет в наличии';
  const button = document.createElement('button');
  button.className = 'button';
  button.type = 'button';
  button.dataset.productId = String(product.id);
  button.disabled = !product.isAvailable;
  button.textContent = 'Добавить в корзину';
  article.append(title, price, status, button);
  return article;
}

function renderCatalog() {
  let visible = searchProducts(products, searchInput.value);
  visible = filterProducts(visible, categorySelect.value);
  visible = sortProducts(visible, sortSelect.value);
  list.replaceChildren(...visible.map(createCard));
  summary.textContent = visible.length ? `Найдено товаров: ${visible.length}` : 'Товары не найдены.';
}

[searchInput, categorySelect, sortSelect].forEach((control) => control.addEventListener('input', renderCatalog));
list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-product-id]');
  if (!button) return;
  const count = Number(localStorage.getItem('cartCount') || 0) + 1;
  localStorage.setItem('cartCount', String(count));
  summary.textContent = `Товар добавлен. В корзине: ${count}`;
});
renderCatalog();

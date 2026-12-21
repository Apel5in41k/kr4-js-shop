export const products = [
  { id: 1, title: 'Городская куртка', category: 'Одежда', price: 8990, isAvailable: true },
  { id: 2, title: 'Серый спортивный комплект', category: 'Одежда', price: 7490, isAvailable: true },
  { id: 3, title: 'Чёрный утеплённый комплект', category: 'Одежда', price: 9290, isAvailable: true },
  { id: 4, title: 'Повседневный бомбер', category: 'Одежда', price: 6790, isAvailable: true },
  { id: 5, title: 'Бордовая куртка', category: 'Одежда', price: 8490, isAvailable: false },
  { id: 6, title: 'Тёмно-синее худи', category: 'Одежда', price: 4990, isAvailable: true },
  { id: 7, title: 'Синяя ветровка', category: 'Одежда', price: 7290, isAvailable: true },
  { id: 8, title: 'Утеплённая синяя куртка', category: 'Одежда', price: 8190, isAvailable: true },
];

export function searchProducts(items, query) {
  const normalized = query.trim().toLowerCase();
  return items.filter((product) => product.title.toLowerCase().includes(normalized));
}

export function filterProducts(items, category) {
  return category === 'all' ? items : items.filter((product) => product.category === category);
}

export function sortProducts(items, sort) {
  const copy = [...items];
  if (sort === 'price-asc') copy.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') copy.sort((a, b) => b.price - a.price);
  if (sort === 'title') copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return copy;
}

export function getAveragePrice(items) {
  return items.length ? items.reduce((sum, product) => sum + product.price, 0) / items.length : 0;
}

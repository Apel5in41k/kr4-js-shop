const CART_STORAGE_KEY = "kr4-cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const cart = getCart();
  const cartItem = cart.find((item) => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  showCartMessage("Товар добавлен в корзину.");
}

function updateCartCount() {
  const productsCount = getCart().reduce(
    (total, item) => total + item.quantity,
    0,
  );

  document.querySelectorAll("[data-cart-count]").forEach((element) => {
    element.textContent = productsCount;
  });
}

function showCartMessage(message) {
  const notification = document.querySelector("#cart-notification");
  if (!notification) return;

  notification.textContent = message;
  notification.hidden = false;
  window.setTimeout(() => {
    notification.hidden = true;
  }, 2000);
}

function createHomeProductCard(product) {
  const article = document.createElement("article");
  article.classList.add("product-card");

  const image = document.createElement("img");
  image.classList.add("product-card__image");
  image.src = product.image;
  image.alt = product.title;

  const title = document.createElement("h3");
  title.classList.add("product-card__title");
  title.textContent = product.title;

  const price = document.createElement("p");
  price.classList.add("product-card__price");
  price.textContent = `${product.price.toLocaleString("ru-RU")} руб.`;

  const button = document.createElement("button");
  button.classList.add("button");
  button.type = "button";
  button.textContent = "Добавить в корзину";
  button.addEventListener("click", () => addToCart(product.id));

  article.append(image, title, price, button);
  return article;
}

function renderPopularProducts() {
  const container = document.querySelector("#popular-products");
  if (!container || typeof products === "undefined") return;

  products
    .filter((product) => product.isAvailable)
    .slice(0, 3)
    .forEach((product) => container.append(createHomeProductCard(product)));
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

updateCartCount();
renderPopularProducts();

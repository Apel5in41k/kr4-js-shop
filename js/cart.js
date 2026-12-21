const cartItemsContainer = document.querySelector("#cart-items");
const cartEmptyMessage = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const cartTotal = document.querySelector("#cart-total");
const clearCartButton = document.querySelector("#clear-cart");

function changeQuantity(productId, change) {
  const updatedCart = getCart()
    .map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity + change }
        : item,
    )
    .filter((item) => item.quantity > 0);

  saveCart(updatedCart);
  renderCart();
}

function removeFromCart(productId) {
  const updatedCart = getCart().filter((item) => item.id !== productId);
  saveCart(updatedCart);
  renderCart();
}

function createCartItem(cartItem, product) {
  const article = document.createElement("article");
  article.classList.add("cart-item");

  const image = document.createElement("img");
  image.classList.add("cart-item__image");
  image.src = product.image;
  image.alt = product.title;

  const information = document.createElement("div");
  const title = document.createElement("h2");
  title.classList.add("cart-item__title");
  title.textContent = product.title;

  const price = document.createElement("p");
  price.textContent = `${product.price.toLocaleString("ru-RU")} руб. × ${cartItem.quantity}`;
  information.append(title, price);

  const controls = document.createElement("div");
  controls.classList.add("cart-item__controls");

  const decreaseButton = document.createElement("button");
  decreaseButton.classList.add("quantity-button");
  decreaseButton.type = "button";
  decreaseButton.textContent = "−";
  decreaseButton.addEventListener("click", () =>
    changeQuantity(product.id, -1),
  );

  const quantity = document.createElement("span");
  quantity.textContent = cartItem.quantity;

  const increaseButton = document.createElement("button");
  increaseButton.classList.add("quantity-button");
  increaseButton.type = "button";
  increaseButton.textContent = "+";
  increaseButton.addEventListener("click", () => changeQuantity(product.id, 1));

  const removeButton = document.createElement("button");
  removeButton.classList.add("remove-button");
  removeButton.type = "button";
  removeButton.textContent = "Удалить";
  removeButton.addEventListener("click", () => removeFromCart(product.id));

  controls.append(decreaseButton, quantity, increaseButton, removeButton);
  article.append(image, information, controls);
  return article;
}

function renderCart() {
  const cart = getCart();
  cartItemsContainer.replaceChildren();

  const validItems = cart
    .map((cartItem) => ({
      cartItem,
      product: products.find((product) => product.id === cartItem.id),
    }))
    .filter((item) => item.product);

  validItems.forEach(({ cartItem, product }) => {
    cartItemsContainer.append(createCartItem(cartItem, product));
  });

  const isEmpty = validItems.length === 0;
  cartEmptyMessage.hidden = !isEmpty;
  cartSummary.hidden = isEmpty;

  const total = validItems.reduce(
    (sum, { cartItem, product }) => sum + product.price * cartItem.quantity,
    0,
  );
  cartTotal.textContent = `${total.toLocaleString("ru-RU")} руб.`;
}

clearCartButton.addEventListener("click", () => {
  saveCart([]);
  renderCart();
});

renderCart();

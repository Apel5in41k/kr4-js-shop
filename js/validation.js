const form = document.querySelector('#order-form');
if (form) {
  const message = form.querySelector('.form-message');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const phone = form.elements.phone.value.trim();
    const errors = [];
    if (name.length < 2) errors.push('Введите имя не короче двух символов.');
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.push('Введите корректный e-mail.');
    if (phone.replace(/\D/g, '').length < 7) errors.push('Введите корректный телефон.');
    message.classList.toggle('form-message--error', errors.length > 0);
    message.textContent = errors.length ? errors.join(' ') : 'Заявка успешно отправлена.';
    if (!errors.length) form.reset();
  });
}

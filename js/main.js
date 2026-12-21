const dialog = document.querySelector('#order-dialog');
if (dialog) {
  const form = dialog.querySelector('#order-form');
  const message = dialog.querySelector('.form-message');
  document.querySelectorAll('.order-button').forEach((button) => {
    button.addEventListener('click', () => {
      form.elements.product.value = button.dataset.product;
      message.textContent = '';
      dialog.showModal();
    });
  });
  dialog.querySelector('.modal__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    message.textContent = 'Заявка отправлена. Мы свяжемся с вами.';
    form.reset();
  });
}

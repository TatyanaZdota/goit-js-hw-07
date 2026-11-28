const formEl = document.querySelector('.login-form');

formEl.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const email = formData.get('email'.trim());
  const password = formData.get('password'.trim());
  if (!email && !password) {
    alert('All form fields must be filled in');
    return;
  }
  console.log({ email, password });
  formEl.reset();
});

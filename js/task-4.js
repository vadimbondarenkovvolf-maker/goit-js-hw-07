/*
Виконай завдання 4: форма логіна
Додай обробку відправлення form.login-form, перевір обидва поля та збери їхні значення в об’єкт.
Знайди форму та додай слухача події submit.
На початку колбека зупини стандартне перезавантаження сторінки.
Отримай значення email і password та очисти обидва методом trim().
Якщо хоча б одне значення порожнє, покажи alert з текстом "All form fields must be filled in" і припини виконання обробника.
Якщо обидва поля заповнені, створи об’єкт з властивостями email і password.
Виведи об’єкт у консоль, а потім очисти форму методом reset().
Оформи форму, підписи, поля, кнопку та їхні інтерактивні стани за макетом.
*/


const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(loginForm);

  const email = formData.get('email').trim();
  const password = formData.get('password').trim();

  if (!email || !password) {
    alert('All form fields must be filled in');
    return;
  }

  const formDataObject = {
    email,
    password,
  };

  console.log(formDataObject);

  loginForm.reset();
});



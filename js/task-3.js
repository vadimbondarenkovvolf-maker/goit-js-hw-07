/*
Виконай завдання 3: привітання
Оброби подію input на input#name-input, щоб під час введення оновлювати текст у span#name-output.
Знайди інпут і спан за їхніми ідентифікаторами.
Додай до інпута слухача події input.
У колбеці отримай поточне значення поля і очисти його по краях методом trim().
Якщо після очищення рядок не порожній, запиши його в textContent спана.
Якщо рядок порожній, підстав "Anonymous".
Оформи поле введення та текст привітання у файлі стилів за макетом, включно зі станами поля, якщо вони показані.
*/

const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', () => {
  const name = nameInput.value.trim();

  nameOutput.textContent = name || 'Anonymous';
});


/*
Виконай завдання 1: категорії
Знайди список ul#categories і використай DOM-властивості та методи, щоб отримати дані про категорії з готової розмітки.
Знайди всі елементи li.item всередині ul#categories.
Виведи в консоль загальну кількість знайдених категорій.
Перебери категорії циклом або методом forEach().
У кожній категорії знайди <h2> і отримай його текст.
Порахуй елементи <li> у вкладеному списку цієї категорії.
Виведи назву та кількість елементів кожної категорії в консоль у тілі перебору.
У файлі стилів оформи список категорій, картки, заголовки та вкладені елементи відповідно до макета.
*/

const categories = document.querySelectorAll('#categories .item');

console.log(`Number of categories: ${categories.length}`);

categories.forEach(category => {
  const title = category.querySelector('h2').textContent;
  const elementsCount = category.querySelector('ul').children.length;

  console.log(`Category: ${title}`);
  console.log(`Elements: ${elementsCount}`);
});
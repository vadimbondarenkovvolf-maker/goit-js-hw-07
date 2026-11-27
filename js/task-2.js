const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  }
];
/*
Виконай завдання 2: галерея
Створи шість карток галереї з масиву images і додай їх до ul.gallery за одну DOM-операцію.
Знайди в DOM список ul.gallery.
Перебери масив images і для кожного об’єкта створи <li> з вкладеним <img>.
Перенеси значення url в атрибут src, а alt — в атрибут alt зображення.
Спочатку підготуй усі шість елементів, а потім додай їх до ul.gallery за одну операцію.
Додай CSS-класи для списку, карток і зображень.
Оформи галерею за допомогою Flexbox та звір її з макетом.
*/

const gallery = document.querySelector('.gallery');

const galleryItems = images.map(({ url, alt }) => {
  const li = document.createElement('li');
  li.classList.add('gallery-item');

  const img = document.createElement('img');
  img.classList.add('gallery-image');
  img.src = url;
  img.alt = alt;

  li.append(img);

  return li;
});

gallery.append(...galleryItems);




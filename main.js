const productCard = document.querySelector('.product-list__item-product-card');

const changeCardColorButton = document.querySelector('.change-card-color-button');

changeCardColorButton.addEventListener('click', () => {

  console.log("Кнопка была нажата");

  productCard.style.backgroundColor = 'red';

});

const productCard2 = document.querySelector(
  '.product-list__item-product-card'
);

const changeCardColorButton2 = document.querySelector(
  '.change-card-color-button'
);

changeCardColorButton.addEventListener('click', () => {

  console.log('Кнопка была нажата');

  productCard.style.backgroundColor = 'red';

});

const allProductCards = document.querySelectorAll(
  '.product-list__item-product-card'
);

const changeAllCardsButton = document.querySelector(
  '.change-all-cards-button'
);

changeAllCardsButton.addEventListener('click', () => {

  allProductCards.forEach((card) => {

    card.style.backgroundColor = '#055b78';

  });

});

const openGoogleButton = document.querySelector(
  '.open-google-button'
);

openGoogleButton.addEventListener('click', () => {

  window.open('https://www.google.com', '_blank');

});

const showLogAlertButton = document.querySelector(
  '.show-log-alert-button'
);

showLogAlertButton.addEventListener('click', () => {

  console.log('Кнопка нажата! Лог успешно выведен');

  alert('Привет! Вы выбрали действие с alert.');

});

const catalogTitle = document.querySelector(
  '.catalog_main_title'
);

catalogTitle.addEventListener('mouseenter', () => {

  console.log(catalogTitle.textContent);

});

const toggleButtonColor = document.querySelector(
  '.toggle-button-color'
);

toggleButtonColor.addEventListener('click', () => {

  toggleButtonColor.classList.toggle('is-active');

});

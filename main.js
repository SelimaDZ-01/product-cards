const productCard = document.querySelector('.product-list__item-product-card');

const changeCardColorButton = document.querySelector('.change-card-color-button');

changeCardColorButton.addEventListener('click', () => {

  console.log("Кнопка была нажата");

  productCard.style.backgroundColor = 'red';

});
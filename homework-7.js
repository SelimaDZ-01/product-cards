function showTemperature(city, temperature) {
  console.log(`Сейчас в ${city} температура — ${temperature} градусов по Цельсию`);
}

showTemperature("Чечня", 6);

const speedOfLight = 299792458; // скорость света в м/с

function checkSpeed(speed) {
  if (speed > speedOfLight) {
    console.log("Сверхсветовая скорость");
  } else if (speed < speedOfLight) {
    console.log("Субсветовая скорость");
  } else {
    console.log("Скорость света");
  }
}

checkSpeed(300000000);

const product = "Ноутбук";
const price = 1000;

function buyProduct(budget) {
  if (budget >= price) {
    console.log(`${product} приобретен. Спасибо за покупку!`);
  } else {
    const difference = price - budget;
    console.log(`Вам не хватает ${difference} $, пополните баланс`);
  }
}

buyProduct(700);

function sayHello() {
  console.log("Привет! Это моя функция.");
}

sayHello();

const user = {
  sayName: function () {
    console.log("Меня зовут Селима");
  },

  sayAge: function () {
    console.log("Мне 25 лет");
  },

  sayCity: function () {
    console.log("Я живу в Чечне");
  }
};

user.sayName();
user.sayAge();
user.sayCity();
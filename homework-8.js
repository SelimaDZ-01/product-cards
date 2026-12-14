
// ==========================================
// Задание 3. Создание объекта с данными человека
// ==========================================

const person = {
  firstName: "Селима",
  lastName: "Джандарова",
  email: "selima.dzhandarova@mail.ru",
  job: "Программист",
  position: "Junior Developer",
  age: 20,
  country: "Russia",
  city: "Grozny",
  relationshipStatus: "замужем"
};

console.log("Задание 3:", person);


// ==========================================
// Задание 4. Создание объекта автомобиля
// ==========================================

const car = {
  brand: "BMW",
  model: "X5",
  year: 2022,
  color: "Черный",
  transmission: "Автоматическая"
};

// Добавляем владельца автомобиля
car.owner = person;

console.log("Задание 4:", car);


// ==========================================
// Задание 5. Проверка максимальной скорости
// ==========================================

function addMaxSpeed(carObject) {
  if (!Object.hasOwn(carObject, "maxSpeed")) {
    carObject.maxSpeed = 250;
  }
}

addMaxSpeed(car);

console.log("Задание 5:", car);


// ==========================================
// Задание 6. Получение значения свойства объекта
// ==========================================

function showProperty(object, property) {
  console.log(object[property]);
}

showProperty(car, "brand");
showProperty(car, "model");
showProperty(person, "city");


// ==========================================
// Задание 7. Массив продуктов
// ==========================================

const products = [
  "Хлеб",
  "Молоко",
  "Яблоки",
  "Сыр",
  "Шоколад"
];

console.log("Задание 7:", products);


// ==========================================
// Задание 8. Массив книг
// ==========================================

const books = [
  {
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    year: 1967,
    coverColor: "Черный",
    genre: "Роман"
  },
  {
    title: "1984",
    author: "Джордж Оруэлл",
    year: 1949,
    coverColor: "Красный",
    genre: "Антиутопия"
  },
  {
    title: "Маленький принц",
    author: "Антуан де Сент-Экзюпери",
    year: 1943,
    coverColor: "Синий",
    genre: "Сказка"
  }
];

// Добавляем еще одну книгу в конец массива
books.push({
  title: "Гарри Поттер и Дары Смерти",
  author: "Джоан Роулинг",
  year: 2007,
  coverColor: "Зеленый",
  genre: "Фэнтези"
});

console.log("Задание 8:", books);


// ==========================================
// Задание 9. Объединение двух массивов книг
// ==========================================

const harryPotterBooks = [
  {
    title: "Гарри Поттер и философский камень",
    author: "Джоан Роулинг",
    year: 1997,
    coverColor: "Красный",
    genre: "Фэнтези"
  },
  {
    title: "Гарри Поттер и Тайная комната",
    author: "Джоан Роулинг",
    year: 1998,
    coverColor: "Синий",
    genre: "Фэнтези"
  },
  {
    title: "Гарри Поттер и узник Азкабана",
    author: "Джоан Роулинг",
    year: 1999,
    coverColor: "Зеленый",
    genre: "Фэнтези"
  }
];

// Объединяем два массива с помощью оператора spread
const allBooks = [...books, ...harryPotterBooks];

console.log("Задание 9:", allBooks);


// ==========================================
// Задание 10. Метод map и свойство isRare
// ==========================================

function checkRareBooks(bookArray) {
  return bookArray.map(book => {
    return {
      ...book,
      isRare: book.year > 2000
    };
  });
}

const rareBooks = checkRareBooks(allBooks);

console.log("Задание 10:", rareBooks);

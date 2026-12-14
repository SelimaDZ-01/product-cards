
// homework-9.js

// Импортируем массив комментариев из comment.js
import { comments } from "./comment.js";


// ==========================================
// Уровень 1
// ==========================================

// Задание 2. Создать массив чисел от 1 до 10
// Отфильтровать числа, начиная с 5

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const filteredNumbers = numbers.filter(number => number >= 5);

console.log("Задание 2:", filteredNumbers);


// ==========================================

// Задание 3. Массив строк и проверка наличия элемента

const movies = [
  "Гарри Поттер",
  "Титаник",
  "Аватар",
  "Один дома",
  "Король Лев"
];

const hasMovie = movies.includes("Аватар");

console.log("Задание 3:", hasMovie);


// ==========================================

// Задание 4. Функция переворачивания массива

function reverseArray(array) {
  return [...array].reverse();
}

const reversedNumbers = reverseArray(numbers);
const reversedMovies = reverseArray(movies);

console.log("Задание 4:", reversedNumbers);
console.log("Задание 4:", reversedMovies);


// ==========================================
// Уровень 2
// ==========================================

// Задание 5 и 6. Массив комментариев
// Создание массива и экспорт находятся в comment.js
// Импорт находится в начале homework-9.js

console.log("Задание 5-6:", comments);


// ==========================================

// Задание 7. Получить комментарии пользователей,
// почта которых содержит .com

const comComments = comments.filter(comment =>
  comment.email.includes(".com")
);

console.log("Задание 7:", comComments);


// ==========================================

// Задание 8. Изменить postId в зависимости от id

const updatedComments = comments.map(comment => ({
  ...comment,
  postId: comment.id <= 5 ? 2 : 1
}));

console.log("Задание 8:", updatedComments);


// ==========================================

// Задание 9. Создать массив объектов,
// содержащих только id и name

const users = comments.map(comment => ({
  id: comment.id,
  name: comment.name
}));

console.log("Задание 9:", users);


// ==========================================

// Задание 10. Добавить свойство isInvalid

const checkedComments = comments.map(comment => ({
  ...comment,
  isInvalid: comment.body.length > 180
}));

console.log("Задание 10:", checkedComments);


// ==========================================
// Уровень 3
// ==========================================

// Задание 11. Получить массив почт с помощью reduce

const emailsReduce = comments.reduce((result, comment) => {
  result.push(comment.email);
  return result;
}, []);

console.log("Задание 11 (reduce):", emailsReduce);


// Получить такой же массив с помощью map

const emailsMap = comments.map(comment => comment.email);

console.log("Задание 11 (map):", emailsMap);


// ==========================================

// Задание 12. Преобразовать массив почт в строку

const emailsString = emailsMap.toString();

console.log("Задание 12 (toString):", emailsString);


// Преобразовать массив почт в строку с помощью join

const emailsJoin = emailsMap.join(", ");

console.log("Задание 12 (join):", emailsJoin);


/*Task-1*/

// const user = {
//   name: "Alex",
//   age: 25,
// };

// function introduce(city, country) {
//   return `My name is ${this.name}, I am ${this.age}. I live in ${city}, ${country}.`;
// }

// Виклич introduce через call()
// Використай user як this
// Передай Warsaw та Poland

/*Task-2*/

// const product = {
//   name: "Laptop",
//   price: 1000
// };

// function showProduct(discount, currency) {
//   const finalPrice = this.price - discount;

//   return `${this.name}: ${finalPrice} ${currency}`;
// }

// Виклич showProduct через apply()
// Передай discount = 100
// Передай currency = USD

/*Task-3*/

// const user = {
//   name: "Maria",
// };

// function sayHello() {
//   console.log(`Hello, ${this.name}!`);
// }

// Створи нову функцію через bind()
// Зафіксуй контекст user
// Виклич нову функцію

/*Task-4*/

// const calculator = {
//   number: 10
// };

// function calculate(a, b, c) {
//   return this.number + a + b + c;
// }

// Створи функцію через bind()
// Зафіксуй calculator
// Зафіксуй аргументи 5 та 10
// Передай останній аргумент 15 під час виклику

/*Task-5*/

// const student = {
//   name: "John",
//   grades: [90, 85, 100, 95]
// };

// function getAverage(a, b, c, d) {
//   return `${this.name}: ${(a + b + c + d) / 4}`;
// }

// 1. Виклич getAverage через call()
// 2. Виклич getAverage через apply()
// 3. Передай однакові аргументи
// 4. Порівняй результати

/*Task-6*/
// const user1 = {
//   name: "Alice",
//   age: 25,

//   getInfo() {
//     return `${this.name} is ${this.age} years old`;
//   }
// };

// const user2 = {
//   name: "Bob",
//   age: 30
// };

// 1. Виклич getInfo для user2 через call()
// 2. Повтори через apply()
// 3. Створи функцію для user2 через bind()
// 4. Виклич її

/*Task-7*/
// const shop = {
//   name: "Tech Store",
//   discount: 20
// };

// function calculatePrice(price, tax) {
//   const discountedPrice = price - (price * this.discount / 100);

//   return discountedPrice + tax;
// }

// 1. Виклич функцію через call()
// 2. Виклич функцію через apply()
// 3. Створи функцію через bind()
// 4. Для кожного способу передай:
//    price = 1000
//    tax = 50
// 5. Порівняй результати

/*Task-8*/

// const user1 = {
//   name: "Alex",
//   balance: 5000
// };

// const user2 = {
//   name: "Maria",
//   balance: 2000
// };

// Напиши функцію withdraw(amount),
// яка знімає гроші з рахунку.
//
// Функція повинна:
// 1. Використовувати this.balance
// 2. Перевіряти, чи достатньо грошей
// 3. Зменшувати баланс
// 4. Повертати повідомлення про операцію
//
// Виклич функцію через call() для обох користувачів.

/*Task-9*/

// const cart1 = {
//   owner: "Alex",
//   products: [100, 250, 300, 150]
// };

// const cart2 = {
//   owner: "Maria",
//   products: [500, 200, 100]
// };

// Напиши функцію calculateTotal(),
// яка рахує загальну вартість товарів.
//
// Вимоги:
// 1. Використовуй this.products
// 2. Поверни загальну суму
// 3. Використай apply() для виклику функції
// 4. Додатково знайди найдорожчий товар
//    через Math.max() та apply()

/*Task-10*/

// const premiumUser = {
//   name: "Alex",
//   discount: 30
// };

// const regularUser = {
//   name: "Maria",
//   discount: 10
// };

// const vipUser = {
//   name: "John",
//   discount: 50
// };

// Напиши функцію calculatePrice(price, tax),
// яка:
// 1. Враховує знижку користувача
// 2. Додає податок після знижки
// 3. Повертає фінальну ціну
//
// Виклич:
// premiumUser через call()
// regularUser через apply()
// vipUser через call()

/*Task-11*/

// const delivery1 = {
//   courier: "Alex",
//   pricePerKm: 5
// };

// const delivery2 = {
//   courier: "Maria",
//   pricePerKm: 8
// };

// Напиши функцію calculateDelivery(distance, weight, extraFee).
//
// Логіка:
// 1. Вартість відстані = distance * pricePerKm
// 2. Вартість ваги = weight * 2
// 3. Додати extraFee
//
// Повернути об'єкт із:
// courier
// totalPrice
//
// Виклич функцію через apply() для обох кур'єрів.

/*Task-12*/

/*
  ЗАДАЧА: Система прав доступу

  Ти розробляєш систему авторизації для вебзастосунку.
  Є три типи користувачів: Guest, User та Admin.

  1. Створи об'єкт guestPermissions із властивостями:
     - canRead: true
     - canWrite: false
     - canDelete: false
     - canManageUsers: false

  2. Створи об'єкт userPermissions, який успадковує
     guestPermissions.
     Додай власну властивість:
     - canWrite: true

  3. Створи об'єкт adminPermissions, який успадковує
     userPermissions.
     Додай власні властивості:
     - canDelete: true
     - canManageUsers: true

  4. Створи об'єкт admin, який успадковує adminPermissions.
     Додай власні властивості:
     - name: "Alex"
     - email: "alex@gmail.com"
     - role: "admin"

  5. Реалізуй функцію analyzePermissions(obj), яка:
     - знаходить усі власні властивості об'єкта;
     - знаходить усі успадковані властивості;
     - перевіряє наявність дозволів:
       canRead, canWrite, canDelete, canManageUsers;
     - визначає фактичне значення кожного дозволу;
     - повертає результат у вигляді об'єкта.

  6. Обов'язково використовуй:
     - Object.create()
     - Object.getPrototypeOf()
     - obj.hasOwnProperty()
*/

/*Task-13*/

// Розроби клас Calculator, який дозволяє виконувати арифметичні
// операції над числом за допомогою методів класу, підтримуючи
// ланцюжковий виклик (method chaining).
//
// Вимоги до класу Calculator
// - Метод number(value)
// Встановлює початкове значення для наступних обчислень.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.
// - метод getResult, Повертає поточний результат усіх операцій.
// Не змінює значення, просто повертає його.
// - метод add - Додає value до поточного значення.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.
// - метод subtract - Віднімає value від поточного значення. Повертає this.
// - метод divide - Ділить поточне значення на value, якщо value не дорівнює 0.
// Якщо value === 0, викидає помилку з повідомленням про неможливість ділення.
// Повертає сам об'єкт (this) для підтримки ланцюжкових викликів.
// - метод multiply -Множить поточне значення на value. Повертає this.
// Об'єкт класу може проводити послідовні операції у вигляді ланцюжка
// Приклад використання:
// const calc = new Calculator();

// const result = calc
// .number(10) // Встановлюємо початкове значення 10
// .add(5)   // Додаємо 5 (10 + 5 = 15)
// .subtract(3) // Віднімаємо 3 (15 - 3 = 12)
// .multiply(4) // Множимо на 4 (12 * 4 = 48)
// .divide(2)  // Ділимо на 2 (48 / 2 = 24)
// .getResult(); // Отримуємо результат: 24

// console.log(result); // 24

/*Task-14*/

// Напиши клас Client який створює об'єкт з властивостями login email.
// Оголоси приватні властивості #login #email, доступ до яких зроби
// через геттер та сеттер login email

/*Task-15*/

//  Наслідування у класах!
// Cтворіть клас `Person`, який містить наступні властивості:
//  - `name` - ім'я людини;
//  - `age`- вік людини;
//  - `gender` - стать людини;
//  - `email`- електронна пошта людини.

// Крім того, клас `Person` має мати метод `getDetails()`,
// який повертає об'єкт з ім'ям, віком, статтю
//та електронною поштою людини.

//
// Потім Створіть клас `Employee`, який розширює клас `Person` і містить наступні властивості:
//  - salary - зарплата співробітника;
//  - department - відділ, в якому працює співробітник.
// Крім того, клас `Employee` має мати метод `getEmployeeDetails()`, який повертає об'єкт з зарплатою співробітника та відділом, в якому він працює.

/*Task-16*/

// Створи клас ShoppingCart, який реалізує кошик інтернет-магазину.
//
// Вимоги:
// - Приватна властивість #items — масив товарів.
// - Метод addItem(name, price, quantity) — додає товар у кошик.
// - Метод removeItem(name) — видаляє товар за назвою.
// - Метод changeQuantity(name, quantity) — змінює кількість товару.
// - Метод getTotalPrice() — повертає загальну вартість усіх товарів.
// - Метод getItems() — повертає список товарів.
// - Якщо товар уже існує, при додаванні збільшуй його кількість.
// - Не дозволяй додавати товари з ціною або кількістю, меншою чи рівною нулю.
//
// Приклад використання:
//
// const cart = new ShoppingCart();
//
// cart.addItem("Phone", 500, 2);
// cart.addItem("Laptop", 1200, 1);
// cart.addItem("Phone", 500, 1);
//
// console.log(cart.getTotalPrice()); // 2700
//
// cart.removeItem("Laptop");
//
// console.log(cart.getTotalPrice()); // 1500

/*Task-17*/

// Створи клас Library, який дозволяє керувати бібліотекою книг.
//
// Вимоги:
// - Приватна властивість #books — масив книг.
// - Метод addBook(title, author) — додає книгу.
// - Метод removeBook(title) — видаляє книгу.
// - Метод findBook(title) — шукає книгу за назвою.
// - Метод getBooksByAuthor(author) — повертає всі книги конкретного автора.
// - Метод borrowBook(title) — позначає книгу як позичену.
// - Метод returnBook(title) — повертає книгу.
// - Не можна позичити книгу, яка вже позичена.
// - Метод getAvailableBooks() — повертає всі доступні книги.
//
// Приклад використання:
//
// const library = new Library();
//
// library.addBook("Harry Potter", "J.K. Rowling");
// library.addBook("The Hobbit", "Tolkien");
//
// library.borrowBook("Harry Potter");
//
// console.log(library.getAvailableBooks());
//
// library.returnBook("Harry Potter");

/*Task-18*/

// Створи клас TodoList, який дозволяє керувати списком завдань.
//
// Вимоги:
// - Приватна властивість #tasks — масив завдань.
// - Метод addTask(title) — додає нове завдання.
// - Метод removeTask(title) — видаляє завдання.
// - Метод completeTask(title) — позначає завдання виконаним.
// - Метод getCompletedTasks() — повертає виконані завдання.
// - Метод getPendingTasks() — повертає невиконані завдання.
// - Метод clearCompleted() — видаляє всі виконані завдання.
// - Усі методи, які змінюють список, повинні повертати this.
// - Метод getTasks() повертає копію масиву завдань.
//
// Приклад використання:
//
// const todo = new TodoList();
//
// todo
//   .addTask("Learn JavaScript")
//   .addTask("Learn Classes")
//   .addTask("Build Project")
//   .completeTask("Learn JavaScript")
//   .removeTask("Build Project");
//
// console.log(todo.getCompletedTasks());
// console.log(todo.getPendingTasks());

/* Task-19 */

// Створи клас BankAccount, який реалізує систему банківських рахунків.

// Вимоги:

// 1. Приватні властивості:
// - #owner — ім'я власника рахунку.
// - #balance — баланс рахунку (початково 0).

// 2. Звичайні методи (без static):
// - deposit(amount) — поповнює рахунок.
// - withdraw(amount) — знімає гроші з рахунку.
//   Не можна зняти більше, ніж є на рахунку.
// - getBalance() — повертає поточний баланс.
// - getOwner() — повертає ім'я власника.

// 3. Статичні методи (static):
// - createAccount(owner) — створює новий банківський рахунок.
// - isValidAmount(amount) — перевіряє, чи сума є додатним числом.
// - getBankName() — повертає назву банку "Future Bank".

// 4. Додаткові умови:
// - Не можна поповнювати рахунок від'ємною сумою або нулем.
// - Не можна знімати від'ємну суму або нуль.
// - Якщо недостатньо коштів, повернути повідомлення про помилку.

/* Task-20 */

// Створи клас Flight, який реалізує систему бронювання авіаквитків.

// Вимоги:

// 1. Приватні властивості:
// - #destination — місто призначення.
// - #passengers — масив пасажирів.
// - #maxPassengers — максимальна кількість пасажирів.

// 2. Звичайні методи (без static):
// - addPassenger(name) — додає пасажира на рейс.
// - removePassenger(name) — видаляє пасажира з рейсу.
// - getPassengers() — повертає список пасажирів.
// - getAvailableSeats() — повертає кількість вільних місць.
// - getFlightInfo() — повертає інформацію про рейс.

// 3. Статичні методи (static):
// - createFlight(destination, maxPassengers) — створює новий рейс.
// - isValidDestination(destination) — перевіряє, чи назва міста є рядком.
// - calculateTicketPrice(distance) — розраховує вартість квитка
//   (1 км = 2 грошові одиниці).
// - getAirlineName() — повертає назву авіакомпанії "SkyTravel".

// 4. Додаткові умови:
// - Не можна додати пасажира, якщо всі місця зайняті.
// - Не можна додати одного пасажира двічі на один рейс.
// - Не можна видалити пасажира, якого немає у списку.
// - Кількість пасажирів не може перевищувати maxPassengers.

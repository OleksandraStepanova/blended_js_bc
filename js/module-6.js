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

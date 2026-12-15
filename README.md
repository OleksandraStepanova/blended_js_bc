# Практичне завдання: Стовпчикова діаграма продажів (Chart.js)

## Мета завдання

Створити стовпчикову діаграму продажів за допомогою бібліотеки **Chart.js** та реалізувати перемикання між двома періодами: тижнем і місяцем.

Бібліотека Chart.js уже підключена в `src/index.html` через CDN. Встановлювати або імпортувати її не потрібно.

У файлі `src/main.js` доступний глобальний клас `Chart`.

## Корисна документація

- [Початок роботи з Chart.js](https://www.chartjs.org/docs/latest/getting-started/)
- [Стовпчикова діаграма](https://www.chartjs.org/docs/latest/charts/bar.html)
- [Оновлення створеної діаграми](https://www.chartjs.org/docs/latest/developers/api.html#update-mode)

---

## 1. Знайдіть елементи DOM

Отримайте посилання на готові елементи сторінки:

```javascript
const chartCanvas = document.querySelector('#sales-chart');
const periods = document.querySelector('.js-periods');
const chartSummary = document.querySelector('.js-chart-summary');
```

Призначення змінних:

- `chartCanvas` — елемент `<canvas>`, усередині якого Chart.js намалює графік;
- `periods` — контейнер кнопок «Тиждень» і «Місяць»;
- `chartSummary` — елемент для відображення загальної кількості продажів.

## 2. Підготуйте дані для бібліотеки

Chart.js очікує два окремі масиви:

- `labels` — підписи під стовпчиками;
- `values` — числові значення стовпчиків.

Створіть функцію `getChartData(period)`.

Значення `period` буде дорівнювати `week` або `month` і відповідатиме ключу об'єкта `sales`.

```javascript
function getChartData(period) {
  const periodSales = sales[period];

  // Створіть масив labels із властивостей label.
  // Створіть масив values із властивостей value.
  // Поверніть об'єкт { labels, values }.
}
```

Використайте метод `map()` та деструктуризацію:

```javascript
periodSales.map(({ label }) => label);

periodSales.map(({ value }) => value);
```

Результат виклику `getChartData('week')` повинен мати такий вигляд:

```javascript
{
  labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'],
  values: [12, 19, 8, 15, 22]
}
```

## 3. Створіть перший графік

Отримайте початкові дані за тиждень:

```javascript
const initialChartData = getChartData('week');
```

Створіть діаграму за допомогою Chart.js:

```javascript
const salesChart = new Chart(chartCanvas, {
  type: 'bar',
  data: {
    labels: initialChartData.labels,
    datasets: [
      {
        label: 'Кількість продажів',
        data: initialChartData.values,
        backgroundColor: '#4f46e5',
      },
    ],
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});
```

Основні властивості конфігурації:

- `type: 'bar'` — створює стовпчикову діаграму;
- `labels` — визначає підписи стовпчиків;
- `datasets[0].data` — містить значення кожного стовпчика;
- `backgroundColor` — задає колір стовпчиків;
- `beginAtZero: true` — починає вертикальну шкалу з нуля.

**Важливо:** не потрібно змінювати або розширювати цю конфігурацію.

## 4. Покажіть загальну кількість продажів

Створіть функцію `updateChartSummary(period)`.

Вона повинна:

1. Отримати масив `sales[period]`.
2. Обчислити суму властивостей `value` за допомогою `reduce()`.
3. Записати результат у `chartSummary`.

```javascript
function updateChartSummary(period) {
  const periodSales = sales[period];

  // Обчисліть totalSales через reduce().
  // В chartSummary покажіть текст:
  // `Продажів за період: ${totalSales}`
}
```

Після створення діаграми викличте функцію для початкового періоду:

```javascript
updateChartSummary('week');
```

## 5. Додайте перемикання періоду

Зареєструйте один слухач подій на спільному контейнері кнопок:

```javascript
periods.addEventListener('click', onPeriodClick);
```

Створіть функцію `onPeriodClick(event)`.

Використайте делегування подій та метод `closest()`, щоб знайти кнопку з атрибутом `data-period`:

```javascript
function onPeriodClick(event) {
  const button = event.target.closest('button[data-period]');

  if (!button) {
    return;
  }

  const period = button.dataset.period;
  const chartData = getChartData(period);

  // Оновіть загальну кількість продажів.
  // Оновлення графіка та зміну активної кнопки
  // реалізуємо в наступних кроках.
}
```

`button.dataset.period` поверне `week` або `month`.

Передайте отримане значення у функції `getChartData(period)` та `updateChartSummary(period)`, щоб не дублювати підготовку даних.

## 6. Оновіть Chart.js

Chart.js зберігає поточні дані всередині створеного об'єкта `salesChart`.

Щоб оновити графік, замініть підписи та числові значення:

```javascript
salesChart.data.labels = chartData.labels;

salesChart.data.datasets[0].data = chartData.values;

salesChart.update();
```

Метод `update()` потрібно викликати після зміни даних.

Без нього об'єкт міститиме нові значення, але діаграма на сторінці не перемалюється.

## 7. Перенесіть активний клас

Знайдіть поточну активну кнопку, приберіть із неї клас `is-active` та додайте його натиснутій кнопці:

```javascript
const activeButton = periods.querySelector('.is-active');

activeButton.classList.remove('is-active');

button.classList.add('is-active');
```

Це дозволить візуально відображати вибраний період.

---

## Очікуваний результат

Після виконання завдання повинні працювати обидва режими:

| Період  | Кількість стовпчиків | Загальна кількість продажів |
| ------- | -------------------: | --------------------------: |
| Тиждень |                    5 |                          76 |
| Місяць  |                    4 |                         356 |

### Перевірте себе

- [ ] При першому завантаженні відображається графік за тиждень.
- [ ] Для тижня відображається 5 стовпчиків.
- [ ] Для місяця відображається 4 стовпчики.
- [ ] Загальна кількість продажів правильно обчислюється для кожного періоду.
- [ ] При перемиканні періоду графік оновлюється.
- [ ] Активна кнопка отримує клас `is-active`.
- [ ] Для обробки кліків використовується делегування подій.

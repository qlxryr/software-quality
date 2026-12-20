# Лабораторна робота №4

## Тестування HTTP API за допомогою Postman

**Виконала:** Трушковська Ольга  
**Група:** 1213.2  
**Дата:** 21.12.2026

## Test Object

Postman Echo API.

Base URL: `https://postman-echo.com`

## Collection

Назва колекції: `Lab 4 - API Testing`

Змінна колекції: `baseUrl`

Значення: `https://postman-echo.com`

## 01 GET with Params

- Метод: GET
- Endpoint: `/get`
- Query Parameters: name = Olha, role = student
- Expected Status: 200 OK
- Actual Status: 200 OK
- Content-Type: application/json; charset=utf-8
- Час першого запиту: 1.21 s
- Result: Pass

Перевірено статус відповіді, формат даних та значення параметрів name і role. Усі 4 автоматизовані тести пройшли успішно.

## Експеримент з негативним результатом тесту

Очікуване значення role у тесті було змінено зі student на teacher без зміни параметрів запиту.

Результат: 3 Passed, 1 Failed.

Після повернення правильного очікуваного значення student усі 4 тести знову пройшли успішно.

## 02 POST JSON

- Метод: POST
- Endpoint: `/post`
- Product: Backpack
- Quantity: 2
- Expected Status: 200 OK
- Actual Status: 200 OK
- Час першого запиту: 1.28 s
- Result: Pass

Перевірено статус відповіді, наявність об'єкта data, значення product і quantity та числовий тип quantity. Усі 5 тестів пройшли успішно.

## 03 Negative - 404

- Метод: GET
- Endpoint: `/status/404`
- Expected Status: 404 Not Found
- Actual Status: 404 Not Found
- Response Body: {"status": 404}
- Час першого запиту: 4.20 s
- Result: Pass

Статус 404 є очікуваним результатом негативного тестування. Обидва автоматизовані тести пройшли успішно.

## Загальний результат

| Request | Tests | Passed | Failed |
|---|---:|---:|---:|
| GET with Params | 4 | 4 | 0 |
| POST JSON | 5 | 5 | 0 |
| Negative - 404 | 2 | 2 | 0 |
| **Усього** | **11** | **11** | **0** |

## Висновок

Під час виконання лабораторної роботи я навчилася тестувати HTTP API за допомогою Postman, створювати колекції, використовувати змінні, виконувати GET і POST запити та створювати автоматизовані тести. Було перевірено позитивні й негативні сценарії. Усі 11 тестів у фінальному варіанті пройшли успішно.

# Лабораторна робота №5

## Інтеграційне тестування компонентів та зовнішніх систем

**Виконала:** Трушковська Ольга  
**Група:** 1213.2  
**Дата:** 21.12.2026

## 1. Component Integration Testing

### Test Object

`CartService <-> shop-utils`

### Scenario 1 - Discount

**Test Data:**
- Item 1: price = 100, quantity = 1.
- Item 2: price = 200, quantity = 1.
- Discount = 10%.

**Expected Result:** 270.

**Actual Result:** 270.

**Result:** Pass.

### Scenario 2 - Invalid Discount

**Test Data:**
- Item: price = 100.
- Discount = 110%.

**Expected Result:** Discount must be between 0 and 100.

**Actual Result:** Отримано очікувану помилку Discount must be between 0 and 100.

**Result:** Pass.

Обидва тести використовують реальні компоненти без mock-функцій.

## 2. System Integration Testing

### Test Object

`ExternalEchoGateway <-> Postman Echo`

### Test Data

- orderId = ORD-001.
- total = 270.

### Expected Result

```json
{
    "orderId": "ORD-001",
    "total": 270
}
```

### Actual Result

```json
{
    "orderId": "ORD-001",
    "total": 270
}
```

**Result:** Pass.

Для виконання HTTP-запиту використано fetch та async/await. Timeout тесту становить 10000 мс.

## 3. Результати тестування

| Test Level | Tests | Passed | Failed |
|---|---:|---:|---:|
| Component Testing | 17 | 17 | 0 |
| Component Integration Testing | 2 | 2 | 0 |
| System Integration Testing | 1 | 1 | 0 |
| **Усього** | **20** | **20** | **0** |

## 4. Експеримент з відключенням інтернету

Після відключення інтернету повторно виконано всі тести.

| Test Level | Passed | Failed |
|---|---:|---:|
| Component Testing | 17 | 0 |
| Component Integration Testing | 2 | 0 |
| System Integration Testing | 0 | 1 |
| **Усього** | **19** | **1** |

Системний інтеграційний тест завершився помилкою:
TypeError: fetch failed.

Причина: getaddrinfo ENOTFOUND postman-echo.com.

Після відновлення інтернет-з'єднання всі 20 тестів знову пройшли успішно без зміни програмного коду.

## 5. Порівняння рівнів тестування

| Ознака | Component | Component Integration | System Integration |
|---|---|---|---|
| Об'єкт | Окрема функція | Взаємодія компонентів | Взаємодія систем |
| Мережа | Ні | Ні | Так |
| Зовнішній сервіс | Ні | Ні | Так |
| Швидкість | Висока | Висока | Залежить від мережі |

## Висновок

Під час виконання лабораторної роботи я навчилася створювати інтеграційні тести, перевіряти взаємодію реальних компонентів та працювати із зовнішньою HTTP-системою. Виконала позитивний і негативний сценарії інтеграційного тестування. Експеримент з відключенням інтернету показав залежність System Integration Testing від тестового середовища. У фінальному запуску всі 20 тестів пройшли успішно.

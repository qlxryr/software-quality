# Лабораторна робота №7

## Статичний аналіз коду та автоматизація перевірок якості за допомогою GitHub Actions

**Виконала:** Трушковська Ольга  
**Група:** 1213.2  
**Дата:** 21.12.2026

## Середовище тестування

- Node.js: 24.15.0
- npm: 11.12.1
- ESLint: 10.17.0
- Vitest: 5.0.3
- Репозиторій: https://github.com/qlxryr/software-quality
- Гілка: lb7

## Статичний аналіз

Файл: src/order-utils.js

| Правило | Проблема | Виправлення |
|---|---|---|
| no-unused-vars | temporaryDiscount не використовується | Видалено зайву змінну |
| no-unused-vars | shippingCost не використовується | Використано параметр у виразі |
| no-undef | deliveryCost не визначено | Замінено на shippingCost |

| Етап | Errors | Warnings |
|---|---|---|
| До виправлення | 3 | 0 |
| Після першого виправлення | 2 | 0 |
| Після всіх виправлень | 0 | 0 |

## Результати тестування

| Функція | Test Data | Expected | Actual | Result |
|---|---|---|---|---|
| calculateOrderTotal | 100, 3 | 300 | 300 | Pass |
| calculateOrderWithDelivery | 300, 100 | 400 | 400 | Pass |

Обидва нові модульні тести пройшли успішно. Загальна кількість локальних тестів: 21 passed.

## Continuous Integration

Workflow: Code Quality

| Етап | Expected | Actual | Workflow Run |
|---|---|---|---|
| Початковий запуск | Success | Success | https://github.com/qlxryr/software-quality/actions/runs/50714069408 |
| Контрольоване порушення | Failure | Failure | https://github.com/qlxryr/software-quality/actions/runs/50714319398 |
| Після виправлення | Success | Success | https://github.com/qlxryr/software-quality/actions/runs/50714534582 |

Тривалість запусків: 19 с, 14 с та 17 с відповідно.

## Аналіз невдалого запуску

- Step: Run ESLint.
- Правило ESLint: no-unused-vars.
- Причина: змінна unusedValue була оголошена, але не використовувалася.
- Код завершення: 1.
- Наступний крок із тестами було пропущено через невдале виконання ESLint.
- Локально всі 21 тест пройшли навіть за наявності порушення.
- Спосіб виправлення: видалено unusedValue.

## Pull Request

Посилання: https://github.com/qlxryr/software-quality/pull/4

Результат Checks: 2 successful checks.
Конфлікти з гілкою main відсутні.

## Висновок

Під час виконання лабораторної роботи я навчилася використовувати ESLint для статичного аналізу коду, виправляти порушення правил, створювати модульні тести та налаштовувати автоматизовані перевірки за допомогою GitHub Actions. Експеримент Success - Failure - Success продемонстрував, що статичний аналіз і динамічне тестування доповнюють одне одного.

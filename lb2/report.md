\# Лабораторна робота №2



\## Проєктування тестів. Checklist, Test Cases та Decision Table



Виконала: Трушковська Ольга  

Група: 1213.2  



\## Test Conditions



\- TCND-01 - успішна авторизація валідного користувача.

\- TCND-02 - авторизація з неправильним Username.

\- TCND-03 - авторизація з неправильним Password.

\- TCND-04 - авторизація з порожнім Username.

\- TCND-05 - авторизація з порожнім Password.

\- TCND-06 - авторизація заблокованого користувача.



\## Checklist



\- \[x] Авторизація з правильним логіном і паролем.

\- \[ ] Авторизація з неправильним логіном.

\- \[x] Авторизація з неправильним паролем.

\- \[ ] Авторизація з порожнім логіном.

\- \[ ] Авторизація з порожнім паролем.

\- \[x] Авторизація заблокованого користувача.



\## Test Cases



\### TC-LOGIN-01



\*\*Title:\*\* Успішна авторизація standard\_user  

\*\*Type:\*\* Positive



\*\*Preconditions:\*\*

\- Відкрита сторінка Login.

\- Користувач не авторизований.



\*\*Test Data:\*\*

\- Username: standard\_user

\- Password: secret\_sauce



\*\*Steps:\*\*

1\. Ввести Username.

2\. Ввести Password.

3\. Натиснути Login.



\*\*Expected Result:\*\* Користувач успішно авторизується та переходить на сторінку Products.



\*\*Actual Result:\*\* Після натискання Login відкрилася сторінка Products.  

\*\*Result:\*\* Pass



\### TC-LOGIN-02



\*\*Title:\*\* Авторизація з неправильним паролем  

\*\*Type:\*\* Negative



\*\*Preconditions:\*\*

\- Відкрита сторінка Login.

\- Користувач не авторизований.



\*\*Test Data:\*\*

\- Username: standard\_user

\- Password: wrong\_password



\*\*Steps:\*\*

1\. Ввести Username.

2\. Ввести неправильний Password.

3\. Натиснути Login.



\*\*Expected Result:\*\* Авторизацію відхилено. Відображається повідомлення "Epic sadface: Username and password do not match any user in this service".



\*\*Actual Result:\*\* Авторизацію відхилено. Відображено повідомлення "Epic sadface: Username and password do not match any user in this service".  

\*\*Result:\*\* Pass



\### TC-LOGIN-03



\*\*Title:\*\* Авторизація заблокованого користувача  

\*\*Type:\*\* Negative



\*\*Preconditions:\*\*

\- Відкрита сторінка Login.

\- Користувач не авторизований.



\*\*Test Data:\*\*

\- Username: locked\_out\_user

\- Password: secret\_sauce



\*\*Steps:\*\*

1\. Ввести Username.

2\. Ввести Password.

3\. Натиснути Login.



\*\*Expected Result:\*\* Авторизацію відхилено. Відображається повідомлення "Epic sadface: Sorry, this user has been locked out".



\*\*Actual Result:\*\* Авторизацію відхилено. Відображено повідомлення "Epic sadface: Sorry, this user has been locked out".  

\*\*Result:\*\* Pass



\## Decision Table



| Умови та дії | R1 | R2 | R3 | R4 | R5 |

|---|---|---|---|---|---|

| Username валідний | T | T | F | T | F |

| Password правильний | T | T | T | F | F |

| Користувач заблокований | F | T | - | - | - |

| A1: Перехід до Products | X | | | | |

| A2: Повідомлення про блокування | | X | | | |

| A3: Повідомлення про неправильні credentials | | | X | X | X |



T - True, F - False, "-" - умова не впливає на результат.



\### Покриття правил



\- TC-LOGIN-01 - R1.

\- TC-LOGIN-02 - R4.

\- TC-LOGIN-03 - R2.



Правила R3 та R5 залишилися без окремих Test Cases.



\## Результати тестування



| Test Case | Type | Result |

|---|---|---|

| TC-LOGIN-01 | Positive | Pass |

| TC-LOGIN-02 | Negative | Pass |

| TC-LOGIN-03 | Negative | Pass |



\## Висновок



Під час виконання лабораторної роботи було визначено Test Conditions, сформовано Checklist, створено три Test Cases та побудовано Decision Table. Усі три виконані тестові сценарії завершилися успішно. Фактичні результати відповідають очікуваним.



\# 🎭 Playwright SauceDemo Automation

End-to-end web automation testing project built using \*\*Playwright with JavaScript\*\* for the SauceDemo e-commerce demo application.

The project automates key user workflows including login, inventory, cart, checkout, and menu functionality using Playwright's built-in locators, assertions, hooks, and reusable helper functions.

\---

\## 📌 Project Overview

This project demonstrates practical UI automation testing using Playwright and JavaScript.

The automation suite covers positive and negative functional scenarios across the major modules of the SauceDemo application.

\### Application Under Test

\*\*SauceDemo\*\*

https://www.saucedemo.com/

\---


![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=Playwright&logoColor=white)
![Javascript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![NodeJs](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)


===================================================================================================

SCREENSHOTS:
<img width="1600" height="900" alt="kromastudio-1786306017240" src="https://github.com/user-attachments/assets/c7c74e79-e3fc-4f6f-a149-6eae238ee3a7" />


<img width="1600" height="900" alt="kromastudio-1786305989444" src="https://github.com/user-attachments/assets/93201567-8008-426b-820d-2996b1ece552" />


<img width="1600" height="900" alt="kromastudio-1786305964685" src="https://github.com/user-attachments/assets/f2d558be-d82e-4378-9e56-c41c0712956a" />


<img width="1600" height="900" alt="kromastudio-1786305776590" src="https://github.com/user-attachments/assets/f0ffe1a1-ee95-4e08-aa86-6ff34347df40" />


<img width="1600" height="900" alt="kromastudio-1786305938553" src="https://github.com/user-attachments/assets/0cdfcc9d-0e52-41f1-a053-04b7c43bd850" />


<img width="1600" height="900" alt="kromastudio-1786305901312" src="https://github.com/user-attachments/assets/91031d6c-9da3-460f-8f87-ae5f06efd46b" />



<img width="1600" height="900" alt="kromastudio-1786305776590" src="https://github.com/user-attachments/assets/1cea8d42-682a-41b4-81d6-2d8ab9122168" />



======================================================================================================




\## 🛠️ Tech Stack



| Technology | Usage |

|---|---|

| JavaScript | Programming Language |

| Playwright | Web Automation |

| Node.js | Runtime Environment |

| VS Code | IDE |

| Git \& GitHub | Version Control |

| Playwright HTML Report | Test Reporting |



\---



\## 📂 Project Structure



```text

Playwright-SauceDemo-Automation/

│

├── tests/

│   ├── login.spec.js

│   ├── inventory.spec.js

│   ├── cart.spec.js

│   ├── checkout.spec.js

│   └── menu.spec.js

│

├── .github/

│

├── playwright.config.js

├── package.json

├── package-lock.json

├── .gitignore

└── README.md









🧪 Test Coverage



| Test ID   | Scenario                                       |

| --------- | ---------------------------------------------- |

| LOGIN\_001 | Verify successful login with valid credentials |

| LOGIN\_002 | Verify login with invalid username             |

| LOGIN\_003 | Verify login with invalid password             |

| LOGIN\_004 | Verify login with empty username               |

| LOGIN\_005 | Verify login with empty password               |

| LOGIN\_006 | Verify login with locked user                  |







🛍️ Inventory Module

| Test ID | Scenario                                 |

| ------- | ---------------------------------------- |

| INV\_001 | Verify Inventory page loads successfully |

| INV\_002 | Verify all products are displayed        |

| INV\_003 | Verify product is displayed              |

| INV\_004 | Verify product price is displayed        |







💳 Checkout Module

| Test ID      | Scenario                              |

| ------------ | ------------------------------------- |

| CHECKOUT\_001 | Verify successful checkout            |

| CHECKOUT\_002 | Verify checkout with empty First Name |

| CHECKOUT\_003 | Verify checkout with empty Last Name  |

| CHECKOUT\_004 | Verify checkout with empty ZIP Code   |

| CHECKOUT\_005 | Verify user can cancel checkout       |

| CHECKOUT\_006 | Verify checkout overview page         |





☰ Menu Module

| Test ID  | Scenario                            |

| -------- | ----------------------------------- |

| MENU\_001 | Verify user can logout successfully |

| MENU\_002 | Verify Reset App State clears cart  |

| MENU\_003 | Verify About link navigation        |





📊 Test Summary

Total Automated Tests: 24

Login: 6

Inventory: 4

Cart: 5

Checkout: 6

Menu: 3









⚙️ Playwright Features Used



This project demonstrates the following Playwright concepts:



test.describe()

test.beforeEach()

Playwright locators

getByRole()

getByText()

getByPlaceholder()

CSS selectors

page.goto()

click()

fill()

URL assertions

Visibility assertions

Text assertions

Element count assertions

Reusable JavaScript helper functions

Playwright HTML reports









🚀 Getting Started

Prerequisites



Make sure the following are installed:



Node.js

npm

VS Code

Git







1\. Clone the Repository



git clone https://github.com/Dev-Debojyoti/Playwright-Saucedemo-Automation





2\. Navigate to the Project



cd Playwright-SauceDemo-Automation





3\. Install Dependencies



npm install





4\. Install Playwright Browsers



npx playwright install







▶️ Running Tests



Run all tests



npx playwright test







Run a specific test file



npx playwright test tests/login.spec.js







Run tests in headed mode



npx playwright test --headed







Run a specific test



npx playwright test -g "LOGIN\_001"











📊 Playwright HTML Report



After test execution, generate/view the HTML report using:



npx playwright show-report



The report provides information about:



Passed tests

Failed tests

Test duration

Test steps

Browser execution details









🌐 Browser Testing



The project can be configured to execute tests against Playwright-supported browsers including:



Chromium

Firefox

WebKit











🎯 Key Learning Outcomes



Through this project, I practiced:



Web UI automation using Playwright

JavaScript-based test automation

Functional and negative testing

Playwright locator strategies

Assertions and validations

Test hooks

Reusable helper functions

Test organization

HTML test reporting

Git and GitHub project management

🔮 Future Improvements







The project can be further enhanced with:



Page Object Model (POM)

Data-driven testing

Playwright fixtures

Environment configuration

API testing

Advanced reporting

Screenshots and video capture

GitHub Actions CI/CD

====================================================================================================================================

👨‍💻 Author

Debojyoti Das

QA / Manual Testing | Playwright Automation | API Testing

GitHub: https://github.com/Dev-Debojyoti




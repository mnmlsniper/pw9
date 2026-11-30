import { test, expect } from '@playwright/test';
import {faker} from '@faker-js/faker';
// todo унести в конфиги
const URL = 'https://realworld.qa.guru/';
/* function getTrim (username) {
    const usernameTrim = username.trim();
    return usernameTrim;
// return username.trim();
}
*/
// Это функция просто для примера
const getTrim = (username) => {
    
    const usernameTrim = username.trim();
   
    return usernameTrim;
    };

test('Пользователь может зарегистрироваться используя логин и пароль', async ({ page }) => {
// Arrange  подготовка данных и окружение
// Подготовили пользователя
const username = faker.internet.username();
const email = faker.internet.email();
const password = faker.internet.password({ length: 10, prefix: 'Sniper'});
// Открыли главную страницу
  await page.goto(URL);

//Act
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  // todo не рекомендую использовать функцию в передаваемых данных
  await page.getByRole('textbox', { name: 'Your Name' }).fill(getTrim(username));
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign up' }).click();

// Assert проверка ожидаемого и фактического результата
  await expect(page.getByRole('navigation')).toContainText(username);
});


import { test, expect } from '@playwright/test';

test.only('Пользователь может сделать заказ', async ({ page }) => {
  await page.goto('file:///Users/sniper/pw9/burger-order.html');

  await page.getByRole('textbox', { name: 'Имя клиента:' }).click();
  await page.getByRole('textbox', { name: 'Имя клиента:' }).fill('sniper');
  // await page.locator(#customerName).click();
    // await page.locator(#customerName).click();


  //await page.getByPlaceholder('Введите имя').click();
  await page.getByRole('combobox', { name: 'ТиП бургера:' }).selectOption('Чизбургер');
  await page.getByRole('radio', { name: 'Большой ' }).check();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: 'Заказать бургер' }).click();


    // todo улучшить
  await expect(page.getByRole('heading', { name: '✅ Заказ принят1!'})).toBeVisible();

/*
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).click();
  await page.getByRole('textbox', { name: 'Your Name' }).fill('sniper');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('sniper2511261@ya.ru');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Cyfqgth1234');
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page.getByRole('navigation')).toContainText('sniper');

*/
});
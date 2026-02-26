import { test, expect } from '@playwright/test'

test('Q1:Login as Bank Manager and manage customers', async ({ page }) => {
  
  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login')
  await expect(page).toHaveTitle(/XYZ Bank/)

  const loginButton = page.getByText('Bank Manager Login')
  await expect(loginButton).toBeVisible()
  await page.getByRole('button', { name: 'Bank Manager Login' }).click()

  //Create 7 customers
  const addCust = page.getByText('Add Customer')
  await expect(addCust).toBeVisible()
  await page.getByRole('button', { name: 'Add Customer' }).click()

  //Cust1
  await page.getByPlaceholder('First Name').fill('Christopher')
  await page.getByPlaceholder('Last Name').fill('Connely')
  await page.getByPlaceholder('Post Code').fill('L789C349')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Cust2
  await page.getByPlaceholder('First Name').fill('Frank')
  await page.getByPlaceholder('Last Name').fill('Christopher')
  await page.getByPlaceholder('Post Code').fill('A897N450')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Cust3
  await page.getByPlaceholder('First Name').fill('Christopher')
  await page.getByPlaceholder('Last Name').fill('Minka')
  await page.getByPlaceholder('Post Code').fill('M098Q585')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Cust4
  await page.getByPlaceholder('First Name').fill('Connely')
  await page.getByPlaceholder('Last Name').fill('Jackson')
  await page.getByPlaceholder('Post Code').fill('L789C349')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Cust5
  await page.getByPlaceholder('First Name').fill('Jackson')
  await page.getByPlaceholder('Last Name').fill('Frank')
  await page.getByPlaceholder('Post Code').fill('L789C349')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Cust6
  await page.getByPlaceholder('First Name').fill('Minka')
  await page.getByPlaceholder('Last Name').fill('Jackson')
  await page.getByPlaceholder('Post Code').fill('A897N450')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Cust7
  await page.getByPlaceholder('First Name').fill('Jackson')
  await page.getByPlaceholder('Last Name').fill('Connely')
  await page.getByPlaceholder('Post Code').fill('L789C349')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Add Customer' }).click()

  //Verify all customers are inserted in the table
  const Cust = page.getByText('Customers')
  await expect(Cust).toBeVisible()
  await page.getByRole('button', { name: 'Customers' }).click()

  const cust1 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(5)
  await expect(cust1.locator('td').nth(0)).toHaveText('Christopher')
  await expect(cust1.locator('td').nth(1)).toHaveText('Connely')
  await expect(cust1.locator('td').nth(2)).toHaveText('L789C349')

  const cust2 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(6)
  await expect(cust2.locator('td').nth(0)).toHaveText('Frank')
  await expect(cust2.locator('td').nth(1)).toHaveText('Christopher')
  await expect(cust2.locator('td').nth(2)).toHaveText('A897N450')

  const cust3 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(7)
  await expect(cust3.locator('td').nth(0)).toHaveText('Christopher')
  await expect(cust3.locator('td').nth(1)).toHaveText('Minka')
  await expect(cust3.locator('td').nth(2)).toHaveText('M098Q585')

  const cust4 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(8)
  await expect(cust4.locator('td').nth(0)).toHaveText('Connely')
  await expect(cust4.locator('td').nth(1)).toHaveText('Jackson')
  await expect(cust4.locator('td').nth(2)).toHaveText('L789C349')

  const cust5 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(9)
  await expect(cust5.locator('td').nth(0)).toHaveText('Jackson')
  await expect(cust5.locator('td').nth(1)).toHaveText('Frank')
  await expect(cust5.locator('td').nth(2)).toHaveText('L789C349')

  const cust6 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(10)
  await expect(cust6.locator('td').nth(0)).toHaveText('Minka')
  await expect(cust6.locator('td').nth(1)).toHaveText('Jackson')
  await expect(cust6.locator('td').nth(2)).toHaveText('A897N450')

  const cust7 = page.locator('body > div.ng-scope > div > div.ng-scope > div > div.ng-scope > div > div > table > tbody > tr').nth(11)
  await expect(cust7.locator('td').nth(0)).toHaveText('Jackson')
  await expect(cust7.locator('td').nth(1)).toHaveText('Connely')
  await expect(cust7.locator('td').nth(2)).toHaveText('L789C349')


  //Delete specific customers
  await cust5.locator('td').nth(4).getByRole('button', { name: 'Delete' }).click()
  await cust1.locator('td').nth(4).getByRole('button', { name: 'Delete' }).click()
  


});

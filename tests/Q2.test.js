import { test, expect } from '@playwright/test'

test('Q2:Login as Customer and perform transaction', async ({ page }) => {
  
  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login')
  await expect(page).toHaveTitle(/XYZ Bank/)

  const loginButton = page.getByText('Customer Login')
  await expect(loginButton).toBeVisible()
  await page.getByRole('button', { name: 'Customer Login' }).click()

  //Choose Your Name as Hermoine Granger and Login
  await page.locator('#userSelect').click() 
  await page.selectOption('select[name="userSelect"]','Hermoine Granger')

  const loginButton2 = page.getByText('Login')
  await expect(loginButton2).toBeVisible()
  await page.getByRole('button', { name: 'Login' }).click()
  await expect(page.getByText('Welcome Hermoine Granger !!')).toBeVisible()

  //Choose “1003” in the drop down
  await page.locator('#accountSelect').click() 
  await page.selectOption('select[name="accountSelect"]','1003')
  await expect(page.getByText('Account Number : 1003')).toBeVisible()

  //Credit 50000
  const depositButton = page.getByText('Deposit')
  await expect(depositButton).toBeVisible()
  await page.getByRole('button', { name: 'Deposit' }).click()
  await expect(page.getByText('Amount to be Deposited :')).toBeVisible()  

  await page.getByPlaceholder('amount').fill('50000')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Deposit' }).click()
  await expect(page.getByText('Deposit Successful')).toBeVisible()
  await expect(page.getByText('Balance : 50000')).toBeVisible()

  //Debit 3000
  const withdrawButton = page.getByText('Withdrawl')
  await expect(withdrawButton).toBeVisible()
  await page.getByRole('button', { name: 'Withdrawl' }).click()
  await expect(page.getByText('Amount to be Withdrawn :')).toBeVisible() 

  await page.getByPlaceholder('amount').fill('3000')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Withdraw' }).click()
  await expect(page.getByText('Transaction successful')).toBeVisible()
  await expect(page.getByText('Balance : 47000')).toBeVisible()

  //Debit 2000
  await page.getByPlaceholder('amount').fill('2000')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Withdraw' }).click()
  await expect(page.getByText('Transaction successful')).toBeVisible()
  await expect(page.getByText('Balance : 45000')).toBeVisible()

  //Credit 5000
  await page.getByRole('button', { name: 'Deposit' }).click()
  await expect(page.getByText('Amount to be Deposited :')).toBeVisible() 
  await page.getByPlaceholder('amount').fill('5000')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Deposit' }).click()
  await expect(page.getByText('Deposit Successful')).toBeVisible()
  await expect(page.getByText('Balance : 50000')).toBeVisible()

  //Debit 10000
  await page.getByRole('button', { name: 'Withdrawl' }).click()
  await expect(page.getByText('Amount to be Withdrawn :')).toBeVisible() 
  await page.getByPlaceholder('amount').fill('10000')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Withdraw' }).click()
  await expect(page.getByText('Transaction successful')).toBeVisible()
  await expect(page.getByText('Balance : 40000')).toBeVisible()

  //Debit 15000
  await page.getByPlaceholder('amount').fill('15000')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Withdraw' }).click()
  await expect(page.getByText('Transaction successful')).toBeVisible()
  await expect(page.getByText('Balance : 25000')).toBeVisible()

  //Credit 1500
  await page.getByRole('button', { name: 'Deposit' }).click()
  await expect(page.getByText('Amount to be Deposited :')).toBeVisible() 
  await page.getByPlaceholder('amount').fill('1500')
  await page.locator('form[name="myForm"]').getByRole('button', { name: 'Deposit' }).click()
  await expect(page.getByText('Deposit Successful')).toBeVisible()
  await expect(page.getByText('Balance : 26500')).toBeVisible()
 

  const logoutButton = page.getByText('Logout')
  await expect(logoutButton).toBeVisible()
  await page.getByRole('button', { name: 'Logout' }).click()

});
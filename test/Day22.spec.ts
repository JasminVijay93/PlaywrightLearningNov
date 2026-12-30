import { test, expect } from '@playwright/test';

test('Practice all locators and web interactions', async ({ page }) => {

  // Create a practice webpage
  await page.setContent(`
    <h1>Registration Form</h1>

    <label for="firstname">First Name</label>
    <input id="firstname" placeholder="Enter first name">

    <label for="lastname">Last Name</label>
    <input id="lastname">

    <input type="email" data-testid="email">

    <input id="password" type="password">

    <input name="mobile" type="tel">

    <label>
      <input type="radio" name="gender"> Female
    </label>

    <label>
      <input type="radio" name="gender"> Male
    </label>

    <label>
      <input type="checkbox" id="sports"> Sports
    </label>

    <label>
      <input type="checkbox" id="music"> Music
    </label>

    <label for="country">Country</label>
    <select id="country">
      <option value="">Select country</option>
      <option value="UK">United Kingdom</option>
      <option value="IN">India</option>
    </select>

    <img alt="Company Logo" width="50" height="50"
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3C/svg%3E">

    <span title="Information">Please complete the form</span>

    <label for="upload">Upload Document</label>
    <input id="upload" type="file">

    <button onclick="document.getElementById('result').textContent='Registration successful'">
      Submit
    </button>

    <p id="result"></p>
  `);

  // 1. getByText
  await expect(page.getByText('Registration Form'))
    .toBeVisible();

  // 2. getByPlaceholder
  await page.getByPlaceholder('Enter first name')
    .fill('Jasmin');

  // 3. getByLabel
  await page.getByLabel('Last Name')
    .fill('Vijay');

  // 4. getByTestId
  await page.getByTestId('email')
    .fill('test@example.com');

  // 5. CSS locator using ID
  await page.locator('#password')
    .fill('Test123');

  // 6. XPath locator
  await page.locator('//input[@name="mobile"]')
    .fill('07700090000');

  // 7. Radio button using getByRole
  await page.getByRole('radio', { name: 'Female' })
    .check();

  await expect(
    page.getByRole('radio', { name: 'Female' })
  ).toBeChecked();

  // 8. Checkbox
  await page.getByRole('checkbox', { name: 'Sports' })
    .check();

  await page.getByRole('checkbox', { name: 'Music' })
    .check();

  await expect(page.locator('#sports')).toBeChecked();

  // 9. Uncheck checkbox
  await page.locator('#music').uncheck();

  await expect(page.locator('#music')).not.toBeChecked();

  // 10. Dropdown
  await page.getByLabel('Country')
    .selectOption({ label: 'United Kingdom' });

  await expect(page.locator('#country'))
    .toHaveValue('UK');

  // 11. getByAltText
  await expect(page.getByAltText('Company Logo'))
    .toBeVisible();

  // 12. getByTitle
  await expect(page.getByTitle('Information'))
    .toHaveText('Please complete the form');

  // 13. File upload
  await page.getByLabel('Upload Document')
    .setInputFiles({
      name: 'sample.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Playwright sample document')
    });

  // Verify selected file
  await expect(page.locator('#upload'))
    .toHaveValue(/sample\.txt$/);

  // 14. Submit button
  await page.getByRole('button', { name: 'Submit' })
    .click();

  // 15. Verify successful registration
  await expect(page.locator('#result'))
    .toHaveText('Registration successful');

  console.log('All interactions completed successfully');

});
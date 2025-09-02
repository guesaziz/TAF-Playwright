import { test, expect } from '../src/fixtures/test.fixtures';
import { DataGenerator } from '../src/utils/DataGenerator';

test.describe('Contacts Management', () => {
  let contactData: any;

  test.beforeAll(async ({ browser }) => {
    // Login once before all tests
    const context = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new LoginPage(page);
    
    await page.goto('/');
    await loginPage.login(process.env.TEST_EMAIL!, process.env.TEST_PASSWORD!);
    
    // Save authentication state
    await context.storageState({ path: 'auth.json' });
    await context.close();
  });

  test.beforeEach(async ({ page }) => {
    // Reuse authentication state
    await page.context().storageState({ path: 'auth.json' });
    contactData = DataGenerator.generateContact();
  });

  test('Should create a new contact', async ({ contactsPage }) => {
    await contactsPage.navigate();
    await contactsPage.waitForPageReady();
    
    const initialCount = await contactsPage.getContactsCount();
    
    await contactsPage.createNewContact(contactData);
    
    const newCount = await contactsPage.getContactsCount();
    expect(newCount).toBe(initialCount + 1);
    
    const contactExists = await contactsPage.isContactExists(contactData.email);
    expect(contactExists).toBeTruthy();
  });

  test('Should search for a contact', async ({ contactsPage }) => {
    await contactsPage.navigate();
    await contactsPage.waitForPageReady();
    
    // Create a contact first
    await contactsPage.createNewContact(contactData);
    
    // Search for the contact
    await contactsPage.searchContact(contactData.email);
    
    const searchResults = await contactsPage.getContactsCount();
    expect(searchResults).toBe(1);
    
    const contactExists = await contactsPage.isContactExists(contactData.email);
    expect(contactExists).toBeTruthy();
  });

  test('Should edit a contact', async ({ contactsPage }) => {
    await contactsPage.navigate();
    await contactsPage.waitForPageReady();
    
    // Create a contact
    await contactsPage.createNewContact(contactData);
    
    // Edit the contact
    await contactsPage.editContact(contactData.email);
    
    const newEmail = DataGenerator.generateEmail();
    await contactsPage.fillInput(contactsPage.emailInput, newEmail);
    await contactsPage.clickElement(contactsPage.saveButton);
    
    const oldContactExists = await contactsPage.isContactExists(contactData.email);
    expect(oldContactExists).toBeFalsy();
    
    const newContactExists = await contactsPage.isContactExists(newEmail);
    expect(newContactExists).toBeTruthy();
  });

  test('Should delete a contact', async ({ contactsPage }) => {
    await contactsPage.navigate();
    await contactsPage.waitForPageReady();
    
    // Create a contact
    await contactsPage.createNewContact(contactData);
    
    const initialCount = await contactsPage.getContactsCount();
    
    // Delete the contact
    await contactsPage.deleteContact(contactData.email);
    
    const newCount = await contactsPage.getContactsCount();
    expect(newCount).toBe(initialCount - 1);
    
    const contactExists = await contactsPage.isContactExists(contactData.email);
    expect(contactExists).toBeFalsy();
  });
});
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';

export class ContactsPage extends BasePage {
  // Locators
  private readonly addContactButton: Locator;
  private readonly searchInput: Locator;
  private readonly contactsTable: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneInput: Locator;
  private readonly saveButton: Locator;
  private readonly cancelButton: Locator;
  private readonly deleteButton: Locator;
  private readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    super(page, '/contacts');
    
    this.addContactButton = page.locator('button:has-text("Add Contact")');
    this.searchInput = page.locator('input[placeholder="Search"]');
    this.contactsTable = page.locator('table.contacts-table');
    this.firstNameInput = page.locator('input[name="first_name"]');
    this.lastNameInput = page.locator('input[name="last_name"]');
    this.emailInput = page.locator('input[name="email"]');
    this.phoneInput = page.locator('input[name="phone"]');
    this.saveButton = page.locator('button:has-text("Save")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
    this.deleteButton = page.locator('button.delete-btn');
    this.confirmDeleteButton = page.locator('button:has-text("Confirm")');
  }

  async waitForPageReady(): Promise<void> {
    await this.waitForElement(this.addContactButton);
    await this.waitForElement(this.contactsTable);
  }

  async createNewContact(contactData: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  }): Promise<void> {
    await this.clickElement(this.addContactButton);
    await this.fillInput(this.firstNameInput, contactData.firstName);
    await this.fillInput(this.lastNameInput, contactData.lastName);
    await this.fillInput(this.emailInput, contactData.email);
    
    if (contactData.phone) {
      await this.fillInput(this.phoneInput, contactData.phone);
    }
    
    await this.clickElement(this.saveButton);
    await this.page.waitForLoadState('networkidle');
  }

  async searchContact(searchTerm: string): Promise<void> {
    await this.fillInput(this.searchInput, searchTerm);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1000);
  }

  async getContactByEmail(email: string): Promise<Locator> {
    return this.page.locator(`tr:has-text("${email}")`);
  }

  async editContact(email: string): Promise<void> {
    const contactRow = await this.getContactByEmail(email);
    await contactRow.locator('button.edit-btn').click();
  }

  async deleteContact(email: string): Promise<void> {
    const contactRow = await this.getContactByEmail(email);
    await contactRow.locator('button.delete-btn').click();
    await this.clickElement(this.confirmDeleteButton);
    await this.page.waitForLoadState('networkidle');
  }

  async getContactsCount(): Promise<number> {
    const rows = await this.page.locator('tbody tr').all();
    return rows.length;
  }

  async isContactExists(email: string): Promise<boolean> {
    const contact = await this.getContactByEmail(email);
    return await contact.isVisible();
  }
}
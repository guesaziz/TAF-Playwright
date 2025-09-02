import { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';

export abstract class BasePage {
  protected page: Page;
  protected logger: Logger;
  protected pageUrl: string;

  constructor(page: Page, pageUrl: string = '') {
    this.page = page;
    this.pageUrl = pageUrl;
    this.logger = new Logger(this.constructor.name);
  }

  async navigate(): Promise<void> {
    this.logger.info(`Navigating to ${this.pageUrl}`);
    await this.page.goto(this.pageUrl);
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `./test-results/screenshots/${name}.png`,
      fullPage: true 
    });
  }

  async waitForElement(locator: Locator, timeout: number = 30000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async clickElement(locator: Locator): Promise<void> {
    await this.waitForElement(locator);
    await locator.click();
    this.logger.info(`Clicked on element: ${locator}`);
  }

  async fillInput(locator: Locator, value: string): Promise<void> {
    await this.waitForElement(locator);
    await locator.fill(value);
    this.logger.info(`Filled input with value: ${value}`);
  }

  async getText(locator: Locator): Promise<string> {
    await this.waitForElement(locator);
    return await locator.textContent() || '';
  }

  async isElementVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  abstract waitForPageReady(): Promise<void>;
}
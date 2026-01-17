export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.inventoryContainer = page.locator('.inventory_list');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async isLoaded() {
    return this.inventoryContainer.isVisible();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  async getUrl() {
    return this.page.url();
  }
}

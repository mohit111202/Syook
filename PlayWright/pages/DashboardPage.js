const BasePage = require('./BasePage');

class DashboardPage extends BasePage {
    constructor(page) {
        super(page);

        this.profileButton = page.getByRole('button', { name: 'Profile' });
        this.logoutButton = page.getByRole('button', { name: 'Logout' });
        this.searchInput = page.getByPlaceholder('Search products...');
        this.userDisplayName = page.locator('text=Admin User, text=User, text=Guest User').first();
        this.navAllProducts = page.getByText('All Products');
        this.navElectronics = page.getByRole('navigation').getByText('Electronics');
        this.navComputers = page.getByRole('navigation').getByText('Computers');
        this.navAudio = page.getByRole('navigation').getByText('Audio');
        this.navGaming = page.getByRole('navigation').getByText('Gaming');
    }

    async isLoggedIn() {
        await this.logoutButton.waitFor({ state: 'visible', timeout: 10000 });
        return await this.logoutButton.isVisible();
    }

    async getUserDisplayInfo() {
        await this.profileButton.waitFor({ state: 'visible', timeout: 10000 });
        return {
            profileVisible: await this.profileButton.isVisible(),
            logoutVisible: await this.logoutButton.isVisible(),
        };
    }

    async logout() {
        await this.logoutButton.click();
    }

    async clickProfile() {
        await this.profileButton.click();
    }

    async isSearchVisible() {
        await this.searchInput.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
        return await this.searchInput.isVisible();
    }
}

module.exports = DashboardPage;

class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    }

    async getTitle() {
        return await this.page.title();
    }

    async getUrl() {
        return this.page.url();
    }

    async waitForElement(locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async getText(locator) {
        await this.waitForElement(locator);
        return await locator.textContent();
    }

    async isVisible(locator) {
        return await locator.isVisible();
    }

    async screenshot(name) {
        await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    }
}

module.exports = BasePage;

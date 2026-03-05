const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        this.loginForm = page.locator('form').first();
        this.emailInput = this.loginForm.getByLabel('Email Address');
        this.passwordInput = this.loginForm.getByLabel('Password');
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
        this.rememberMeCheckbox = this.loginForm.getByLabel('Remember me for 30 days');
        this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password?' });
        this.createAccountButton = page.getByRole('button', { name: 'Create New Account' });

        this.pageHeading = page.getByRole('heading', { name: 'ShopHub Pro' }).first();
        this.subHeading = page.getByText('Sign in to your account to continue shopping');
        this.errorMessage = page.locator('.error-message, [class*="error"], [role="alert"]');
        this.errorBanner = page.locator('text=Invalid email or password');

        this.emailValidationHint = page.getByText('Please enter a valid email address');
        this.passwordValidationHint = page.getByText('Password must be at least 6 characters');
    }

    async goto() {
        await this.navigate('https://bugbash.syook.com/');
        await this.signInButton.waitFor({ state: 'visible' });
    }

    async login(email, password) {
        if (email !== undefined && email !== null) {
            await this.emailInput.fill(email);
        }
        if (password !== undefined && password !== null) {
            await this.passwordInput.fill(password);
        }
        await this.signInButton.click();
    }

    async getEmailValue() {
        return await this.emailInput.inputValue();
    }

    async getPasswordValue() {
        return await this.passwordInput.inputValue();
    }

    async isErrorBannerVisible() {
        return await this.errorBanner.isVisible();
    }

    async getErrorBannerText() {
        await this.errorBanner.waitFor({ state: 'visible', timeout: 5000 });
        return await this.errorBanner.textContent();
    }

    async checkRememberMe() {
        await this.rememberMeCheckbox.check();
    }

    async uncheckRememberMe() {
        await this.rememberMeCheckbox.uncheck();
    }

    async isRememberMeChecked() {
        return await this.rememberMeCheckbox.isChecked();
    }

    async clickForgotPassword() {
        await this.forgotPasswordLink.click();
    }

    async clickCreateAccount() {
        await this.createAccountButton.click();
    }

    async isLoginFormVisible() {
        return (
            await this.emailInput.isVisible() &&
            await this.passwordInput.isVisible() &&
            await this.signInButton.isVisible()
        );
    }

    async isPageHeadingVisible() {
        return await this.pageHeading.isVisible();
    }

    async clearEmailField() {
        await this.emailInput.clear();
    }

    async clearPasswordField() {
        await this.passwordInput.clear();
    }

    async clearAllFields() {
        await this.clearEmailField();
        await this.clearPasswordField();
    }

    async getEmailValidationMessage() {
        return await this.emailInput.evaluate((el) => el.validationMessage);
    }

    async getPasswordValidationMessage() {
        return await this.passwordInput.evaluate((el) => el.validationMessage);
    }

    async isEmailRequired() {
        return await this.emailInput.evaluate((el) => el.required);
    }

    async isPasswordRequired() {
        return await this.passwordInput.evaluate((el) => el.required);
    }
}

module.exports = LoginPage;

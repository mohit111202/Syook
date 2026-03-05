const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const loginData = require('../test-data/login-data.json');

test.describe('Login Functionality', () => {
    let loginPage;
    let dashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        await loginPage.goto();
    });

    // --- UI ELEMENT TESTS ---

    test('TC-01: Login page displays all UI elements with correct title', async ({ page }) => {
        const title = await loginPage.getTitle();
        expect(title).toContain('ShopHub Pro');
        await expect(loginPage.pageHeading).toBeVisible();
        await expect(loginPage.subHeading).toBeVisible();
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.signInButton).toBeVisible();
        await expect(loginPage.rememberMeCheckbox).toBeVisible();
        await expect(loginPage.forgotPasswordLink).toBeVisible();
        await expect(loginPage.createAccountButton).toBeVisible();
    });

    test('TC-02: Fields are required, empty by default, checkbox unchecked', async () => {
        expect(await loginPage.isEmailRequired()).toBe(true);
        expect(await loginPage.isPasswordRequired()).toBe(true);
        expect(await loginPage.getEmailValue()).toBe('');
        expect(await loginPage.getPasswordValue()).toBe('');
        expect(await loginPage.isRememberMeChecked()).toBe(false);
    });

    test('TC-03: Demo account credentials are visible on login page', async ({ page }) => {
        await expect(page.getByText('Demo Accounts (for testing):')).toBeVisible();
        await expect(page.getByText('admin@shophub.com / admin123')).toBeVisible();
        await expect(page.getByText('user@example.com / user123')).toBeVisible();
        await expect(page.getByText('guest@demo.com / guest123')).toBeVisible();
    });

    // --- POSITIVE FLOW TESTS ---

    test('TC-04: Admin login succeeds and dashboard shows profile, logout, search', async () => {
        const { email, password } = loginData.validCredentials.admin;
        await loginPage.login(email, password);
        expect(await dashboardPage.isLoggedIn()).toBe(true);
        const info = await dashboardPage.getUserDisplayInfo();
        expect(info.profileVisible).toBe(true);
        expect(info.logoutVisible).toBe(true);
        expect(await dashboardPage.isSearchVisible()).toBe(true);
    });

    test('TC-05: User login succeeds', async () => {
        const { email, password } = loginData.validCredentials.user;
        await loginPage.login(email, password);
        expect(await dashboardPage.isLoggedIn()).toBe(true);
    });

    test('TC-06: Guest login succeeds', async () => {
        const { email, password } = loginData.validCredentials.guest;
        await loginPage.login(email, password);
        expect(await dashboardPage.isLoggedIn()).toBe(true);
    });

    test('TC-07: Logout redirects back to login page', async () => {
        const { email, password } = loginData.validCredentials.admin;
        await loginPage.login(email, password);
        expect(await dashboardPage.isLoggedIn()).toBe(true);
        await dashboardPage.logout();
        await expect(loginPage.signInButton).toBeVisible();
    });

    // --- NEGATIVE FLOW TESTS ---

    test('TC-08: Wrong email and wrong password shows error', async () => {
        await loginPage.login('wrong@email.com', 'wrongpassword');
        const errorText = await loginPage.getErrorBannerText();
        expect(errorText).toContain('Invalid email or password');
    });

    test('TC-09: Valid email with wrong password shows error', async () => {
        await loginPage.login('admin@shophub.com', 'wrongpassword');
        const errorText = await loginPage.getErrorBannerText();
        expect(errorText).toContain('Invalid email or password');
    });

    test('TC-10: Wrong email with valid password shows error', async () => {
        await loginPage.login('nonexistent@shophub.com', 'admin123');
        const errorText = await loginPage.getErrorBannerText();
        expect(errorText).toContain('Invalid email or password');
    });

    test('TC-11: SQL injection and special input are handled safely', async () => {
        const sqlCred = loginData.invalidCredentials.find((c) => c.description.includes('SQL'));
        await loginPage.login(sqlCred.email, sqlCred.password);
        const validationMsg = await loginPage.getEmailValidationMessage();
        expect(validationMsg.length).toBeGreaterThan(0);

        await loginPage.goto();
        const spacesCred = loginData.invalidCredentials.find((c) => c.description.includes('spaces'));
        await loginPage.login(spacesCred.email, spacesCred.password);
        expect(await loginPage.isLoginFormVisible()).toBe(true);
    });

    // --- EMPTY FIELD VALIDATION ---

    test('TC-12: Empty fields trigger browser validation and block submission', async () => {
        await loginPage.signInButton.click();
        expect(await loginPage.getEmailValidationMessage()).toBeTruthy();
        expect(await loginPage.isLoginFormVisible()).toBe(true);

        await loginPage.passwordInput.fill('admin123');
        await loginPage.signInButton.click();
        expect(await loginPage.getEmailValidationMessage()).toBeTruthy();

        await loginPage.clearAllFields();
        await loginPage.emailInput.fill('admin@shophub.com');
        await loginPage.signInButton.click();
        expect(await loginPage.getPasswordValidationMessage()).toBeTruthy();
    });

    // --- INVALID EMAIL FORMAT ---

    test('TC-13: Invalid email formats are rejected by browser validation', async () => {
        for (const data of loginData.invalidEmailFormats) {
            await loginPage.clearAllFields();
            await loginPage.emailInput.fill(data.email);
            await loginPage.passwordInput.fill(data.password);
            await loginPage.signInButton.click();
            const msg = await loginPage.getEmailValidationMessage();
            expect(msg.length, `Expected validation error for: ${data.description}`).toBeGreaterThan(0);
        }
    });

    // --- BOUNDARY TESTS ---

    test('TC-14: Boundary values - short password, long email, special chars', async () => {
        const { shortPassword, longEmail, specialCharsPassword } = loginData.boundaryTests;

        await loginPage.login(shortPassword.email, shortPassword.password);
        const isErrorOrLogin = (await loginPage.errorBanner.isVisible({ timeout: 3000 }).catch(() => false))
            || (await loginPage.isLoginFormVisible());
        expect(isErrorOrLogin).toBe(true);

        await loginPage.goto();
        await loginPage.login(longEmail.email, longEmail.password);
        expect(await loginPage.getErrorBannerText()).toContain('Invalid email or password');

        await loginPage.goto();
        await loginPage.login(specialCharsPassword.email, specialCharsPassword.password);
        expect(await loginPage.getErrorBannerText()).toContain('Invalid email or password');
    });

    // --- REMEMBER ME ---

    test('TC-15: Remember Me checkbox can be toggled on and off', async () => {
        expect(await loginPage.isRememberMeChecked()).toBe(false);
        await loginPage.checkRememberMe();
        expect(await loginPage.isRememberMeChecked()).toBe(true);
        await loginPage.uncheckRememberMe();
        expect(await loginPage.isRememberMeChecked()).toBe(false);
    });
});

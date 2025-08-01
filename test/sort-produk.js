const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Google Search Test', function () {
    let driver;

    it('Visit SauceDemo dan cek page title', async function () {
        const options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();

        await driver.get('https://www.saucedemo.com');
        await driver.wait(until.titleIs('Swag Labs'), 5000);
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs', 'Page title should be "Swag Labs"');
    });

    it('Tes Uji Login ke SauceDemo', async function () {
        let inputUsername = await driver.findElement(By.id('user-name'));
        let inputPassword = await driver.findElement(By.id('password'));
        let buttonLogin = await driver.findElement(By.id('login-button'));

        await inputUsername.sendKeys('standard_user');
        await inputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();
        await driver.sleep(2000);

        const inventoryContainer = await driver.findElement(By.className('inventory_container'));
        assert.ok(await inventoryContainer.isDisplayed(), 'Inventory container should be displayed after login');
    });

// Uji Tes untuk mengurutkan produk dari A ke Z
    it('Urutkan produk dari A ke Z dengan Klik Button', async function () {
        const sortDropdown = await driver.findElement(By.className('product_sort_container'));

// Button klik untuk menampilkan opsi
        await sortDropdown.sendKeys('az');
        await sortDropdown.sendKeys('za');
        await sortDropdown.sendKeys('lohi');
        await sortDropdown.sendKeys('hilo');
        await sortDropdown.click();

        await driver.sleep(5000);

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });
});
});


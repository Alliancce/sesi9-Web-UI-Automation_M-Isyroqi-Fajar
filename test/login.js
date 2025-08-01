const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Google Search Test', function () {
    let driver;
    it('Visit SauceDemo dan cek page title', async function () {
        options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder().forBrowser('chrome').build();

        await driver.get('https://www.saucedemo.com');
        await driver.wait(until.titleIs('Swag Labs'), 2000);
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs', 'Page title should be "Swag Labs"');
    });

// Test untuk login ke SauceDemo
    it('Login ke SauceDemo', async function () {
        let inputUsername = await driver.findElement(By.id('user-name'));
        let inputPassword = await driver.findElement(By.id('password'));
        let buttonLogin = await driver.findElement(By.id('login-button'));

        await inputUsername.sendKeys('standard_user');
        await inputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();

        await driver.sleep(2000);
            
// Untuk mengecek elemen setelah login berhasil
    const inventoryContainer = await driver.findElement(By.className('inventory_container'));
        assert.ok(await inventoryContainer.isDisplayed(), 'Inventory container should be displayed after login');
        });
        
// Setelah semua test selesai, tutup browser
    after(async function () {
        if (driver) {
            await driver.quit();
            }
        });
    });

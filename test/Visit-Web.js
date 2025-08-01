const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Google Search Test', function () {
    let driver;

// Test untuk mencoba mengunjungi halaman SauceDemo
    it('Visit SauceDemo dan cek page title', async function () {
        options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder().forBrowser('chrome').build();

        await driver.get('https://www.saucedemo.com');
        await driver.wait(until.titleIs('Swag Labs'), 5000);
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs', 'Page title should be "Swag Labs"');
    });

    after(async function () {
// Tutup browser setelah semua test selesai
        if (driver) {
            await driver.quit();
        }
    });
});
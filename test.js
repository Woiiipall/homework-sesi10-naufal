const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('SauceDemo UI Test - Sesi 10 (Advanced Part 1)', function () {
    let driver;

    this.timeout(30000);

    beforeEach(async function () {
        let options = new chrome.Options();
        options.addArguments('--incognito', '--no-sandbox', '--disable-dev-shm-usage');

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
            
        await driver.manage().setTimeouts({ implicit: 5000 });
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('Skenario 1: Login Sukses & Sort Z-A', async function () {
        await driver.get('https://www.saucedemo.com');

        await driver.findElement(By.css('[data-test="username"]')).sendKeys('standard_user');
        await driver.findElement(By.css('[data-test="password"]')).sendKeys('secret_sauce');
        await driver.findElement(By.css('#login-button')).click();

        await driver.wait(until.elementLocated(By.className('inventory_list')), 10000);

        let dropdownSort = await driver.findElement(By.css('[data-test="product-sort-container"]'));
        await dropdownSort.click();
        
        let zaOption = await driver.findElement(By.css('option[value="za"]'));
        await zaOption.click();

        let firstItem = await driver.findElement(By.className('inventory_item_name'));
        let itemName = await firstItem.getText();
        
        console.log('Item Pertama (Z-A):', itemName);
        assert.strictEqual(itemName, 'Test.allTheThings() T-Shirt (Red)');
    });

    it('Skenario 2: Cek Halaman Login', async function () {
        await driver.get('https://www.saucedemo.com');
        let title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
    });

});
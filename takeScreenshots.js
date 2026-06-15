const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const outDir = 'C:\\Users\\User\\.gemini\\antigravity\\brain\\9bb3b80a-0897-454c-92c8-1d34f0b63e89';
const baseUrl = 'http://localhost:5173';

(async () => {
    console.log('Launching browser...');
    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1280, height: 900 }
    });
    const page = await context.newPage();

    console.log('1. Home Page');
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, 'screenshot_home.png'), fullPage: true });

    console.log('2. Full Menu Page');
    await page.goto(`${baseUrl}/menu`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, 'screenshot_menu.png'), fullPage: true });

    console.log('3. Combo Section');
    await page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button, div'));
        const comboBtn = buttons.find(b => b.textContent.toLowerCase().includes('combo') && !b.textContent.toLowerCase().includes('burger'));
        if(comboBtn) comboBtn.click();
    });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(outDir, 'screenshot_combo.png'), fullPage: true });

    console.log('Adding an item to Cart...');
    await page.evaluate(() => {
        const addBtns = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('Add to Cart'));
        if(addBtns.length > 0) addBtns[0].click();
    });
    await page.waitForTimeout(1000);

    console.log('4. Cart Page');
    await page.goto(`${baseUrl}/cart`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, 'screenshot_cart.png'), fullPage: true });

    console.log('5. Checkout Page');
    await page.evaluate(() => {
        const chkBtns = Array.from(document.querySelectorAll('button, a')).filter(b => b.textContent.toLowerCase().includes('checkout') || b.textContent.toLowerCase().includes('proceed'));
        if(chkBtns.length > 0) chkBtns[0].click();
    });
    await page.waitForTimeout(2000);
    // If it navigates to /checkout, wait networkidle
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: path.join(outDir, 'screenshot_checkout.png'), fullPage: true });

    console.log('Done screenshots.');
    await browser.close();
})();

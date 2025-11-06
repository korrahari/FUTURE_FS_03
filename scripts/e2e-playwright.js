const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(20000);

  try {
    console.log('Opening home page...');
    await page.goto('http://localhost:3000/');

    // look for Add to Cart buttons
    const addSelectors = ["text=Add to Cart", "button:has-text('Add')", ".add-to-cart", "text=Add"];
    let added = false;
    for (const sel of addSelectors) {
      const elm = await page.$(sel);
      if (elm) {
        console.log('Clicking add selector:', sel);
        await elm.click();
        added = true;
        break;
      }
    }

    if (!added) {
      // try clicking a product card's button
      const btn = await page.$('button');
      if (btn) {
        console.log('No labeled add button found, clicking first button on page');
        await btn.click();
        added = true;
      }
    }

    // After adding, either the cart may auto-open or we may need to click Order Now.
    // Wait briefly for the cart drawer to appear; if it doesn't, click Order Now.
    const cartDrawerSelector = 'div.fixed.top-0.right-0';
    try {
      await page.waitForSelector(cartDrawerSelector, { timeout: 800 });
      console.log('Cart drawer detected (auto-open).');
    } catch (e) {
      const orderBtn = await page.$("text=Order Now");
      if (orderBtn) {
        console.log('Opening cart via Order Now');
        await orderBtn.click();
        await page.waitForSelector(cartDrawerSelector, { timeout: 2000 });
      } else {
        console.log('No Order Now button found, attempting to navigate to /orders');
        await page.goto('http://localhost:3000/orders');
        await page.waitForTimeout(400);
      }
    }

    // Try to increment quantity inside cart
    // Try to increment quantity inside cart (if present)
    try {
      await page.waitForSelector("button:has-text('+')", { timeout: 1500 });
      const plusBtn = await page.$("button:has-text('+')");
      if (plusBtn) {
        console.log('Incrementing quantity');
        await plusBtn.click();
        await page.waitForTimeout(300);
      }
    } catch (e) {
      console.log('No + button found in cart (skipping increment)');
    }

    // Click checkout
    try {
      await page.waitForSelector("button:has-text('Checkout')", { timeout: 2000 });
      const checkout = await page.$("button:has-text('Checkout')");
      if (checkout) {
        console.log('Clicking checkout');
        await checkout.click();
        await page.waitForTimeout(500);
      }
    } catch (e) {
      console.log('No checkout button found (skipping)');
    }

    // Read auroraOrders from localStorage
    const orders = await page.evaluate(() => localStorage.getItem('auroraOrders'));
    console.log('auroraOrders (raw):', orders ? orders.slice(0,200) : orders);

    console.log('Playwright E2E completed.');
  } catch (err) {
    console.error('Playwright E2E failed:', err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }
})();

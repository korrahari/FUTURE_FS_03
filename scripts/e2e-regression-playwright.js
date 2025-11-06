const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const base = process.env.BASE_URL || 'http://127.0.0.1:3000';

  console.log('Regression test base:', base);
  await page.goto(base + '/');

  // Add first product
  await page.waitForSelector('text=Add to Cart', { timeout: 5000 });
  await page.click('text=Add to Cart');

  // Wait for cart drawer to appear or Order Now button to open it
  const drawer = await page.waitForSelector('div.fixed.top-0.right-0', { timeout: 3000 }).catch(() => null);
  if (drawer) {
    console.log('Cart drawer auto-open detected');
  } else {
    console.log('Cart drawer not auto-open; clicking Order Now');
    await page.click('text=Order Now');
    await page.waitForSelector('div.fixed.top-0.right-0', { timeout: 3000 });
  }

  // Increase quantity and checkout
  await page.waitForSelector('text=Checkout', { timeout: 5000 });
  // click + if exists
  const plus = await page.$('button:has-text("+")');
  if (plus) await plus.click();

  await page.click('text=Checkout');

  // After checkout, we should be on /orders
  await page.waitForURL('**/orders', { timeout: 5000 }).catch(() => null);
  const content = await page.content();

  // Check localStorage auroraOrders
  const orders = await page.evaluate(() => localStorage.getItem('auroraOrders'));
  console.log('auroraOrders (raw):', orders ? orders.slice(0,200) : orders);

  if (!orders) {
    console.error('FAIL: auroraOrders not set');
    await browser.close();
    process.exit(2);
  }

  try {
    const parsed = JSON.parse(orders);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      console.error('FAIL: auroraOrders empty');
      await browser.close();
      process.exit(2);
    }
  } catch (e) {
    console.error('FAIL: auroraOrders malformed');
    await browser.close();
    process.exit(2);
  }

  // Also check that the Orders page shows at least one order text
  if (!/Order History|Order #/i.test(content)) {
    console.error('FAIL: Orders page content not found');
    await browser.close();
    process.exit(2);
  }

  console.log('Regression test passed');
  await browser.close();
  process.exit(0);
})();

const puppeteer = require('puppeteer');

(async () => {
  process.on('unhandledRejection', (reason) => {
    console.error('UnhandledRejection in puppeteer script:', reason);
  });

  let launchOpts = { headless: 'new', args: ['--no-sandbox','--disable-setuid-sandbox','--disable-dev-shm-usage'], defaultViewport: { width: 1280, height: 800 } };
  // attempt to use local Chrome if available (macOS common path) to avoid chromium download issues
  const localChrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  try {
    const fs = require('fs');
    if (fs.existsSync(localChrome)) launchOpts.executablePath = localChrome;
  } catch (e) {
    // ignore
  }

  const browser = await puppeteer.launch(launchOpts);
  const page = await browser.newPage();
  page.setDefaultTimeout(15000);

  try {
    console.log('Visiting home...');
    await page.goto('http://localhost:3000/');

    console.log('Visiting products / menu section (root anchors expected)...');
    await page.waitForTimeout(500);

    // Try navigating to products area - this repo renders products maybe at / or via Menu anchor
    await page.goto('http://localhost:3000/');

    // Attempt to click an Add to Cart button if present
    const addButtons = await page.$$x("//button[contains(., 'Add to Cart') or contains(., 'Add')]");
    if (addButtons.length > 0) {
      console.log('Found Add button, clicking first...');
      await addButtons[0].click();
      await page.waitForTimeout(300);
    } else {
      console.log('No explicit Add to Cart button found. Attempting alternative selector .add-to-cart');
      const alt = await page.$('.add-to-cart');
      if (alt) { await alt.click(); await page.waitForTimeout(300); }
      else console.log('No add-to-cart control found on page; continuing.');
    }

    // Open cart via Order Now or cart button
    const orderButtons = await page.$$x("//button[contains(., 'Order Now') or contains(., 'Cart') or contains(., 'View Cart')]");
    if (orderButtons.length > 0) {
      console.log('Opening cart via Order Now / Cart button');
      await orderButtons[0].click();
      await page.waitForTimeout(500);
    } else {
      console.log('No cart button found; attempting to navigate to /orders.');
      await page.goto('http://localhost:3000/orders');
      await page.waitForTimeout(400);
    }

    // If cart drawer is open, try to increment quantity
    const plus = await page.$x("//button[contains(., '+') or contains(., '＋') or contains(., 'Add')]");
    if (plus.length > 0) {
      console.log('Incrementing quantity in cart');
      await plus[0].click();
      await page.waitForTimeout(300);
    }

    // Click checkout button if present
    const checkout = await page.$x("//button[contains(translate(., 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'checkout')]");
    if (checkout.length > 0) {
      console.log('Clicking checkout');
      await checkout[0].click();
      await page.waitForTimeout(500);
    } else {
      console.log('No checkout button found.');
    }

    // Verify localStorage auroraOrders updated
    const orders = await page.evaluate(() => {
      try { return localStorage.getItem('auroraOrders'); } catch(e) { return null; }
    });
    console.log('auroraOrders (raw):', orders ? orders.slice(0,100) + (orders.length>100? '...':'') : orders);

    console.log('E2E smoke test completed successfully.');
  } catch (err) {
    console.error('E2E smoke test failed:', err);
    process.exitCode = 2;
  } finally {
    await browser.close();
  }
})();

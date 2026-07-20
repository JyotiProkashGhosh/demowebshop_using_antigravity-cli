import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://demowebshop.tricentis.com/build-your-cheap-own-computer');

  const html = await page.evaluate(() => {
    const el = document.getElementById('product_attribute_72_5_18_52');
    return el ? el.parentElement?.parentElement?.outerHTML : 'NOT FOUND';
  });

  console.log('Parent outer HTML:', html);
  await browser.close();
}

main().catch(console.error);

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const errors = [];
  const consoleLogs = [];

  page.on('console', msg => {
    consoleLogs.push(`[${msg.type()}] ${msg.text()}`);
  });
  page.on('pageerror', err => {
    errors.push(err.message);
  });

  const filePath = 'file:///C:/Users/61411/Project-book-tracker/index.html';
  await page.goto(filePath, { waitUntil: 'networkidle', timeout: 15000 });

  // Check how many books are loaded
  const bookCount = await page.evaluate(() => {
    return typeof books !== 'undefined' ? books.length : 'books variable not found';
  });

  const readBookCount = await page.evaluate(() => {
    if (typeof books === 'undefined') return 'N/A';
    return books.filter(b => b.status === 'read').length;
  });

  const sampleStatuses = await page.evaluate(() => {
    if (typeof books === 'undefined') return [];
    return books.slice(0, 5).map(b => ({ title: b.title.substring(0, 30), status: b.status }));
  });

  console.log('=== BOOK DATA ===');
  console.log('Total books:', bookCount);
  console.log('Read books:', readBookCount);
  console.log('Sample books:', JSON.stringify(sampleStatuses, null, 2));

  // Open recommendations modal
  const recBtn = await page.$('button[onclick="openRecommendationsModal()"]');
  if (!recBtn) {
    // Try finding button by text
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await btn.textContent();
      if (text && text.includes('Recommend')) {
        await btn.click();
        break;
      }
    }
  } else {
    await recBtn.click();
  }

  await page.waitForTimeout(2000);

  // Check modal state
  const modalVisible = await page.evaluate(() => {
    const modal = document.getElementById('recommendations-modal');
    return modal ? modal.style.display : 'not found';
  });

  const loadingVisible = await page.evaluate(() => {
    const el = document.getElementById('recommendations-loading');
    return el ? el.style.display : 'not found';
  });

  const gridVisible = await page.evaluate(() => {
    const el = document.getElementById('recommendations-grid');
    return el ? el.style.display : 'not found';
  });

  const emptyVisible = await page.evaluate(() => {
    const el = document.getElementById('recommendations-empty');
    return el ? el.style.display : 'not found';
  });

  const insightsVisible = await page.evaluate(() => {
    const el = document.getElementById('recommendation-insights');
    return el ? { display: el.style.display, html: el.innerHTML.substring(0, 200) } : 'not found';
  });

  const emptyContent = await page.evaluate(() => {
    const el = document.getElementById('recommendations-empty');
    return el ? el.innerHTML : '';
  });

  console.log('\n=== MODAL STATE (after 2s) ===');
  console.log('Modal visible:', modalVisible);
  console.log('Loading visible:', loadingVisible);
  console.log('Grid visible:', gridVisible);
  console.log('Empty visible:', emptyVisible);
  console.log('Empty content:', emptyContent);
  console.log('Insights:', JSON.stringify(insightsVisible));

  // Wait longer for network requests
  await page.waitForTimeout(8000);

  const loadingAfter = await page.evaluate(() => {
    const el = document.getElementById('recommendations-loading');
    return el ? el.style.display : 'not found';
  });
  const gridAfter = await page.evaluate(() => {
    const el = document.getElementById('recommendations-grid');
    return el ? el.style.display : 'not found';
  });
  const emptyAfter = await page.evaluate(() => {
    const el = document.getElementById('recommendations-empty');
    return el ? { display: el.style.display, content: el.innerHTML } : 'not found';
  });
  const gridContent = await page.evaluate(() => {
    const el = document.getElementById('recommendations-grid');
    return el ? el.innerHTML.substring(0, 500) : '';
  });
  const insightsAfter = await page.evaluate(() => {
    const el = document.getElementById('recommendation-insights');
    return el ? { display: el.style.display, html: el.innerHTML.substring(0, 300) } : 'not found';
  });

  console.log('\n=== MODAL STATE (after 10s) ===');
  console.log('Loading:', loadingAfter);
  console.log('Grid:', gridAfter);
  console.log('Empty:', JSON.stringify(emptyAfter));
  console.log('Grid content:', gridContent);
  console.log('Insights after:', JSON.stringify(insightsAfter));

  console.log('\n=== CONSOLE LOGS ===');
  consoleLogs.forEach(l => console.log(l));

  console.log('\n=== PAGE ERRORS ===');
  errors.forEach(e => console.log(e));

  await browser.close();
})();

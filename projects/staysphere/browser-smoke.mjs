import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const modulePath = process.env.STAYSPHERE_PLAYWRIGHT;
const playwright = await import(modulePath ? pathToFileURL(modulePath).href : 'playwright-core');
const browser = await playwright.chromium.launch({
  headless: true, executablePath: process.env.STAYSPHERE_CHROME,
});
const guestUrl = process.env.STAYSPHERE_GUEST_URL || 'http://localhost:4200';
const portfolioUrl = process.env.STAYSPHERE_PORTFOLIO_URL || 'http://localhost:5500';
const problems = [];

try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.on('pageerror', error => problems.push(error.message));
  await page.goto(guestUrl);
  await page.getByRole('heading', { name: 'Find your next stay.' }).waitFor();
  await page.locator('select[formControlName="city"]').selectOption('Boston');
  await page.getByRole('button', { name: 'Search available stays' }).click();
  const listing = page.locator('.listings article').filter({ hasText: 'Beacon Loft' });
  await listing.waitFor();
  await listing.getByRole('button', { name: 'Place hold' }).click();
  await page.getByRole('button', { name: 'Confirm mock payment' }).click();
  const confirmed = page.locator('.booking').filter({ hasText: 'Property 1 · Confirmed' });
  await confirmed.waitFor();
  const amount = (await confirmed.textContent()).match(/\$[\d,.]+/)[0];
  const cents = Math.round(Number(amount.replace(/[$,]/g, '')) * 100);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);

  const host = await context.newPage();
  host.on('pageerror', error => problems.push(error.message));
  await host.goto(guestUrl + '/host');
  await host.getByRole('button', { name: 'Enter synthetic host workspace' }).click();
  await host.getByRole('heading', { name: 'Performance report' }).waitFor();
  await host.getByRole('button', { name: 'Refresh dashboard' }).click();
  await host.getByText('Showing 6 properties', { exact: false }).waitFor();
  const beacon = host.getByRole('row').filter({ hasText: 'Beacon Loft' });
  await beacon.waitFor();
  assert.ok((await beacon.textContent()).includes(amount));
  const price = host.getByLabel('Nightly price');
  await price.fill('199');
  const exportLink = await host.getByRole('link', { name: 'Download CSV' }).getAttribute('href');
  const csv = await context.request.get(guestUrl + exportLink);
  assert.ok(csv.ok());
  assert.ok((await csv.text()).includes('1,2,' + cents));
  await host.getByRole('button', { name: 'Save property' }).click();
  await host.getByText('Synthetic listing updated.', { exact: false }).waitFor();
  assert.equal(await host.evaluate(() => document.documentElement.scrollWidth), 390);

  await page.getByRole('button', { name: 'Cancel reservation' }).click();
  await page.locator('.booking').getByText('Property 1 · Cancelled').waitFor();
  await page.goto(portfolioUrl + '/?v=staysphere');
  const study = page.locator('#staysphere');
  await study.getByRole('heading', { name: 'StaySphere', exact: true }).waitFor();
  await study.getByText('EF Core persistence', { exact: true }).click();
  assert.ok(await study.getByText('Unique property-night rows', { exact: false }).isVisible());
  await study.getByRole('link', { name: 'Enlarge StaySphere marketplace' }).click();
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').count(), 0);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
  const experience = page.locator('.stats li').filter({ hasText: 'Years of Professional Experience' });
  assert.match(await experience.textContent(), /5\+/);
  const resume = await page.locator('.nav-resume').getAttribute('href');
  const download = await context.request.get(portfolioUrl + '/' + resume);
  assert.ok(download.ok());
  assert.equal((await download.body()).subarray(0, 5).toString(), '%PDF-');
  assert.deepEqual(problems, []);
  console.log('PASS mobile guest discovery, hold, confirmation and cancellation; Blazor report, pricing and CSV; responsive portfolio, architecture, lightbox and resume.');
} finally {
  await browser.close();
}

import { chromium } from 'playwright';
import { mkdir, readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
const screenshots = new URL('../site/assets/screenshots/', import.meta.url);
await mkdir(screenshots, { recursive: true });
const browser = await chromium.launch();
try {
  for (const { id } of JSON.parse(
    await readFile(new URL('../catalog.json', import.meta.url), 'utf8'),
  )) {
    for (const theme of ['light', 'dark']) {
      for (const mobile of [false, true]) {
        const context = await browser.newContext({
          viewport: mobile
            ? { width: 390, height: 844 }
            : { width: 1440, height: 1000 },
          deviceScaleFactor: 1,
          colorScheme: theme,
          reducedMotion: 'reduce',
        });
        const page = await context.newPage();
        const response = await page.goto(
          `https://whizblog.github.io/${id}/?theme=${theme}`,
          {
            waitUntil: 'networkidle',
          },
        );
        if (!response?.ok()) throw new Error(`Preview unavailable: ${id}`);
        await page.locator('main h1').waitFor();
        await page.screenshot({
          path: new URL(
            `${id}${theme === 'dark' ? '-dark' : ''}${mobile ? '-mobile' : ''}.jpg`,
            screenshots,
          ).pathname,
          type: 'jpeg',
          quality: 88,
          fullPage: false,
        });
        console.log(
          `Captured ${id}${theme === 'dark' ? '-dark' : ''}${mobile ? '-mobile' : ''}`,
        );
        await context.close();
      }
    }
  }
  const build = spawn(process.execPath, ['scripts/build.mjs'], {
    stdio: 'inherit',
  });
  const [exitCode] = await once(build, 'exit');
  if (exitCode !== 0) throw new Error('Gallery build failed.');
  const server = spawn(
    'python3',
    ['-m', 'http.server', '8088', '--bind', '127.0.0.1', '--directory', 'dist'],
    { stdio: 'ignore' },
  );
  try {
    let ready = false;
    for (let attempt = 0; attempt < 30; attempt++) {
      try {
        const response = await fetch('http://127.0.0.1:8088/');
        if (response.ok()) {
          ready = true;
          break;
        }
      } catch {}
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    if (!ready) throw new Error('Gallery preview did not start.');
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1,
    });
    await page.goto('http://127.0.0.1:8088/', { waitUntil: 'networkidle' });
    await page.locator('.starter img').first().waitFor();
    await mkdir(new URL('../docs/', import.meta.url), { recursive: true });
    await page.screenshot({
      path: new URL('../docs/gallery.jpg', import.meta.url).pathname,
      type: 'jpeg',
      quality: 90,
      fullPage: true,
    });
  } finally {
    server.kill();
  }
} finally {
  await browser.close();
}

/* Arena 402 · 模板 → PNG 一键导出
   改完 templates/*.html 后运行本脚本（或双击 render-png.command）。
   输出到 preview/*.png。依赖 playwright-core（首次运行会自动安装）。 */
const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');
const os = require('os');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'templates');
const OUT = path.join(ROOT, 'preview');
const templates = [
  't0-chapter-one',
  { name: 't0p-chapter-one-portrait', width: 1080, height: 1350 },
  { name: 't0p-chapter-one-cn', width: 1080, height: 1350 },
  't1-battle-cry', 't2-champion-board', 't3-dispatch', 't4-model-war', 't5-thesis',
];

function findBrowser() {
  // 1. 环境变量显式指定
  if (process.env.CHROME_SHELL && fs.existsSync(process.env.CHROME_SHELL)) return process.env.CHROME_SHELL;
  // 2. Playwright 缓存的 headless shell（多个版本取最新）
  const cache = path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright');
  if (fs.existsSync(cache)) {
    const dirs = fs.readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-'));
    dirs.sort().reverse();
    for (const d of dirs) {
      const p = path.join(cache, d, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell');
      if (fs.existsSync(p)) return p;
    }
  }
  // 3. 系统浏览器
  for (const p of [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ]) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

(async () => {
  const exe = findBrowser();
  if (!exe) {
    console.error('✗ 找不到浏览器。请安装 Chrome，或设置环境变量 CHROME_SHELL 指向 Chrome 可执行文件。');
    process.exit(1);
  }
  console.log('使用浏览器:', exe.split('/').slice(-3).join('/'));

  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: exe, args: ['--disable-gpu', '--hide-scrollbars'] });
  const page = await browser.newPage({ deviceScaleFactor: 2 });

  for (const t of templates) {
    const name = typeof t === 'string' ? t : t.name;
    const w = t.width || 1200, h = t.height || 675;
    await page.setViewportSize({ width: w, height: h });
    await page.goto('file://' + path.join(SRC, name + '.html'), { waitUntil: 'load', timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    console.log('✓', name + '.png');
  }
  await browser.close();
  console.log('完成：preview/ 已更新 ' + templates.length + ' 张 PNG');
})().catch((e) => { console.error(e); process.exit(1); });

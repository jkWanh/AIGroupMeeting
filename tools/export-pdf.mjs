#!/usr/bin/env node
/**
 * Export slides to PDF using Puppeteer.
 * Usage: node tools/export-pdf.mjs [output.pdf]
 *
 * Starts a local server from dist/, navigates through all slides,
 * screenshots each one, and combines them into a single PDF.
 */
import { createServer } from 'http';
import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';
import puppeteer from 'puppeteer';

const DIST_DIR = join(import.meta.dirname, '..', 'dist');
const OUTPUT = process.argv[2] || 'slides.pdf';
const SLIDE_W = 1600;
const SLIDE_H = 900;
const TOTAL_SLIDES = 34;

// Minimal static file server for dist/
function startServer() {
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.json': 'application/json',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
  };

  const server = createServer((req, res) => {
    let filePath = join(DIST_DIR, req.url === '/' ? 'index.html' : req.url);
    if (!existsSync(filePath)) {
      // SPA fallback
      filePath = join(DIST_DIR, 'index.html');
    }
    const ext = extname(filePath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    try {
      const data = readFileSync(filePath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      resolve({ server, port });
    });
  });
}

async function main() {
  if (!existsSync(join(DIST_DIR, 'index.html'))) {
    console.error('Error: dist/index.html not found. Run `npm run build` first.');
    process.exit(1);
  }

  console.log('Starting local server...');
  const { server, port } = await startServer();
  const url = `http://127.0.0.1:${port}`;
  console.log(`Serving at ${url}`);

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: SLIDE_W, height: SLIDE_H });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait for the app to render
  await new Promise((r) => setTimeout(r, 2000));

  // Detect total slides from the page counter "1 / N"
  const counterText = await page.$eval(
    'div.absolute.bottom-6.left-8',
    (el) => el.textContent,
  ).catch(() => null);

  let totalSlides = TOTAL_SLIDES;
  if (counterText) {
    const match = counterText.match(/\d+\s*\/\s*(\d+)/);
    if (match) totalSlides = parseInt(match[1], 10);
  }
  console.log(`Detected ${totalSlides} slides`);

  // Navigate to first slide
  await page.keyboard.press('Home');
  await new Promise((r) => setTimeout(r, 500));

  // Capture each slide
  const screenshots = [];
  for (let i = 0; i < totalSlides; i++) {
    // Wait for animations to settle
    await new Promise((r) => setTimeout(r, 800));

    const shot = await page.screenshot({
      type: 'png',
      clip: { x: 0, y: 0, width: SLIDE_W, height: SLIDE_H },
    });
    screenshots.push(shot);
    console.log(`Captured slide ${i + 1}/${totalSlides}`);

    if (i < totalSlides - 1) {
      await page.keyboard.press('ArrowRight');
    }
  }

  // Generate PDF with all slides as pages
  // Use a second page to create PDF from images
  const pdfPage = await browser.newPage();

  const imagesHtml = screenshots
    .map(
      (buf) =>
        `<div class="slide"><img src="data:image/png;base64,${buf.toString('base64')}" /></div>`,
    )
    .join('\n');

  await pdfPage.setContent(
    `<!DOCTYPE html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; }
  @page { size: ${SLIDE_W}px ${SLIDE_H}px; margin: 0; }
  .slide { page-break-after: always; width: ${SLIDE_W}px; height: ${SLIDE_H}px; }
  .slide:last-child { page-break-after: auto; }
  .slide img { width: 100%; height: 100%; display: block; }
</style>
</head>
<body>${imagesHtml}</body>
</html>`,
    { waitUntil: 'networkidle0' },
  );

  await pdfPage.pdf({
    path: OUTPUT,
    width: `${SLIDE_W}px`,
    height: `${SLIDE_H}px`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  console.log(`PDF saved to ${OUTPUT}`);

  await browser.close();
  server.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

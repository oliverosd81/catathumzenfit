import puppeteer from 'puppeteer';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 4173; // using vite preview port to avoid conflicts
const distPath = path.join(__dirname, 'dist');

if (!fs.existsSync(distPath)) {
  console.error("The 'dist' directory does not exist. Please run 'npm run build' first.");
  process.exit(1);
}

app.use(express.static(distPath));

const server = app.listen(port, async () => {
    console.log(`Prerender server running on port ${port}`);
    let browser;
    try {
        browser = await puppeteer.launch({ 
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox'] 
        });
        const page = await browser.newPage();
        
        // Emulate a standard display
        await page.setViewport({ width: 1280, height: 800 });
        
        console.log('Visiting localhost...');
        // Visit the local server and wait for network to be idle
        await page.goto(`http://localhost:${port}`, {
            waitUntil: 'networkidle2',
            timeout: 30000
        });

        // Wait a bit more for React animations/effects and lazy videos
        await new Promise(r => setTimeout(r, 2000));
        
        console.log('Extracting HTML...');
        // Extract the full HTML
        let html = await page.evaluate(() => {
            return document.documentElement.outerHTML;
        });
        
        const langHtmlStart = html.indexOf('<html') > -1 ? html.substring(html.indexOf('<html'), html.indexOf('>') + 1) : '<html lang="es">';
        const finalHtml = '<!doctype html>\n' + langHtmlStart + '\n' + html.substring(html.indexOf('<head>'));
        
        // Save it back to index.html
        fs.writeFileSync(path.join(distPath, 'index.html'), finalHtml);
        console.log('Successfully prerendered index.html');
    } catch (e) {
        console.error('Error during prerendering:', e);
        process.exit(1);
    } finally {
        if (browser) await browser.close();
        server.close();
    }
});

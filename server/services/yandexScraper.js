const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

class YandexScraperService {
    constructor() {
        this.browser = null;
    }

    async search(imagePath) {
        console.log('🚀 [Scraper] Launching browser...');
        try {
            this.browser = await puppeteer.launch({
                headless: true, // Set to false to see it opening (good for debugging)
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });

            const page = await this.browser.newPage();

            // Set a real user agent to avoid detection
            await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

            console.log('🌐 [Scraper] Navigating to Yandex Images...');
            await page.goto('https://yandex.com/images/', {
                waitUntil: 'domcontentloaded',
                timeout: 30000
            });

            // 1. Check if file input is already present (sometimes it is hidden)
            let fileInput = await page.$('input[type="file"]');

            if (!fileInput) {
                console.log('📸 [Scraper] File input not found, clicking Camera icon...');

                // Try multiple potential selectors for the camera button
                const cameraSelectors = [
                    '.cbir-icon',
                    'button[aria-label="Search by image"]',
                    '.header2__main .search3__icon-camera',
                    'div[class*="search3__icon-camera"]',
                    '.search3__action_type_photo',
                    'button.search3__button' // broad check
                ];

                let cameraClicked = false;
                for (const sel of cameraSelectors) {
                    try {
                        const el = await page.$(sel);
                        if (el) {
                            console.log(`   - Found camera selector: ${sel}`);
                            await page.click(sel);
                            cameraClicked = true;
                            // Wait for input to appear
                            try { await page.waitForSelector('input[type="file"]', { timeout: 2000 }); } catch (e) { }
                            break;
                        }
                    } catch (e) { }
                }

                if (!cameraClicked) {
                    // Debug: Log some visible classes to help identify the button
                    const bodyClasses = await page.evaluate(() => document.body.innerHTML.slice(0, 2000));
                    console.log("DEBUG HTML START: ", bodyClasses);
                    throw new Error("Could not find Yandex 'Search by Image' camera icon.");
                }

                fileInput = await page.$('input[type="file"]');
            }

            if (!fileInput) throw new Error("File input element never appeared.");

            // 2. Upload File
            console.log(`Ez [Scraper] Uploading file: ${imagePath}`);
            await fileInput.uploadFile(imagePath);

            // 3. Wait for Results
            console.log('⏳ [Scraper] Waiting for results...');
            // Wait for either "CbirSites" (Pages containing image) or "SimilarImages"
            await page.waitForSelector('.CbirSites-Item, .CbirSimilar-Item', { timeout: 15000 });

            // 4. Extract Data
            const results = await page.evaluate(() => {
                const data = {
                    image_results: [],
                    visual_matches: []
                };

                // Extract "Sites containing information about the image"
                const siteItems = document.querySelectorAll('.CbirSites-Item');
                siteItems.forEach(item => {
                    const titleEl = item.querySelector('.CbirSites-Title a, .CbirSites-Title');
                    const linkEl = item.querySelector('.CbirSites-Title a');
                    const thumbEl = item.querySelector('.CbirSites-Thumb img');
                    const domainEl = item.querySelector('.CbirSites-Domain');
                    const snippetEl = item.querySelector('.CbirSites-Text');

                    if (titleEl && linkEl) {
                        data.image_results.push({
                            title: titleEl.innerText,
                            link: linkEl.href,
                            thumbnail: thumbEl ? thumbEl.src : null,
                            domain: domainEl ? domainEl.innerText : '',
                            snippet: snippetEl ? snippetEl.innerText : ''
                        });
                    }
                });

                // Extract "Similar images"
                const similarItems = document.querySelectorAll('.CbirSimilar-Item');
                similarItems.forEach(item => {
                    const thumbEl = item.querySelector('.CbirItem-Image img');
                    const linkEl = item.querySelector('.CbirItem-Preview'); // Usually opens a viewer

                    if (thumbEl) {
                        // Try to get original link if possible, otherwise use thumbnail
                        data.visual_matches.push({
                            thumbnail: thumbEl.src,
                            link: linkEl ? linkEl.href : thumbEl.src,
                            title: 'Visual Match'
                        });
                    }
                });

                return data;
            });

            console.log(`✅ [Scraper] Found ${results.image_results.length} sites and ${results.visual_matches.length} similar images.`);
            return results;

        } catch (error) {
            console.error('❌ [Scraper] Error:', error);
            // Take screenshot for debug
            if (this.browser) {
                const pages = await this.browser.pages();
                if (pages.length > 0) {
                    await pages[0].screenshot({ path: 'debug-error.png' });
                    console.log('📸 [Scraper] Saved error screenshot to debug-error.png');
                }
            }
            throw error;
        } finally {
            if (this.browser) await this.browser.close();
        }
    }
}

module.exports = new YandexScraperService();

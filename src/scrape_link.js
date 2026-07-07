const puppeteer = require("puppeteer");
const fs = require("fs");

async function scrapeLink(url) {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // url + '?page=1" (1->72)
  // create a loop that goes through all the pages and scrapes the links
  const links = [];
  for (let i = 1; i <= 72; i++) {
    console.log(`Scraping page ${i}...`);
    const pageUrl = `${url}?page=${i}`;
    await page.goto(pageUrl);
    const pageLinks = await page.evaluate(() => {
      const linkElements = document.querySelectorAll("a.border-tertiary-gray");
      return Array.from(linkElements).map((link) => link.href);
    });
    links.push(...pageLinks);
    console.log(`Found ${pageLinks.length} links on page ${i}`);
  }

  // write the links to a js file
  fs.writeFileSync("output.json", JSON.stringify(links, null, 2));

  browser.close();
}

module.exports = scrapeLink;

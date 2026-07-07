const puppeteer = require("puppeteer");
const infos = require("./infos");
const exerciseUrls = require("../data/output");
const fs = require("fs");

async function main() {
  let allInfos = [];

  // đảm bảo thư mục data tồn tại
  fs.mkdirSync("data", { recursive: true });

  const browser = await puppeteer.launch({ headless: true });

  for (const exerciseUrl of exerciseUrls) {
    try {
      console.log(`[${allInfos.length + 1}/${exerciseUrls.length}] Scraping infos for ${exerciseUrl}...`);
      const info = await infos(browser, exerciseUrl); // <-- truyền browser vào
      allInfos.push(info);
    } catch (err) {
      console.error(
        `Error occurred while scraping ${exerciseUrl}:`,
        err.message,
      );
    }
  }

  await browser.close();

  fs.writeFileSync("data/infos.json", JSON.stringify(allInfos, null, 2));
  console.log("Done!");
}

main();

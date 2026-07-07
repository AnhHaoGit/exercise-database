const puppeteer = require("puppeteer");
const fs = require("fs");

async function infos(browser, url) {
  const page = await browser.newPage();
  await page.goto(url);

  let data = await page.evaluate(() => {
    // select h1 tag with attribute data-slot="text"
    let name = document.querySelector('h1[data-slot="text"]').innerText;

    // select all p innerText with class="text-base/[1.4] font-normal text-text-primary capitalize"
    let text = document.querySelectorAll(
      'p[class*="text-base/[1.4]"][class*="font-normal"][class*="text-text-primary"][class*="capitalize"]',
    );
    let difficulty = text[0].innerText;
    let type = text[1].innerText;
    let logType = text[2].innerText;

    // select all the parent div of the span tag that has class="text-xs/[1.4] font-bold text-text-primary uppercase"

    let musclesAndEquipments = document.querySelectorAll(
      'span[class*="text-xs/[1.4]"][class*="font-bold"][class*="text-text-primary"][class*="uppercase"]',
    );

    let targetMuscle =
      musclesAndEquipments[0].parentElement.innerText.split("\n")[3];

    let secondaryMuscles = musclesAndEquipments[0].parentElement.innerText
      .split("\n")
      .filter((item, index) => index > 3)
      .filter((item) => item !== "");

    let equipment = musclesAndEquipments[1].parentElement.innerText
      .split("\n")
      .filter((item, index) => index > 1 && item !== "");

    let instruction = document.querySelectorAll(
      'p[class*="text-base/[1.4]"][class*="font-normal"][class*="text-text-primary"][class*="whitespace-pre-wrap"]',
    )[0].innerText;

    instruction = instruction.split("\n").map((step) => step.trim());
    instruction = instruction.filter((step) => step !== "");

    // select the img that has class="w-full object-cover rounded-lg shadow-md"
    let gif = document.querySelector(
      'img[class*="w-full"][class*="object-cover"][class*="rounded-lg"][class*="shadow-md"]',
    ).src;

    // select img that has class="w-full h-auto rounded-lg shadow-md"
    let img = document.querySelector(
      'img[class*="w-full"][class*="h-auto"][class*="rounded-lg"][class*="shadow-md"]',
    ).src;

    img = img.split("%2F");
    img = img[img.length - 1];
    img = img.split("&")[0];

    img = `https://www.jefit.com/images/exercises/960_590/${img}`;

    return {
      name,
      difficulty,
      type,
      logType,
      targetMuscle,
      secondaryMuscles,
      equipment,
      instruction,
      gif,
      img,
    };
  });
  await page.close();

  return data;
}

module.exports = infos;

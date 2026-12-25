const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    let p = await b.newPage({ viewport: { width: 390, height: 850 } });
    for (let url of ["galeri", "sss", "hizmet-bolgeleri"]) {
      await p.goto("http://localhost:3100/" + url);
      await p.waitForTimeout(450);
      if (url === "galeri") {
        await p.locator(".filters button").nth(1).click();
        console.log(await p.locator("figure:visible").count());
      } else if (url === "sss") {
        await p.fill("input", "ücret");
        console.log(await p.locator("details").count());
      } else {
        await p.selectOption("select", { label: "Kadıköy" });
        console.log(
          await p
            .locator(".selector a")
            .getAttribute("href", { timeout: 2500 }),
        );
      }
    }
  } finally {
    await b.close();
  }
})();

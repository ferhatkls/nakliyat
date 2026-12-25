const { chromium } = require("playwright-core"),
  sharp = require("sharp");
(async () => {
  let b = await chromium.launch({ channel: "chrome" });
  try {
    const base = "http://localhost:3100";
    for (let width of [1440, 390]) {
      let p = await b.newPage({ viewport: { width, height: 860 } });
      await p.goto(base);
      let paths = await p.evaluate(() => [
        ...new Set(
          [...document.links]
            .filter((x) => x.origin === location.origin)
            .map((x) => x.pathname),
        ),
      ]);
      await p.close();
      for (let j = 0; j < paths.length; j += 4)
        await Promise.all(
          paths.slice(j, j + 4).map(async (path) => {
            let p = await b.newPage({ viewport: { width, height: 860 } });
            p.on("pageerror", (e) => console.log(e.message));
            let response = await p.goto(base + path);
            await p.waitForTimeout(path === "/" ? 1950 : 650);
            if (path === "/") {
              await sharp(await p.screenshot())
                .resize(width === 1440 ? 930 : 340)
                .jpeg()
                .toFile("home" + width + ".jpg");
              await p.locator(".reach a[href^='https://wa.me']").waitFor();
              if (width === 390) {
                await p.locator(".menu").click();
                await p.locator("nav.open").waitFor();
                await p.locator(".menu").click();
              }
            }
            await p.evaluate(async () => {
              for (let y = 0; y < document.body.scrollHeight; y += 630) {
                scrollTo({ top: y, behavior: "instant" });
                await new Promise((r) => setTimeout(r, 95));
              }
            });
            await p.waitForTimeout(450);
            let result = await p.evaluate(() => [
              document.documentElement.scrollWidth - innerWidth,
              [...document.images].filter(
                (x) => !x.naturalWidth && !x.closest("dialog"),
              ).length,
              document.querySelectorAll("section:not(.in)").length,
              document.querySelectorAll('a[href^="tel:"]').length,
              document.querySelectorAll('a[href^="https://wa.me"]').length,
            ]);
            console.log(width, path, response.status(), result.join(","));
            await p.locator("summary").first().click();
            await p.locator("details[open]").waitFor();
            if (path === "/galeri") {
              await p.locator("figure button").first().click();
              await p.locator("dialog button").click();
            }
            await p.close();
          }),
        );
    }
  } finally {
    await b.close();
  }
})();


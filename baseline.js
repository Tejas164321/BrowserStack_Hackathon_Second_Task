const { Builder, until } = require("selenium-webdriver");
const { percyScreenshot } = require("@percy/selenium-webdriver");

(async function runBaseline() {

    let driver = await new Builder()
        .usingServer("https://hub.browserstack.com/wd/hub")
        .withCapabilities({
            browserName: "Chrome",
            "bstack:options": {
                os: "Windows",
                osVersion: "11",
                buildName: "Percy Hackathon - Baseline",
                sessionName: "Baseline State",
                userName: "tejaspatil_TixudS",
                accessKey: "sZfepB3E8xPxZbioGRLp"
            }
        })
        .build();

    // Navigate and wait for SPA to hydrate
    await driver.get("https://ecommercebs.vercel.app");
    await driver.sleep(3000);

    // Capture baseline (no toggle clicked)
    await percyScreenshot(driver, "Fashion Stack - Home");
    console.log("Baseline screenshot captured!");

    await driver.quit();
})();

const { Builder, By, until } = require("selenium-webdriver");
const { percyScreenshot } = require("@percy/selenium-webdriver");

(async function runRegression() {

    let driver = await new Builder()
        .usingServer("https://hub.browserstack.com/wd/hub")
        .withCapabilities({
            browserName: "Chrome",
            "bstack:options": {
                os: "Windows",
                osVersion: "11",
                buildName: "Percy Hackathon - Regression",
                sessionName: "Toggled State",
                userName: "tejaspatil_TixudS",
                accessKey: "sZfepB3E8xPxZbioGRLp"
            }
        })
        .build();

    // Navigate and wait for SPA to hydrate
    await driver.get("https://ecommercebs.vercel.app");
    await driver.sleep(3000);

    // Click the Toggle button (test-mode-switch)
    const toggleBtn = await driver.wait(
        until.elementLocated(By.id("test-mode-switch")),
        10000
    );
    await toggleBtn.click();

    // Wait for UI change to apply
    await driver.sleep(1500);

    // Capture SAME snapshot name — Percy will diff against baseline
    await percyScreenshot(driver, "Fashion Stack - Home");
    console.log("Regression screenshot captured!");

    await driver.quit();
})();

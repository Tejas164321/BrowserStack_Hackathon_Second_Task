const { Builder, By, until } = require("selenium-webdriver");
const { percyScreenshot } = require("@percy/selenium-webdriver");

(async function runTest() {

    let driver = await new Builder()
        .usingServer("https://hub.browserstack.com/wd/hub")
        .withCapabilities({
            browserName: "Chrome",
            "bstack:options": {
                os: "Windows",
                osVersion: "11",
                buildName: "Percy Hackathon Build",
                sessionName: "Visual Regression Test",
                userName: "tejaspatil_TixudS",
                accessKey: "sZfepB3E8xPxZbioGRLp"
            }
        })
        .build();

    await driver.get("https://ecommercebs.vercel.app");

    // Wait for SPA to hydrate
    await driver.sleep(3000);

    // Baseline screenshot
    await percyScreenshot(driver, "Login Page - Baseline");

    // Click Toggle button (id="test-mode-switch")
    const toggleBtn = await driver.wait(
        until.elementLocated(By.id("test-mode-switch")),
        10000
    );
    await toggleBtn.click();

    // Second screenshot
    await percyScreenshot(driver, "Login Page - Toggled");

    await driver.quit();
})();
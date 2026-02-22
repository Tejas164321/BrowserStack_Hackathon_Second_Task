# Percy Hackathon - The Pixel-Perfect Guardian

## Mission Context
Functional tests pass, but the UI has changed. The goal of this project is to use **Percy** to visually catch a simulated regression in the Fashion Stack Website.

## Execution Protocol

1. **The Baseline (Good State):** Run Percy on the Login page before any changes.
2. **The Changed State:** Click the "Toggle Button" on the Login Page (simulated via Selenium WebDriver).
3. **The Capture:** Capture a second Percy snapshot with the exact same name to trigger a comparison.
4. **The Proof:** Percy highlights the visual differences in red.

## Project Structure
- `baseline.js` - Script that captures the original baseline state of the application.
- `regression.js` - Script that simulates a user clicking the toggle switch (`id="test-mode-switch"`), waits for the UI to update, and captures a second snapshot.

## Technologies Used
- **Node.js**
- **Selenium WebDriver**
- **BrowserStack Automate**
- **Percy (@percy/cli & @percy/selenium-webdriver)**

## How to Run

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Set your Percy access token:
   ```bash
   # Windows
   set PERCY_TOKEN=your_token_here
   ```

3. Run the baseline snapshot:
   ```bash
   npx percy exec -- node baseline.js
   ```

4. Run the regression snapshot (creates the red diffs):
   ```bash
   npx percy exec -- node regression.js
   ```

## Submission Artifact
**Percy Dashboard Build URL (Showing Red Diffs):**
[Percy Build #10](https://percy.io/a6196840/web/Tejas_BrowserStack_test-d8bcdfe2/builds/47122895)

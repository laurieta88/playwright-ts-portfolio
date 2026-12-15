# Playwright + TypeScript test automation portfolio

End-to-end and API test automation with [Playwright](https://playwright.dev) and TypeScript.

> 🚧 Work in progress. Building this as part of a move from Windows desktop automation
> (C#, Appium/WinAppDriver) to web test automation.

## Tech stack

- Playwright Test 1.65 · TypeScript · Node.js 24
- Browsers: Chromium, Firefox, WebKit
- CI: GitHub Actions

## Run locally

```bash
npm install
npx playwright install    # download browsers
npm test                  # run all tests
npm run test:ui           # interactive UI mode
npm run report            # open the last HTML report
npm run typecheck         # check all .ts files for type errors (no browser)
```

## Roadmap

- [x] Project setup, CI workflow
- [ ] UI tests: saucedemo (login, cart, checkout)
- [ ] Page Object Model + custom fixtures
- [ ] Data-driven tests
- [ ] API tests (restful-booker)
- [ ] CI badge + published HTML report

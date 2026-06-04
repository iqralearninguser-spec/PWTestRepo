# Playwright Login Automation — TypeScript

A clean example project demonstrating end-to-end login automation using:

- **[Playwright](https://playwright.dev/)** — browser automation & test runner
- **TypeScript** — type-safe test code
- **Page Object Model (POM)** — maintainable test structure

Target site: [The Internet - Herokuapp](https://the-internet.herokuapp.com/login) (free public demo)

---

## Project Structure

```
playwright-login-demo/
├── pages/
│   └── LoginPage.ts        # Page Object — selectors & actions
├── tests/
│   └── login.spec.ts       # Playwright test suite
├── playwright.config.ts    # Playwright config (timeout, viewport, retry, workers)
├── tsconfig.json
└── package.json
```

---

## Setup

```bash
npm install
npm run install:browsers
```

## Run Tests

```bash
# Headless (default)
npm test

# Headed (see the browser)
npm run test:headed
```

---

## Test Cases

| # | Test | Expected |
|---|------|----------|
| 1 | Valid credentials | Success flash + redirect to /secure, then logout back to /login |
| 2 | Invalid credentials | Error flash containing "Your username/password is invalid!" |

---

## Key Concepts Demonstrated

- **Page Object Model** — UI interactions are encapsulated in `LoginPage.ts`, keeping tests clean
- **Playwright fixtures** — `page` fixture provides an isolated browser context per test automatically
- **Playwright assertions** — using `expect` from `@playwright/test`
- **Headed/headless toggle** — via `HEADED=true` env variable
- **Parallel execution** — configured via `workers` in `playwright.config.ts`
- **Global retry** — configured via `retries` in `playwright.config.ts`

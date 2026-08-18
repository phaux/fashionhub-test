# FashionHub Playwright Automation Suite

This project contains a Playwright-based automation suite for the FashionHub example website.

## Prerequisites

- Node.js 22
- npm

## Installing

```bash
npm install
npx playwright install
```

## Configuration

Pass configuration options either via

- environment variables (e.g. `OPT=VAL npm test`),
- or a `.env` config file in the project root (see `.env.example`).

List of configuration options:

| Option          | Description                                                        | Default         |
| --------------- | ------------------------------------------------------------------ | --------------- |
| `FHUB_ENV`      | Environment to run the tests against (local, staging, production). | `local`         |
| `FHUB_BASE_URL` | Override the base URL for the selected environment.                | Don't override. |
| `FHUB_USERNAME` | Username for the FashionHub test account.                          | None (required) |
| `FHUB_PASSWORD` | Password for the FashionHub test account.                          | None (required) |

## Run the tests

```bash
npm test
```

## Local app startup

For local environment testing, the app must be started locally using a docker image:

```bash
podman run -p 4000:4000 docker.io/pocketaces2/fashionhub-demo-app:latest
```

Then access the app at `http://localhost:4000/fashionhub/`.

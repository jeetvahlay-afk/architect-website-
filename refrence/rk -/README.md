# RK Architect

Local React + JavaScript web application for **RK Architect**, featuring interactive 3D construction stage visualization (Three.js), architectural portfolio filtering, a scope & timeline estimator, and an Express enquiry API.

## Prerequisites

- Node.js (v20+ recommended)
- npm

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (Express API + Vite middleware on `http://localhost:3000`):
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` — Start local development server on `http://localhost:3000`
- `npm run build` — Build production client bundle into `dist/`
- `npm start` — Run production Express server serving `dist/`
- `npm test` — Run unit tests with Node's built-in test runner

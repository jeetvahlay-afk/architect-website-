# Testing and Quality Assurance

## Automated Verification Layers
1. **Unit Tests (`npm run test`):**
   - `src/lib/validation.test.ts`: Tests enquiry validation rules, optional fields, and sanitization.
   - `src/lib/portfolio.test.ts`: Tests category filtering, keyword search, sorting, and related-project exclusion.
   - `src/lib/construction.test.ts`: Tests all 5 progressive construction stages, cumulative layer flags, prop clearing on stage 5, and clamping bounds.
2. **Type Check (`npm run lint`):** Runs `tsc --noEmit` across client and server TypeScript code.
3. **Production Build (`npm run build`):** Validates Vite bundling and copies local `src/assets/` into `dist/src/assets/`.
4. **Browser Verification (`playwright-cli` headless Chromium):**
   - Desktop (`1440x900`): Homepage 3D Hero Pavilion, lighting toggles, Construction page stage 1-to-5 transitions, Portfolio category/search filtering, Contact validation and live `/api/enquiry` receipt, console error check.
   - Mobile (`390x844`): Header drawer open/close, stacked hero composition, overflow check, tappable dock controls.

## Not Tested in This Environment
- Hardware GPU WebGL frame rates (container uses headless Chromium software WebGL / SwiftShader).
- External production browsers (Safari, Edge, Firefox) and physical mobile touch hardware.
- Outbound email relay delivery (no external webhook credentials configured yet).

See also: [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md), [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md).

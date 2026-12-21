# Known Limitations

## Reference Inspection Limitations
- **Primary Reference (`https://updated-vi-korda-architect.vercel.app/interior-design`):** Direct HTTP fetch returned `404 Not Found` at the time of audit, and local Chrome remote debugging (`DevToolsActivePort`) was unavailable for automated browser inspection. Secondary references (Ondara, SKYONE, CYLIND, MaximPixel, Wonstudios) were researched via web search summaries.

## Pending Client Content & Assets
- **Company Identity & Metrics:** Founding date, office address, phone number, email, team bios, certifications, statistics, and client testimonials in `src/data/siteConfig.js` are marked as configurable placeholders.
- **Photography & 3D Models:** Project cards in `src/data/projects.js` use generated architectural SVG data-URI illustrations and procedural Three.js geometry until verified RK Architect photography and `.glb`/`.gltf` models are supplied.

## Backend & Integrations
- **Enquiry Form Delivery:** `src/pages/ContactPage.jsx` validates all fields and posts JSON to `import.meta.env.VITE_ENQUIRY_ENDPOINT`. Because no backend endpoint URL is configured in `.env`, submitting a valid form intentionally displays an unconfigured-endpoint notice rather than simulating a false success.

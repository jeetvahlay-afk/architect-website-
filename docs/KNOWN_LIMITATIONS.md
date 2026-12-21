# Known Limitations (`docs/KNOWN_LIMITATIONS.md`)

## Browser Inspection & Profiling Limitation
- **Chrome DevTools MCP Unavailable:** Automated visual screenshots, live WebGL frame profiling, and Lighthouse runs could not execute because Chrome remote debugging (`DevToolsActivePort`) was not active in the local environment. Live HTTP checks verified `https://architect-website.wasmer.app/` returned `HTTP 200`.

## Pending Client Content & Assets
- **Studio Coordinates:** Email, telephone, physical studio address, leadership biographies, and registration credentials remain unset in `.env.example` / `src/data/siteConfig.js` until verified by RK Architect.
- **Photography & CAD/BIM Models:** Architectural visuals in `src/assets/images/` are AI-generated concept visualizations supporting clearly labelled `Demonstration Concept` studies in `src/data/projects.js`, and 3D scenes use procedural Three.js PBR assemblies until client-supplied photography and compressed `.glb`/`.gltf` models are provided.

## Backend Enquiry Delivery
- **Form Submission Endpoint:** `src/pages/ContactPage.jsx` performs full client validation and posts JSON to `import.meta.env.VITE_ENQUIRY_ENDPOINT`. Until a live backend endpoint is configured, submitting a valid form truthfully displays an unconfigured-endpoint message.

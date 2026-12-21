# Website Architecture

## Implemented Tech Stack (`package.json`)
- **Framework:** React `^18.3.1` with Vite `^5.4.11` (ES Modules)
- **Routing:** `react-router-dom` `^6.28.0` with `React.lazy` route splitting
- **3D Engine:** `three` `^0.169.0`, `@react-three/fiber` `^8.17.10`, `@react-three/drei` `^9.114.3`
- **Animation:** `gsap` `^3.12.5` (ScrollTrigger) and `framer-motion` `^11.11.17` (`MotionConfig reducedMotion="user"`)
- **Icons:** `lucide-react` `^0.460.0`
- **Quality & Testing:** ESLint `^9.15.0`, Prettier `^3.3.3`, Vitest `^2.1.5`, `@testing-library/react` `^16.1.0`

## Directory Structure
```text
src/
├── components/
│   ├── Footer.css
│   ├── Footer.jsx
│   ├── Layout.jsx
│   ├── Navbar.css
│   ├── Navbar.jsx
│   └── SceneErrorBoundary.jsx
├── data/
│   ├── architectureData.js
│   ├── constructionData.js
│   ├── projects.js
│   └── siteConfig.js
├── hooks/
│   ├── useDocumentMeta.js
│   ├── usePrefersReducedMotion.js
│   └── useWebGLSupport.js
├── pages/
│   ├── AboutPage.jsx
│   ├── ArchitecturePage.jsx
│   ├── ConstructionPage.css
│   ├── ConstructionPage.jsx
│   ├── ContactPage.jsx
│   ├── HomePage.css
│   ├── HomePage.jsx
│   ├── InteriorDesignPage.jsx
│   ├── ProjectDetailPage.jsx
│   └── ProjectsPage.jsx
├── scenes/
│   ├── ArchitectureExplorerScene.jsx
│   ├── ConstructionStagesScene.jsx
│   ├── HeroArchitecturalScene.jsx
│   ├── InteriorRoomScene.jsx
│   ├── SceneViewport.css
│   └── SceneViewport.jsx
├── styles/
│   ├── global.css
│   └── tokens.css
├── test/
│   ├── App.test.jsx
│   └── setup.js
├── App.jsx
└── main.jsx
```

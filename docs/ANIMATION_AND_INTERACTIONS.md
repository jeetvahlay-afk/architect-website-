# Animation and Interactions

## Motion principles
- Motion should communicate hierarchy, continuity, scale or spatial relationships.
- Use restrained, consistent easing and duration.
- Avoid continuous motion that competes with reading.
- Avoid scroll hijacking and long forced transitions.
- Respect `prefers-reduced-motion`.

## Potential motion patterns
- Subtle section reveals.
- Image masks and controlled image transitions.
- Typographic entrances.
- Camera transitions tied to meaningful scroll sections.
- Project gallery transitions.
- Navigation state transitions.

Use only patterns that improve the approved design.

## Engineering
- Keep animation definitions reusable and configurable.
- Clean up GSAP timelines, ScrollTriggers and observers.
- Avoid competing animation libraries on the same element.
- Ensure animation does not cause layout shifts.
- Provide non-animated access to all important content.

## QA
Test reduced motion, touch interaction, interrupted transitions, route changes and lower-powered devices.

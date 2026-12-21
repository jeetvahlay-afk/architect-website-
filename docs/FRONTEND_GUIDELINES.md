# Frontend Development Guidelines

## General
- Use the existing compatible stack and conventions.
- Prefer small, cohesive components with clear responsibilities.
- Use semantic HTML before custom interactive elements.
- Keep rendering logic, data access and domain behavior separated.
- Avoid unnecessary dependencies and abstractions.

## Naming and code quality
- Use descriptive names; prefer verb-noun function names.
- Boolean names should communicate state, such as `isMenuOpen`.
- Avoid vague names such as `temp`, `data1` or `func`.
- Use guard clauses and keep conditional complexity low.
- Do not leave dead code, unused imports or unexplained lint suppressions.
- Do not add decorative Unicode or emoji to interface copy, logs or error messages.

## React
- Keep components focused.
- Use stable keys for lists.
- Avoid unnecessary effects and derived state.
- Clean up subscriptions, observers, event listeners and animation instances.
- Handle asynchronous loading and errors explicitly.
- Do not put large page implementations into one component.

## State and data
Use local state for local UI behavior. Introduce shared state only when multiple areas genuinely need it. Keep content configurable and distinguish approved content from demo data.

## Changes
Preserve existing functionality. Review impacted flows and run the relevant tests after each meaningful change.

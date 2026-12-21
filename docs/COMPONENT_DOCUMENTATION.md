# Component Documentation

## Purpose
Maintain a catalogue of reusable components as they are implemented. Do not document proposed components as completed.

## Suggested component groups
- Navigation: header, desktop navigation, mobile navigation, footer.
- Layout: page container, section, grid, split layout.
- Content: section heading, service introduction, project preview, project metadata.
- Media: responsive image, gallery, video, 3D viewer.
- Interaction: button, link, filter controls, accordion, dialog.
- Forms: field, select, textarea, validation message, submission status.

## Component record template
For each major component, document:
- Name and source file.
- Responsibility.
- Props and expected types.
- State and events.
- Accessibility behavior.
- Responsive behavior.
- Dependencies.
- Usage example.
- Tests.
- Known limitations.

## Rules
- Avoid creating components solely to wrap one element without a clear benefit.
- Avoid oversized components with unrelated responsibilities.
- Keep visual variants explicit and consistent with design tokens.
- Document public props and non-obvious behavior.

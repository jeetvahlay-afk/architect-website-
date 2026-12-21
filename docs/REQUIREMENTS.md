# Requirements

## Functional requirements

### Global
- Provide consistent navigation across all public pages.
- Provide clear routes for Construction, Architecture, Interior Design, Projects, About and Contact, subject to client approval.
- Provide working contact/enquiry pathways.
- Support direct navigation to nested routes and a useful not-found page.
- Provide meaningful loading, empty, success and error states.

### Homepage
- Present RK Architect identity and primary services.
- Establish Construction as the leading service.
- Feature only verified projects or clearly labelled demonstration content.
- Provide clear calls to action and contact access.

### Construction
- Present the service with a premium visual hierarchy.
- Explain approved capabilities, process and service details.
- Present verified construction projects.
- If a staged building visualization is implemented, support Foundation, Structural Framework, Building Envelope, Finishing and Completed Structure states. These are illustrative stages, not a claim about a particular project.

### Architecture and Interior Design
- Create maintainable route/page foundations.
- Do not publish unapproved service descriptions or project claims.
- Extend the visual system consistently after the Construction direction is approved.

### Portfolio
- Support categories for Construction, Architecture and Interior Design.
- Provide project detail pages only for verified projects.
- Filtering must work and remain usable by keyboard and touch.

## Non-functional requirements
- Responsive behavior from small mobile screens to large desktop screens.
- WCAG 2.2 AA target.
- Good Core Web Vitals, measured rather than assumed.
- Secure handling of form data and secrets.
- Graceful behavior when WebGL is unavailable.
- Maintainable components and documented dependencies.
- No dead controls, fake form submissions or fabricated success messages.

## Acceptance criteria
A requirement is complete only when implementation exists, relevant tests pass, and documentation reflects the actual behavior.

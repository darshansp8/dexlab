# ADR 003: Use Bootstrap through SCSS

**Status:** Accepted
**Date:** 18 December 2026

## Context

DexLab needs a custom theme and must work well on phones. The project uses SCSS, which Angular supports out of the box. The whole build has about 20 hours, so there is little time to learn a new styling tool.

## Decision

Use Bootstrap 5.3 through its SCSS files. Import only the parts the app needs, and set the theme with Sass variables in `src/styles.scss`. Bootstrap's JavaScript is not used.

## Options considered

- **Bootstrap SCSS (chosen):** I already knew Bootstrap, it is responsive, and one variable can change the whole theme.
- **`bootstrap.min.css`:** the quickest to set up, but it loads all of Bootstrap, and theming means overriding finished CSS.
- **Tailwind:** flexible, but it would have taken time to learn.
- **Angular Material:** has ready-made components, but its Material look would take more work to change.

## Consequences

- The CSS is 12.5 kB compressed, compared with 22.9 kB for all of Bootstrap, about 45% less.
- Changing a variable updates buttons, links and their hover states together.
- A Bootstrap class does nothing until its SCSS part is imported.
- Bootstrap 5 still uses Sass `@import`, which Sass plans to remove in version 3. Only that warning is silenced, and this will be reviewed in the Angular 22 upgrade (PKD-016).

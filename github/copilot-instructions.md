# PROJECT DESIGN SYSTEM RULES

Before every UI/UX or frontend development task, read and follow the root `design.md` file.

Treat `design.md` as the primary source of truth for the website's visual identity and design system.

MANDATORY RULES:

1. Follow its typography, colours, spacing, layouts, components, styling, and visual guidelines.
2. Apply the design system consistently across every page and component.
3. Use it when creating or integrating cards, graphs, charts, navigation, buttons, sections, and widgets.
4. Match custom components to the existing website without compromising their supplied design.
5. Never introduce conflicting colours, fonts, styles, or unnecessary design patterns.
6. Preserve existing functionality, data, routes, and integrations.
7. Avoid unnecessary code rewrites, duplicate CSS, and conflicting styles.
8. Maintain responsive behaviour across desktop, tablet, and mobile.
9. If `design.md` is unavailable or conflicts with an implementation requirement, identify the issue instead of guessing.
10. Do not modify unrelated components or pages.

Before implementation, inspect the relevant files and explain the planned changes briefly.

After implementation, verify visual consistency, responsiveness, functionality, and errors.

**PRIORITY:** The `design.md` file governs all website design decisions unless I explicitly override a particular rule.
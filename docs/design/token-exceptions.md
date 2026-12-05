# Token exceptions

CSS consumed by the app and sites must use semantic tokens for shared brand, surface, focus, and status roles. Page layout values and chart-specific data colors may remain local when they are documented and do not redefine shared roles.

ArcShape renders Mermaid SVG geometry with its provider defaults. `scripts/build-architecture-site.mjs` then embeds the complete canonical stylesheet and `scripts/architecture-site.css` after the provider styles. The integration maps reader aliases and diagram surface, text, border, current and future roles to canonical values through CSS variables in light and dark appearances. The design-system checker rejects literal palette overrides and nonexistent token references; browser qualification checks the resulting SVG colors. ArcShape owns rendering, sanitization and navigation; no local renderer copy is retained.

The engineering report retains report-specific shadow and media viewport details; shadows use a `color-mix()` from the canonical ink token, and screenshot imagery is not a UI surface token.

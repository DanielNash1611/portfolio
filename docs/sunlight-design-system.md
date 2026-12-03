# Sunlight design system

The portfolio uses warm paper, charcoal ink, smoke-blue accents, and a touch of warm ivory. The light in the homepage is a backdrop, not a content card. It is fixed while the hero scrolls over it; the effect stops at the hero boundary and falls back to static art with reduced motion or without clipping support. Keep scrolling native. The homepage has two primary entry choices: selected work and the résumé. The Portfolio Guide is a section, not a third hero CTA.

- **Tokens:** `app/studio-theme.css` owns colors, neutral text and dividers, focus, control shapes, and glass surfaces. Existing semantic color aliases in `app/globals.css` and Tailwind refer to these tokens so old markup can migrate without diverging palette values.
- **Typography:** use the site's sans face and `studio-display` for navigation and editorial page headings. Explicit serif choices and custom palettes can stay where they belong to a project, essay, book, or immersive experience.
- **Surfaces:** use thin rules and type to organize content before adding containers. Reserve translucent edges for interactive wayfinding and isolated tools. Text, large tap targets, keyboard focus, and motion or transparency preferences take precedence over effects.
- **Shared components:** the collection and page heroes, section headings, action controls, navigation, footer, and Guide use the system. Existing custom pages keep their layout and behavior.

# Design direction for Whiz starters

Each starter demonstrates a different reader experience. New samples should introduce a distinct composition and typographic direction as well as a different palette.

| Starter       | Composition                                               | Type and details                                                                  | Palette                                            |
| ------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- |
| Notebook      | Spacious editorial index, date column, reading measure    | Serif headlines, italic voice, fine rules, quiet metadata                         | Warm paper and terracotta; dark ink and copper     |
| Devlog        | Technical grid, article cards, dedicated series panel     | Strong sans headlines, monospace labels, square edges                             | Cool blue and cyan; dark technical slate           |
| Workshop      | Welcoming course dashboard and guided lesson workspace    | Rounded cards, clear lesson hierarchy, circular lesson markers, book illustration | Violet and lavender; dark plum                     |
| Incident Room | Briefing desk, evidence panels, persistent decision trail | Monospace headings, angular frames, prominent action borders                      | Amber dossier paper; dark operations console       |
| Gallery       | Collection overview and comparative live previews         | Green identity, open grid, compact source/template actions                        | Botanical green and neutral surfaces in both modes |

## Shared behavior, independent identity

- Every sample and the gallery exposes visible Light and Dark buttons, follows the system on first visit, and saves its own explicit preference.
- Initialize the theme in the document head before painting. Keep browser storage optional and preserve keyboard focus, selected-state semantics, and sufficient contrast.
- `?theme=light` and `?theme=dark` select non-persistent preview themes. The gallery uses this contract to keep embedded previews consistent with its own appearance.
- New samples must support both modes across the entire interface: navigation, surfaces, prose, code blocks, interactions, and empty/error states.
- A new use case should have a composition suited to its task. Avoid producing the existing layout with a new color.
- Validate desktop and narrow layouts, theme persistence, system defaults, and interaction state after navigation. Capture both themes when refreshing preview images.

Each repository includes its own small `public/theme.js` (the gallery uses `site/theme.js`) so a generated starter remains independent of other repositories.

# Design direction for Whiz starters

Each starter demonstrates a different reader experience. New samples should introduce a distinct composition and typographic direction as well as a different palette.

| Starter       | Composition                                               | Type and details                                                                  | Palette                                            |
| ------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- |
| Notebook      | Spacious editorial index, date column, reading measure    | Serif headlines, italic voice, fine rules, quiet metadata                         | Warm paper and terracotta; dark ink and copper     |
| Devlog        | Technical grid, article cards, dedicated series panel     | Strong sans headlines, monospace labels, square edges                             | Cool blue and cyan; dark technical slate           |
| Workshop      | Welcoming course dashboard and guided lesson workspace    | Rounded cards, clear lesson hierarchy, circular lesson markers, book illustration | Violet and lavender; dark plum                     |
| Incident Room | Briefing desk, evidence panels, persistent decision trail | Monospace headings, angular frames, prominent action borders                      | Amber dossier paper; dark operations console       |
| Gallery       | Collection overview and comparative live previews         | Green identity, open grid, compact source/template actions                        | Botanical green and neutral surfaces in both modes |

## Six additional content experiences

| Starter       | Layout                                                | Rendering model                                                                | Visual language                                                       |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Release Notes | Filter rail and dated timeline                        | Typed changes, channel filters, inline expandable notes and release permalinks | Cool product interface, orbital line art, soft badges                 |
| Letters       | Letterbox beside a full letter                        | Issue order, selected correspondence, previous/next issues                     | Postal stationery, serif body, monospaced annotations, blue ink       |
| Folio         | Oversized type and asymmetric project grid            | Disciplines, original covers, role/deliverables and case studies               | Graphic studio, sharp borders, expressive scale, lime accents         |
| Supper Club   | Illustrated welcome, menu columns, arched visit panel | Menu categories, prices in cents, combined dietary filters, dish pages         | Neighborhood bistro, warm burgundy, serif italics, table illustration |
| Fieldguide    | Persistent search rail, illustrated reference cards   | Live search, habitat categories, validated related-entry links                 | Urban field notebook, forest green, line drawings, specimen panels    |
| Gather        | Festival poster followed by a time-grouped agenda     | Parallel tracks, timezone-aware session times, speakers and session pages      | Coral and plum, large compressed type, ticket shapes, strong rules    |

These are original implementations. Hexo's theme gallery is a reference for collection breadth, not a source of copied theme code or assets.

## Shared behavior, independent identity

- Every sample and the gallery exposes visible Light and Dark buttons, follows the system on first visit, and saves its own explicit preference.
- Initialize the theme in the document head before painting. Keep browser storage optional and preserve keyboard focus, selected-state semantics, and sufficient contrast.
- `?theme=light` and `?theme=dark` select non-persistent preview themes. The gallery uses this contract to keep embedded previews consistent with its own appearance.
- New samples must support both modes across the entire interface: navigation, surfaces, prose, code blocks, interactions, and empty/error states.
- A new use case should have a composition suited to its task. Avoid producing the existing layout with a new color.
- Validate desktop and narrow layouts, theme persistence, system defaults, and interaction state after navigation. Capture both themes when refreshing preview images.

Each repository includes its own small `public/theme.js` (the gallery uses `site/theme.js`) so a generated starter remains independent of other repositories.

## Fourteen additional interaction-led samples

| Sample        | Design                 | Whiz content becomes                                                                                                                      |
| ------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Switchboard   | Link directory         | Reference links grouped by collection; save links locally without writing to Whiz.                                                        |
| Decision Desk | Decision matrix        | Whiz stores the options and criterion scores; the visitor chooses the weights.                                                            |
| Roadmap       | Planning board         | Status and theme metadata become board columns and filters. There are no pretend votes or backend writes.                                 |
| Lexicon       | Typographic dictionary | Term metadata drives alphabetical groups, pronunciation labels, and related concepts.                                                     |
| Mise          | Recipe binder          | Ingredient quantities and servings are structured metadata; recipe notes remain Markdown.                                                 |
| Bookshelf     | Reading shelf          | Book metadata defines the spines and reading status. Reviews are Markdown. All books are fictional.                                       |
| Almanac       | Calendar planner       | Date-only event metadata creates deterministic UTC calendar cells, while prose supplies event details.                                    |
| Soundroom     | Audio listening desk   | Whiz track metadata points to bundled original audio, waveforms, BPM, and mood. Native audio playback requires no service.                |
| Waypoint      | Route map              | Coordinates, stop order, and walk times in metadata become a schematic route. The town and route are fictional.                           |
| Deck          | Presentation stage     | Each post is a slide. Kind, order, and layout metadata drive a full-screen presentation.                                                  |
| Tally         | Impact report          | Whiz stores fictional yearly metrics and chart series alongside Markdown commentary.                                                      |
| Helpdesk      | Support center         | Topics and symptom metadata power a browser-local guide to relevant published help articles.                                              |
| Pitch         | Product campaign       | Hero, feature, plan, and question posts become a typed landing page. Pricing and the product are fictional; no purchases are taken.       |
| Workbench     | API reference          | Method, path, parameters, and response objects render reference pages. Code snippets describe a fictional API and never execute requests. |

The collection now has at least 24 independent templates. Shared integration and theme behavior are deliberate; content composition, reader tasks, and interactions are specific to each sample. All interactive calculations and temporary state remain on the reader’s device. API credentials remain on the build machine.

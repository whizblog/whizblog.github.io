# Whiz starters gallery

The public sample gallery at **https://whizblog.github.io/**.

Twenty-four independently maintained, MIT-licensed starters. Every sample has a distinct reader experience, original fixture content, saved light/dark preferences, and a standalone public template repository.

| Starter                                                    | Experience              | Source                                                |
| ---------------------------------------------------------- | ----------------------- | ----------------------------------------------------- |
| [Notebook](https://whizblog.github.io/notebook/)           | Editorial journal       | [Template](https://github.com/whizblog/notebook)      |
| [Devlog](https://whizblog.github.io/devlog/)               | Technical publication   | [Template](https://github.com/whizblog/devlog)        |
| [Workshop](https://whizblog.github.io/workshop/)           | Learning workspace      | [Template](https://github.com/whizblog/workshop)      |
| [Incident Room](https://whizblog.github.io/incident-room/) | Incident console        | [Template](https://github.com/whizblog/incident-room) |
| [Release Notes](https://whizblog.github.io/release-notes/) | Product timeline        | [Template](https://github.com/whizblog/release-notes) |
| [Letters](https://whizblog.github.io/letters/)             | Postal correspondence   | [Template](https://github.com/whizblog/letters)       |
| [Folio](https://whizblog.github.io/folio/)                 | Graphic studio          | [Template](https://github.com/whizblog/folio)         |
| [Supper Club](https://whizblog.github.io/supper-club/)     | Neighborhood bistro     | [Template](https://github.com/whizblog/supper-club)   |
| [Fieldguide](https://whizblog.github.io/fieldguide/)       | Illustrated field guide | [Template](https://github.com/whizblog/fieldguide)    |
| [Gather](https://whizblog.github.io/gather/)               | Festival poster         | [Template](https://github.com/whizblog/gather)        |
| [Switchboard](https://whizblog.github.io/switchboard/)     | Link directory          | [Template](https://github.com/whizblog/switchboard)   |
| [Decision Desk](https://whizblog.github.io/decision-desk/) | Decision matrix         | [Template](https://github.com/whizblog/decision-desk) |
| [Roadmap](https://whizblog.github.io/roadmap/)             | Planning board          | [Template](https://github.com/whizblog/roadmap)       |
| [Lexicon](https://whizblog.github.io/lexicon/)             | Typographic dictionary  | [Template](https://github.com/whizblog/lexicon)       |
| [Mise](https://whizblog.github.io/mise/)                   | Recipe binder           | [Template](https://github.com/whizblog/mise)          |
| [Bookshelf](https://whizblog.github.io/bookshelf/)         | Reading shelf           | [Template](https://github.com/whizblog/bookshelf)     |
| [Almanac](https://whizblog.github.io/almanac/)             | Calendar planner        | [Template](https://github.com/whizblog/almanac)       |
| [Soundroom](https://whizblog.github.io/soundroom/)         | Audio listening desk    | [Template](https://github.com/whizblog/soundroom)     |
| [Waypoint](https://whizblog.github.io/waypoint/)           | Route map               | [Template](https://github.com/whizblog/waypoint)      |
| [Deck](https://whizblog.github.io/deck/)                   | Presentation stage      | [Template](https://github.com/whizblog/deck)          |
| [Tally](https://whizblog.github.io/tally/)                 | Impact report           | [Template](https://github.com/whizblog/tally)         |
| [Helpdesk](https://whizblog.github.io/helpdesk/)           | Support center          | [Template](https://github.com/whizblog/helpdesk)      |
| [Pitch](https://whizblog.github.io/pitch/)                 | Product campaign        | [Template](https://github.com/whizblog/pitch)         |
| [Workbench](https://whizblog.github.io/workbench/)         | API reference           | [Template](https://github.com/whizblog/workbench)     |

## Develop

```bash
npm ci
npm run build
python3 -m http.server 8080 --directory dist
```

Edit `site/` for the gallery, and `catalog.json` for the starter descriptions. The build creates accessible, static cards from the catalog; filtering is a small progressive enhancement. No Whiz account or API key is required.

## Screenshots

`site/assets/screenshots/` is the destination for reviewed desktop and mobile captures. Until captures are added, the gallery renders live embedded previews. No placeholder or generated images are presented as screenshots. The manual **Capture previews** workflow uses Playwright against all public GitHub Pages demos in the catalog and a local build of this gallery, and uploads a `preview-screenshots` artifact for review. It does not commit or publish the images automatically.

Download the artifact, review it, copy its screenshots into `site/assets/screenshots/`, and commit the updated images. Run the workflow after changes that affect a sample's appearance.

## Deployment

Enable GitHub Pages with **GitHub Actions** as its source. The Pages workflow checks the source and screenshot files, builds `dist/`, and deploys it. Each sample repository has its own Pages deployment; this gallery links to those previews rather than copying their app source.

Public demos use original fixture content. Normal Whiz-connected server/build workflows are documented in each starter. The private Whiz platform code is not part of this repository.

Code, original text, and screenshots of the included original sample content are MIT licensed.

## Appearance

Use the visible **Light** and **Dark** controls. The first visit follows the operating system; an explicit choice is saved for this starter and retained across pages and reloads. Theme controls work even when browser storage is unavailable. A `?theme=light` or `?theme=dark` URL temporarily selects a theme without overwriting a saved choice, which also lets gallery previews match their surrounding theme.

See [DESIGN.md](DESIGN.md) for the twenty-four visual directions and standards for future samples.

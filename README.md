# Whiz starters gallery

The public sample gallery at **https://whizblog.github.io/**.

Twenty-four independently maintained, MIT-licensed starters. Every sample has a distinct reader experience, original fixture content, saved light/dark preferences, and a standalone public template repository.

| Starter                                                    | Interface                 | Source                                                |
| ---------------------------------------------------------- | ------------------------- | ----------------------------------------------------- |
| [Notebook](https://whizblog.github.io/notebook/)           | Reading room              | [Template](https://github.com/whizblog/notebook)      |
| [Devlog](https://whizblog.github.io/devlog/)               | Source editor             | [Template](https://github.com/whizblog/devlog)        |
| [Workshop](https://whizblog.github.io/workshop/)           | Curriculum bench          | [Template](https://github.com/whizblog/workshop)      |
| [Incident Room](https://whizblog.github.io/incident-room/) | Investigation console     | [Template](https://github.com/whizblog/incident-room) |
| [Release Notes](https://whizblog.github.io/release-notes/) | Version ledger            | [Template](https://github.com/whizblog/release-notes) |
| [Letters](https://whizblog.github.io/letters/)             | Correspondence reader     | [Template](https://github.com/whizblog/letters)       |
| [Folio](https://whizblog.github.io/folio/)                 | Contact sheet             | [Template](https://github.com/whizblog/folio)         |
| [Supper Club](https://whizblog.github.io/supper-club/)     | Menu and bill planner     | [Template](https://github.com/whizblog/supper-club)   |
| [Fieldguide](https://whizblog.github.io/fieldguide/)       | Observation atlas         | [Template](https://github.com/whizblog/fieldguide)    |
| [Gather](https://whizblog.github.io/gather/)               | Personal agenda           | [Template](https://github.com/whizblog/gather)        |
| [Switchboard](https://whizblog.github.io/switchboard/)     | Directory browser         | [Template](https://github.com/whizblog/switchboard)   |
| [Decision Desk](https://whizblog.github.io/decision-desk/) | Decision spreadsheet      | [Template](https://github.com/whizblog/decision-desk) |
| [Roadmap](https://whizblog.github.io/roadmap/)             | Product planning board    | [Template](https://github.com/whizblog/roadmap)       |
| [Lexicon](https://whizblog.github.io/lexicon/)             | Dictionary and study deck | [Template](https://github.com/whizblog/lexicon)       |
| [Mise](https://whizblog.github.io/mise/)                   | Kitchen station           | [Template](https://github.com/whizblog/mise)          |
| [Bookshelf](https://whizblog.github.io/bookshelf/)         | Reading journal           | [Template](https://github.com/whizblog/bookshelf)     |
| [Almanac](https://whizblog.github.io/almanac/)             | Calendar workspace        | [Template](https://github.com/whizblog/almanac)       |
| [Soundroom](https://whizblog.github.io/soundroom/)         | Listening console         | [Template](https://github.com/whizblog/soundroom)     |
| [Waypoint](https://whizblog.github.io/waypoint/)           | Map and field itinerary   | [Template](https://github.com/whizblog/waypoint)      |
| [Deck](https://whizblog.github.io/deck/)                   | Slide stage               | [Template](https://github.com/whizblog/deck)          |
| [Tally](https://whizblog.github.io/tally/)                 | Impact dashboard          | [Template](https://github.com/whizblog/tally)         |
| [Helpdesk](https://whizblog.github.io/helpdesk/)           | Support workspace         | [Template](https://github.com/whizblog/helpdesk)      |
| [Pitch](https://whizblog.github.io/pitch/)                 | Plan configurator         | [Template](https://github.com/whizblog/pitch)         |
| [Workbench](https://whizblog.github.io/workbench/)         | API documentation lab     | [Template](https://github.com/whizblog/workbench)     |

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

## Compare interfaces

Select **Compare layout** on two cards, then choose **Compare selected**. The dialog opens two working demos side by side. Selections survive gallery search and category changes; **Clear** resets them. Theme changes apply to the previews.

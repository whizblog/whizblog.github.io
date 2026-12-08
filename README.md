# Whiz starters gallery

The public sample gallery at **https://whizblog.github.io/**.

Ten independently maintained, MIT-licensed starters: [Notebook](https://github.com/whizblog/notebook), [Devlog](https://github.com/whizblog/devlog), [Workshop](https://github.com/whizblog/workshop), [Incident Room](https://github.com/whizblog/incident-room), [Release Notes](https://github.com/whizblog/release-notes), [Letters](https://github.com/whizblog/letters), [Folio](https://github.com/whizblog/folio), [Supper Club](https://github.com/whizblog/supper-club), [Fieldguide](https://github.com/whizblog/fieldguide), and [Gather](https://github.com/whizblog/gather).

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

See [DESIGN.md](DESIGN.md) for the ten visual directions and standards for future samples.

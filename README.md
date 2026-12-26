# chartung17.github.io

The source of my portfolio, [chartung17.github.io](https://chartung17.github.io/). It's built with [Goodfellow](https://github.com/goodfellow-cms/goodfellow-cms), my git-based website builder: pages are JSON files in `content/`, edited in the admin panel at [/admin](https://chartung17.github.io/admin/), and every Publish is a commit to this repository that GitHub Pages rebuilds.

## Working on the site

You need Node.js 22.23.4 or later within version 22, 24.22.1 or later within version 24, or 26.12.1 or later.

```sh
npm install
npm run dev      # site at http://localhost:4321, admin panel at http://localhost:4321/admin
npm run build    # builds the site into dist/
npm run preview  # serves dist/ the way a host would
```

On your own computer the admin panel saves straight to the files in `content/`.

## What's where

| Path | What it holds |
|---|---|
| `content/site.json` | Name, logo, colors and fonts (light and dark), site address |
| `content/pages/` | The home, projects, about, and 404 pages |
| `content/collections/projects/` | One file per project; `_collection.json` has the fields and the project page design |
| `content/layout/`, `content/menus.json` | Header, footer, and menus |
| `content/styles/custom.css` | Site-wide CSS: typography, the kicker labels, cards |
| `blocks/timeline.tsx`, `blocks/project-links.tsx` | This site's own blocks: the education/experience timeline, and a project page's Live/Source buttons |
| `public/media/` | The logo, favicon, and project images |
| `public/gogame.html`, `public/chess.html`, `public/tribute.html` | Older pages, kept at their original addresses |

To add a project, open **Collections → Projects** in the admin panel and choose **Add Project**. "Where it's listed" puts it in the featured section, Recent work, or the Earlier projects archive; "Order" sets its place in the list.

## Publishing

`.github/workflows/deploy.yml` builds the site and publishes it with GitHub Pages on every push to `master`, and nightly when Goodfellow has fixes to install. In the repository's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

The sitemap lists this site's pages and the home page of every other public repository of mine with a GitHub Pages site, which `scripts/sitemap.mjs` finds and adds after each build. Each night `.github/workflows/sitemap.yml` compares it with the live one and deploys the site again if they differ.

## Other projects

The source code for the projects on the site is in their own repositories, such as [goodfellow-cms](https://github.com/goodfellow-cms/goodfellow-cms), [hodie](https://github.com/chartung17/hodie), [counterdle](https://github.com/chartung17/counterdle), [nonogram-solver](https://github.com/chartung17/nonogram-solver), [bible-clock](https://github.com/chartung17/bible-clock), [shadcn-tamagui-codemod](https://github.com/chartung17/shadcn-tamagui-codemod), [pokemon-showdown-bot](https://github.com/chartung17/pokemon-showdown-bot), [steganography](https://github.com/chartung17/steganography), [chess](https://github.com/chartung17/chess), [photomosaic](https://github.com/chartung17/photomosaic), [sudoku-solver](https://github.com/chartung17/sudoku-solver), and [the Go game](https://github.com/UPenn-CIT599/final-project-team1_gogame).

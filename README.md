# jasonkwok.net

Personal research portfolio, built with [Astro](https://astro.build), TypeScript and React.

## Run it

Needs [Node.js](https://nodejs.org) 22.23.4 or later.

```sh
npm install
npm run dev      # preview at http://localhost:4321, drafts included
npm run build    # check everything and build the site into dist/
```

## Add a project

1. Copy `src/content/projects/_template` and rename the folder. The name becomes the address: `my-robot` is served at `/projects/my-robot/`.
2. Fill in `index.md` and put the images beside it.
3. Set `draft: false`, then commit and push.

The project then appears in the list, search, filters and related projects. Add `featured: 5` to put it in the home page carousel at that position; four to six featured projects work best.

A missing field or an unknown topic stops the build, and the live site stays as it was. This repository is public, so drafts and old versions can be read here even though the site hides them.

## Change something else

| What | Where |
| --- | --- |
| Introduction and contact links | `src/data/site.ts` |
| Publications | `src/data/publications.ts` |
| CV | `src/data/cv.ts` |
| Topics used as filters | `src/data/topics.ts` |
| Portrait | `src/assets/portrait.jpg` |
| CV download | `public/cv.pdf` |
| Image shown when the site is shared | `public/social-preview.png` |

The portrait and the CV download link stay hidden until those files exist.

## Publish

Every push to `main` deploys through GitHub Actions. To set it up once, open the repository's **Settings > Pages** and choose **GitHub Actions** as the source.

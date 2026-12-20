# The Northern Star AI Guide

The handbook for Northern Star in AI, a free one-year online mentorship in AI and NLP for first-class graduates. It says what students study, build, write and hand in, week by week.

Read it at https://shmuhammadd.github.io/northern-star-ai-guide/

## Run the site locally

This is a [Docusaurus 3](https://docusaurus.io/) site. The chapters are plain markdown under `docs/chapters/`.

```bash
npm install     # Node 18 or later
npm start       # dev server at http://localhost:3000
npm run build   # static build to ./build, the same command CI runs
```

Pushing to `main` builds and publishes the site through `.github/workflows/deploy.yml`.

## Editing

- One chapter per file in `docs/chapters/`. The `NN-` prefix sets the order and is dropped from the URL.
- A new chapter file needs a matching line in `sidebars.js`.
- The build fails on a broken internal link, so run `npm run build` before you push.

## Companion

Paper-writing craft lives in [The Missing NLP Paper Guide](https://shmuhammadd.github.io/missing-guide-nlp/). This guide links to it and does not repeat it.

## License

[CC BY 4.0](LICENSE).

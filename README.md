# jsenml.github.io

Documentation of [JSenML](https://github.com/jsenml), published at <https://jsenml.github.io>. Built with
[Docusaurus](https://docusaurus.io).

```shell
npm install
npm start       # dev server with live reload
npm run build   # static site in build/, fails on broken links
```

Pages are in [`docs/`](docs), the sidebar in [`sidebars.ts`](sidebars.ts). Pushes to `main` are deployed to GitHub Pages
by [`deploy.yml`](.github/workflows/deploy.yml), which needs Pages enabled with the source set to GitHub Actions.

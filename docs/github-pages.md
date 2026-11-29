# GitHub Pages

GitHub Pages hosts the Nook prototype. When someone opens the site, the browser downloads the application files and runs them on the device.

- **Production.** A push to `main`, including a merged pull request, builds and publishes the app. [Live prototype](https://cypherkitty.github.io/nook-keyring-ui/)
- **PR previews.** Each successful pull request build publishes to `/nook-keyring-ui/pr/<number>/`. Open **Pages preview** in the PR checks for the link. Closing or merging the PR removes its preview.
- **Workflows.** GitHub Actions builds the static files, then publishes them at the production or preview path. [Build site](../.github/workflows/build-site.yml) · [Publish Pages](../.github/workflows/pages.yml)

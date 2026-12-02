# AWS Amplify static deployment

Recall uses `output: 'export'`. No SSR server, Lambda, database or authentication is necessary for the starter website. The included `amplify.yml` builds and publishes `out/`.

1. Extract the ZIP and install dependencies with Node.js 22 (`npm install`). Commit the generated `package-lock.json` after verification.
2. Run `npm test`, `npm run validate`, `npm run typecheck`, `npm run build`, then `npm run preview` locally. Check the desktop and mobile layouts and run the Playwright suite.
3. Push the project to your supported Git repository. In Amplify Hosting, create an app and connect the repository/branch. Use the root-level `amplify.yml` rather than an SSR build specification.
4. Set environment variable `NEXT_PUBLIC_SITE_URL` to the final public HTTPS origin (for example `https://recall.example.com`) with no trailing path. Rebuild after setting it to populate canonical URLs and sitemap.
5. Verify the artifact base directory is `out` and deploy. Do not route every URL to `/index.html`; each article has a generated `index.html` in its own directory. Configure directory-index/clean-URL handling as needed and test direct URL loads on your Amplify deployment. Serve `/sw.js` as JavaScript and avoid long-lived immutable caching of that file.
6. Check `/`, `/data-structures/linked-list/`, `/problems/merge-two-sorted-lists/`, `/sitemap.xml`, `/manifest.webmanifest`, and `/sw.js`. Test a hard refresh on a nested page. Confirm `navigator.serviceWorker.ready` resolves on HTTPS and test offline after precache completes.
7. Optionally connect a custom domain through Amplify. HTTPS is required for service workers outside localhost.

After creating the lockfile, replace `npm install --no-audit --no-fund` with `npm ci --no-audit --no-fund` in `amplify.yml`. Hosting and bandwidth may incur AWS charges; this project itself requires no paid API. No AWS account was accessed and no deployment was performed during generation.

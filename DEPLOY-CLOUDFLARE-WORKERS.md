# Deploy CEK CUAN MARKETPLACE — Cloudflare Workers

## Hosting aktif

- Project: `cek-cuan-marketplace`
- URL aplikasi saat ini (subdomain rename pending): https://cek-cuan-marketplace.ridwanpangestu0706.workers.dev/
- URL panduan saat ini: https://cek-cuan-marketplace.ridwanpangestu0706.workers.dev/panduan
- Repository: `CEK-CUAN-MARKETPLACE/kalkulator-shopee`
- Production branch: `ce-cuan-marketplace-redesign`

> Repository ownership has moved to the CEK-CUAN-MARKETPLACE organization. Confirm Cloudflare Workers Builds is connected to this organization repository before treating subsequent deployments as the new production pipeline.

## Workers Builds configuration

Cloudflare Dashboard → Workers & Pages → `cek-cuan-marketplace` → Settings → Builds:

- Production branch: `ce-cuan-marketplace-redesign`
- Build command: `npm run build && npm test`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Node.js: `22` (build environment variable `NODE_VERSION=22`, if exposed)

Wrangler file `wrangler.jsonc` sets the Worker name and static assets directory `./dist`.

## How the build works

1. Cloudflare checks out the production branch.
2. The build script creates `dist/` and copies the app, guide, JSON datasets, PWA manifest, service worker, and icon.
3. The automatic test suite must pass before deploy.
4. `npx wrangler deploy` publishes the Worker and its static assets.

GitHub Actions also runs `npm run build` and `npm test` on pushes to the production branch and uploads a deploy-ready artifact. The Cloudflare Workers Builds project performs the actual production deploy.

## Free hosting notes

Keep the Cloudflare account on the Free plan. Do not buy a domain or enable paid add-ons for this project. The `workers.dev` subdomain is sufficient. Monitor Cloudflare usage and account limits.

## Release checklist

- [ ] Latest deployment is Ready in Cloudflare → Deployments.
- [ ] Public app home page loads.
- [ ] Public guide loads at `/panduan` (Cloudflare may normalize `panduan.html` to the clean route).
- [ ] All JSON datasets return successfully.
- [ ] Search a category and select a result.
- [ ] Complete at least one real-like calculation and verify the fee breakdown.
- [ ] Check the app on mobile and desktop.
- [ ] Test PWA installation/offline behavior on a real browser.
- [ ] Replace all sales and buyer-delivery links with the verified production URLs.
- [ ] Do not claim private buyer licensing, activation codes, multi-SKU checkout, saved store profiles, or automatic fee updates unless those features are actually implemented and tested.

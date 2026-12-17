# Cloudflare Workers production deployment

Project: `cek-cuan-marketplace`

Git repository: `CEK-CUAN-MARKETPLACE/kalkulator-shopee`

Production branch: `ce-cuan-marketplace-redesign`

Workers Builds configuration (saved in Cloudflare dashboard):
- Root directory: `/`
- Build command: `npm run build && npm test`
- Deploy command: `npx wrangler deploy`
- Wrangler static assets directory: `./dist`

The build creates the `dist/` directory and copies the web app, user guide, manifest, service worker, icon, and runtime JSON datasets into it. Automated tests run before deployment. This document is not copied into `dist/` and is not part of the public app.

Production URL: pending account workers.dev subdomain rebrand; do not publish the temporary personal subdomain.

Repository ownership was transferred to the CEK-CUAN-MARKETPLACE GitHub organization. Cloudflare Workers Builds must be connected to the organization repository above. Do not assume the dashboard integration has changed until a successful deployment from this repository is confirmed.

## Reconnection verification

On 2026-12-18, the project owner confirmed that the existing Worker was reconnected in the Cloudflare dashboard to the organization repository `CEK-CUAN-MARKETPLACE/kalkulator-shopee`. This documentation-only commit is intended to trigger a fresh production build after that reconnection. Verify the result in Cloudflare → Worker → Deployments → View Build History before changing the public `workers.dev` subdomain. A successful GitHub Actions build or GitHub Pages deploy is not, by itself, proof that the Cloudflare Worker deployment succeeded.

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

Current Worker URL (subdomain rename pending): https://cek-cuan-marketplace.ridwanpangestu0706.workers.dev/

Repository ownership was transferred to the CEK-CUAN-MARKETPLACE GitHub organization. Cloudflare Workers Builds must be connected to the organization repository above. Do not assume the dashboard integration has changed until a successful deployment from this repository is confirmed.

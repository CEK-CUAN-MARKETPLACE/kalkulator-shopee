# Cloudflare Workers production deployment

Project: `cek-cuan-marketplace`

Git repository: `ridwanpangestu0706-prog/kalkulator-shopee`

Production branch: `ce-cuan-marketplace-redesign`

Workers Builds configuration (saved in Cloudflare dashboard):
- Root directory: `/`
- Build command: `npm run build && npm test`
- Deploy command: `npx wrangler deploy`
- Wrangler static assets directory: `./dist`

The build creates the `dist/` directory and copies the web app, user guide, manifest, service worker, icon, and runtime JSON datasets into it. Automated tests run before deployment. This document is not copied into `dist/` and is not part of the public app.

Production URL: https://cek-cuan-marketplace.ridwanpangestu0706.workers.dev/

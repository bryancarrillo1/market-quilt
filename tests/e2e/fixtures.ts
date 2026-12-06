import { test as base } from "@playwright/test";

/**
 * `npm run test:e2e` builds with a placeholder Logo.dev key, so pages ask for
 * logo images. Every spec imports `test` from here, which answers those requests
 * locally with a tiny PNG: no test ever reaches the live CDN. A test can register
 * its own `page.route` for img.logo.dev to simulate a missing logo; the newer
 * route wins.
 */

export const LOGO_CDN = "https://img.logo.dev/**";

// 1×1 opaque gray PNG.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64",
);

export const test = base.extend({
  context: async ({ context }, provide) => {
    await context.route(LOGO_CDN, (route) => route.fulfill({ status: 200, contentType: "image/png", body: PNG }));
    await provide(context);
  },
});

export { expect, type Page } from "@playwright/test";

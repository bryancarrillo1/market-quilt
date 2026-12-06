import type { NextConfig } from "next";

/**
 * Optional LAN hostname for opening the dev server from another device (e.g. a
 * phone on the same Wi-Fi). The dev server only allows localhost by default and
 * answers 403 to its scripts from any other origin, which leaves the page
 * unhydrated. Set a bare IP or hostname (no scheme, no port) in .env.local.
 */
function devLanHost(): string[] {
  const host = process.env.DEV_LAN_HOST?.trim();
  if (!host) return [];
  if (/[/:]/.test(host)) {
    console.warn(
      `DEV_LAN_HOST should be a bare IP or hostname such as 192.168.1.20, without http:// or a port. Ignoring "${host}".`,
    );
    return [];
  }
  return [host];
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: devLanHost(),
};

export default nextConfig;

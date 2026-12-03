// Pages middleware: runs before every request (static files included).
//
// Cloudflare Access only protects the custom domain. The same deployment is
// also reachable at *.pages.dev, where Access does NOT apply — so /intake,
// /council, /wayside and /api/auth/token would be open there. Send every
// non-canonical host to the canonical domain so Access always sits in front.

export const CANONICAL_HOST = "ainightshiftsatx.com";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function isAllowedHost(hostname) {
  return hostname === CANONICAL_HOST || LOCAL_HOSTS.has(hostname);
}

export const onRequest = async (ctx) => {
  const url = new URL(ctx.request.url);
  if (!isAllowedHost(url.hostname)) {
    return Response.redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301);
  }
  return ctx.next();
};

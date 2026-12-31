// Counts visits from AI assistants and search engines that identify themselves. They don't run page
// scripts, so nothing else sees them. The name is what the request claims; it isn't verified.
// Vercel runs this before each page; people pass through uncounted.
const AGENTS = {
  GPTBot: 'training',
  ClaudeBot: 'training',
  'OAI-SearchBot': 'search',
  'Claude-SearchBot': 'search',
  PerplexityBot: 'search',
  Googlebot: 'search',
  Bingbot: 'search',
  'ChatGPT-User': 'user_request',
  'Claude-User': 'user_request',
  'Perplexity-User': 'user_request',
};

export const identifyAgent = (ua) =>
  Object.keys(AGENTS).find((name) => new RegExp(`(?:^|[\\s;])${name}(?:/|[\\s;]|$)`, 'i').test(ua ?? ''));

const PAGES = /^\/(?:|cv|projects|blog(?:\/[a-z0-9-]+)?|HCGateway)$/;

/** Known pages only: query strings and unknown addresses never leave the request. */
export function pageType(pathname) {
  if (/^\/(?:robots\.txt|sitemap-index\.xml|sitemap-0\.xml|rss\.xml|cv\.pdf)$/.test(pathname)) return pathname;
  const page = pathname.replace(/\/index\.html$/, '/').replace(/(.)\/$/, '$1');
  return PAGES.test(page) ? page : 'other';
}

export default function middleware(request, context, send = fetch, env = process.env) {
  const agent = identifyAgent(request.headers.get('user-agent'));
  if (!agent || !env.PUBLIC_POSTHOG_KEY || env.VERCEL_ENV !== 'production') return;
  const url = new URL(request.url);
  context.waitUntil(
    send('https://eu.i.posthog.com/capture/', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        api_key: env.PUBLIC_POSTHOG_KEY,
        event: 'agent_visit',
        properties: {
          distinct_id: `agent:${agent}`,
          agent,
          kind: AGENTS[agent],
          page_type: pageType(url.pathname),
          $host: url.host,
          $process_person_profile: false,
          $geoip_disable: true,
        },
      }),
      signal: AbortSignal.timeout(1000),
    }).catch(() => undefined)
  );
}

export const config = {
  matcher: ['/((?!_astro/|ingest/|.*\\.(?:avif|gif|jpe?g|png|svg|webp|ico|woff2?|css|js)$).*)'],
};

/**
 * Safe wrapper around native browser/Node `fetch` with AbortController timeout.
 * Never mutates or monkey-patches `window.fetch`, `globalThis.fetch`, or `self.fetch`.
 */
export interface SafeFetchOptions extends RequestInit {
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  /** When true, appends a lightweight timestamp query param (`?t=...`) instead of custom headers. */
  bustCache?: boolean;
}

export function withCacheBust(url: string, nowMs: number = Date.now()): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}t=${nowMs}`;
}

function isRawGitHubUrl(url: string): boolean {
  return /^https:\/\/raw\.githubusercontent\.com\//i.test(url.trim());
}

export async function safeFetch(
  url: string,
  options: SafeFetchOptions = {}
): Promise<Response> {
  const {
    timeoutMs = 3500,
    fetchImpl,
    bustCache = false,
    signal: externalSignal,
    ...init
  } = options;

  const targetUrl = bustCache ? withCacheBust(url) : url;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  // On native React Native (OkHttp/NSURLSession) there is no browser CORS preflight.
  // Combine `?t=` query param with `cache: 'no-store'` when `bustCache` is true so fresh
  // GitHub raw content (`about.json`, `CHANGELOG.md`, `redeem.json`, `league.json`) never serves stale disk cache.
  const requestInit: RequestInit = isRawGitHubUrl(targetUrl)
    ? {
        method: init.method ?? 'GET',
        ...(bustCache ? { cache: 'no-store' as RequestCache } : {}),
        signal: controller.signal,
      }
    : {
        ...init,
        ...(bustCache && !init.cache ? { cache: 'no-store' as RequestCache } : {}),
        signal: controller.signal,
      };

  try {
    if (fetchImpl) {
      return await fetchImpl(targetUrl, requestInit);
    }
    if (typeof globalThis.fetch !== 'function') {
      throw new Error('Native fetch is unavailable in this environment.');
    }
    // Always invoke native fetch directly on globalThis (never detached, never reassigned)
    return await globalThis.fetch(targetUrl, requestInit);
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

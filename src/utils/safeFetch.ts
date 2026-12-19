/**
 * Safe wrapper around native browser/Node `fetch` with AbortController timeout.
 * Never mutates or monkey-patches `window.fetch`, `globalThis.fetch`, or `self.fetch`.
 */
export interface SafeFetchOptions extends RequestInit {
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  /** When true, appends a lightweight timestamp query param (`t=...`) and sets `cache: 'no-store'`. */
  bustCache?: boolean;
}

export function withCacheBust(url: string, nowMs: number = Date.now()): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}t=${nowMs}`;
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

  const requestInit: RequestInit = {
    ...init,
    cache: bustCache ? 'no-store' : init.cache,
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

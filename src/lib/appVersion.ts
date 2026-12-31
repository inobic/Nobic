export const APP_VERSION = '1.0.0';
export const GITHUB_REPO = 'inobic/I-m-Nobic';
export const RELEASES_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;

interface GitHubReleaseAsset {
  name?: string;
  browser_download_url?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  name?: string;
  body?: string;
  html_url?: string;
  assets?: GitHubReleaseAsset[];
}

export type UpdateCheckResult =
  | { status: 'up-to-date'; currentVersion: string }
  | { status: 'sw-update'; currentVersion: string }
  | {
      status: 'release-available';
      currentVersion: string;
      latestVersion: string;
      notes: string;
      downloadUrl: string;
      isApk: boolean;
    }
  | { status: 'error'; currentVersion: string; message: string };

function normalizeVersion(raw: string): number[] {
  const cleaned = raw.trim().replace(/^v/i, '').split(/[-+]/)[0];
  return cleaned.split('.').map((part) => {
    const n = Number.parseInt(part, 10);
    return Number.isFinite(n) ? n : 0;
  });
}

/** Returns > 0 if `a` is newer than `b`, < 0 if older, 0 if equal. */
export function compareVersions(a: string, b: string): number {
  const va = normalizeVersion(a);
  const vb = normalizeVersion(b);
  const len = Math.max(va.length, vb.length);
  for (let i = 0; i < len; i += 1) {
    const na = va[i] ?? 0;
    const nb = vb[i] ?? 0;
    if (na !== nb) return na > nb ? 1 : -1;
  }
  return 0;
}

function summarizeNotes(body?: string): string {
  if (!body) return '';
  const compact = body.replace(/\r/g, '').trim();
  if (compact.length <= 260) return compact;
  return `${compact.slice(0, 257).trimEnd()}…`;
}

export async function applyPendingWebUpdate(): Promise<void> {
  if (!('serviceWorker' in navigator)) {
    window.location.reload();
    return;
  }
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg?.waiting) {
      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloaded) return;
        reloaded = true;
        window.location.reload();
      });
      window.setTimeout(() => {
        if (!reloaded) window.location.reload();
      }, 1500);
      return;
    }
  } catch {
    // Fallback to plain reload
  }
  window.location.reload();
}

export async function checkForAppUpdate(): Promise<UpdateCheckResult> {
  // 1. Check Service Worker for a newer web/PWA build first
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update();
        if (reg.waiting) {
          return { status: 'sw-update', currentVersion: APP_VERSION };
        }
      }
    }
  } catch {
    // Continue to GitHub Releases check
  }

  // 2. Check GitHub Releases API for a newer APK / tagged release
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
      signal: controller.signal,
    });

    if (res.status === 404) {
      return { status: 'up-to-date', currentVersion: APP_VERSION };
    }
    if (!res.ok) {
      return {
        status: 'error',
        currentVersion: APP_VERSION,
        message: `HTTP ${res.status}`,
      };
    }

    const data = (await res.json()) as GitHubReleaseResponse;
    const tag = data.tag_name?.trim() || data.name?.trim() || '';
    if (!tag) {
      return { status: 'up-to-date', currentVersion: APP_VERSION };
    }

    if (compareVersions(tag, APP_VERSION) > 0) {
      const apkAsset = data.assets?.find(
        (asset) =>
          typeof asset.name === 'string' &&
          asset.name.toLowerCase().endsWith('.apk') &&
          typeof asset.browser_download_url === 'string' &&
          asset.browser_download_url.startsWith('https://')
      );
      const releaseUrl =
        typeof data.html_url === 'string' && data.html_url.startsWith('https://')
          ? data.html_url
          : RELEASES_PAGE_URL;
      const downloadUrl = apkAsset?.browser_download_url ?? releaseUrl;

      return {
        status: 'release-available',
        currentVersion: APP_VERSION,
        latestVersion: tag.startsWith('v') || tag.startsWith('V') ? tag : `v${tag}`,
        notes: summarizeNotes(data.body),
        downloadUrl,
        isApk: Boolean(apkAsset),
      };
    }

    return { status: 'up-to-date', currentVersion: APP_VERSION };
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.name === 'AbortError'
          ? 'Timeout'
          : err.message
        : 'Network error';
    return { status: 'error', currentVersion: APP_VERSION, message: msg };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

/**
 * Central public GitHub repository & Firebase RTDB configuration for Bitloop Native.
 * Zero API keys required: uses plain fetch against public GitHub raw content & RTDB REST API.
 */
export const GITHUB_REPO_OWNER = 'gueawan';
export const GITHUB_REPO_NAME = 'Bitloop';

const DEFAULT_FIREBASE_LEAGUE_BASE_URL =
  'https://bitloop-league-default-rtdb.asia-southeast1.firebasedatabase.app';

function resolveFirebaseLeagueBaseUrl(): string {
  try {
    const custom =
      typeof process !== 'undefined'
        ? (
            process.env?.EXPO_PUBLIC_FIREBASE_LEAGUE_URL ??
            process.env?.VITE_FIREBASE_LEAGUE_URL
          )?.trim()
        : undefined;
    if (custom && /^https?:\/\//i.test(custom)) {
      return custom.replace(/\/+$/, '');
    }
  } catch {
    // Ignore env read errors
  }
  return DEFAULT_FIREBASE_LEAGUE_BASE_URL;
}

export const GITHUB_CONFIG = {
  owner: GITHUB_REPO_OWNER,
  repo: GITHUB_REPO_NAME,
  firebaseLeagueBaseUrl: resolveFirebaseLeagueBaseUrl(),
  latestReleaseApiUrl: `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases/latest`,
  releasesApiUrl: `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases?per_page=5`,
  rawReleasesFallbackUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/releases.json`,
  rawChangelogUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/CHANGELOG.md`,
  rawPrivacyUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/PRIVACY.md`,
  rawTermsUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/TERMS.md`,
  aboutUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/about.json`,
  leagueUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/league.json`,
  leaguesUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/league.json`,
  redeemUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/redeem.json`,
  manifestUrl: `https://raw.githubusercontent.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/main/manifest.json`,
  changelogWebUrl: `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/blob/main/CHANGELOG.md`,
  privacyWebUrl: `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/blob/main/PRIVACY.md`,
  termsWebUrl: `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/blob/main/TERMS.md`,
  releasesWebUrl: `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases`,
  repoWebUrl: `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`,
  startupTimeoutMs: 3000,
  requestTimeoutMs: 3500,
  manualRequestTimeoutMs: 10000,
} as const;

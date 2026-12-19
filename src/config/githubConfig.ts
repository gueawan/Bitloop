/**
 * Central public GitHub repository configuration for Bitloop.
 * Zero API keys required: uses public GitHub Releases API and raw content URLs.
 *
 * Awan can update `owner` or `repo` here in one place to point to any public repository.
 */
export const GITHUB_REPO_OWNER = 'gueawan';
export const GITHUB_REPO_NAME = 'Bitloop';

export const GITHUB_CONFIG = {
  owner: GITHUB_REPO_OWNER,
  repo: GITHUB_REPO_NAME,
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

const { withAppBuildGradle } = require('expo/config-plugins');

/**
 * Ensures the Android `release` buildType uses `signingConfigs.debug` so standalone
 * Release APKs built in GitHub Actions install cleanly on real Android devices
 * without requiring a production upload keystore yet. Survives `expo prebuild --clean`.
 */
module.exports = function withReleaseDebugSigning(config) {
  return withAppBuildGradle(config, (modConfig) => {
    let contents = modConfig.modResults.contents;

    // Match the `release { ... }` block inside `buildTypes` and ensure `signingConfig signingConfigs.debug`
    const releaseBlockRegex = /(buildTypes\s*\{[\s\S]*?release\s*\{)([\s\S]*?)(\n\s*\})/;
    const match = releaseBlockRegex.exec(contents);

    if (match) {
      const [fullMatch, prefix, body, suffix] = match;
      let nextBody = body;
      if (/signingConfig\s+signingConfigs\.\w+/.test(nextBody)) {
        nextBody = nextBody.replace(
          /signingConfig\s+signingConfigs\.\w+/,
          'signingConfig signingConfigs.debug'
        );
      } else {
        nextBody = `\n            signingConfig signingConfigs.debug${nextBody}`;
      }
      contents = contents.replace(fullMatch, `${prefix}${nextBody}${suffix}`);
    }

    modConfig.modResults.contents = contents;
    return modConfig;
  });
};

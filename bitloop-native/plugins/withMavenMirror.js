const { withProjectBuildGradle, withSettingsGradle } = require('expo/config-plugins');

const GOOGLE_MAVEN_MIRROR = 'https://maven-central.storage-download.googleapis.com/maven2';
const MIRROR_SNIPPET = `maven { url "${GOOGLE_MAVEN_MIRROR}" }`;

function injectMirrorBeforeMavenCentral(contents) {
  if (!contents || contents.includes(GOOGLE_MAVEN_MIRROR)) {
    return contents;
  }
  return contents.replace(
    /mavenCentral\(\)/g,
    `${MIRROR_SNIPPET}\n        mavenCentral()`
  );
}

/**
 * Prepends Google's Maven Central mirror ahead of every `mavenCentral()` repository
 * in both `android/build.gradle` and `android/settings.gradle` so GitHub Actions
 * runners avoid Maven Central `429 Too Many Requests` rate limits.
 */
module.exports = function withMavenMirror(config) {
  let next = withProjectBuildGradle(config, (modConfig) => {
    modConfig.modResults.contents = injectMirrorBeforeMavenCentral(
      modConfig.modResults.contents
    );
    return modConfig;
  });

  next = withSettingsGradle(next, (modConfig) => {
    modConfig.modResults.contents = injectMirrorBeforeMavenCentral(
      modConfig.modResults.contents
    );
    return modConfig;
  });

  return next;
};

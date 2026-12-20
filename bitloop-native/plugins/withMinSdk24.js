const { withGradleProperties } = require('expo/config-plugins');

/**
 * Guarantees Android 7.0+ (API 24) compatibility across budget and flagship devices.
 * Survives `expo prebuild --clean`.
 */
module.exports = function withMinSdk24(config) {
  return withGradleProperties(config, (modConfig) => {
    const props = modConfig.modResults;
    const key = 'android.minSdkVersion';
    const existing = props.find((p) => p.type === 'property' && p.key === key);
    if (existing) {
      existing.value = '24';
    } else {
      props.push({ type: 'property', key, value: '24' });
    }
    return modConfig;
  });
};

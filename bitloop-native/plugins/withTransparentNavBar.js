const { withAndroidStyles, AndroidConfig } = require('expo/config-plugins');

/**
 * Ensures Android edge-to-edge navigation bar is 100% transparent with ZERO system dark
 * contrast scrim (`enforceNavigationBarContrast = false`) so Light Mode themes have no
 * dark smudge along the bottom gesture bar. Survives `expo prebuild --clean`.
 */
module.exports = function withTransparentNavBar(config) {
  return withAndroidStyles(config, (modConfig) => {
    const styles = modConfig.modResults;
    const itemsToSet = [
      { name: 'android:navigationBarColor', value: '@android:color/transparent' },
      { name: 'android:statusBarColor', value: '@android:color/transparent' },
      { name: 'android:enforceNavigationBarContrast', value: 'false' },
    ];

    for (const item of itemsToSet) {
      AndroidConfig.Styles.assignStylesValue(styles, {
        add: true,
        parent: AndroidConfig.Styles.getAppThemeGroup(),
        name: item.name,
        value: item.value,
      });
    }

    return modConfig;
  });
};

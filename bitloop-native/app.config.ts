import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Bitloop',
  slug: 'bitloop',
  version: '1.6.1',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  android: {
    package: 'dev.gueawan.bitloop',
    versionCode: 161,
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#181214',
    },
    permissions: ['android.permission.POST_NOTIFICATIONS', 'android.permission.VIBRATE'],
    ...({ edgeToEdgeEnabled: true } as Record<string, unknown>),
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'dev.gueawan.bitloop',
  },
  plugins: [
    './plugins/withReleaseDebugSigning',
    './plugins/withMavenMirror',
    './plugins/withTransparentNavBar',
    './plugins/withMinSdk24',
    'expo-font',
    'expo-localization',
    'expo-audio',
    [
      'expo-notifications',
      {
        color: '#FF8FA3',
      },
    ],
    [
      'expo-splash-screen',
      {
        backgroundColor: '#181214',
        image: './assets/splash-icon.png',
        imageWidth: 180,
        resizeMode: 'contain',
        dark: {
          backgroundColor: '#181214',
          image: './assets/splash-icon.png',
        },
      },
    ],
  ],
  extra: {
    appSemver: '1.6.1',
  },
});

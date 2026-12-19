import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { ThemePreset } from '../theme/presets';

export function isNativeCapacitorApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function isNativeAndroid(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

/**
 * Syncs Android/iOS native Status Bar icon brightness and background color
 * whenever the user switches between Dark Mode and Light Mode presets.
 * Safely no-ops in standard web browsers.
 */
export async function syncNativeStatusBar(preset: ThemePreset): Promise<void> {
  if (typeof document !== 'undefined' && isNativeAndroid()) {
    document.documentElement.setAttribute('data-native-android', 'true');
  }
  if (!isNativeCapacitorApp()) return;
  try {
    await StatusBar.setStyle({
      // Style.Light = dark icons for light backgrounds; Style.Dark = light icons for dark backgrounds
      style: preset.brightness === 'light' ? Style.Light : Style.Dark,
    });
    if (isNativeAndroid()) {
      await StatusBar.setBackgroundColor({ color: preset.bg });
    }
  } catch {
    // Ignore safely if StatusBar plugin is unavailable on the host runtime
  }
}

/**
 * Registers the Android hardware Back button listener when running natively.
 * Returns a cleanup function that removes the listener cleanly on unmount.
 */
export async function registerNativeBackButton(
  onBackPressed: () => void
): Promise<() => void> {
  if (!isNativeCapacitorApp()) {
    return () => {};
  }
  try {
    const handle = await CapApp.addListener('backButton', () => {
      onBackPressed();
    });
    return () => {
      void handle.remove();
    };
  } catch {
    return () => {};
  }
}

export function exitNativeApp(): void {
  if (!isNativeCapacitorApp()) return;
  try {
    void CapApp.exitApp();
  } catch {
    // Ignore safely
  }
}

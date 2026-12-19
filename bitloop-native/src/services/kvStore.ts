/**
 * Minimal cross-runtime key-value store backed by `@react-native-async-storage/async-storage`
 * on Android/iOS, with an automatic in-memory fallback for Node.js unit tests.
 */
export interface KeyValueStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  getAllKeys(): Promise<readonly string[]>;
}

interface AsyncStorageLike {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  getAllKeys(): Promise<readonly string[]>;
}

const memoryFallbackMap = new Map<string, string>();

export function createMemoryKeyValueStore(): KeyValueStore {
  const map = new Map<string, string>();
  return {
    async getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    async setItem(key: string, value: string) {
      map.set(key, value);
    },
    async removeItem(key: string) {
      map.delete(key);
    },
    async getAllKeys() {
      return Array.from(map.keys());
    },
  };
}

let cachedNativeAsyncStorage: AsyncStorageLike | null | undefined;

function getNativeAsyncStorage(): AsyncStorageLike | null {
  if (cachedNativeAsyncStorage !== undefined) {
    return cachedNativeAsyncStorage;
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('@react-native-async-storage/async-storage') as {
      default?: AsyncStorageLike;
    } & AsyncStorageLike;
    const candidate = mod?.default ?? mod;
    if (candidate && typeof candidate.getItem === 'function') {
      cachedNativeAsyncStorage = candidate;
      return candidate;
    }
  } catch {
    // Running outside React Native (e.g., Node.js unit tests)
  }
  cachedNativeAsyncStorage = null;
  return null;
}

export const defaultKvStore: KeyValueStore = {
  async getItem(key: string) {
    const native = getNativeAsyncStorage();
    if (native) {
      try {
        return await native.getItem(key);
      } catch {
        return memoryFallbackMap.get(key) ?? null;
      }
    }
    return memoryFallbackMap.get(key) ?? null;
  },
  async setItem(key: string, value: string) {
    memoryFallbackMap.set(key, value);
    const native = getNativeAsyncStorage();
    if (native) {
      try {
        await native.setItem(key, value);
      } catch {
        // Keep in-memory copy if disk write fails
      }
    }
  },
  async removeItem(key: string) {
    memoryFallbackMap.delete(key);
    const native = getNativeAsyncStorage();
    if (native) {
      try {
        await native.removeItem(key);
      } catch {
        // Ignore removal errors
      }
    }
  },
  async getAllKeys() {
    const native = getNativeAsyncStorage();
    if (native) {
      try {
        return await native.getAllKeys();
      } catch {
        return Array.from(memoryFallbackMap.keys());
      }
    }
    return Array.from(memoryFallbackMap.keys());
  },
};

export function clearMemoryFallbackStore(): void {
  memoryFallbackMap.clear();
}

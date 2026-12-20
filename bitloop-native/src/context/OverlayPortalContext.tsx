import React, { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Dimensions, LayoutChangeEvent, StyleSheet, View } from 'react-native';

export interface RelativeRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface OverlayEntry {
  id: string;
  zIndex: number;
  node: React.ReactNode;
}

interface OverlayPortalContextValue {
  upsertOverlay: (id: string, node: React.ReactNode, zIndex?: number) => void;
  removeOverlay: (id: string) => void;
  rootSize: { width: number; height: number };
  measureRelativeToRoot: (
    node: React.ComponentRef<typeof View> | null
  ) => Promise<RelativeRect | null>;
}

const initialScreen = Dimensions.get('screen');

const OverlayPortalContext = createContext<OverlayPortalContextValue>({
  upsertOverlay: () => {},
  removeOverlay: () => {},
  rootSize: { width: initialScreen.width, height: initialScreen.height },
  measureRelativeToRoot: async () => null,
});

/**
 * Single root-level overlay host rendered inside App's root container strictly ABOVE
 * the Bottom Navigation bar (`zIndex: 100+`). Eliminates Android native `<Modal>` Dialog
 * mount lag, touch conflicts, and status-bar coordinate offsets across ALL sheets,
 * 3D folder popups, and the Guided Tour.
 */
export const OverlayPortalProvider: React.FC<{
  rootRef: React.RefObject<React.ComponentRef<typeof View> | null>;
  children: React.ReactNode;
}> = ({ rootRef, children }) => {
  const [entries, setEntries] = useState<OverlayEntry[]>([]);
  const [rootSize, setRootSize] = useState(() => {
    const s = Dimensions.get('screen');
    return { width: s.width, height: s.height };
  });

  const handleMeasureHostLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0) {
      setRootSize((prev) =>
        Math.abs(prev.width - width) > 1 || Math.abs(prev.height - height) > 1
          ? { width, height }
          : prev
      );
    }
  }, []);

  const upsertOverlay = useCallback((id: string, node: React.ReactNode, zIndex = 110) => {
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.id === id);
      if (idx === -1) {
        return [...prev, { id, zIndex, node }];
      }
      const next = prev.slice();
      next[idx] = { id, zIndex, node };
      return next;
    });
  }, []);

  const removeOverlay = useCallback((id: string) => {
    setEntries((prev) => {
      if (!prev.some((e) => e.id === id)) return prev;
      return prev.filter((e) => e.id !== id);
    });
  }, []);

  const measureRelativeToRoot = useCallback(
    (target: React.ComponentRef<typeof View> | null): Promise<RelativeRect | null> =>
      new Promise((resolve) => {
        const targetAny = target as unknown as {
          measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void;
        } | null;
        const rootAny = rootRef.current as unknown as {
          measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void;
        } | null;

        if (!targetAny || typeof targetAny.measureInWindow !== 'function') {
          resolve(null);
          return;
        }

        let settled = false;
        const finish = (rect: RelativeRect | null) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(rect);
        };
        const timer = setTimeout(() => finish(null), 90);

        const doMeasureTarget = (rx: number, ry: number) => {
          try {
            targetAny.measureInWindow?.((tx, ty, width, height) => {
              if (width > 0 && height > 0) {
                finish({
                  left: tx - rx,
                  top: ty - ry,
                  width,
                  height,
                });
              } else {
                finish(null);
              }
            });
          } catch {
            finish(null);
          }
        };

        if (rootAny && typeof rootAny.measureInWindow === 'function') {
          try {
            rootAny.measureInWindow((rx, ry) => doMeasureTarget(rx, ry));
          } catch {
            doMeasureTarget(0, 0);
          }
        } else {
          doMeasureTarget(0, 0);
        }
      }),
    [rootRef]
  );

  const value = useMemo(
    () => ({ upsertOverlay, removeOverlay, rootSize, measureRelativeToRoot }),
    [upsertOverlay, removeOverlay, rootSize, measureRelativeToRoot]
  );

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => a.zIndex - b.zIndex),
    [entries]
  );

  return (
    <OverlayPortalContext.Provider value={value}>
      {children}
      {/* Always-mounted zero-overhead layout probe so rootSize is exact before Frame 0 of any FolderPopup */}
      <View
        pointerEvents="none"
        onLayout={handleMeasureHostLayout}
        style={StyleSheet.absoluteFill}
      />
      {sortedEntries.length > 0 && (
        <View pointerEvents="box-none" style={styles.portalHost}>
          {sortedEntries.map((entry) => (
            <View
              key={entry.id}
              pointerEvents="box-none"
              style={[StyleSheet.absoluteFill, { zIndex: entry.zIndex }]}
            >
              {entry.node}
            </View>
          ))}
        </View>
      )}
    </OverlayPortalContext.Provider>
  );
};

export function useOverlayPortal(): OverlayPortalContextValue {
  return useContext(OverlayPortalContext);
}

/**
 * Declarative portal component that mounts children into the single root overlay host.
 */
export const OverlayPortal: React.FC<{
  active: boolean;
  zIndex?: number;
  children: React.ReactNode;
}> = ({ active, zIndex = 110, children }) => {
  const uid = useId();
  const { upsertOverlay, removeOverlay } = useOverlayPortal();
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    if (active) {
      upsertOverlay(uid, children, zIndex);
    } else {
      removeOverlay(uid);
    }
  }, [active, children, zIndex, uid, upsertOverlay, removeOverlay]);

  useEffect(() => {
    return () => {
      removeOverlay(uid);
    };
  }, [uid, removeOverlay]);

  return null;
};

const styles = StyleSheet.create({
  portalHost: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 200,
    elevation: 32,
  },
});

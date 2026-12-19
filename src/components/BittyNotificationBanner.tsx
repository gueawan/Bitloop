import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Bell, X } from 'lucide-react';
import { InAppNotificationPayload } from '../services/notificationService';
import { BittyCompanion } from './BittyCompanion';

interface BittyNotificationBannerProps {
  notification: InAppNotificationPayload | null;
  closeLabel: string;
  onDismiss: () => void;
}

export const BittyNotificationBanner: React.FC<BittyNotificationBannerProps> = ({
  notification,
  closeLabel,
  onDismiss,
}) => {
  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [notification, onDismiss]);

  if (!notification || typeof document === 'undefined') return null;

  const previewMood =
    notification.personality === 'sinis'
      ? 'diagnose'
      : notification.personality === 'menggoda'
      ? 'happy'
      : 'welcome';

  return createPortal(
    <div
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <div
        data-testid="bitty-notification-banner"
        data-notification-personality={notification.personality}
        data-notification-category={notification.category}
        className="animate-fade-in pointer-events-auto flex w-full max-w-[420px] items-start gap-3 rounded-[18px] border p-3.5 shadow-lg"
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-accent)',
          color: 'var(--app-text)',
        }}
      >
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
          }}
        >
          <BittyCompanion
            mood={previewMood}
            personality={notification.personality}
            size={36}
            label="Bitty"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <Bell
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: 'var(--app-accent)' }}
              aria-hidden="true"
            />
            <p
              data-testid="bitty-notification-title"
              className="truncate text-xs font-extrabold tracking-tight"
              style={{ color: 'var(--app-text)' }}
            >
              {notification.title}
            </p>
          </div>
          <p
            data-testid="bitty-notification-body"
            className="mt-1 text-xs leading-relaxed"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {notification.body}
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label={closeLabel}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border transition-opacity hover:opacity-80"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text-muted)',
          }}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>,
    document.body
  );
};

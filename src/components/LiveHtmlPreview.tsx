import React from 'react';
import { Eye } from 'lucide-react';

interface LiveHtmlPreviewProps {
  html: string;
  label: string;
  height?: number;
}

export const LiveHtmlPreview: React.FC<LiveHtmlPreviewProps> = ({
  html,
  label,
  height = 112,
}) => {
  const safeDoc = `<!doctype html><html><head><meta charset="utf-8" /><style>*,*::before,*::after{box-sizing:border-box}body{margin:8px;font-family:system-ui,-apple-system,sans-serif;overflow-wrap:anywhere;color:#111827}img,svg,table{max-width:100%}</style></head><body>${html}</body></html>`;

  return (
    <div
      className="overflow-hidden rounded-[12px] border"
      style={{
        backgroundColor: 'var(--app-surface-elevated)',
        borderColor: 'var(--app-border)',
      }}
    >
      <div
        className="flex items-center gap-2 border-b px-3 py-1.5"
        style={{
          borderColor: 'var(--app-border)',
          backgroundColor: 'var(--app-surface)',
        }}
      >
        <Eye size={14} style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
        <span
          className="min-w-0 truncate text-[11px] font-semibold tracking-wider uppercase"
          style={{ color: 'var(--app-text-muted)' }}
        >
          {label}
        </span>
      </div>
      <iframe
        title={label}
        sandbox=""
        srcDoc={safeDoc}
        className="block w-full border-0 bg-white"
        style={{ height: `${height}px` }}
      />
    </div>
  );
};

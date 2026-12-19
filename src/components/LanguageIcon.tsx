import React from 'react';
import {
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Globe,
  Terminal,
} from 'lucide-react';
import { LanguageKey } from '../models/types';

interface LanguageIconProps {
  languageKey: LanguageKey;
  size?: number;
  className?: string;
}

export const LanguageIcon: React.FC<LanguageIconProps> = ({
  languageKey,
  size = 20,
  className = '',
}) => {
  switch (languageKey) {
    case 'python':
      return <Terminal size={size} className={className} aria-hidden="true" />;
    case 'javascript':
      return <Braces size={size} className={className} aria-hidden="true" />;
    case 'typescript':
      return <FileCode2 size={size} className={className} aria-hidden="true" />;
    case 'cpp':
      return <Cpu size={size} className={className} aria-hidden="true" />;
    case 'web':
      return <Globe size={size} className={className} aria-hidden="true" />;
    case 'java':
      return <Coffee size={size} className={className} aria-hidden="true" />;
    case 'sql':
      return <Database size={size} className={className} aria-hidden="true" />;
    case 'go':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M2.5 9.5H6" />
          <path d="M1.5 12.5H5.5" />
          <path d="M3 15.5H6.5" />
          <path d="M13.5 9.2A3.6 3.6 0 1 0 13.7 14.4V12.2H11.2" />
          <circle cx="19" cy="12" r="3.2" />
        </svg>
      );
    default:
      return <Code2 size={size} className={className} aria-hidden="true" />;
  }
};

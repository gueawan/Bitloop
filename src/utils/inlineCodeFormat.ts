export type InlineCodeKind = 'short' | 'long';

export interface InlineCodeClassification {
  kind: InlineCodeKind;
  text: string;
}

const LONG_CODE_TOKEN_PATTERN = /[\/\\]|\.(?:com|org|io|net|dev|app)\b|https?:/i;

/**
 * Classifies inline backtick code spans so short UI labels / file extensions
 * stay unbroken on one line (`inline-block whitespace-nowrap`), while long
 * URLs or file paths wrap cleanly with intact rounded pills (`break-all` + clone).
 */
export function classifyInlineCodeToken(rawText: string): InlineCodeClassification {
  const text = rawText.trim();
  const isLong = text.length > 26 || LONG_CODE_TOKEN_PATTERN.test(text);
  return {
    kind: isLong ? 'long' : 'short',
    text: rawText,
  };
}

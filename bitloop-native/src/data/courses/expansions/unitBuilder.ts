import {
  ArrangeBlocksQuestion,
  BugHunterQuestion,
  CheatSheetRule,
  FillBlankQuestion,
  LanguageKey,
  Lesson,
  LocalizedText,
  MatchPairsQuestion,
  MultiSelectQuestion,
  PredictOutputQuestion,
  Question,
  TrueFalseQuestion,
  TypeCodeQuestion,
  Unit,
} from '../../../models/types';

export const t = (id: string, en: string): LocalizedText => ({ id, en });

const DEFAULT_CHIPS: Record<LanguageKey, string[]> = {
  python: ['()', '[]', '{}', ':', '""', '='],
  javascript: ['()', '{}', '=>', ';', '""', '='],
  typescript: ['()', '{}', ':', '<>', ';', '='],
  cpp: ['()', '{}', '::', '<<', ';', '='],
  web: ['<>', '</>', '{}', ':', ';', '""'],
  java: ['()', '{}', ';', '""', '.', '='],
  sql: ['SELECT', 'FROM', 'WHERE', '()', ';', '='],
  go: ['()', '{}', ':=', '<-', '""', '='],
};

export function qArrange(
  id: string,
  prompt: LocalizedText,
  correctOrder: string[],
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText
): ArrangeBlocksQuestion {
  // Deterministic non-trivial shuffle that keeps exact same multiset of blocks
  const blocks = [...correctOrder];
  if (blocks.length >= 2) {
    const last = blocks.pop()!;
    blocks.unshift(last);
    if (blocks.length >= 4) {
      [blocks[1], blocks[2]] = [blocks[2], blocks[1]];
    }
  }
  return {
    id,
    type: 'arrange_blocks',
    prompt,
    blocks,
    correctOrder,
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qFill(
  id: string,
  prompt: LocalizedText,
  codeBefore: string,
  codeAfter: string,
  options: string[],
  correctAnswer: string,
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText
): FillBlankQuestion {
  return {
    id,
    type: 'fill_blank',
    prompt,
    codeBefore,
    codeAfter,
    options,
    correctAnswer,
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qBug(
  id: string,
  prompt: LocalizedText,
  codeLines: string[],
  bugLineIndex: number,
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText
): BugHunterQuestion {
  return {
    id,
    type: 'bug_hunter',
    prompt,
    codeLines,
    bugLineIndex,
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qMatch(
  id: string,
  prompt: LocalizedText,
  pairs: Array<[string, string, string]>,
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText
): MatchPairsQuestion {
  return {
    id,
    type: 'match_pairs',
    prompt,
    pairs: pairs.map(([left, rightId, rightEn], idx) => ({
      id: `${id}_p${idx + 1}`,
      left,
      right: { id: rightId, en: rightEn },
    })),
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qType(
  id: string,
  languageKey: LanguageKey,
  prompt: LocalizedText,
  acceptedAnswers: string[],
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText,
  opts?: { codePrefix?: string; codeSuffix?: string; placeholder?: string; helperChips?: string[] }
): TypeCodeQuestion {
  return {
    id,
    type: 'type_code',
    prompt,
    codePrefix: opts?.codePrefix,
    codeSuffix: opts?.codeSuffix,
    placeholder: opts?.placeholder ?? acceptedAnswers[0],
    acceptedAnswers,
    helperChips: opts?.helperChips ?? DEFAULT_CHIPS[languageKey],
    caseInsensitive: languageKey === 'sql',
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qPredict(
  id: string,
  prompt: LocalizedText,
  codeSnippet: string,
  options: string[],
  correctAnswer: string,
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText
): PredictOutputQuestion {
  return {
    id,
    type: 'predict_output',
    prompt,
    codeSnippet,
    options,
    correctAnswer,
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qMulti(
  id: string,
  prompt: LocalizedText,
  options: Array<[string, string, string]>,
  correctOptionIds: string[],
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText,
  codeSnippet?: string
): MultiSelectQuestion {
  return {
    id,
    type: 'multi_select',
    prompt,
    codeSnippet,
    options: options.map(([optId, labelId, labelEn]) => ({
      id: optId,
      label: { id: labelId, en: labelEn },
    })),
    correctOptionIds,
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export function qBool(
  id: string,
  prompt: LocalizedText,
  statement: LocalizedText,
  correctBoolean: boolean,
  hint: LocalizedText,
  explanation: LocalizedText,
  diagnosis: LocalizedText,
  codeSnippet?: string
): TrueFalseQuestion {
  return {
    id,
    type: 'true_false',
    prompt,
    codeSnippet,
    statement,
    correctBoolean,
    conceptHint: hint,
    explanation,
    mistake_diagnosis: diagnosis,
  };
}

export interface CompactUnitSpec {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  cheatTitle: LocalizedText;
  rules: CheatSheetRule[];
  exampleTitle: LocalizedText;
  exampleCode: string;
  isFinalBossUnit?: boolean;
  lessons: [
    { id: string; title: LocalizedText; subtitle: LocalizedText; questions: Question[] },
    { id: string; title: LocalizedText; subtitle: LocalizedText; questions: Question[] },
    { id: string; title: LocalizedText; subtitle: LocalizedText; questions: Question[] },
    { id: string; title: LocalizedText; subtitle: LocalizedText; questions: Question[] },
  ];
}

export function buildUnit(spec: CompactUnitSpec): Unit {
  const [l1, l2, l3, l4] = spec.lessons;
  const lessons: Lesson[] = [
    { ...l1, xpReward: 35, gemReward: 15 },
    { ...l2, xpReward: 35, gemReward: 15 },
    { ...l3, xpReward: 40, gemReward: 15 },
    {
      ...l4,
      isCheckpoint: true,
      isFinalBoss: Boolean(spec.isFinalBossUnit),
      xpReward: spec.isFinalBossUnit ? 120 : 60,
      gemReward: spec.isFinalBossUnit ? 50 : 25,
    },
  ];

  return {
    id: spec.id,
    title: spec.title,
    description: spec.description,
    cheatSheet: {
      title: spec.cheatTitle,
      rules: spec.rules,
      exampleTitle: spec.exampleTitle,
      exampleCode: spec.exampleCode,
    },
    lessons,
  };
}

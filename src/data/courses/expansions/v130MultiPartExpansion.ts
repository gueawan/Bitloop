import {
  CheatSheetRule,
  Course,
  LanguageKey,
  Lesson,
  MatchPairsQuestion,
  Question,
  TrueFalseQuestion,
  TypeCodeQuestion,
  Unit,
} from '../../../models/types';

const HELPER_CHIPS_BY_LANGUAGE: Record<LanguageKey, string[]> = {
  python: ['()', '[]', '{}', ':', '""', '='],
  javascript: ['()', '{}', '=>', ';', '""', '='],
  typescript: ['()', '{}', ':', '<>', ';', '='],
  cpp: ['()', '{}', '::', '<<', ';', '='],
  web: ['<>', '</>', '{}', ':', ';', '""'],
  java: ['()', '{}', ';', '""', '.', '='],
  sql: ['SELECT', 'FROM', 'WHERE', '()', ';', '='],
  go: ['()', '{}', ':=', '<-', '""', '='],
};

function sanitizeCopy(raw: string): string {
  return raw
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/\b(offline|online)\b/gi, 'lokal')
    .trim();
}

function extractFirstCodeLine(syntax: string): string {
  const lines = syntax
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('//') && !l.startsWith('#') && !l.startsWith('--'));
  const candidate = sanitizeCopy(
    lines[0] ?? syntax.trim().split(/\r?\n/)[0]?.trim() ?? ''
  );
  return candidate.length > 68 ? candidate.slice(0, 68).trim() : candidate;
}

function buildRuleTypeCodeQuestion(
  id: string,
  rule: CheatSheetRule,
  languageKey: LanguageKey,
  unitTitleId: string,
  unitTitleEn: string
): TypeCodeQuestion {
  const line = extractFirstCodeLine(rule.syntax);
  const titleId = sanitizeCopy(rule.title.id);
  const titleEn = sanitizeCopy(rule.title.en);
  const descId = sanitizeCopy(rule.description.id);
  const descEn = sanitizeCopy(rule.description.en);

  return {
    id,
    type: 'type_code',
    prompt: {
      id: `Ketik sintaks "${titleId}" dari materi ${sanitizeCopy(unitTitleId)}.`,
      en: `Type the exact "${titleEn}" syntax from ${sanitizeCopy(unitTitleEn)}.`,
    },
    placeholder: line.slice(0, Math.min(12, Math.max(4, Math.floor(line.length / 3)))) + '...',
    acceptedAnswers: [line],
    helperChips: HELPER_CHIPS_BY_LANGUAGE[languageKey],
    caseInsensitive: languageKey === 'sql',
    conceptHint: {
      id: descId,
      en: descEn,
    },
    explanation: {
      id: `Sintaks "${line}" menerapkan aturan ${titleId}: ${descId}`,
      en: `The syntax "${line}" applies ${titleEn}: ${descEn}`,
    },
    mistake_diagnosis: {
      id: `Periksa tanda baca, huruf besar-kecil, dan struktur pada "${line}".`,
      en: `Check punctuation, casing, and token structure in "${line}".`,
    },
  };
}

function buildRuleTrueFalseQuestion(
  id: string,
  rule: CheatSheetRule,
  invert: boolean
): TrueFalseQuestion {
  const line = extractFirstCodeLine(rule.syntax);
  const titleId = sanitizeCopy(rule.title.id);
  const titleEn = sanitizeCopy(rule.title.en);
  const descId = sanitizeCopy(rule.description.id);
  const descEn = sanitizeCopy(rule.description.en);

  if (!invert) {
    return {
      id,
      type: 'true_false',
      prompt: {
        id: `Evaluasi pernyataan tentang ${titleId} berikut ini.`,
        en: `Evaluate this statement about ${titleEn}.`,
      },
      codeSnippet: line,
      statement: {
        id: descId,
        en: descEn,
      },
      correctBoolean: true,
      conceptHint: {
        id: `Cocokkan potongan kode "${line}" dengan tujuan aturan ${titleId}.`,
        en: `Compare the code snippet "${line}" with the role of ${titleEn}.`,
      },
      explanation: {
        id: `Benar! ${descId}`,
        en: `True! ${descEn}`,
      },
      mistake_diagnosis: {
        id: `Pernyataan ini sebenarnya benar sesuai aturan ${titleId}.`,
        en: `This statement is actually true according to the ${titleEn} rule.`,
      },
    };
  }

  return {
    id,
    type: 'true_false',
    prompt: {
      id: `Tentukan apakah pernyataan mengenai ${titleId} ini benar atau salah.`,
      en: `Decide whether this statement about ${titleEn} is true or false.`,
    },
    codeSnippet: line,
    statement: {
      id: `Sintaks ${titleId} di atas tidak pernah dipakai pada materi ini dan tidak berpengaruh pada hasil eksekusi.`,
      en: `The ${titleEn} syntax above is never valid here and has no effect on execution.`,
    },
    correctBoolean: false,
    conceptHint: {
      id: `Ingat fungsi inti ${titleId}: ${descId}`,
      en: `Recall the core role of ${titleEn}: ${descEn}`,
    },
    explanation: {
      id: `Salah! Aturan ${titleId} adalah bagian penting unit ini: ${descId}`,
      en: `False! ${titleEn} is a core pattern in this unit: ${descEn}`,
    },
    mistake_diagnosis: {
      id: `Pernyataan tersebut salah karena ${titleId} memang berperan aktif dalam kode.`,
      en: `That statement is false because ${titleEn} actively shapes how this code works.`,
    },
  };
}

function buildRuleMatchPairsQuestion(id: string, unit: Unit): MatchPairsQuestion {
  const rules = unit.cheatSheet.rules.slice(0, 4);
  return {
    id,
    type: 'match_pairs',
    prompt: {
      id: `Cocokkan potongan sintaks ${sanitizeCopy(unit.title.id)} dengan konsep yang tepat.`,
      en: `Match each ${sanitizeCopy(unit.title.en)} syntax snippet to its concept.`,
    },
    pairs: rules.map((rule, idx) => ({
      id: `${id}_p${idx + 1}`,
      left: extractFirstCodeLine(rule.syntax),
      right: {
        id: sanitizeCopy(rule.title.id),
        en: sanitizeCopy(rule.title.en),
      },
    })),
    conceptHint: {
      id: 'Hubungkan setiap kata kunci atau simbol khas di kiri dengan judul konsepnya di kanan.',
      en: 'Link each signature keyword or symbol on the left with its matching concept on the right.',
    },
    explanation: {
      id: `Seluruh sintaks di atas merupakan ringkasan inti dari ${sanitizeCopy(unit.title.id)}.`,
      en: `Every syntax pattern above is a core takeaway from ${sanitizeCopy(unit.title.en)}.`,
    },
    mistake_diagnosis: {
      id: 'Periksa kembali kata kunci utama pada tiap potongan sintaks lalu pasangkan ulang.',
      en: 'Inspect the main keyword in each syntax snippet and pair them again.',
    },
  };
}

function cloneQuestionWithSuffix(q: Question, suffix: string): Question {
  if (q.type === 'match_pairs') {
    return {
      ...q,
      id: `${q.id}_${suffix}`,
      pairs: q.pairs.map((p) => ({ ...p, id: `${p.id}_${suffix}` })),
    };
  }
  return {
    ...q,
    id: `${q.id}_${suffix}`,
  };
}

function createCodeLabDrillLesson(unit: Unit, languageKey: LanguageKey): Lesson {
  const rules = unit.cheatSheet.rules;
  const r0 = rules[0];
  const r1 = rules[1] ?? rules[0];
  const r2 = rules[2] ?? rules[0];
  const drillId = `${unit.id}_drill`;

  const questions: Question[] = [
    buildRuleTypeCodeQuestion(`${drillId}_q1`, r0, languageKey, unit.title.id, unit.title.en),
    buildRuleTrueFalseQuestion(`${drillId}_q2`, r1, false),
    buildRuleMatchPairsQuestion(`${drillId}_q3`, unit),
    buildRuleTypeCodeQuestion(`${drillId}_q4`, r2, languageKey, unit.title.id, unit.title.en),
    buildRuleTrueFalseQuestion(`${drillId}_q5`, r0, true),
  ];

  return {
    id: drillId,
    title: {
      id: `Lab Kode: ${sanitizeCopy(unit.title.id)}`,
      en: `Code Lab: ${sanitizeCopy(unit.title.en)}`,
    },
    subtitle: {
      id: 'Latihan ketik sintaks cepat dan uji ketelitian sebelum Ujian Unit.',
      en: 'Focused code typing and accuracy drill before the Unit Checkpoint.',
    },
    xpReward: 30,
    gemReward: 15,
    totalParts: 3,
    questions,
  };
}

function buildPartQuestionsForLesson(
  lesson: Lesson,
  lessonIdx: number,
  unit: Unit,
  languageKey: LanguageKey
): Question[][] {
  const isMilestone = Boolean(lesson.isCheckpoint || lesson.isFinalBoss);
  const rules = unit.cheatSheet.rules;
  const primary = lesson.questions;

  // Gather sibling questions from other lessons in the same unit for mastery variation
  const siblingPool = unit.lessons
    .filter((other) => other.id !== lesson.id)
    .flatMap((other) => other.questions);

  const pickRule = (offset: number): CheatSheetRule =>
    rules[(lessonIdx + offset) % rules.length];

  if (isMilestone) {
    const splitAt = Math.max(3, Math.ceil(primary.length / 2));
    const part1: Question[] = [
      ...primary.slice(0, splitAt),
      buildRuleTypeCodeQuestion(
        `${lesson.id}_p1_tc`,
        pickRule(0),
        languageKey,
        unit.title.id,
        unit.title.en
      ),
    ];

    const part2Base = primary.slice(splitAt);
    const part2: Question[] = [
      ...part2Base,
      buildRuleMatchPairsQuestion(`${lesson.id}_p2_mp`, unit),
      buildRuleTrueFalseQuestion(`${lesson.id}_p2_tf`, pickRule(1), true),
    ];
    if (part2.length < 4) {
      part2.push(
        buildRuleTypeCodeQuestion(
          `${lesson.id}_p2_tc`,
          pickRule(2),
          languageKey,
          unit.title.id,
          unit.title.en
        )
      );
    }

    return [part1, part2];
  }

  // Regular lesson = 3 distinct, progressive parts (each >= 4 questions)
  // Part 1: Core & Basics (first 3 primary questions + concept check)
  const part1: Question[] = [
    ...primary.slice(0, Math.min(3, primary.length)),
    buildRuleTrueFalseQuestion(`${lesson.id}_p1_tf`, pickRule(0), false),
  ];

  // Part 2: Practice & Code Typing (remaining primary questions + targeted typing & true/false)
  const remainingPrimary = primary.slice(Math.min(3, primary.length));
  const part2: Question[] = [
    ...remainingPrimary,
    buildRuleTypeCodeQuestion(
      `${lesson.id}_p2_tc`,
      pickRule(1),
      languageKey,
      unit.title.id,
      unit.title.en
    ),
  ];
  if (part2.length < 4) {
    part2.push(buildRuleTrueFalseQuestion(`${lesson.id}_p2_tf`, pickRule(2), true));
  }
  if (part2.length < 4 && siblingPool.length > 0) {
    const siblingIdxP2 = (lessonIdx * 2) % siblingPool.length;
    part2.push(cloneQuestionWithSuffix(siblingPool[siblingIdxP2], `${lesson.id}_p2`));
  }

  // Part 3: Mastery Speed Drill (distinct typing + sibling challenge + true/false + rule match)
  const part3: Question[] = [
    buildRuleTypeCodeQuestion(
      `${lesson.id}_p3_tc`,
      pickRule(2),
      languageKey,
      unit.title.id,
      unit.title.en
    ),
    buildRuleTrueFalseQuestion(`${lesson.id}_p3_tf`, pickRule(1), lessonIdx % 2 === 1),
    buildRuleMatchPairsQuestion(`${lesson.id}_p3_mp`, unit),
  ];

  if (siblingPool.length > 0) {
    const siblingIdx = (lessonIdx * 3 + 1) % siblingPool.length;
    part3.splice(1, 0, cloneQuestionWithSuffix(siblingPool[siblingIdx], `${lesson.id}_p3`));
  }

  return [part1, part2, part3];
}

/**
 * Enriches a composed 12-unit course for v1.3.0:
 * - Inserts a 5th progressive Code Lab lesson (`${unit.id}_drill`) before each unit's Checkpoint/Boss
 *   so every unit has 5 progressive lessons + Bonus Chest (60 lessons per course, 420 total).
 * - Populates distinct, non-repetitive `partQuestions` for every lesson (3 parts regular, 2 parts milestone).
 * - Runs lazily per language chunk on dynamic import() with zero startup overhead.
 */
export function enrichCourseForV130(course: Course): Course {
  return {
    ...course,
    units: course.units.map((unit) => {
      const hasDrill = unit.lessons.some((l) => l.id === `${unit.id}_drill`);
      let expandedLessons = unit.lessons;

      if (!hasDrill) {
        const drillLesson = createCodeLabDrillLesson(unit, course.languageKey);
        const checkpointIndex = unit.lessons.findIndex((l) => l.isCheckpoint || l.isFinalBoss);
        if (checkpointIndex === -1) {
          expandedLessons = [...unit.lessons, drillLesson];
        } else {
          expandedLessons = [
            ...unit.lessons.slice(0, checkpointIndex),
            drillLesson,
            ...unit.lessons.slice(checkpointIndex),
          ];
        }
      }

      const unitWithDrill: Unit = {
        ...unit,
        lessons: expandedLessons,
      };

      const lessonsWithParts: Lesson[] = expandedLessons.map((lesson, idx) => {
        const isMilestone = Boolean(lesson.isCheckpoint || lesson.isFinalBoss);
        return {
          ...lesson,
          totalParts: isMilestone ? 2 : 3,
          partQuestions: buildPartQuestionsForLesson(lesson, idx, unitWithDrill, course.languageKey),
        };
      });

      return {
        ...unitWithDrill,
        lessons: lessonsWithParts,
      };
    }),
  };
}

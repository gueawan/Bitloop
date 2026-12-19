import { Course, Lesson, LocalizedText, Question, Unit } from '../../../models/types';
import { enrichCourseForV130 } from './v130MultiPartExpansion';

export interface CourseExpansionPack {
  /** Extra 3rd focused lesson inserted before the checkpoint in each of Units 1..5 */
  extraLessonsByUnitId: Record<string, Lesson>;
  /** Units 6 and 7 intermediate-advanced expansion */
  additionalUnits: [Unit, Unit];
  /** Updated course subtitle describing the expanded journey */
  subtitle?: LocalizedText;
}

export interface CourseAdvancedPack {
  /** Units 8, 9, and 10 */
  advancedUnits: [Unit, Unit, Unit];
  /** Updated Unit 7 title without Final Boss suffix once Units 8..10 are appended */
  unit7TitleOverride?: LocalizedText;
  /** Updated course subtitle describing the 10-unit journey */
  subtitle?: LocalizedText;
}

export interface CourseMasteryPack {
  /** Units 11 and 12 (with Unit 12 Lesson 4 as the Final Mastery Boss before Capstone) */
  masteryUnits: [Unit, Unit];
  /** Updated Unit 10 title without Final Boss suffix once Units 11..12 are appended */
  unit10TitleOverride?: LocalizedText;
  /** Updated course subtitle describing the full 12-unit journey */
  subtitle?: LocalizedText;
  /** Extra interactive v1.1.0 questions (type_code, predict_output, multi_select, true_false) woven into early lessons */
  injectQuestionsByLessonId?: Record<string, Question[]>;
}

export interface CourseCapstonePack {
  /** Units 13, 14, 15, and 16 (Unit 16 Lesson 4 is the Final Exam Boss) */
  capstoneUnits: [Unit, Unit, Unit, Unit];
  /** Updated Unit 12 title without Final Boss suffix once Units 13..16 are appended */
  unit12TitleOverride?: LocalizedText;
  /** Updated course subtitle describing the full 16-unit (80-level) journey */
  subtitle?: LocalizedText;
}

function demotePreviousFinalBoss(unit: Unit, titleOverride?: LocalizedText): Unit {
  return {
    ...unit,
    title: titleOverride ?? unit.title,
    lessons: unit.lessons.map((lesson) => {
      if (!lesson.isFinalBoss) return lesson;
      return {
        ...lesson,
        isFinalBoss: false,
        isCheckpoint: true,
        xpReward: 60,
        gemReward: 25,
        title: {
          id: lesson.title.id.replace(/Ujian Final/gi, 'Ujian Unit'),
          en: lesson.title.en.replace(/Final Boss/gi, 'Unit Checkpoint'),
        },
      };
    }),
  };
}

function injectQuestionsIntoUnits(
  units: Unit[],
  injectMap?: Record<string, Question[]>
): Unit[] {
  if (!injectMap) return units;
  return units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => {
      const extras = injectMap[lesson.id];
      if (!extras || extras.length === 0) return lesson;
      // Weave new interactive types into the front/middle so learners experience them early
      const existing = lesson.questions;
      if (existing.length <= 2) {
        return { ...lesson, questions: [...existing, ...extras] };
      }
      return {
        ...lesson,
        questions: [
          existing[0],
          ...extras,
          ...existing.slice(1),
        ],
      };
    }),
  }));
}

export function composeExpandedCourse(
  baseCourse: Course,
  expansion: CourseExpansionPack,
  advanced?: CourseAdvancedPack,
  mastery?: CourseMasteryPack,
  capstone?: CourseCapstonePack
): Course {
  const expandedBaseUnits: Unit[] = baseCourse.units.map((unit) => {
    const extraLesson = expansion.extraLessonsByUnitId[unit.id];
    if (!extraLesson) return unit;

    const checkpointIndex = unit.lessons.findIndex((l) => l.isCheckpoint);
    if (checkpointIndex === -1) {
      return {
        ...unit,
        lessons: [...unit.lessons, extraLesson],
      };
    }

    const beforeCheckpoint = unit.lessons.slice(0, checkpointIndex);
    const fromCheckpoint = unit.lessons.slice(checkpointIndex);
    return {
      ...unit,
      lessons: [...beforeCheckpoint, extraLesson, ...fromCheckpoint],
    };
  });

  if (!advanced) {
    return {
      ...baseCourse,
      subtitle: expansion.subtitle ?? baseCourse.subtitle,
      units: [...expandedBaseUnits, ...expansion.additionalUnits],
    };
  }

  const [unit6, unit7] = expansion.additionalUnits;
  const normalizedUnit7 = demotePreviousFinalBoss(unit7, advanced.unit7TitleOverride);

  if (!mastery) {
    return {
      ...baseCourse,
      subtitle: advanced.subtitle ?? expansion.subtitle ?? baseCourse.subtitle,
      units: [...expandedBaseUnits, unit6, normalizedUnit7, ...advanced.advancedUnits],
    };
  }

  const [unit8, unit9, unit10] = advanced.advancedUnits;
  const normalizedUnit10 = demotePreviousFinalBoss(unit10, mastery.unit10TitleOverride);
  const [unit11, unit12] = mastery.masteryUnits;
  let tailUnits: Unit[];

  if (capstone) {
    const normalizedUnit12 = demotePreviousFinalBoss(unit12, capstone.unit12TitleOverride);
    const normalizedCapstoneUnits = capstone.capstoneUnits.map((u, idx) => ({
      ...u,
      lessons: u.lessons.map((l) =>
        idx === 3 && l.isFinalBoss ? { ...l, isCheckpoint: true } : l
      ),
    }));
    tailUnits = [unit11, normalizedUnit12, ...normalizedCapstoneUnits];
  } else {
    tailUnits = mastery.masteryUnits.map((u) => ({
      ...u,
      lessons: u.lessons.map((l) => (l.isFinalBoss ? { ...l, isCheckpoint: true } : l)),
    }));
  }

  const combinedUnits = injectQuestionsIntoUnits(
    [...expandedBaseUnits, unit6, normalizedUnit7, unit8, unit9, normalizedUnit10, ...tailUnits],
    mastery.injectQuestionsByLessonId
  );

  return enrichCourseForV130({
    ...baseCourse,
    subtitle:
      capstone?.subtitle ??
      mastery.subtitle ??
      advanced.subtitle ??
      expansion.subtitle ??
      baseCourse.subtitle,
    units: combinedUnits,
  });
}

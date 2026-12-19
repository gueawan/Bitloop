import {
  COURSE_CATALOG,
  getCachedCourseModule,
  loadCourseModule,
} from '../data/courseIndex';
import { Course, CourseMeta } from '../models/types';
import { loadCourseOverrides } from './storageService';

export function getCourseCatalog(): CourseMeta[] {
  const overrides = loadCourseOverrides();
  const base = COURSE_CATALOG.map((meta) => {
    const override = overrides[meta.id];
    if (!override) return meta;
    const unitLessonIds = override.units.map((u) => u.lessons.map((l) => l.id));
    return {
      ...meta,
      title: override.title,
      subtitle: override.subtitle,
      unitCount: override.units.length,
      lessonCount: unitLessonIds.flat().length,
      unitLessonIds,
    };
  });

  for (const [id, extra] of Object.entries(overrides)) {
    if (!base.some((m) => m.id === id)) {
      const unitLessonIds = extra.units.map((u) => u.lessons.map((l) => l.id));
      base.push({
        id: extra.id,
        languageKey: extra.languageKey,
        title: extra.title,
        subtitle: extra.subtitle,
        unitCount: extra.units.length,
        lessonCount: unitLessonIds.flat().length,
        firstUnitTitle: extra.units[0]?.title ?? extra.title,
        firstLessonTitle: extra.units[0]?.lessons[0]?.title ?? extra.title,
        firstLessonSubtitle: extra.units[0]?.lessons[0]?.subtitle ?? extra.subtitle,
        unitLessonIds,
      });
    }
  }

  return base;
}

export function getCachedCourseById(courseId: string): Course | null {
  const overrides = loadCourseOverrides();
  if (overrides[courseId]) return overrides[courseId];
  return getCachedCourseModule(courseId);
}

export async function loadCourseById(courseId: string): Promise<Course | null> {
  const overrides = loadCourseOverrides();
  if (overrides[courseId]) return overrides[courseId];
  return loadCourseModule(courseId);
}

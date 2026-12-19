import {
  COURSE_CATALOG,
  getCachedCourseModule,
  loadCourseModule,
} from '../data/courseIndex';
import { Course, CourseMeta } from '../models/types';

export function getCourseCatalog(): CourseMeta[] {
  return [...COURSE_CATALOG];
}

export function getCachedCourseById(courseId: string): Course | null {
  return getCachedCourseModule(courseId);
}

export async function loadCourseById(courseId: string): Promise<Course | null> {
  return loadCourseModule(courseId);
}

export async function preloadAllCoursesSummary(): Promise<{
  courseCount: number;
  totalUnits: number;
  totalLessons: number;
}> {
  const catalog = getCourseCatalog();
  const totalUnits = catalog.reduce((sum, c) => sum + c.unitCount, 0);
  const totalLessons = catalog.reduce((sum, c) => sum + c.lessonCount, 0);
  return {
    courseCount: catalog.length,
    totalUnits,
    totalLessons,
  };
}

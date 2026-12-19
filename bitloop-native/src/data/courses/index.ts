import { Course } from '../../models/types';
import { pythonCourse } from './python';
import { javascriptCourse } from './javascript';
import { typescriptCourse } from './typescript';
import { cppCourse } from './cpp';
import { webCourse } from './web';
import { javaCourse } from './java';
import { sqlCourse } from './sql';
import { goCourse } from './go';

export const ALL_BUNDLED_COURSES: Course[] = [
  pythonCourse,
  javascriptCourse,
  typescriptCourse,
  cppCourse,
  webCourse,
  javaCourse,
  sqlCourse,
  goCourse,
];

export {
  pythonCourse,
  javascriptCourse,
  typescriptCourse,
  cppCourse,
  webCourse,
  javaCourse,
  sqlCourse,
  goCourse,
};

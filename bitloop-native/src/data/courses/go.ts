import { Course } from '../../models/types';
import { goSection1Units } from './expansions/goSection1';
import { goSection2Units } from './expansions/goSection2';
import { goSection3Units } from './expansions/goSection3';
import { goSection4Units } from './expansions/goSection4';
import { enrichCourseForV130 } from './expansions/v130MultiPartExpansion';

const baseGoCourse: Course = {
  id: 'go_basics',
  languageKey: 'go',
  title: { id: 'Go', en: 'Go' },
  subtitle: {
    id: '16 Unit lengkap (80 level): dari fmt.Println & := hingga slice, pointer, struct, interface, error, goroutine, channel, JSON/HTTP, dan Ujian Final.',
    en: '16 complete units (80 levels): from fmt.Println & := to slices, pointers, structs, interfaces, errors, goroutines, channels, JSON/HTTP, and the Final Boss.',
  },
  units: [
    ...goSection1Units,
    ...goSection2Units,
    ...goSection3Units,
    ...goSection4Units,
  ],
};

export const goCourse: Course = enrichCourseForV130(baseGoCourse);

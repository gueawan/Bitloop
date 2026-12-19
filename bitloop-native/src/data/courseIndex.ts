import { Course, CourseMeta } from '../models/types';

function buildStandardUnitLessonIds(prefix: string): string[][] {
  return [
    [`${prefix}_u1_l1`, `${prefix}_u1_l2`, `${prefix}_u1_l2b`, `${prefix}_u1_drill`, `${prefix}_u1_l3`],
    [`${prefix}_u2_l1`, `${prefix}_u2_l2`, `${prefix}_u2_l2b`, `${prefix}_u2_drill`, `${prefix}_u2_l3`],
    [`${prefix}_u3_l1`, `${prefix}_u3_l2`, `${prefix}_u3_l2b`, `${prefix}_u3_drill`, `${prefix}_u3_l3`],
    [`${prefix}_u4_l1`, `${prefix}_u4_l2`, `${prefix}_u4_l2b`, `${prefix}_u4_drill`, `${prefix}_u4_l3`],
    [`${prefix}_u5_l1`, `${prefix}_u5_l2`, `${prefix}_u5_l2b`, `${prefix}_u5_drill`, `${prefix}_u5_l3`],
    [`${prefix}_u6_l1`, `${prefix}_u6_l2`, `${prefix}_u6_l3`, `${prefix}_u6_drill`, `${prefix}_u6_l4`],
    [`${prefix}_u7_l1`, `${prefix}_u7_l2`, `${prefix}_u7_l3`, `${prefix}_u7_drill`, `${prefix}_u7_l4`],
    [`${prefix}_u8_l1`, `${prefix}_u8_l2`, `${prefix}_u8_l3`, `${prefix}_u8_drill`, `${prefix}_u8_l4`],
    [`${prefix}_u9_l1`, `${prefix}_u9_l2`, `${prefix}_u9_l3`, `${prefix}_u9_drill`, `${prefix}_u9_l4`],
    [`${prefix}_u10_l1`, `${prefix}_u10_l2`, `${prefix}_u10_l3`, `${prefix}_u10_drill`, `${prefix}_u10_l4`],
    [`${prefix}_u11_l1`, `${prefix}_u11_l2`, `${prefix}_u11_l3`, `${prefix}_u11_drill`, `${prefix}_u11_l4`],
    [`${prefix}_u12_l1`, `${prefix}_u12_l2`, `${prefix}_u12_l3`, `${prefix}_u12_drill`, `${prefix}_u12_l4`],
    [`${prefix}_u13_l1`, `${prefix}_u13_l2`, `${prefix}_u13_l3`, `${prefix}_u13_drill`, `${prefix}_u13_l4`],
    [`${prefix}_u14_l1`, `${prefix}_u14_l2`, `${prefix}_u14_l3`, `${prefix}_u14_drill`, `${prefix}_u14_l4`],
    [`${prefix}_u15_l1`, `${prefix}_u15_l2`, `${prefix}_u15_l3`, `${prefix}_u15_drill`, `${prefix}_u15_l4`],
    [`${prefix}_u16_l1`, `${prefix}_u16_l2`, `${prefix}_u16_l3`, `${prefix}_u16_drill`, `${prefix}_u16_l4`],
  ];
}

function buildUniformUnitLessonIds(prefix: string, unitCount: number): string[][] {
  return Array.from({ length: unitCount }, (_, idx) => {
    const n = idx + 1;
    return [
      `${prefix}_u${n}_l1`,
      `${prefix}_u${n}_l2`,
      `${prefix}_u${n}_l3`,
      `${prefix}_u${n}_drill`,
      `${prefix}_u${n}_l4`,
    ];
  });
}

export const COURSE_CATALOG: CourseMeta[] = [
  {
    id: 'python_basics',
    languageKey: 'python',
    title: { id: 'Python', en: 'Python' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari print & variabel hingga OOP, asyncio, file I/O, dataclass, concurrency, dan Ujian Final.',
      en: '16 complete units (80 levels): from print & variables to OOP, asyncio, file I/O, dataclasses, concurrency, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Dasar Sintaks, Output & Variabel', en: 'Basics, Output & Variables' },
    firstLessonTitle: { id: 'Output & Variabel', en: 'Output & Variables' },
    firstLessonSubtitle: {
      id: 'Mencetak teks ke konsol dan menyimpan nilai pertama kamu.',
      en: 'Print text to the console and store your first values.',
    },
    unitLessonIds: buildStandardUnitLessonIds('py'),
  },
  {
    id: 'javascript_basics',
    languageKey: 'javascript',
    title: { id: 'JavaScript', en: 'JavaScript' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari ES6 & DOM hingga async/await, Proxy, generator, streams, Web Workers, dan Ujian Final.',
      en: '16 complete units (80 levels): from ES6 & DOM to async/await, Proxy, generators, streams, Web Workers, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Dasar Sintaks & Variabel ES6', en: 'ES6 Basics & Variables' },
    firstLessonTitle: { id: 'Deklarasi const & let', en: 'const & let Declarations' },
    firstLessonSubtitle: {
      id: 'Menyimpan data modern tanpa var dan mencetak output konsol.',
      en: 'Store modern values without var and print console output.',
    },
    unitLessonIds: buildStandardUnitLessonIds('js'),
  },
  {
    id: 'typescript_basics',
    languageKey: 'typescript',
    title: { id: 'TypeScript', en: 'TypeScript' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari anotasi tipe hingga generics, type predicates, branded types, deklarasi .d.ts, dan Ujian Final.',
      en: '16 complete units (80 levels): from type annotations to generics, type predicates, branded types, .d.ts declarations, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Dasar Tipe & Variabel', en: 'Basics & Type Annotations' },
    firstLessonTitle: { id: 'Anotasi Primitif', en: 'Primitive Annotations' },
    firstLessonSubtitle: {
      id: 'Menentukan tipe string, number, dan boolean pada variabel.',
      en: 'Declare string, number, and boolean types on variables.',
    },
    unitLessonIds: buildStandardUnitLessonIds('ts'),
  },
  {
    id: 'cpp_basics',
    languageKey: 'cpp',
    title: { id: 'C++', en: 'C++' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari iostream hingga pointer, RAII, C++20 concepts, multithreading, std::span, dan Ujian Final.',
      en: '16 complete units (80 levels): from iostream to pointers, RAII, C++20 concepts, multithreading, std::span, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Dasar Sintaks & Variabel', en: 'Basics & Variables' },
    firstLessonTitle: { id: 'Header & std::cout', en: 'Headers & std::cout' },
    firstLessonSubtitle: {
      id: 'Menampilkan teks dan angka memakai pustaka standar iostream.',
      en: 'Print text and numbers using the standard iostream library.',
    },
    unitLessonIds: buildStandardUnitLessonIds('cpp'),
  },
  {
    id: 'web_basics',
    languageKey: 'web',
    title: { id: 'HTML & CSS', en: 'HTML & CSS' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari HTML5 semantik & Grid hingga subgrid, animasi GPU, aksesibilitas ARIA, dan Ujian Final.',
      en: '16 complete units (80 levels): from semantic HTML5 & Grid to subgrid, GPU animation, ARIA accessibility, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Struktur HTML Semantik', en: 'Semantic HTML Structure' },
    firstLessonTitle: { id: 'Tag Dasar & Judul', en: 'Core Tags & Headings' },
    firstLessonSubtitle: {
      id: 'Menyusun judul, paragraf, dan daftar item yang rapi.',
      en: 'Structure headings, paragraphs, and clean lists.',
    },
    unitLessonIds: buildStandardUnitLessonIds('web'),
  },
  {
    id: 'java_basics',
    languageKey: 'java',
    title: { id: 'Java', en: 'Java' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari kelas & OOP hingga Streams, Records, CompletableFuture, anotasi JVM, dan Ujian Final.',
      en: '16 complete units (80 levels): from classes & OOP to Streams, Records, CompletableFuture, JVM annotations, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Dasar Sintaks & Tipe Data', en: 'Basics & Data Types' },
    firstLessonTitle: { id: 'Output & Kelas Utama', en: 'Output & Main Class' },
    firstLessonSubtitle: {
      id: 'Mencetak output ke konsol dan mengenali struktur program Java.',
      en: 'Print console output and understand Java program structure.',
    },
    unitLessonIds: buildStandardUnitLessonIds('java'),
  },
  {
    id: 'sql_basics',
    languageKey: 'sql',
    title: { id: 'SQL', en: 'SQL' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari SELECT & JOIN hingga recursive CTE, EXPLAIN ANALYZE, indeks, trigger, dan Ujian Final.',
      en: '16 complete units (80 levels): from SELECT & JOIN to recursive CTEs, EXPLAIN ANALYZE, indexes, triggers, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'Dasar SELECT & Penyaringan', en: 'SELECT & Filtering Basics' },
    firstLessonTitle: { id: 'SELECT, FROM & WHERE', en: 'SELECT, FROM & WHERE' },
    firstLessonSubtitle: {
      id: 'Mengambil kolom tertentu dari tabel dan menyaring baris dengan WHERE.',
      en: 'Select specific columns from a table and filter rows with WHERE.',
    },
    unitLessonIds: buildStandardUnitLessonIds('sql'),
  },
  {
    id: 'go_basics',
    languageKey: 'go',
    title: { id: 'Go', en: 'Go' },
    subtitle: {
      id: '16 Unit lengkap (80 level): dari fmt.Println & := hingga slice, pointer, struct, interface, error, goroutine, channel, JSON/HTTP, dan Ujian Final.',
      en: '16 complete units (80 levels): from fmt.Println & := to slices, pointers, structs, interfaces, errors, goroutines, channels, JSON/HTTP, and the Final Boss.',
    },
    unitCount: 16,
    lessonCount: 80,
    firstUnitTitle: { id: 'fmt.Println & Dasar Go', en: 'fmt.Println & Go Basics' },
    firstLessonTitle: { id: 'Package Main & fmt.Println', en: 'Package Main & fmt.Println' },
    firstLessonSubtitle: {
      id: 'Menulis program Go pertama dengan package main, import fmt, dan fungsi main.',
      en: 'Write your first Go program with package main, import fmt, and func main.',
    },
    unitLessonIds: buildUniformUnitLessonIds('go', 16),
  },
];

const courseLoaders: Record<string, () => Promise<Course>> = {
  python_basics: async () => (await import('./courses/python')).pythonCourse,
  javascript_basics: async () => (await import('./courses/javascript')).javascriptCourse,
  typescript_basics: async () => (await import('./courses/typescript')).typescriptCourse,
  cpp_basics: async () => (await import('./courses/cpp')).cppCourse,
  web_basics: async () => (await import('./courses/web')).webCourse,
  java_basics: async () => (await import('./courses/java')).javaCourse,
  sql_basics: async () => (await import('./courses/sql')).sqlCourse,
  go_basics: async () => (await import('./courses/go')).goCourse,
};

const courseCache = new Map<string, Course>();

export function getCachedCourseModule(courseId: string): Course | null {
  return courseCache.get(courseId) ?? null;
}

export async function loadCourseModule(courseId: string): Promise<Course | null> {
  const cached = courseCache.get(courseId);
  if (cached) return cached;

  const loader = courseLoaders[courseId];
  if (!loader) return null;

  const loaded = await loader();
  courseCache.set(courseId, loaded);
  return loaded;
}

export function clearCourseModuleCache(): void {
  courseCache.clear();
}

import { CourseAdvancedPack } from './composeCourse';

export const typescriptAdvanced: CourseAdvancedPack = {
  unit7TitleOverride: {
    id: 'Conditional Types & Infer',
    en: 'Conditional Types & Infer',
  },
  subtitle: {
    id: 'Dari anotasi tipe & narrowing hingga generics, discriminated unions, mapped types, arsitektur type-safe, dan Ujian Final.',
    en: 'From type annotations & narrowing to generics, discriminated unions, mapped types, type-safe architecture, and the Final Boss.',
  },
  advancedUnits: [
    {
      id: 'ts_u8',
      title: {
        id: 'Discriminated Unions & Exhaustiveness',
        en: 'Discriminated Unions & Exhaustiveness',
      },
      description: {
        id: 'Modelkan state aplikasi tanpa celah dengan tagged union, pemeriksaan never, dan custom type predicate.',
        en: 'Model airtight app states with tagged unions, never exhaustiveness checks, and custom type predicates.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Discriminated Unions & Narrowing',
          en: 'Discriminated Unions & Narrowing Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Tagged / Discriminated Union', en: 'Tagged / Discriminated Union' },
            description: {
              id: 'Gunakan properti literal bersama (seperti status atau kind) agar TypeScript otomatis menyempitkan tipe di tiap cabang.',
              en: 'Share a literal tag property (such as status or kind) so TypeScript narrows each branch automatically.',
            },
            syntax: 'type LoadState = { kind: "loading" } | { kind: "ready"; data: string };',
          },
          {
            title: { id: 'Pemeriksaan Exhaustive dengan never', en: 'Exhaustiveness Check with never' },
            description: {
              id: 'Tugaskan cabang default ke tipe never agar compiler segera melapor jika ada varian baru yang terlupa.',
              en: 'Assign the default branch to never so the compiler flags any unhandled union variant.',
            },
            syntax: 'function assertNever(x: never): never {\n  throw new Error(String(x));\n}',
          },
          {
            title: { id: 'Custom Type Predicate (x is T)', en: 'Custom Type Predicate (x is T)' },
            description: {
              id: 'Fungsi validator yang mengembalikan x is T memberi tahu compiler tipe pasti saat bernilai true.',
              en: 'A validator returning x is T tells the compiler the exact narrowed type when true.',
            },
            syntax: 'function isUser(v: unknown): v is User {\n  return typeof v === "object" && v !== null && "id" in v;\n}',
          },
        ],
        exampleTitle: { id: 'Switch Exhaustive pada State UI', en: 'Exhaustive Switch on UI State' },
        exampleCode:
          'type Route = { screen: "home" } | { screen: "path"; id: string };\n\nfunction label(r: Route): string {\n  switch (r.screen) {\n    case "home": return "Courses";\n    case "path": return r.id;\n    default: {\n      const check: never = r;\n      return check;\n    }\n  }\n}',
      },
      lessons: [
        {
          id: 'ts_u8_l1',
          title: { id: 'Tagged Union State', en: 'Tagged Union States' },
          subtitle: {
            id: 'Menghilangkan kombinasi state mustahil dengan discriminated union.',
            en: 'Eliminate impossible state combinations using discriminated unions.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u8_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun discriminated union untuk hasil sukses atau gagal.',
                en: 'Arrange a discriminated union representing success or failure.',
              },
              blocks: ['type Outcome =', '  | { ok: true; value: number }', '  | { ok: false; error: string };'],
              correctOrder: ['type Outcome =', '  | { ok: true; value: number }', '  | { ok: false; error: string };'],
              conceptHint: {
                id: 'Mulai dengan type Outcome = diikuti cabang ok: true dan ok: false.',
                en: 'Start with type Outcome = followed by the ok: true and ok: false variants.',
              },
              explanation: {
                id: 'Ketika res.ok bernilai true, TypeScript otomatis mengetahui res.value tersedia.',
                en: 'When res.ok is true, TypeScript automatically knows res.value is present.',
              },
              mistake_diagnosis: {
                id: 'Deklarasi type Outcome = harus diletakkan paling atas sebelum anggota union.',
                en: 'type Outcome = must appear first before the union members.',
              },
            },
            {
              id: 'ts_u8_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe return pada fungsi exhaustiveness check di cabang default.',
                en: 'Fill in the return and parameter type for an exhaustiveness guard in switch default.',
              },
              codeBefore: 'function assertNever(value: ',
              codeAfter: '): never {\n  throw new Error(`Unhandled: ${value}`);\n}',
              options: ['never', 'unknown', 'any', 'void'],
              correctAnswer: 'never',
              conceptHint: {
                id: 'Hanya tipe kosong ini yang menyebabkan error compile jika masih ada varian tersisa.',
                en: 'Only this bottom type triggers a compile error if any union variant remains unhandled.',
              },
              explanation: {
                id: 'Jika semua case sudah ditangani, tipe value menyempit menjadi never sehingga kode lulus compile.',
                en: 'When every case is handled, value narrows to never and compiles cleanly.',
              },
              mistake_diagnosis: {
                id: 'unknown atau any akan menerima varian apa pun sehingga tidak mendeteksi case yang terlewat.',
                en: 'unknown or any accepts any leftover variant and misses forgotten switch cases.',
              },
            },
            {
              id: 'ts_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mengakses properti data sebelum menyempitkan tag status.',
                en: 'Find the line that accesses data before narrowing the status tag.',
              },
              codeLines: [
                'type State = { status: "idle" } | { status: "done"; data: string };',
                'function show(s: State) {',
                '  console.log(s.data);',
                '  if (s.status === "done") return s.data;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Pada baris 3, s masih bisa bertipe { status: "idle" } yang tidak punya data.',
                en: 'On line 3, s could still be { status: "idle" } which has no data property.',
              },
              explanation: {
                id: 'Akses s.data hanya sah di dalam cabang if (s.status === "done").',
                en: 'Accessing s.data is only type-safe after narrowing s.status === "done".',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil s.data di luar pengecekan s.status === "done".',
                en: 'Line 3 reads s.data before checking s.status === "done".',
              },
            },
            {
              id: 'ts_u8_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe khusus TypeScript dengan maknanya.',
                en: 'Match each special TypeScript type with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'unknown', right: { id: 'Tipe puncak aman, wajib dipersempit dulu', en: 'Safe top type, must narrow before use' } },
                { id: 'p2', left: 'never', right: { id: 'Tipe kosong yang tidak mungkin terjadi', en: 'Empty type representing impossibility' } },
                { id: 'p3', left: 'void', right: { id: 'Fungsi tidak mengembalikan nilai berguna', en: 'Function returns no meaningful value' } },
              ],
              conceptHint: {
                id: 'unknown adalah tipe paling luas yang aman; never adalah tipe paling sempit.',
                en: 'unknown is the safe top type; never is the bottom type.',
              },
              explanation: {
                id: 'Menguasai unknown, never, dan void adalah kunci menulis TypeScript ketat tanpa any.',
                en: 'Mastering unknown, never, and void unlocks strict TypeScript without any.',
              },
              mistake_diagnosis: {
                id: 'void untuk fungsi tanpa return, sedangkan never untuk nilai/jalur yang mustahil dicapai.',
                en: 'void is for no-return functions, whereas never marks unreachable states.',
              },
            },
            {
              id: 'ts_u8_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe parameter awal yang aman untuk data JSON mentah hasil JSON.parse.',
                en: 'Fill in the safest initial parameter type for unvalidated data from JSON.parse.',
              },
              codeBefore: 'export function validateBackup(raw: ',
              codeAfter: '): boolean {\n  return typeof raw === "object" && raw !== null;\n}',
              options: ['unknown', 'any', 'object', 'never'],
              correctAnswer: 'unknown',
              conceptHint: {
                id: 'Tipe ini memaksa validasi runtime sebelum properti apa pun diakses.',
                en: 'This type forces runtime validation before accessing any property.',
              },
              explanation: {
                id: 'Memakai unknown menjaga pemeriksaan compiler tetap aktif saat memvalidasi input eksternal.',
                en: 'Using unknown keeps compiler checks active while validating external inputs.',
              },
              mistake_diagnosis: {
                id: 'any mematikan type checking; selalu pilih unknown untuk data belum tervalidasi.',
                en: 'any disables type checking; always prefer unknown for untrusted payloads.',
              },
            },
          ],
        },
        {
          id: 'ts_u8_l2',
          title: { id: 'Type Predicate & Assertion Functions', en: 'Type Predicates & Assertion Functions' },
          subtitle: {
            id: 'Menulis fungsi guard reusable menggunakan is dan asserts.',
            en: 'Write reusable narrowing guards with is and asserts.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi type predicate agar filter() otomatis menyaring elemen null dan undefined.',
                en: 'Fill in the type predicate so filter() automatically removes null and undefined.',
              },
              codeBefore: 'function isDefined<T>(val: T | null | undefined): val ',
              codeAfter: ' T {\n  return val !== null && val !== undefined;\n}',
              options: ['is', 'as', 'extends', 'in'],
              correctAnswer: 'is',
              conceptHint: {
                id: 'Sintaks type predicate di return type fungsi memakai kata kunci dua huruf.',
                en: 'Type predicate return annotations use a two-letter keyword.',
              },
              explanation: {
                id: 'val is T memberi tahu TypeScript bahwa array hasil items.filter(isDefined) bertipe T[].',
                en: 'val is T informs TypeScript that items.filter(isDefined) has type T[].',
              },
              mistake_diagnosis: {
                id: 'as adalah type assertion, sedangkan type predicate pada return fungsi selalu memakai is.',
                en: 'as is a type assertion, whereas a function type predicate always uses is.',
              },
            },
            {
              id: 'ts_u8_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun assertion function yang melempar error jika kondisi salah.',
                en: 'Arrange an assertion function that throws when a condition is false.',
              },
              blocks: ['function assert(cond: unknown, msg: string): asserts cond {', '  if (!cond) {', '    throw new Error(msg);', '  }\n}'],
              correctOrder: ['function assert(cond: unknown, msg: string): asserts cond {', '  if (!cond) {', '    throw new Error(msg);', '  }\n}'],
              conceptHint: {
                id: 'Header asserts cond, lalu if (!cond), lalu throw new Error(msg).',
                en: 'Header with asserts cond, then if (!cond), then throw new Error(msg).',
              },
              explanation: {
                id: 'Setelah memanggil assert(user !== null, "missing"), TypeScript menyempitkan user di baris berikutnya.',
                en: 'After calling assert(user !== null, "missing"), TypeScript narrows user on all following lines.',
              },
              mistake_diagnosis: {
                id: 'Pastikan if (!cond) membungkus throw new Error(msg).',
                en: 'Ensure if (!cond) wraps throw new Error(msg).',
              },
            },
            {
              id: 'ts_u8_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug pada type guard yang hanya mengembalikan boolean sehingga narrowing gagal di filter().',
                en: 'Find the line that returns plain boolean instead of a type predicate, breaking narrowing.',
              },
              codeLines: [
                'function isString(x: unknown): boolean {',
                '  return typeof x === "string";',
                '}',
                'const vals: (string | number)[] = ["a", 1];',
                'const onlyText: string[] = vals.filter(isString);',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Return type boolean biasa tidak memberi informasi tipe kepada TypeScript di pemanggil.',
                en: 'A plain boolean return type does not narrow types for callers.',
              },
              explanation: {
                id: 'Ubah : boolean pada baris 1 menjadi : x is string agar vals.filter(isString) bertipe string[].',
                en: 'Change : boolean on line 1 to : x is string so vals.filter(isString) narrows to string[].',
              },
              mistake_diagnosis: {
                id: 'Baris 1 memakai : boolean alih-alih : x is string.',
                en: 'Line 1 annotates : boolean instead of : x is string.',
              },
            },
            {
              id: 'ts_u8_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan mekanisme narrowing TypeScript dengan contoh penggunaannya.',
                en: 'Match each TypeScript narrowing tool with its usage.',
              },
              pairs: [
                { id: 'p1', left: 'typeof x === "number"', right: { id: 'Sempitkan tipe primitif', en: 'Narrow primitive types' } },
                { id: 'p2', left: '"xp" in obj', right: { id: 'Cek keberadaan properti objek', en: 'Check property presence on objects' } },
                { id: 'p3', left: 'x is Lesson', right: { id: 'Guard fungsi pengembali boolean', en: 'Boolean-returning type guard' } },
                { id: 'p4', left: 'asserts x is Lesson', right: { id: 'Lempar error bila tipe tidak cocok', en: 'Throw if type check fails' } },
              ],
              conceptHint: {
                id: 'Hubungkan typeof, in, is, dan asserts dengan skenarionya.',
                en: 'Connect typeof, in, is, and asserts to their exact scenarios.',
              },
              explanation: {
                id: 'Keempat mekanisme ini memberi jaminan tipe runtime sekaligus compile-time.',
                en: 'These four mechanisms bridge runtime checks and compile-time guarantees.',
              },
              mistake_diagnosis: {
                id: 'asserts melempar error jika gagal, sedangkan is mengembalikan true/false.',
                en: 'asserts throws on failure, while is returns true or false.',
              },
            },
            {
              id: 'ts_u8_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator untuk memeriksa apakah objek union memiliki properti error.',
                en: 'Fill in the operator to check whether a union object contains the error property.',
              },
              codeBefore: 'if ("error" ',
              codeAfter: ' result) {\n  showToast(result.error);\n}',
              options: ['in', 'of', 'has', 'is'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Operator JavaScript ini juga dipahami langsung oleh TypeScript untuk narrowing union.',
                en: 'This JavaScript property operator is understood natively by TypeScript narrowing.',
              },
              explanation: {
                id: '"error" in result menyempitkan result ke cabang union yang memiliki properti error.',
                en: '"error" in result narrows result to the union branch containing error.',
              },
              mistake_diagnosis: {
                id: 'Gunakan operator in, bukan of atau has.',
                en: 'Use the in operator, not of or has.',
              },
            },
          ],
        },
        {
          id: 'ts_u8_l3',
          title: { id: 'Kombinasi Result<T, E> & Validasi', en: 'Result<T, E> & Safe Parsing' },
          subtitle: {
            id: 'Mengganti exception tak terduga dengan tipe Result eksplisit dan aman.',
            en: 'Replace surprise exceptions with explicit, type-safe Result objects.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u8_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe generik Result<T, E> menggunakan discriminated union.',
                en: 'Arrange a generic Result<T, E> type using a discriminated union.',
              },
              blocks: ['export type Result<T, E = string> =', '  | { ok: true; data: T }', '  | { ok: false; error: E };'],
              correctOrder: ['export type Result<T, E = string> =', '  | { ok: true; data: T }', '  | { ok: false; error: E };'],
              conceptHint: {
                id: 'Mulai dari export type Result<T, E = string> =, lalu cabang ok: true dan ok: false.',
                en: 'Start with export type Result<T, E = string> =, then the ok: true and ok: false branches.',
              },
              explanation: {
                id: 'Default generic E = string membuat pemakaian umum cukup menulis Result<User>.',
                en: 'Defaulting E = string lets common callers write simply Result<User>.',
              },
              mistake_diagnosis: {
                id: 'Header export type Result<T, E = string> = harus berada di baris pertama.',
                en: 'The export type Result<T, E = string> = header belongs on line 1.',
              },
            },
            {
              id: 'ts_u8_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi pembungkus JSON.parse yang mengembalikan Result<unknown>.',
                en: 'Complete the return branch when JSON.parse throws inside safeParse.',
              },
              codeBefore: 'try {\n  return { ok: true, data: JSON.parse(raw) };\n} catch {\n  return { ok: ',
              codeAfter: ', error: "Invalid JSON" };\n}',
              options: ['false', 'true', 'null', 'undefined'],
              correctAnswer: 'false',
              conceptHint: {
                id: 'Tag ok harus sesuai dengan cabang gagal pada Result.',
                en: 'The ok tag must match the error branch of Result.',
              },
              explanation: {
                id: 'Dengan { ok: false, error }, pemanggil wajib mengecek if (!res.ok) sebelum membaca res.data.',
                en: 'With { ok: false, error }, callers must check if (!res.ok) before reading res.data.',
              },
              mistake_diagnosis: {
                id: 'Cabang error memakai literal boolean false, bukan null.',
                en: 'The error branch uses boolean literal false, not null.',
              },
            },
            {
              id: 'ts_u8_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa mempersempit error bertipe unknown di blok catch.',
                en: 'Find the line that accesses err.message without narrowing unknown in catch.',
              },
              codeLines: [
                'try {',
                '  runTask();',
                '} catch (err: unknown) {',
                '  return err.message;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Di TypeScript strict, err di catch bertipe unknown sehingga err.message ditolak.',
                en: 'In strict TypeScript, catch err is unknown so err.message fails type-checking.',
              },
              explanation: {
                id: 'Sempitkan dulu dengan err instanceof Error ? err.message : String(err).',
                en: 'Narrow first via err instanceof Error ? err.message : String(err).',
              },
              mistake_diagnosis: {
                id: 'Baris 4 membaca err.message langsung pada variabel unknown.',
                en: 'Line 4 reads err.message directly on an unknown variable.',
              },
            },
            {
              id: 'ts_u8_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pengecekan runtime agar err bertipe unknown menyempit menjadi Error.',
                en: 'Fill in the runtime check to narrow an unknown catch variable to Error.',
              },
              codeBefore: 'const msg = err ',
              codeAfter: ' Error ? err.message : "Unknown error";',
              options: ['instanceof', 'typeof', 'is', 'in'],
              correctAnswer: 'instanceof',
              conceptHint: {
                id: 'Error adalah kelas konstruktor bawaan JavaScript.',
                en: 'Error is a built-in JavaScript constructor class.',
              },
              explanation: {
                id: 'err instanceof Error aman di runtime dan langsung menyempitkan err di cabang true.',
                en: 'err instanceof Error is safe at runtime and narrows err immediately.',
              },
              mistake_diagnosis: {
                id: 'typeof err hanya mengembalikan "object"; untuk kelas gunakan instanceof.',
                en: 'typeof err only returns "object"; for class instances use instanceof.',
              },
            },
            {
              id: 'ts_u8_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola error-handling TypeScript dengan keunggulannya.',
                en: 'Match each TypeScript error-handling pattern with its advantage.',
              },
              pairs: [
                { id: 'p1', left: 'Result<T, E>', right: { id: 'Error terlihat jelas di tipe return', en: 'Errors are explicit in return types' } },
                { id: 'p2', left: 'err instanceof Error', right: { id: 'Sempitkan catch unknown dengan aman', en: 'Safely narrow unknown catch values' } },
                { id: 'p3', left: 'assertNever(x)', right: { id: 'Cegah cabang switch terlewat saat compile', en: 'Catch missing switch branches at compile time' } },
              ],
              conceptHint: {
                id: 'Hubungkan Result, instanceof Error, dan assertNever.',
                en: 'Connect Result, instanceof Error, and assertNever.',
              },
              explanation: {
                id: 'Ketiganya membentuk gaya penanganan error paling tangguh di proyek TypeScript besar.',
                en: 'Together these form the most resilient error-handling style in large TypeScript codebases.',
              },
              mistake_diagnosis: {
                id: 'assertNever bekerja di compile-time, sedangkan instanceof Error bekerja di runtime dan compile-time.',
                en: 'assertNever guards switch completeness at compile time; instanceof Error narrows at runtime.',
              },
            },
          ],
        },
        {
          id: 'ts_u8_l4',
          title: { id: 'Ujian Unit 8: State Tanpa Celah', en: 'Unit 8 Checkpoint: Airtight States' },
          subtitle: {
            id: 'Uji penerapan discriminated union, type predicate, dan exhaustiveness check.',
            en: 'Verify your mastery of discriminated unions, type predicates, and exhaustiveness checks.',
          },
          xpReward: 65,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u8_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun type guard isErrorResult untuk memeriksa apakah Result gagal.',
                en: 'Arrange an isErrorResult type guard checking for a failed Result.',
              },
              blocks: ['function isErrorResult<T, E>(r: Result<T, E>): r is { ok: false; error: E } {', '  return !r.ok;', '}'],
              correctOrder: ['function isErrorResult<T, E>(r: Result<T, E>): r is { ok: false; error: E } {', '  return !r.ok;', '}'],
              conceptHint: {
                id: 'Header fungsi dengan r is ..., lalu return !r.ok;, lalu tutup kurung kurawal.',
                en: 'Function header with r is ..., then return !r.ok;, then closing brace.',
              },
              explanation: {
                id: 'Guard ini bisa langsung dipakai dalam array.filter(isErrorResult) untuk mengekstrak daftar error.',
                en: 'This guard works directly inside array.filter(isErrorResult) to extract typed errors.',
              },
              mistake_diagnosis: {
                id: 'Pastikan return !r.ok; berada di dalam tubuh fungsi.',
                en: 'Ensure return !r.ok; sits inside the function body.',
              },
            },
            {
              id: 'ts_u8_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan type assertion as berbahaya tanpa pengecekan runtime.',
                en: 'Find the line using an unsafe as type assertion without runtime validation.',
              },
              codeLines: [
                'function parseUser(raw: string) {',
                '  const parsed: unknown = JSON.parse(raw);',
                '  return parsed as { id: string; xp: number };',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'as memaksa compiler percaya meskipun data JSON sebenarnya tidak punya properti id.',
                en: 'as silences the compiler even if the JSON completely lacks an id field.',
              },
              explanation: {
                id: 'Validasi dengan type predicate (isUser(parsed)) jauh lebih aman dibanding casting buta dengan as.',
                en: 'Validating with a type predicate (isUser(parsed)) is far safer than blind as casts.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 melakukan casting langsung dengan as tanpa memverifikasi bentuk objek.',
                en: 'Line 3 blindly casts with as without checking the object shape.',
              },
            },
            {
              id: 'ts_u8_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks array non-kosong menggunakan tuple rest di TypeScript.',
                en: 'Fill in the tuple type that guarantees at least one item in a list.',
              },
              codeBefore: 'type NonEmpty<T> = [T, ',
              codeAfter: '];',
              options: ['...T[]', 'T[]', 'T?', '...T'],
              correctAnswer: '...T[]',
              conceptHint: {
                id: 'Elemen pertama bertipe T, diikuti nol atau lebih elemen T memakai rest element.',
                en: 'The first slot is T, followed by zero or more T items using a rest element.',
              },
              explanation: {
                id: '[T, ...T[]] membuat array kosong [] langsung ditolak oleh compiler.',
                en: '[T, ...T[]] makes empty arrays [] a compile-time error.',
              },
              mistake_diagnosis: {
                id: 'Tuple rest element memakai titik tiga diikuti tipe array: ...T[].',
                en: 'A tuple rest element uses three dots followed by an array type: ...T[].',
              },
            },
            {
              id: 'ts_u8_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan strategi desain tipe dengan manfaatnya.',
                en: 'Match each type design strategy with its benefit.',
              },
              pairs: [
                { id: 'p1', left: '[T, ...T[]]', right: { id: 'Jamin minimal 1 elemen', en: 'Guarantee at least 1 element' } },
                { id: 'p2', left: 'unknown', right: { id: 'Paksa validasi input eksternal', en: 'Force external input validation' } },
                { id: 'p3', left: 'Discriminated Union', right: { id: 'Cegah kombinasi state mustahil', en: 'Prevent impossible state combos' } },
              ],
              conceptHint: {
                id: 'Cocokkan tuple non-kosong, unknown, dan discriminated union.',
                en: 'Match non-empty tuple, unknown, and discriminated union.',
              },
              explanation: {
                id: 'Menjadikan state ilegal tidak dapat direpresentasikan memangkas bug secara drastis.',
                en: 'Making illegal states unrepresentable eliminates whole classes of bugs.',
              },
              mistake_diagnosis: {
                id: '[T, ...T[]] menjamin minimal satu item, sedangkan Discriminated Union memisahkan state.',
                en: '[T, ...T[]] guarantees at least one item, while Discriminated Unions separate states.',
              },
            },
            {
              id: 'ts_u8_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci agar literal string dalam objek tidak melebar menjadi string biasa.',
                en: 'Fill in the assertion that keeps object literal values as narrow literal types.',
              },
              codeBefore: 'const ROUTES = { home: "home", path: "path" } ',
              codeAfter: ';',
              options: ['as const', 'as readonly', 'as literal', 'as fixed'],
              correctAnswer: 'as const',
              conceptHint: {
                id: 'Konstruksi dua kata ini membuat semua properti readonly dan literal.',
                en: 'This two-word assertion makes every property readonly and literal.',
              },
              explanation: {
                id: 'as const mengunci tipe ROUTES.home menjadi literal "home" alih-alih string umum.',
                en: 'as const locks ROUTES.home to the literal "home" rather than widening to string.',
              },
              mistake_diagnosis: {
                id: 'TypeScript memakai as const, bukan as readonly atau as literal.',
                en: 'TypeScript uses as const, not as readonly or as literal.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u9',
      title: {
        id: 'Mapped Types, Branded ID & Kontrak API',
        en: 'Mapped Types, Branded IDs & API Contracts',
      },
      description: {
        id: 'Transformasi tipe dengan key remapping, cegah tertukarnya ID via Branded Types, dan bangun kontrak API presisi.',
        en: 'Transform types via key remapping, prevent mixed-up IDs with Branded Types, and build strict API contracts.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Mapped & Branded Types',
          en: 'Mapped & Branded Types Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Mapped Type & Key Remapping (as)', en: 'Mapped Types & Key Remapping (as)' },
            description: {
              id: 'Ubah nama kunci secara otomatis menggunakan klausa as di dalam mapped type.',
              en: 'Rename keys automatically using the as clause inside a mapped type.',
            },
            syntax: 'type Getters<T> = {\n  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];\n};',
          },
          {
            title: { id: 'Branded Types untuk Keamanan ID', en: 'Branded Types for ID Safety' },
            description: {
              id: 'Tambahkan tag phantom unik agar CourseId dan LessonId tidak pernah tertukar meski keduanya string.',
              en: 'Attach a phantom tag so CourseId and LessonId can never be swapped even though both are strings.',
            },
            syntax: 'type CourseId = string & { readonly __brand: "CourseId" };\ntype LessonId = string & { readonly __brand: "LessonId" };',
          },
          {
            title: { id: 'Modifier Mapping (-readonly / -?)', en: 'Modifier Mapping (-readonly / -?)' },
            description: {
              id: 'Gunakan awalan - untuk menghapus modifier readonly atau opsional (?) pada semua properti.',
              en: 'Prefix with - to remove readonly or optional (?) modifiers across all properties.',
            },
            syntax: 'type Mutable<T> = { -readonly [K in keyof T]: T[K] };',
          },
        ],
        exampleTitle: { id: 'Kontrak Endpoint Typed', en: 'Typed Endpoint Contract' },
        exampleCode:
          'type CourseId = string & { readonly __brand: "CourseId" };\n\ninterface ApiRoutes {\n  "/courses": { count: number };\n  "/releases": { latest: string };\n}\n\nfunction fetchRoute<P extends keyof ApiRoutes>(path: P): Promise<ApiRoutes[P]> {\n  return fetch(path).then((r) => r.json());\n}',
      },
      lessons: [
        {
          id: 'ts_u9_l1',
          title: { id: 'Mapped Types & Key Remapping', en: 'Mapped Types & Key Remapping' },
          subtitle: {
            id: 'Menurunkan tipe baru dari objek yang ada tanpa menulis ulang properti.',
            en: 'Derive new object types cleanly without duplicating property names.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u9_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator untuk mengambil semua nama kunci dari tipe T.',
                en: 'Fill in the operator that extracts all property key names from type T.',
              },
              codeBefore: 'type Nullable<T> = {\n  [K in ',
              codeAfter: ' T]: T[K] | null;\n};',
              options: ['keyof', 'typeof', 'in', 'keys'],
              correctAnswer: 'keyof',
              conceptHint: {
                id: 'Operator tipe ini menghasilkan union nama properti T.',
                en: 'This type operator produces the union of property keys of T.',
              },
              explanation: {
                id: '[K in keyof T] mengiterasi setiap kunci properti milik T secara compile-time.',
                en: '[K in keyof T] iterates over every property key of T at compile time.',
              },
              mistake_diagnosis: {
                id: 'typeof mengambil tipe sebuah nilai; untuk kunci dari tipe pakai keyof.',
                en: 'typeof inspects a value; to extract keys from a type use keyof.',
              },
            },
            {
              id: 'ts_u9_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun mapped type untuk menghapus readonly dari semua field tipe T.',
                en: 'Arrange a mapped type that removes readonly from all fields of T.',
              },
              blocks: ['type Mutable<T> = {', '  -readonly [K in keyof T]: T[K];', '};'],
              correctOrder: ['type Mutable<T> = {', '  -readonly [K in keyof T]: T[K];', '};'],
              conceptHint: {
                id: 'Buka type Mutable<T> = {, tulis -readonly [K in keyof T]: T[K];, lalu tutup };.',
                en: 'Open type Mutable<T> = {, write -readonly [K in keyof T]: T[K];, then close };.',
              },
              explanation: {
                id: 'Tanda minus di depan readonly mencabut sifat read-only dari properti sumber.',
                en: 'Prefixing readonly with minus strips the readonly modifier from source keys.',
              },
              mistake_diagnosis: {
                id: 'Pastikan baris -readonly berada di dalam blok type Mutable<T>.',
                en: 'Keep the -readonly mapping inside the type Mutable<T> braces.',
              },
            },
            {
              id: 'ts_u9_l1_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk mengubah nama kunci (key remapping) di dalam mapped type.',
                en: 'Fill in the clause used to rename or filter keys inside a mapped type.',
              },
              codeBefore: 'type EventHandlers<T> = {\n  [K in keyof T ',
              codeAfter: ' `on${Capitalize<string & K>}`]: (val: T[K]) => void;\n};',
              options: ['as', 'to', 'map', 'is'],
              correctAnswer: 'as',
              conceptHint: {
                id: 'TypeScript 4.1+ memakai klausa dua huruf yang sama dengan type assertion.',
                en: 'TypeScript 4.1+ uses a two-letter clause inside mapped keys.',
              },
              explanation: {
                id: 'Key remapping dengan as memungkinkan generasi nama handler seperti onSave secara otomatis.',
                en: 'Key remapping with as generates typed handler names like onSave automatically.',
              },
              mistake_diagnosis: {
                id: 'Gunakan kata kunci as di dalam [K in keyof T as ...].',
                en: 'Use the as keyword inside [K in keyof T as ...].',
              },
            },
            {
              id: 'ts_u9_l1_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug pada mapped type yang memakai tanda +? sehingga membuat properti jadi opsional alih-alih wajib.',
                en: 'Find the line that uses +? instead of -?, making properties optional instead of required.',
              },
              codeLines: [
                'type StrictRequired<T> = {',
                '  [K in keyof T]+?: T[K];',
                '};',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Untuk menghapus opsionalitas, kita harus memakai -?, bukan +?.',
                en: 'To remove optionality, use -?, not +?.',
              },
              explanation: {
                id: '[K in keyof T]-?: T[K] menghapus tanda ? sehingga seluruh field wajib diisi.',
                en: '[K in keyof T]-?: T[K] strips optional ? so every field is mandatory.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 menulis +? yang justru menjadikan semua properti opsional.',
                en: 'Line 2 writes +? which makes all properties optional instead of required.',
              },
            },
            {
              id: 'ts_u9_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas tipe bawaan TypeScript dengan hasil transformasinya.',
                en: 'Match each built-in TypeScript utility type with its transformation.',
              },
              pairs: [
                { id: 'p1', left: 'Partial<T>', right: { id: 'Semua properti menjadi opsional', en: 'Makes all properties optional' } },
                { id: 'p2', left: 'Required<T>', right: { id: 'Semua properti menjadi wajib', en: 'Makes all properties required' } },
                { id: 'p3', left: 'Readonly<T>', right: { id: 'Semua properti tidak bisa diubah', en: 'Makes all properties read-only' } },
                { id: 'p4', left: 'Record<K, V>', right: { id: 'Objek peta dari kunci K ke nilai V', en: 'Object map from keys K to values V' } },
              ],
              conceptHint: {
                id: 'Keempat utility type ini sendiri dibangun menggunakan mapped types.',
                en: 'All four utility types are themselves implemented using mapped types.',
              },
              explanation: {
                id: 'Memahami cara kerja mapped types membuatmu paham persis isi Partial, Required, Readonly, dan Record.',
                en: 'Understanding mapped types reveals exactly how Partial, Required, Readonly, and Record work.',
              },
              mistake_diagnosis: {
                id: 'Record<K, V> membuat tipe peta kunci-nilai, bukan mengubah properti objek yang ada.',
                en: 'Record<K, V> builds a key-value map type rather than modifying an existing type.',
              },
            },
          ],
        },
        {
          id: 'ts_u9_l2',
          title: { id: 'Branded Types & Domain Safety', en: 'Branded Types & Domain Safety' },
          subtitle: {
            id: 'Mencegah kesalahan menukar dua ID string berbeda di compile-time.',
            en: 'Prevent swapping two distinct string IDs at compile time.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u9_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun Branded Type untuk membedakan UserId dari string biasa.',
                en: 'Arrange a Branded Type to distinguish UserId from plain strings.',
              },
              blocks: ['type UserId =', '  string', '  & { readonly __brand: "UserId" };'],
              correctOrder: ['type UserId =', '  string', '  & { readonly __brand: "UserId" };'],
              conceptHint: {
                id: 'Gabungkan tipe dasar string dengan intersection tag __brand.',
                en: 'Intersect the base string type with a unique __brand tag object.',
              },
              explanation: {
                id: 'Di runtime tetap berupa string biasa (tanpa overhead), namun di compile-time tidak bisa tertukar dengan LessonId.',
                en: 'Zero runtime overhead (still a plain string), yet impossible to mix with LessonId at compile time.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah type UserId = string & { readonly __brand: "UserId" };.',
                en: 'The exact order is type UserId = string & { readonly __brand: "UserId" };.',
              },
            },
            {
              id: 'ts_u9_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator tipe yang menggabungkan string dengan objek brand.',
                en: 'Fill in the type operator that intersects string with the brand tag.',
              },
              codeBefore: 'type UnitId = string ',
              codeAfter: ' { readonly __brand: "UnitId" };',
              options: ['&', '|', '+', 'extends'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Union (|) berarti salah satu; kita butuh intersection agar memiliki keduanya.',
                en: 'Union (|) means either; we need an intersection so it carries both.',
              },
              explanation: {
                id: 'Intersection & membuat UnitId tetap bisa dipakai sebagai string sekaligus membawa identitas unik.',
                en: 'Intersection & lets UnitId act like a string while carrying a unique nominal tag.',
              },
              mistake_diagnosis: {
                id: 'Memakai | akan memperbolehkan objek tanpa string; gunakan &.',
                en: 'Using | would allow non-strings; use & for branding.',
              },
            },
            {
              id: 'ts_u9_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang keliru mengirim courseId ke parameter yang meminta LessonId.',
                en: 'Find the line that mistakenly passes a CourseId where LessonId is required.',
              },
              codeLines: [
                'declare function openLesson(id: LessonId): void;',
                'const courseId = "python_basics" as CourseId;',
                'const lessonId = "py_u1_l1" as LessonId;',
                'openLesson(courseId);',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'openLesson mengharapkan LessonId, bukan CourseId.',
                en: 'openLesson expects a LessonId, not a CourseId.',
              },
              explanation: {
                id: 'Branded types langsung menangkap kesalahan tukar argumen pada baris 4 sebelum kode dijalankan.',
                en: 'Branded types catch the swapped argument on line 4 before the code ever runs.',
              },
              mistake_diagnosis: {
                id: 'Periksa argumen pada openLesson(courseId) di baris 4.',
                en: 'Inspect the argument passed to openLesson(courseId) on line 4.',
              },
            },
            {
              id: 'ts_u9_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi pembuat tervalidasi (smart constructor) untuk mengubah string menjadi CourseId.',
                en: 'Fill in the smart constructor return type that produces a validated CourseId.',
              },
              codeBefore: 'export function toCourseId(raw: string): ',
              codeAfter: ' {\n  if (!raw.trim()) throw new Error("empty");\n  return raw as CourseId;\n}',
              options: ['CourseId', 'string', 'unknown', 'void'],
              correctAnswer: 'CourseId',
              conceptHint: {
                id: 'Smart constructor memusatkan validasi dan mengembalikan tipe branded.',
                en: 'A smart constructor centralizes validation and returns the branded type.',
              },
              explanation: {
                id: 'Dengan toCourseId, hanya satu tempat yang melakukan casting setelah validasi runtime.',
                en: 'With toCourseId, casting happens in one validated boundary function.',
              },
              mistake_diagnosis: {
                id: 'Fungsi harus mengembalikan CourseId agar pemanggil menerima nilai ber-brand.',
                en: 'The function should return CourseId so callers receive the branded value.',
              },
            },
            {
              id: 'ts_u9_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep sistem tipe dengan karakteristiknya.',
                en: 'Match each type-system concept with its characteristic.',
              },
              pairs: [
                { id: 'p1', left: 'Structural Typing', right: { id: 'Kompatibel berdasar bentuk properti', en: 'Compatibility based on shape' } },
                { id: 'p2', left: 'Branded Type', right: { id: 'Simulasi nominal typing tanpa biaya runtime', en: 'Zero-cost nominal typing' } },
                { id: 'p3', left: 'Smart Constructor', right: { id: 'Validasi runtime lalu beri brand', en: 'Validate at runtime then apply brand' } },
              ],
              conceptHint: {
                id: 'TypeScript aslinya structural; branded type menambah pengaman nominal.',
                en: 'TypeScript is structural by default; branded types add nominal safety.',
              },
              explanation: {
                id: 'Pola ini banyak dipakai pada sistem keuangan, database ID, dan unit ukuran (px vs ms).',
                en: 'This pattern shines for financial amounts, database IDs, and physical units (px vs ms).',
              },
              mistake_diagnosis: {
                id: 'Smart constructor memvalidasi nilai sebelum mengembalikan Branded Type.',
                en: 'A smart constructor validates values before returning a Branded Type.',
              },
            },
          ],
        },
        {
          id: 'ts_u9_l3',
          title: { id: 'Kontrak API & Indexed Access', en: 'API Contracts & Indexed Access' },
          subtitle: {
            id: 'Menautkan path endpoint dengan tipe responsnya memakai keyof dan indexed access.',
            en: 'Link endpoint paths to exact response types using keyof and indexed access.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u9_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe return yang mengambil tipe respons milik rute P dari peta ApiMap.',
                en: 'Fill in the indexed access return type that resolves route P from ApiMap.',
              },
              codeBefore: 'async function getJson<P extends keyof ApiMap>(path: P): Promise<',
              codeAfter: '> {\n  const res = await fetch(path);\n  return res.json();\n}',
              options: ['ApiMap[P]', 'ApiMap.P', 'keyof ApiMap', 'P[ApiMap]'],
              correctAnswer: 'ApiMap[P]',
              conceptHint: {
                id: 'Indexed access pada tipe memakai kurung siku seperti akses properti objek.',
                en: 'Indexed access types use square brackets just like property lookup.',
              },
              explanation: {
                id: 'ApiMap[P] secara otomatis menyimpulkan tipe respons tepat sesuai string path yang dikirim.',
                en: 'ApiMap[P] automatically infers the exact response shape for the passed path literal.',
              },
              mistake_diagnosis: {
                id: 'Di level tipe TypeScript, gunakan ApiMap[P], bukan tanda titik ApiMap.P.',
                en: 'At the TypeScript type level, use ApiMap[P], not dot notation ApiMap.P.',
              },
            },
            {
              id: 'ts_u9_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi generik pluck yang hanya menerima kunci valid dari objek T.',
                en: 'Arrange a generic pluck function that only accepts valid keys of T.',
              },
              blocks: ['function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {', '  return obj[key];', '}'],
              correctOrder: ['function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {', '  return obj[key];', '}'],
              conceptHint: {
                id: 'Signature generik K extends keyof T dengan return T[K], lalu return obj[key];.',
                en: 'Generic signature K extends keyof T returning T[K], then return obj[key];.',
              },
              explanation: {
                id: 'K extends keyof T mencegah typo nama properti dan menjaga tipe return T[K] tetap presisi.',
                en: 'K extends keyof T prevents property typos and keeps the return type T[K] exact.',
              },
              mistake_diagnosis: {
                id: 'Pastikan tubuh fungsi return obj[key]; berada di antara kurung kurawal.',
                en: 'Keep return obj[key]; inside the function braces.',
              },
            },
            {
              id: 'ts_u9_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa membatasi K dengan extends keyof T.',
                en: 'Find the line that forgets to constrain K with extends keyof T.',
              },
              codeLines: [
                'function readProp<T, K>(obj: T, key: K) {',
                '  return obj[key];',
                '}',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Tanpa K extends keyof T, TypeScript menolak obj[key] karena K bisa bertipe apa saja.',
                en: 'Without K extends keyof T, TypeScript rejects obj[key] because K is unconstrained.',
              },
              explanation: {
                id: 'Tambahkan K extends keyof T pada daftar parameter generik baris 1.',
                en: 'Constrain K with K extends keyof T in the generic parameter list on line 1.',
              },
              mistake_diagnosis: {
                id: 'Baris 1 mendeklarasikan <T, K> tanpa batasan extends keyof T.',
                en: 'Line 1 declares <T, K> without extends keyof T.',
              },
            },
            {
              id: 'ts_u9_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi utility type untuk mengekstrak tipe nilai yang dibungkus oleh sebuah Promise.',
                en: 'Fill in the built-in utility type that unwraps the resolved type of a Promise.',
              },
              codeBefore: 'type ReleasesData = ',
              codeAfter: '<ReturnType<typeof loadReleases>>;',
              options: ['Awaited', 'Unwrap', 'Resolved', 'PromiseOf'],
              correctAnswer: 'Awaited',
              conceptHint: {
                id: 'Utility type bawaan TypeScript 4.5+ ini diambil dari kata await.',
                en: 'This built-in TypeScript 4.5+ utility type comes from the word await.',
              },
              explanation: {
                id: 'Awaited<T> membuka lapisan Promise secara rekursif seperti perilaku operator await.',
                en: 'Awaited<T> recursively unwraps Promises just like the await operator.',
              },
              mistake_diagnosis: {
                id: 'Nama utility type resminya adalah Awaited<T>, bukan Unwrap atau Resolved.',
                en: 'The official built-in utility type is Awaited<T>, not Unwrap or Resolved.',
              },
            },
            {
              id: 'ts_u9_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas introspeksi tipe TypeScript dengan hasilnya.',
                en: 'Match each TypeScript introspection utility with its result.',
              },
              pairs: [
                { id: 'p1', left: 'ReturnType<F>', right: { id: 'Ambil tipe kembalian fungsi F', en: 'Extract return type of function F' } },
                { id: 'p2', left: 'Parameters<F>', right: { id: 'Ambil tuple tipe argumen F', en: 'Extract tuple of parameter types of F' } },
                { id: 'p3', left: 'Awaited<P>', right: { id: 'Buka tipe nilai di dalam Promise', en: 'Unwrap value inside a Promise' } },
              ],
              conceptHint: {
                id: 'Cocokkan ReturnType, Parameters, dan Awaited dengan artinya.',
                en: 'Match ReturnType, Parameters, and Awaited to their outputs.',
              },
              explanation: {
                id: 'Utilitas ini menjaga single source of truth tanpa menyalin ulang definisi tipe secara manual.',
                en: 'These utilities maintain a single source of truth without manually duplicating types.',
              },
              mistake_diagnosis: {
                id: 'Parameters<F> mengambil argumen fungsi, sedangkan ReturnType<F> mengambil keluarannya.',
                en: 'Parameters<F> extracts inputs, whereas ReturnType<F> extracts the output.',
              },
            },
          ],
        },
        {
          id: 'ts_u9_l4',
          title: { id: 'Ujian Unit 9: Kontrak Tipe', en: 'Unit 9 Checkpoint: Type Contracts' },
          subtitle: {
            id: 'Uji ketepatan mapped types, branded ID, dan indexed access untuk kontrak API.',
            en: 'Test your precision with mapped types, branded IDs, and API indexed access.',
          },
          xpReward: 70,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u9_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe DeepReadonly<T> sederhana yang membekukan properti objek secara rekursif.',
                en: 'Arrange a recursive DeepReadonly<T> mapped type.',
              },
              blocks: ['type DeepReadonly<T> = {', '  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];', '};'],
              correctOrder: ['type DeepReadonly<T> = {', '  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];', '};'],
              conceptHint: {
                id: 'Header DeepReadonly<T>, lalu baris mapped type rekursif, lalu tutup };.',
                en: 'Header DeepReadonly<T>, then the recursive mapped line, then closing };.',
              },
              explanation: {
                id: 'DeepReadonly memadukan mapped type dan conditional type untuk membekukan struktur bersarang.',
                en: 'DeepReadonly combines mapped and conditional types to freeze nested structures.',
              },
              mistake_diagnosis: {
                id: 'Pastikan baris readonly [K in keyof T] berada di dalam blok type DeepReadonly<T>.',
                en: 'Ensure readonly [K in keyof T] sits inside type DeepReadonly<T>.',
              },
            },
            {
              id: 'ts_u9_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara mengekstrak tipe elemen array T[] memakai indexed access.',
                en: 'Fill in the indexed access expression to extract the element type of an array type.',
              },
              codeBefore: 'type CourseItem = typeof CATALOG[',
              codeAfter: '];',
              options: ['number', 'string', '0 | 1', 'keyof'],
              correctAnswer: 'number',
              conceptHint: {
                id: 'Array diindeks menggunakan angka sehingga indexed access-nya memakai tipe number.',
                en: 'Arrays are indexed numerically, so indexed access uses the number type.',
              },
              explanation: {
                id: 'ArrayType[number] adalah idiom ringkas TypeScript untuk mengambil union tipe elemen array.',
                en: 'ArrayType[number] is the standard TypeScript idiom for getting an array element type.',
              },
              mistake_diagnosis: {
                id: 'Gunakan [number] pada tipe array, bukan [string] atau [keyof].',
                en: 'Index array types with [number], not [string] or [keyof].',
              },
            },
            {
              id: 'ts_u9_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang salah memakai Omit dengan nama properti yang tidak ada (typo tersembunyi).',
                en: 'Find the line that constructs an invalid keyof union by omitting typeof on a runtime object.',
              },
              codeLines: [
                'const PRESETS = { sakura: "#FF8FA3", sage: "#3E6B48" } as const;',
                'type PresetKey = keyof PRESETS;',
                'const active: PresetKey = "sakura";',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'PRESETS adalah variabel nilai runtime, bukan tipe; perlu typeof sebelum PRESETS.',
                en: 'PRESETS is a runtime value, not a type; it requires typeof before PRESETS.',
              },
              explanation: {
                id: 'Tulis type PresetKey = keyof typeof PRESETS; untuk mengambil kunci dari objek nilai.',
                en: 'Write type PresetKey = keyof typeof PRESETS; to extract keys from a runtime object.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 menulis keyof PRESETS tanpa typeof.',
                en: 'Line 2 writes keyof PRESETS without typeof.',
              },
            },
            {
              id: 'ts_u9_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi tipe TypeScript dengan hasil yang diperoleh.',
                en: 'Match each TypeScript type expression with what it produces.',
              },
              pairs: [
                { id: 'p1', left: 'keyof typeof obj', right: { id: 'Union kunci dari objek runtime', en: 'Union of keys from a runtime object' } },
                { id: 'p2', left: 'Arr[number]', right: { id: 'Tipe elemen dari array', en: 'Element type of an array' } },
                { id: 'p3', left: 'Omit<T, "id">', right: { id: 'Tipe T tanpa properti id', en: 'Type T excluding the id property' } },
              ],
              conceptHint: {
                id: 'Hubungkan keyof typeof, [number], dan Omit.',
                en: 'Connect keyof typeof, [number], and Omit.',
              },
              explanation: {
                id: 'Ketiga idiom ini dipakai hampir di setiap codebase TypeScript produksi.',
                en: 'These three idioms appear across nearly every production TypeScript codebase.',
              },
              mistake_diagnosis: {
                id: 'Arr[number] mengekstrak tipe elemen array, sedangkan Omit membuang properti objek.',
                en: 'Arr[number] extracts array elements, while Omit removes object properties.',
              },
            },
            {
              id: 'ts_u9_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator satisfies untuk memvalidasi bentuk objek tanpa menghilangkan tipe literal.',
                en: 'Fill in the operator that validates an object shape while preserving narrow literal types.',
              },
              codeBefore: 'const theme = { bg: "#181214", accent: "#FF8FA3" } ',
              codeAfter: ' Record<string, string>;',
              options: ['satisfies', 'as', 'extends', 'implements'],
              correctAnswer: 'satisfies',
              conceptHint: {
                id: 'Operator TypeScript 4.9+ ini memverifikasi kontrak tanpa memperluas tipe properti.',
                en: 'This TypeScript 4.9+ operator checks conformance without widening property types.',
              },
              explanation: {
                id: 'satisfies memastikan semua nilai bertipe string sementara theme.bg tetap dikenali eksis oleh autocomplete.',
                en: 'satisfies validates all values are strings while keeping theme.bg strictly known to autocomplete.',
              },
              mistake_diagnosis: {
                id: 'Menggunakan as Record<string, string> akan menghilangkan informasi bahwa kunci bg dan accent ada.',
                en: 'Using as Record<string, string> discards the known bg and accent keys.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u10',
      title: {
        id: 'Arsitektur Type-Safe & Ujian Final',
        en: 'Type-Safe Architecture & Final Boss',
      },
      description: {
        id: 'Bangun repository generik, typed event bus, atasi bug structural typing, dan taklukkan Ujian Final TypeScript.',
        en: 'Build generic repositories, typed event buses, fix structural-typing pitfalls, and conquer the TypeScript Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Arsitektur Type-Safe TS',
          en: 'Type-Safe TS Architecture Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Typed Event Emitter', en: 'Typed Event Emitter' },
            description: {
              id: 'Petakan nama event ke tipe payload agar emit() dan on() selalu sinkron otomatis.',
              en: 'Map event names to payload types so emit() and on() always stay in sync.',
            },
            syntax: 'interface Events { xp: { amount: number }; reset: void }\nfunction emit<K extends keyof Events>(ev: K, payload: Events[K]): void {}',
          },
          {
            title: { id: 'Generic Repository Pattern', en: 'Generic Repository Pattern' },
            description: {
              id: 'Abstraksikan penyimpanan dengan antarmuka generik Repository<T extends { id: string }>.',
              en: 'Abstract persistence behind a generic Repository<T extends { id: string }> interface.',
            },
            syntax: 'interface Repo<T extends { id: string }> {\n  getById(id: string): T | undefined;\n  save(item: T): void;\n}',
          },
          {
            title: { id: 'noUncheckedIndexedAccess Safety', en: 'noUncheckedIndexedAccess Safety' },
            description: {
              id: 'Selalu cek elemen hasil akses array arr[i] sebelum mengakses propertinya agar bebas crash undefined.',
              en: 'Always guard indexed array reads arr[i] before dereferencing properties to avoid undefined crashes.',
            },
            syntax: 'const first = items[0];\nif (first) console.log(first.id);',
          },
        ],
        exampleTitle: { id: 'Event Bus Type-Safe', en: 'Type-Safe Event Bus' },
        exampleCode:
          'interface AppEvents {\n  lessonDone: { lessonId: string; xp: number };\n  themeChanged: { presetId: string };\n}\n\nclass TypedBus<E extends Record<string, unknown>> {\n  emit<K extends keyof E>(event: K, payload: E[K]): void {\n    console.log(event, payload);\n  }\n}',
      },
      lessons: [
        {
          id: 'ts_u10_l1',
          title: { id: 'Generic Repository Pattern', en: 'Generic Repository Pattern' },
          subtitle: {
            id: 'Memisahkan kontrak data dari implementasi penyimpanan memakai interface generik.',
            en: 'Decouple data contracts from storage engines using generic interfaces.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'ts_u10_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun interface Repository generik yang mewajibkan setiap entitas memiliki properti id.',
                en: 'Arrange a generic Repository interface requiring every entity to have an id.',
              },
              blocks: ['export interface Repository<T extends { id: string }> {', '  findById(id: string): T | null;', '  save(entity: T): void;', '}'],
              correctOrder: ['export interface Repository<T extends { id: string }> {', '  findById(id: string): T | null;', '  save(entity: T): void;', '}'],
              conceptHint: {
                id: 'Header interface dengan constraint T extends { id: string }, lalu metode findById dan save.',
                en: 'Interface header constrained by T extends { id: string }, then findById and save methods.',
              },
              explanation: {
                id: 'Constraint generik memastikan implementasi repository selalu bisa mengindeks entitas lewat entity.id.',
                en: 'The generic constraint guarantees every implementation can key entities by entity.id.',
              },
              mistake_diagnosis: {
                id: 'Metode interface harus diapit oleh pembuka export interface ... { dan penutup }.',
                en: 'Interface methods must sit between export interface ... { and closing }.',
              },
            },
            {
              id: 'ts_u10_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci kelas agar MemoryRepo wajib memenuhi kontrak Repository<T>.',
                en: 'Fill in the class keyword that enforces MemoryRepo fulfills Repository<T>.',
              },
              codeBefore: 'class MemoryRepo<T extends { id: string }> ',
              codeAfter: ' Repository<T> {\n  private store = new Map<string, T>();\n}',
              options: ['implements', 'extends', 'satisfies', 'uses'],
              correctAnswer: 'implements',
              conceptHint: {
                id: 'Kelas memakai extends untuk kelas induk, dan kata kunci lain untuk interface.',
                en: 'Classes use extends for parent classes, and another keyword for interfaces.',
              },
              explanation: {
                id: 'implements memverifikasi semua metode Repository<T> tersedia dengan signature yang cocok.',
                en: 'implements verifies all Repository<T> methods exist with compatible signatures.',
              },
              mistake_diagnosis: {
                id: 'Gunakan implements untuk menerapkan interface pada sebuah class.',
                en: 'Use implements to conform a class to an interface.',
              },
            },
            {
              id: 'ts_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang melanggar tipe kembalian T | null karena Map.get mengembalikan undefined.',
                en: 'Find the line that violates T | null because Map.get returns T | undefined.',
              },
              codeLines: [
                'class Repo<T extends { id: string }> {',
                '  private map = new Map<string, T>();',
                '  findById(id: string): T | null {',
                '    return this.map.get(id);',
                '  }',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'this.map.get(id) bertipe T | undefined, bukan T | null.',
                en: 'this.map.get(id) has type T | undefined, not T | null.',
              },
              explanation: {
                id: 'Ubah menjadi return this.map.get(id) ?? null; agar tipe cocok dengan kontrak T | null.',
                en: 'Change to return this.map.get(id) ?? null; to satisfy the T | null return contract.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 lupa mengonversi undefined ke null memakai ?? null.',
                en: 'Line 4 forgets ?? null to convert undefined into null.',
              },
            },
            {
              id: 'ts_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe ReadonlyArray untuk melindungi daftar internal agar tidak dimutasi pemanggil.',
                en: 'Fill in the readonly array modifier so callers cannot push into the returned list.',
              },
              codeBefore: 'listAll(): ',
              codeAfter: ' T[] {\n  return Array.from(this.map.values());\n}',
              options: ['readonly', 'const', 'fixed', 'frozen'],
              correctAnswer: 'readonly',
              conceptHint: {
                id: 'TypeScript mendukung sintaks singkat readonly T[].',
                en: 'TypeScript supports the concise readonly T[] syntax.',
              },
              explanation: {
                id: 'readonly T[] melarang metode mutasi seperti .push() atau .splice() di level compiler.',
                en: 'readonly T[] blocks mutating methods like .push() or .splice() at compile time.',
              },
              mistake_diagnosis: {
                id: 'Gunakan modifier readonly sebelum T[], bukan const.',
                en: 'Use the readonly modifier before T[], not const.',
              },
            },
            {
              id: 'ts_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan elemen arsitektur TypeScript dengan perannya.',
                en: 'Match each TypeScript architecture element with its role.',
              },
              pairs: [
                { id: 'p1', left: 'interface Repo<T>', right: { id: 'Kontrak abstrak lapisan data', en: 'Abstract data layer contract' } },
                { id: 'p2', left: 'implements', right: { id: 'Verifikasi kelas memenuhi interface', en: 'Verify class conforms to interface' } },
                { id: 'p3', left: 'readonly T[]', right: { id: 'Cegah mutasi array oleh pemanggil', en: 'Prevent caller array mutation' } },
              ],
              conceptHint: {
                id: 'Cocokkan interface generik, implements, dan readonly array.',
                en: 'Match generic interface, implements, and readonly array.',
              },
              explanation: {
                id: 'Abstraksi ringan ini memudahkan pengujian unit tanpa ketergantungan storage asli.',
                en: 'Lightweight abstractions make unit testing effortless without real storage.',
              },
              mistake_diagnosis: {
                id: 'readonly T[] melindungi array hasil, sedangkan implements memeriksa kontrak kelas.',
                en: 'readonly T[] protects returned arrays, while implements checks class conformance.',
              },
            },
          ],
        },
        {
          id: 'ts_u10_l2',
          title: { id: 'Typed Event Bus & Callbacks', en: 'Typed Event Bus & Callbacks' },
          subtitle: {
            id: 'Menghubungkan nama event dengan payload-nya secara otomatis di compile-time.',
            en: 'Bind event names to their exact payloads automatically at compile time.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'ts_u10_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun signature metode on() pada typed EventBus generik.',
                en: 'Arrange the on() method signature for a generic typed EventBus.',
              },
              blocks: ['on<K extends keyof EventMap>(', '  event: K,', '  handler: (payload: EventMap[K]) => void', '): void;'],
              correctOrder: ['on<K extends keyof EventMap>(', '  event: K,', '  handler: (payload: EventMap[K]) => void', '): void;'],
              conceptHint: {
                id: 'Mulai dari on<K extends keyof EventMap>(, parameter event, parameter handler, lalu ): void;.',
                en: 'Start with on<K extends keyof EventMap>(, then event, then handler, then ): void;.',
              },
              explanation: {
                id: 'Saat menulis bus.on("xp", (p) => ...), tipe p otomatis disimpulkan sebagai EventMap["xp"].',
                en: 'When writing bus.on("xp", (p) => ...), p is inferred automatically as EventMap["xp"].',
              },
              mistake_diagnosis: {
                id: 'event: K harus mendahului handler agar urutan argumen sesuai konvensi on(event, handler).',
                en: 'event: K comes before handler following standard on(event, handler) order.',
              },
            },
            {
              id: 'ts_u10_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe payload pada metode emit agar cocok dengan nama event K.',
                en: 'Fill in the payload parameter type on emit so it matches event name K.',
              },
              codeBefore: 'emit<K extends keyof EventMap>(event: K, payload: ',
              codeAfter: '): void',
              options: ['EventMap[K]', 'EventMap[string]', 'unknown', 'keyof EventMap'],
              correctAnswer: 'EventMap[K]',
              conceptHint: {
                id: 'Gunakan indexed access memakai parameter generik K.',
                en: 'Use indexed access with the generic key parameter K.',
              },
              explanation: {
                id: 'EventMap[K] mengaitkan erat argumen pertama dan kedua pada pemanggilan emit().',
                en: 'EventMap[K] tightly couples the first and second arguments of emit().',
              },
              mistake_diagnosis: {
                id: 'keyof EventMap adalah nama event, bukan tipe payload-nya; gunakan EventMap[K].',
                en: 'keyof EventMap is the event name union, not the payload type; use EventMap[K].',
              },
            },
            {
              id: 'ts_u10_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mengirim payload tidak cocok dengan kontrak EventMap.',
                en: 'Find the line that emits a payload violating the EventMap contract.',
              },
              codeLines: [
                'type Events = { xpEarned: { xp: number }; logout: null };',
                'declare function emit<K extends keyof Events>(e: K, p: Events[K]): void;',
                'emit("xpEarned", { xp: 50 });',
                'emit("xpEarned", { points: 50 });',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Event "xpEarned" mengharapkan { xp: number }, bukan { points: number }.',
                en: '"xpEarned" expects { xp: number }, not { points: number }.',
              },
              explanation: {
                id: 'TypeScript segera menolak { points: 50 } pada baris 4 sehingga bug refactor terdeteksi instan.',
                en: 'TypeScript immediately rejects { points: 50 } on line 4, catching rename bugs instantly.',
              },
              mistake_diagnosis: {
                id: 'Periksa properti objek pada baris 4: tertulis points alih-alih xp.',
                en: 'Check the object property on line 4: it says points instead of xp.',
              },
            },
            {
              id: 'ts_u10_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe fungsi cleanup yang dikembalikan oleh bus.on() untuk berhenti berlangganan.',
                en: 'Fill in the cleanup function return type returned by bus.on() to unsubscribe.',
              },
              codeBefore: 'on<K extends keyof Events>(e: K, fn: (p: Events[K]) => void): ',
              codeAfter: ';',
              options: ['() => void', 'void()', 'Function', 'null'],
              correctAnswer: '() => void',
              conceptHint: {
                id: 'Fungsi unsubscribe tidak menerima argumen dan tidak mengembalikan nilai.',
                en: 'An unsubscribe function takes no arguments and returns nothing.',
              },
              explanation: {
                id: 'Mengembalikan () => void cocok langsung dipakai sebagai cleanup di React useEffect.',
                en: 'Returning () => void plugs cleanly into React useEffect cleanup callbacks.',
              },
              mistake_diagnosis: {
                id: 'Sintaks tipe fungsi tanpa argumen di TypeScript adalah () => void.',
                en: 'A zero-argument void function type in TypeScript is () => void.',
              },
            },
            {
              id: 'ts_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola fungsi callback TypeScript dengan artinya.',
                en: 'Match each TypeScript callback type with its meaning.',
              },
              pairs: [
                { id: 'p1', left: '() => void', right: { id: 'Fungsi cleanup tanpa argumen', en: 'Zero-arg cleanup callback' } },
                { id: 'p2', left: '(p: Events[K]) => void', right: { id: 'Listener event bertipe tepat', en: 'Strictly typed event listener' } },
                { id: 'p3', left: '(x: T) => boolean', right: { id: 'Fungsi predikat penyaring', en: 'Filter predicate function' } },
              ],
              conceptHint: {
                id: 'Perhatikan parameter dan tipe kembalian tiap fungsi.',
                en: 'Look at the parameters and return type of each signature.',
              },
              explanation: {
                id: 'Signature fungsi yang eksplisit menggantikan tipe Function generik yang tidak aman.',
                en: 'Explicit function signatures replace unsafe untyped Function annotations.',
              },
              mistake_diagnosis: {
                id: 'Predikat mengembalikan boolean, sedangkan listener dan cleanup mengembalikan void.',
                en: 'Predicates return boolean, whereas listeners and cleanup return void.',
              },
            },
          ],
        },
        {
          id: 'ts_u10_l3',
          title: { id: 'Debugging Tipe & Strict Mode', en: 'Type Debugging & Strict Mode' },
          subtitle: {
            id: 'Menemukan bug halus seperti Object.keys widening, akses indeks undefined, dan any implisit.',
            en: 'Spot subtle issues like Object.keys widening, undefined index access, and implicit any.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'ts_u10_l3_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang bisa crash runtime jika array lessons kosong meski tidak dicek.',
                en: 'Find the line that can crash at runtime when lessons is empty.',
              },
              codeLines: [
                'function firstTitle(lessons: { title: string }[]): string {',
                '  const first = lessons[0];',
                '  return first.title;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Jika lessons = [], maka lessons[0] adalah undefined dan first.title melempar TypeError.',
                en: 'If lessons = [], lessons[0] is undefined and first.title throws TypeError.',
              },
              explanation: {
                id: 'Gunakan return first?.title ?? ""; dan aktifkan noUncheckedIndexedAccess untuk perlindungan maksimal.',
                en: 'Use return first?.title ?? ""; and enable noUncheckedIndexedAccess for full safety.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 langsung membaca first.title tanpa memeriksa apakah first terdefinisi.',
                en: 'Line 3 dereferences first.title without checking if first exists.',
              },
            },
            {
              id: 'ts_u10_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi opsi tsconfig yang membuat akses arr[i] bertipe T | undefined.',
                en: 'Fill in the tsconfig strict option that types arr[i] as T | undefined.',
              },
              codeBefore: '{\n  "compilerOptions": {\n    "strict": true,\n    "',
              codeAfter: '": true\n  }\n}',
              options: ['noUncheckedIndexedAccess', 'strictArrays', 'safeIndex', 'checkBounds'],
              correctAnswer: 'noUncheckedIndexedAccess',
              conceptHint: {
                id: 'Opsi resmi TypeScript ini dimulai dengan kata noUnchecked...',
                en: 'This official TypeScript flag starts with noUnchecked...',
              },
              explanation: {
                id: 'noUncheckedIndexedAccess memaksa pengecekan undefined pada akses array dan Record.',
                en: 'noUncheckedIndexedAccess forces undefined checks on array and Record lookups.',
              },
              mistake_diagnosis: {
                id: 'Nama flag resminya adalah noUncheckedIndexedAccess.',
                en: 'The official compiler option is noUncheckedIndexedAccess.',
              },
            },
            {
              id: 'ts_u10_l3_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun helper aman untuk membaca nilai dari Record dengan fallback default.',
                en: 'Arrange a safe helper to read a Record value with a fallback.',
              },
              blocks: ['function getOrDefault<V>(map: Record<string, V>, key: string, fallback: V): V {', '  const found = map[key];', '  return found !== undefined ? found : fallback;', '}'],
              correctOrder: ['function getOrDefault<V>(map: Record<string, V>, key: string, fallback: V): V {', '  const found = map[key];', '  return found !== undefined ? found : fallback;', '}'],
              conceptHint: {
                id: 'Header fungsi generik -> baca map[key] -> cek !== undefined -> tutup kurawal.',
                en: 'Generic header -> read map[key] -> guard !== undefined -> closing brace.',
              },
              explanation: {
                id: 'Memeriksa !== undefined menjaga nilai falsy sah seperti 0 atau false tetap dikembalikan.',
                en: 'Checking !== undefined preserves valid falsy values like 0 or false.',
              },
              mistake_diagnosis: {
                id: 'const found = map[key]; harus dilakukan sebelum pengecekan found !== undefined.',
                en: 'const found = map[key]; must happen before checking found !== undefined.',
              },
            },
            {
              id: 'ts_u10_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks import khusus tipe agar tidak tersisa di bundle JavaScript hasil compile.',
                en: 'Fill in the import syntax that guarantees an import is erased from output JavaScript.',
              },
              codeBefore: 'import ',
              codeAfter: ' { CourseMeta } from "./models/types";',
              options: ['type', 'interface', 'static', 'only'],
              correctAnswer: 'type',
              conceptHint: {
                id: 'TypeScript menyediakan import ___ { ... } untuk impor compile-time saja.',
                en: 'TypeScript provides import ___ { ... } for compile-time-only imports.',
              },
              explanation: {
                id: 'import type mencegah import sirkular runtime dan menjaga bundle Vite tetap ramping.',
                en: 'import type avoids runtime circular imports and keeps Vite bundles lean.',
              },
              mistake_diagnosis: {
                id: 'Gunakan import type { ... }, bukan import interface.',
                en: 'Use import type { ... }, not import interface.',
              },
            },
            {
              id: 'ts_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan praktik strict TypeScript dengan manfaat langsungnya.',
                en: 'Match each strict TypeScript practice with its direct benefit.',
              },
              pairs: [
                { id: 'p1', left: 'import type', right: { id: 'Hapus import tipe dari output JS', en: 'Erase type-only imports from output JS' } },
                { id: 'p2', left: 'noUncheckedIndexedAccess', right: { id: 'Deteksi akses array/Record undefined', en: 'Catch undefined array/Record lookups' } },
                { id: 'p3', left: 'strictNullChecks', right: { id: 'Cegah error null/undefined tak terduga', en: 'Prevent surprise null/undefined crashes' } },
              ],
              conceptHint: {
                id: 'Cocokkan penghapusan import, indeks array, dan perlindungan null.',
                en: 'Match import erasure, indexed lookups, and null safety.',
              },
              explanation: {
                id: 'Tiga pengaturan ini menjadikan compiler TypeScript pengawal kualitas terbaik di proyekmu.',
                en: 'These three practices turn the TypeScript compiler into your strongest quality guard.',
              },
              mistake_diagnosis: {
                id: 'import type berpengaruh pada hasil bundle, bukan null checks.',
                en: 'import type controls bundle erasure, not null checks.',
              },
            },
          ],
        },
        {
          id: 'ts_u10_l4',
          title: { id: 'Ujian Final TypeScript', en: 'TypeScript Final Boss' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 10 unit TypeScript untuk gelar Master TS.',
            en: 'The ultimate challenge across all 10 TypeScript units to prove full TS mastery.',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'ts_u10_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi handleAction yang exhaustive dengan assertNever.',
                en: 'Arrange an exhaustive handleAction function guarded by assertNever.',
              },
              blocks: ['function handleAction(a: Action): number {', '  switch (a.type) {', '    case "add": return a.amount;', '    case "reset": return 0;', '    default: return assertNever(a);\n  }\n}'],
              correctOrder: ['function handleAction(a: Action): number {', '  switch (a.type) {', '    case "add": return a.amount;', '    case "reset": return 0;', '    default: return assertNever(a);\n  }\n}'],
              conceptHint: {
                id: 'Header fungsi -> switch (a.type) -> dua case -> default assertNever(a).',
                en: 'Function header -> switch (a.type) -> two cases -> default assertNever(a).',
              },
              explanation: {
                id: 'Bila tipe Action bertambah varian baru nanti, compiler langsung menunjuk default: assertNever(a).',
                en: 'If a new Action variant is added later, the compiler immediately flags default: assertNever(a).',
              },
              mistake_diagnosis: {
                id: 'default: return assertNever(a); harus berada di urutan paling akhir dalam switch.',
                en: 'default: return assertNever(a); must be the final branch in the switch.',
              },
            },
            {
              id: 'ts_u10_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa mempersempit nilai unknown sebelum memanggil .toUpperCase().',
                en: 'Find the line that calls .toUpperCase() before narrowing an unknown parameter.',
              },
              codeLines: [
                'function normalizeCode(input: unknown): string {',
                '  const upper = input.toUpperCase();',
                '  return typeof input === "string" ? upper : "";',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Baris 2 memanggil input.toUpperCase() sebelum pengecekan typeof di baris 3.',
                en: 'Line 2 invokes input.toUpperCase() before the typeof check on line 3.',
              },
              explanation: {
                id: 'Periksa typeof input === "string" terlebih dahulu baru panggil input.toUpperCase().',
                en: 'Check typeof input === "string" first before invoking input.toUpperCase().',
              },
              mistake_diagnosis: {
                id: 'Baris 2 mencoba mengakses metode string pada variabel unknown.',
                en: 'Line 2 accesses a string method on an unnarrowed unknown variable.',
              },
            },
            {
              id: 'ts_u10_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe utilitas untuk mengekstrak tipe hasil Promise dari fungsi async.',
                en: 'Fill in the built-in utility to unwrap the resolved value of an async function.',
              },
              codeBefore: 'type CourseData = ',
              codeAfter: '<ReturnType<typeof loadCourse>>;',
              options: ['Awaited', 'Unpack', 'AsyncValue', 'Resolve'],
              correctAnswer: 'Awaited',
              conceptHint: {
                id: 'Utilitas bawaan TypeScript ini membuka tipe T dari Promise<T>.',
                en: 'This built-in TypeScript utility unwraps T from Promise<T>.',
              },
              explanation: {
                id: 'Awaited<ReturnType<typeof loadCourse>> menjaga tipe data sinkron otomatis dengan fungsi loader.',
                en: 'Awaited<ReturnType<typeof loadCourse>> keeps types automatically synced with the loader.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Awaited<...>, bukan Unpack atau Resolve.',
                en: 'Use Awaited<...>, not Unpack or Resolve.',
              },
            },
            {
              id: 'ts_u10_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur TypeScript tingkat lanjut dengan masalah yang diselesaikannya.',
                en: 'Match each advanced TypeScript feature with the problem it solves.',
              },
              pairs: [
                { id: 'p1', left: 'Branded Types', right: { id: 'Cegah tertukarnya dua ID string', en: 'Prevent swapping two string IDs' } },
                { id: 'p2', left: 'satisfies', right: { id: 'Validasi kontrak tanpa pelebaran literal', en: 'Validate shape without widening literals' } },
                { id: 'p3', left: 'x is T', right: { id: 'Sempitkan tipe di Array.filter()', en: 'Narrow types inside Array.filter()' } },
                { id: 'p4', left: 'assertNever', right: { id: 'Pastikan semua cabang union ditangani', en: 'Guarantee all union branches are handled' } },
              ],
              conceptHint: {
                id: 'Cocokkan keamanan ID, validasi tanpa widening, filter predicate, dan exhaustiveness.',
                en: 'Map ID safety, non-widening validation, filter predicates, and exhaustiveness.',
              },
              explanation: {
                id: 'Keempat teknik ini adalah senjata utama arsitek TypeScript modern.',
                en: 'These four techniques are the core toolkit of senior TypeScript engineers.',
              },
              mistake_diagnosis: {
                id: 'satisfies menjaga literal tetap sempit, sedangkan Branded Types mencegah tukar ID.',
                en: 'satisfies preserves narrow literals, while Branded Types prevent swapped IDs.',
              },
            },
            {
              id: 'ts_u10_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan any sehingga mematikan pengecekan tipe pada seluruh handler.',
                en: 'Find the line that introduces any and silently disables type safety for the handler.',
              },
              codeLines: [
                'interface LessonDone { lessonId: string; xp: number }',
                'function onLessonDone(payload: any) {',
                '  console.log(payload.lessnId);',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Karena payload bertipe any, typo payload.lessnId lolos tanpa peringatan compiler.',
                en: 'Because payload is any, the typo payload.lessnId passes with zero compiler warnings.',
              },
              explanation: {
                id: 'Ganti payload: any menjadi payload: LessonDone agar typo lessnId langsung tertangkap.',
                en: 'Change payload: any to payload: LessonDone so the typo lessnId is caught immediately.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memberi tipe any alih-alih LessonDone.',
                en: 'Line 2 annotates payload: any instead of LessonDone.',
              },
            },
            {
              id: 'ts_u10_l4_q6',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi constraint generik agar fungsi getField hanya menerima kunci valid milik objek T.',
                en: 'Fill in the generic constraint so getField only accepts valid keys of T.',
              },
              codeBefore: 'function getField<T, K ',
              codeAfter: ' keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}',
              options: ['extends', 'in', 'is', 'implements'],
              correctAnswer: 'extends',
              conceptHint: {
                id: 'Batasan parameter generik di TypeScript selalu memakai kata kunci extends.',
                en: 'Generic type constraints in TypeScript always use the extends keyword.',
              },
              explanation: {
                id: 'K extends keyof T menjamin key benar-benar ada pada T dan mengembalikan tipe presisi T[K].',
                en: 'K extends keyof T guarantees key exists on T and returns the precise T[K] type.',
              },
              mistake_diagnosis: {
                id: 'in dipakai di mapped type; di daftar generik <T, K ...> selalu pakai extends.',
                en: 'in is for mapped types; generic parameter constraints always use extends.',
              },
            },
          ],
        },
      ],
    },
  ],
};

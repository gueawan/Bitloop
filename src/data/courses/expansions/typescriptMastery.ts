import { CourseMasteryPack } from './composeCourse';

export const typescriptMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Arsitektur Aman, Module & Strict Config',
    en: 'Safe Architecture, Modules & Strict Config',
  },
  subtitle: {
    id: '12 Unit lengkap: dari anotasi tipe hingga generics, mapped & conditional types, template literal types, satisfies, dan Ujian Final.',
    en: '12 complete units: from type annotations to generics, mapped & conditional types, template literal types, satisfies, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    ts_u1_l1: [
      {
        id: 'ts_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik deklarasi variabel konstan score bertipe number dengan nilai 100.',
          en: 'Type a const variable score annotated as number with value 100.',
        },
        placeholder: 'const score: number = 100;',
        acceptedAnswers: ['const score: number = 100;', 'const score: number = 100'],
        helperChips: ['const', ':', 'number', '=', '100', ';'],
        conceptHint: {
          id: 'Tulis titik dua diikuti nama tipe setelah nama variabel.',
          en: 'Place a colon and the type name directly after the variable identifier.',
        },
        explanation: {
          id: 'const score: number = 100; memberi jaminan tipe numerik statis saat kompilasi.',
          en: 'const score: number = 100; enforces a static numeric type at compile time.',
        },
      },
      {
        id: 'ts_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Apa tipe hasil inferensi TypeScript untuk variabel tag berikut?',
          en: 'What type does TypeScript infer for the const variable tag below?',
        },
        codeSnippet: 'const tag = "v1.1.0";\n// typeof tag adalah ...',
        options: ['"v1.1.0" (string literal)', 'any', 'unknown', 'object'],
        correctAnswer: '"v1.1.0" (string literal)',
        conceptHint: {
          id: 'Variabel const dengan primitif diinferensikan ke tipe literal spesifiknya.',
          en: 'A const binding initialized with a primitive infers its narrow literal type.',
        },
        explanation: {
          id: 'Karena const tidak bisa diubah ulang, TypeScript mempersempit tipenya menjadi literal "v1.1.0".',
          en: 'Because const cannot be reassigned, TypeScript narrows its type to literal "v1.1.0".',
        },
      },
    ],
    ts_u1_l2: [
      {
        id: 'ts_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Evaluasi pernyataan tentang perbedaan tipe unknown dan any di TypeScript.',
          en: 'Evaluate this statement comparing unknown and any in TypeScript.',
        },
        statement: {
          id: 'Tipe unknown lebih aman daripada any karena memaksa kita melakukan narrowing sebelum mengakses properti atau metode.',
          en: 'The unknown type is safer than any because it requires narrowing before accessing properties or methods.',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'any mematikan pemeriksaan tipe sepenuhnya, sedangkan unknown tetap menjaga keamanan tipe.',
          en: 'any disables type checking entirely, while unknown preserves type safety.',
        },
        explanation: {
          id: 'Benar! Gunakan unknown untuk data luar seperti hasil JSON lalu validasi tipenya dengan type guard.',
          en: 'True! Prefer unknown for external payloads like parsed JSON and narrow it with type guards.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'ts_u11',
      title: {
        id: 'Template Literal Types & Operator satisfies',
        en: 'Template Literal Types & satisfies',
      },
      description: {
        id: 'Bangun tipe string dinamis yang presisi, inferensi tipe dengan infer, dan validasi konstanta memakai satisfies.',
        en: 'Build precise string pattern types, extract types with infer, and validate constants using satisfies.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 11: Template Types & satisfies',
          en: 'TypeScript Unit 11 Cheat Sheet: Template Types & satisfies',
        },
        rules: [
          {
            title: { id: 'Template Literal Types', en: 'Template Literal Types' },
            description: {
              id: 'Gabungkan union string di dalam backtick untuk menghasilkan kombinasi tipe otomatis.',
              en: 'Interpolate string unions inside backticks to synthesize exact type combinations.',
            },
            syntax: 'type Theme = "dark" | "light";\ntype Key = `theme_${Theme}`;',
          },
          {
            title: { id: 'Operator satisfies', en: 'The satisfies Operator' },
            description: {
              id: 'Memvalidasi kecocokan struktur tanpa melebarkan tipe literal spesifiknya.',
              en: 'Validates conformance to a type without widening narrow literal inference.',
            },
            syntax: 'const palette = { accent: "#4ade80" } satisfies Record<string, string>;',
          },
          {
            title: { id: 'Ekstraksi dengan infer', en: 'Type Extraction with infer' },
            description: {
              id: 'Tangkap tipe internal di dalam conditional type menggunakan kata kunci infer.',
              en: 'Capture an inner type inside a conditional type using the infer keyword.',
            },
            syntax: 'type Unwrap<T> = T extends Promise<infer U> ? U : T;',
          },
        ],
        exampleTitle: { id: 'Router Tipe Aman', en: 'Type-Safe Route Builder' },
        exampleCode:
          'type Section = "home" | "account" | "league";\ntype RoutePath = `/${Section}`;\nconst routes = { main: "/home", profile: "/account" } satisfies Record<string, RoutePath>;',
      },
      lessons: [
        {
          id: 'ts_u11_l1',
          title: { id: 'Template Literal Types', en: 'Template Literal Types' },
          subtitle: {
            id: 'Menyusun pola nama event, route, dan kunci CSS dengan validasi kompilasi.',
            en: 'Compose event names, routes, and CSS keys with compile-time validation.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u11_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik alias tipe EventName yang menggabungkan awalan "on" dengan tipe union Action.',
                en: 'Type the EventName alias prefixing "on" before the union type Action.',
              },
              codePrefix: 'type Action = "Click" | "Hover";',
              placeholder: 'type EventName = `on${Action}`;',
              acceptedAnswers: ['type EventName = `on${Action}`;', 'type EventName = `on${Action}`'],
              helperChips: ['type', 'EventName', '=', '`', '${', '}', 'Action', ';'],
              conceptHint: {
                id: 'Gunakan backtick dan sintaks interpolasi ${Action} di level tipe.',
                en: 'Use backticks and ${Action} interpolation at the type level.',
              },
              explanation: {
                id: '`on${Action}` otomatis diperluas TypeScript menjadi union "onClick" | "onHover".',
                en: '`on${Action}` expands automatically into the union "onClick" | "onHover".',
              },
            },
            {
              id: 'ts_u11_l1_q2',
              type: 'predict_output',
              prompt: {
                id: 'Union apa yang dihasilkan oleh tipe Builtin Uppercase berikut?',
                en: 'Which union is produced by this intrinsic Uppercase template type?',
              },
              codeSnippet: 'type Lang = "id" | "en";\ntype Code = Uppercase<Lang>;',
              options: ['"ID" | "EN"', '"id" | "en"', 'string', '"Id" | "En"'],
              correctAnswer: '"ID" | "EN"',
              conceptHint: {
                id: 'Utilitas bawaan Uppercase<T> mengubah seluruh huruf tipe literal string menjadi kapital.',
                en: 'The intrinsic Uppercase<T> utility uppercases every literal in the string union.',
              },
              explanation: {
                id: 'Uppercase<"id" | "en"> terdistribusi ke setiap anggota union menghasilkan "ID" | "EN".',
                en: 'Uppercase<"id" | "en"> distributes across the union to yield "ID" | "EN".',
              },
            },
            {
              id: 'ts_u11_l1_q3',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas manipulasi string bawaan TypeScript dengan hasilnya untuk "hello".',
                en: 'Match each TypeScript string manipulation utility to its result on "hello".',
              },
              pairs: [
                { id: 'p1', left: 'Uppercase<"hello">', right: { id: '"HELLO"', en: '"HELLO"' } },
                { id: 'p2', left: 'Capitalize<"hello">', right: { id: '"Hello"', en: '"Hello"' } },
                { id: 'p3', left: 'Lowercase<"HELLO">', right: { id: '"hello"', en: '"hello"' } },
                { id: 'p4', left: 'Uncapitalize<"Hello">', right: { id: '"hello" (huruf awal kecil)', en: '"hello" (first char lowercase)' } },
              ],
              conceptHint: {
                id: 'Capitalize hanya mengubah huruf pertama, sedangkan Uppercase mengubah semua huruf.',
                en: 'Capitalize changes only the first character, while Uppercase changes all characters.',
              },
              explanation: {
                id: 'Keempat utilitas intrinsik ini sangat berguna saat membangun nama event dan getter bertipe ketat.',
                en: 'These four intrinsic utilities help synthesize strongly typed event and getter names.',
              },
            },
            {
              id: 'ts_u11_l1_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai kombinasi dua union di dalam template literal type.',
                en: 'Evaluate this statement about combining two unions in a template literal type.',
              },
              statement: {
                id: 'Template `${"a" | "b"}-${1 | 2}` menghasilkan 4 kombinasi: "a-1" | "a-2" | "b-1" | "b-2".',
                en: 'The template `${"a" | "b"}-${1 | 2}` produces 4 combinations: "a-1" | "a-2" | "b-1" | "b-2".',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'TypeScript menghasilkan perkalian Kartesius dari seluruh union yang disisipkan.',
                en: 'TypeScript computes the Cartesian product across interpolated unions.',
              },
              explanation: {
                id: 'Benar! 2 pilihan dikali 2 pilihan menghasilkan 4 tipe literal string yang eksak.',
                en: 'True! 2 choices times 2 choices yields 4 exact string literal members.',
              },
            },
            {
              id: 'ts_u11_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi utilitas agar tipe "click" berubah menjadi "onClick".',
                en: 'Fill in the intrinsic utility so "click" transforms into "onClick".',
              },
              codeBefore: 'type Handler<T extends string> = `on${',
              codeAfter: '<T>}`;',
              options: ['Capitalize', 'Uppercase', 'Title', 'Camel'],
              correctAnswer: 'Capitalize',
              conceptHint: {
                id: 'Kita hanya ingin huruf pertama T menjadi kapital.',
                en: 'We only want the first character of T capitalized.',
              },
              explanation: {
                id: 'Capitalize<"click"> menghasilkan "Click", sehingga `on${Capitalize<"click">}` menjadi "onClick".',
                en: 'Capitalize<"click"> produces "Click", forming "onClick".',
              },
            },
          ],
        },
        {
          id: 'ts_u11_l2',
          title: { id: 'Operator satisfies & as const', en: 'satisfies & as const' },
          subtitle: {
            id: 'Memvalidasi bentuk objek konfigurasi sembari mempertahankan autocomplete kunci literal.',
            en: 'Validate config object shapes while preserving literal key autocompletion.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u11_l2_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik ekspresi menggunakan satisfies untuk memvalidasi objek theme terhadap Record<string, string>.',
                en: 'Type the satisfies suffix validating theme against Record<string, string>.',
              },
              codePrefix: 'const theme = { bg: "#111" } ',
              placeholder: 'satisfies Record<string, string>;',
              acceptedAnswers: ['satisfies Record<string, string>;', 'satisfies Record<string, string>'],
              helperChips: ['satisfies', 'Record', '<', '>', 'string', ',', ';'],
              conceptHint: {
                id: 'Tulis kata kunci satisfies diikuti tipe target Record<string, string>.',
                en: 'Write the satisfies keyword followed by Record<string, string>.',
              },
              explanation: {
                id: 'satisfies memverifikasi setiap nilai bertipe string sambil mempertahankan properti literal theme.bg.',
                en: 'satisfies verifies every value is a string while preserving the exact property theme.bg.',
              },
            },
            {
              id: 'ts_u11_l2_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi perbedaan antara anotasi (: Record<string, string>) dan satisfies.',
                en: 'Evaluate the difference between (: Record<string, string>) annotation and satisfies.',
              },
              statement: {
                id: 'Dengan satisfies, TypeScript tetap mengingat kunci spesifik seperti palette.accent alih-alih melebarkan menjadi string umum.',
                en: 'With satisfies, TypeScript retains specific keys like palette.accent instead of widening to general string keys.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Anotasi eksplisit membuang informasi kunci spesifik objek, sedangkan satisfies mempertahankannya.',
                en: 'An explicit annotation discards specific keys, while satisfies preserves them.',
              },
              explanation: {
                id: 'Benar! satisfies memberi yang terbaik dari keduanya: validasi kontrak ketat dan inferensi presisi.',
                en: 'True! satisfies gives you both strict contract validation and narrow inference.',
              },
            },
            {
              id: 'ts_u11_l2_q3',
              type: 'predict_output',
              prompt: {
                id: 'Tipe apa yang dihasilkan oleh deklarasi array dengan as const berikut?',
                en: 'What type is inferred for this array declared with as const?',
              },
              codeSnippet: 'const MODES = ["normal", "sinis"] as const;\ntype Mode = (typeof MODES)[number];',
              options: ['"normal" | "sinis"', 'string[]', 'string', 'never'],
              correctAnswer: '"normal" | "sinis"',
              conceptHint: {
                id: 'as const menjadikan array tuple readonly dengan elemen literal, lalu [number] mengekstrak union elemennya.',
                en: 'as const creates a readonly literal tuple, and [number] extracts the union of its elements.',
              },
              explanation: {
                id: 'Pola (typeof MODES)[number] adalah cara paling bersih menjaga sinkronisasi array runtime dan union tipe.',
                en: '(typeof MODES)[number] keeps runtime arrays and compile-time unions in perfect sync.',
              },
            },
            {
              id: 'ts_u11_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang gagal dikompilasi karena array as const bersifat readonly.',
                en: 'Tap the line that fails type-checking because an as const array is readonly.',
              },
              codeLines: [
                'const LEVELS = ["easy", "hard"] as const;',
                'const first = LEVELS[0];',
                'LEVELS.push("boss");',
                'console.log(first);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Tuple readonly tidak memiliki metode mutatif seperti .push().',
                en: 'Readonly tuples do not allow mutating methods like .push().',
              },
              explanation: {
                id: 'Baris 3 (LEVELS.push) ditolak compiler karena as const membekukan struktur tipe menjadi readonly.',
                en: 'Line 3 (LEVELS.push) fails compilation because as const marks the tuple readonly.',
              },
            },
            {
              id: 'ts_u11_l2_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA efek dari menambahkan as const pada objek literal.',
                en: 'Select ALL effects of adding as const to an object literal.',
              },
              options: [
                { id: 'a', label: { id: 'Semua properti menjadi readonly secara rekursif', en: 'All properties become deeply readonly' } },
                { id: 'b', label: { id: 'Nilai primitif dipertahankan sebagai tipe literal', en: 'Primitive values keep their narrow literal types' } },
                { id: 'c', label: { id: 'Array di dalamnya menjadi readonly tuple', en: 'Nested arrays become readonly tuples' } },
                { id: 'd', label: { id: 'Otomatis memanggil Object.freeze() saat runtime', en: 'Automatically calls Object.freeze() at runtime' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'as const adalah fitur kompilasi murni yang dihapus saat transpilasi ke JavaScript.',
                en: 'as const is compile-time only and emits zero runtime code.',
              },
              explanation: {
                id: 'as const mengubah tipe kompilasi menjadi deeply readonly dan literal, tanpa menambah kode runtime.',
                en: 'as const makes compile-time types deeply readonly and narrow without emitting runtime code.',
              },
            },
          ],
        },
        {
          id: 'ts_u11_l3',
          title: { id: 'infer & Rekursi Tipe Lanjutan', en: 'infer & Recursive Types' },
          subtitle: {
            id: 'Mengekstrak tipe parameter fungsi, elemen array, dan struktur JSON rekursif.',
            en: 'Extract function parameters, array elements, and recursive JSON structures.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u11_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk menangkap tipe elemen array T di dalam conditional type.',
                en: 'Fill in the keyword to capture an array element type inside a conditional type.',
              },
              codeBefore: 'type Elem<T> = T extends (',
              codeAfter: ' U)[] ? U : T;',
              options: ['infer', 'extract', 'typeof', 'keyof'],
              correctAnswer: 'infer',
              conceptHint: {
                id: 'Kata kunci 5 huruf ini hanya sah di cabang extends pada conditional type.',
                en: 'This 5-letter keyword is valid only inside the extends clause of a conditional type.',
              },
              explanation: {
                id: 'T extends (infer U)[] menangkap tipe elemen ke variabel tipe U, misalnya string[] menjadi string.',
                en: 'T extends (infer U)[] captures the inner element type into U, turning string[] into string.',
              },
            },
            {
              id: 'ts_u11_l3_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil evaluasi tipe bawaan Awaited berikut?',
                en: 'What does the built-in Awaited utility type resolve to below?',
              },
              codeSnippet: 'type Res = Awaited<Promise<Promise<number>>>;',
              options: ['number', 'Promise<number>', 'unknown', 'never'],
              correctAnswer: 'number',
              conceptHint: {
                id: 'Awaited membuka lapisan Promise secara rekursif hingga nilai akhirnya.',
                en: 'Awaited recursively unwraps nested Promises down to the resolved value type.',
              },
              explanation: {
                id: 'Awaited meniru perilaku await di runtime sehingga Promise<Promise<number>> menjadi number.',
                en: 'Awaited mirrors runtime await unwrapping, turning Promise<Promise<number>> into number.',
              },
            },
            {
              id: 'ts_u11_l3_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik utilitas bawaan TypeScript untuk mengambil tipe nilai balik dari fungsi fn.',
                en: 'Type the built-in TypeScript utility to extract the return type of function fn.',
              },
              codePrefix: 'type Output = ',
              placeholder: 'ReturnType<typeof fn>',
              acceptedAnswers: ['ReturnType<typeof fn>', 'ReturnType<typeof fn>;'],
              helperChips: ['ReturnType', '<', 'typeof', 'fn', '>', ';'],
              conceptHint: {
                id: 'Karena fn adalah nilai fungsi, gunakan typeof fn di dalam ReturnType<...>.',
                en: 'Because fn is a value, pass typeof fn inside ReturnType<...>.',
              },
              explanation: {
                id: 'ReturnType<typeof fn> memanfaatkan infer di balik layar agar tipe tetap sinkron dengan implementasi fn.',
                en: 'ReturnType<typeof fn> uses infer internally to stay synced with fn without duplication.',
              },
            },
            {
              id: 'ts_u11_l3_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai tipe rekursif pada alias type di TypeScript.',
                en: 'Evaluate this statement about recursive type aliases in TypeScript.',
              },
              statement: {
                id: 'Sebuah type alias seperti JsonValue boleh merujuk pada dirinya sendiri di dalam array atau objek properti.',
                en: 'A type alias like JsonValue may reference itself inside arrays or object properties.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Struktur pohon (TreeNode) dan JSON sangat bergantung pada tipe rekursif.',
                en: 'Tree structures (TreeNode) and JSON payloads rely directly on recursive types.',
              },
              explanation: {
                id: 'Benar! TypeScript mendukung referensi diri untuk memodelkan pohon, menu bersarang, dan JSON.',
                en: 'True! TypeScript supports self-referential types for trees, nested menus, and JSON.',
              },
            },
            {
              id: 'ts_u11_l3_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe DeepReadonly sederhana yang membekukan properti secara rekursif.',
                en: 'Arrange a simple DeepReadonly mapped type that recurses into object properties.',
              },
              blocks: ['readonly [K in keyof T]:', 'type DeepReadonly<T> = {', 'DeepReadonly<T[K]>; }'],
              correctOrder: ['type DeepReadonly<T> = {', 'readonly [K in keyof T]:', 'DeepReadonly<T[K]>; }'],
              conceptHint: {
                id: 'Awali dengan deklarasi type DeepReadonly<T>, lalu modifier readonly [K in keyof T]:.',
                en: 'Start with type DeepReadonly<T>, then readonly [K in keyof T]:.',
              },
              explanation: {
                id: 'Mapped type rekursif menerapkan modifier readonly ke setiap tingkat properti bersarang.',
                en: 'Recursive mapped types apply the readonly modifier across every nested object level.',
              },
            },
          ],
        },
        {
          id: 'ts_u11_l4',
          title: { id: 'Ujian Unit 11: Type System Lanjutan', en: 'Unit 11 Checkpoint: Advanced Types' },
          subtitle: {
            id: 'Taklukkan checkpoint template types, satisfies, dan infer untuk membuka Unit 12.',
            en: 'Pass the template types, satisfies, and infer checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa tipe hasil dari utilitas Exclude berikut?',
                en: 'What does the Exclude utility type resolve to below?',
              },
              codeSnippet: 'type Status = "idle" | "loading" | "error";\ntype Active = Exclude<Status, "idle">;',
              options: ['"loading" | "error"', '"idle"', 'string', 'never'],
              correctAnswer: '"loading" | "error"',
              conceptHint: {
                id: 'Exclude<Union, Removed> membuang anggota tertentu dari union.',
                en: 'Exclude<Union, Removed> removes specified members from a union.',
              },
              explanation: {
                id: 'Membuang "idle" dari Status menyisakan union "loading" | "error".',
                en: 'Removing "idle" from Status leaves the union "loading" | "error".',
              },
            },
            {
              id: 'ts_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik kata kunci utilitas untuk mengekstrak tipe tuple parameter dari fungsi greet.',
                en: 'Type the built-in utility to extract the parameter tuple type of function greet.',
              },
              codePrefix: 'type GreetArgs = ',
              placeholder: 'Parameters<typeof greet>',
              acceptedAnswers: ['Parameters<typeof greet>', 'Parameters<typeof greet>;'],
              helperChips: ['Parameters', '<', 'typeof', 'greet', '>', ';'],
              conceptHint: {
                id: 'Namanya bentuk jamak dari Parameter diikuti <typeof greet>.',
                en: 'It is the plural word Parameters followed by <typeof greet>.',
              },
              explanation: {
                id: 'Parameters<typeof greet> menghasilkan tuple berisi tipe seluruh argumen fungsi greet.',
                en: 'Parameters<typeof greet> yields a tuple of all parameter types accepted by greet.',
              },
            },
            {
              id: 'ts_u11_l4_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai operator satisfies pada objek konfigurasi.',
                en: 'Evaluate this statement about satisfies on configuration objects.',
              },
              statement: {
                id: 'Operator satisfies akan memunculkan error kompilasi jika ada properti yang melanggar tipe kontraknya.',
                en: 'The satisfies operator raises a compile-time error if any property violates its target contract.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'satisfies tetap melakukan pengecekan tipe penuh tanpa melebarkan hasil inferensi.',
                en: 'satisfies enforces full type checking without widening the inferred type.',
              },
              explanation: {
                id: 'Benar! satisfies menangkap kesalahan tipe lebih awal sambil menjaga autocomplete tetap tajam.',
                en: 'True! satisfies catches type errors early while keeping exact autocompletion.',
              },
            },
            {
              id: 'ts_u11_l4_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA utilitas tipe bawaan TypeScript yang sah.',
                en: 'Select ALL valid built-in TypeScript utility types.',
              },
              options: [
                { id: 'a', label: { id: 'Awaited<T>', en: 'Awaited<T>' } },
                { id: 'b', label: { id: 'ReturnType<T>', en: 'ReturnType<T>' } },
                { id: 'c', label: { id: 'NonNullable<T>', en: 'NonNullable<T>' } },
                { id: 'd', label: { id: 'MutableAll<T>', en: 'MutableAll<T>' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'MutableAll bukan utilitas bawaan TypeScript.',
                en: 'MutableAll is not a built-in TypeScript utility type.',
              },
              explanation: {
                id: 'Awaited, ReturnType, dan NonNullable tersedia langsung di pustaka tipe standar TypeScript.',
                en: 'Awaited, ReturnType, and NonNullable are built into TypeScript standard lib types.',
              },
            },
            {
              id: 'ts_u11_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru karena memakai infer di luar conditional type.',
                en: 'Tap the line that misuses infer outside a conditional type.',
              },
              codeLines: [
                'type Box<T> = { value: T };',
                'type Bad = infer U;',
                'type Unbox<T> = T extends Box<infer V> ? V : T;',
                'type Num = Unbox<Box<number>>;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Kata kunci infer hanya boleh muncul pada klausa extends dari tipe bersyarat.',
                en: 'The infer keyword is only permitted inside the extends clause of a conditional type.',
              },
              explanation: {
                id: 'Baris 2 (type Bad = infer U) tidak valid karena infer wajib berada di dalam conditional type.',
                en: 'Line 2 (type Bad = infer U) is invalid because infer requires a conditional extends clause.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u12',
      title: {
        id: 'Exhaustiveness, Branded Types & Ujian Final TS',
        en: 'Exhaustiveness, Branded Types & TS Final Boss',
      },
      description: {
        id: 'Terapkan exhaustive switch dengan never, branded ID aman, validasi runtime, dan taklukkan Ujian Final TypeScript.',
        en: 'Apply exhaustive never checks, branded IDs, runtime guards, and conquer the TypeScript Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 12: Pola Produksi',
          en: 'TypeScript Unit 12 Cheat Sheet: Production Patterns',
        },
        rules: [
          {
            title: { id: 'Exhaustive Check dengan never', en: 'Exhaustive Checks with never' },
            description: {
              id: 'Tetapkan cabang default ke tipe never agar compiler mengingatkan bila ada varian union baru.',
              en: 'Assign the default branch to never so the compiler flags unhandled union variants.',
            },
            syntax: 'function assertNever(x: never): never {\n  throw new Error(`Unhandled: ${x}`);\n}',
          },
          {
            title: { id: 'Type Predicate (is)', en: 'Type Predicates (is)' },
            description: {
              id: 'Gunakan fungsi penjaga dengan return type val is Target untuk menyempurnakan narrowing.',
              en: 'Use custom type guard functions returning val is Target to narrow unknown values cleanly.',
            },
            syntax: 'function isUser(v: unknown): v is User {\n  return typeof v === "object" && v !== null && "id" in v;\n}',
          },
          {
            title: { id: 'Branded Types', en: 'Branded Types' },
            description: {
              id: 'Cegah tertukarnya dua string ID berbeda (misal UserId vs CourseId) lewat properti merek unik.',
              en: 'Prevent mixing distinct string IDs (UserId vs CourseId) with a phantom brand intersection.',
            },
            syntax: 'type UserId = string & { readonly __brand: "UserId" };',
          },
        ],
        exampleTitle: { id: 'Exhaustive Discriminated Union', en: 'Exhaustive Discriminated Union' },
        exampleCode:
          'type Result = { ok: true; data: number } | { ok: false; reason: string };\nfunction format(r: Result): string {\n  if (r.ok) return `OK: ${r.data}`;\n  return `ERR: ${r.reason}`;\n}',
      },
      lessons: [
        {
          id: 'ts_u12_l1',
          title: { id: 'Exhaustive Checking & never', en: 'Exhaustive Checking & never' },
          subtitle: {
            id: 'Memastikan semua kasus discriminated union tertangani tanpa terlewat saat refactor.',
            en: 'Guarantee every discriminated union case is handled across refactors.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u12_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik anotasi parameter x pada fungsi assertNever untuk pemeriksaan exhaustiveness.',
                en: 'Type the parameter annotation for x in assertNever to enforce exhaustiveness.',
              },
              codePrefix: 'function assertNever(',
              codeSuffix: '): never { throw new Error("Unhandled"); }',
              placeholder: 'x: never',
              acceptedAnswers: ['x: never'],
              helperChips: ['x', ':', 'never', 'unknown'],
              conceptHint: {
                id: 'Jika semua cabang union sudah ditangani, tipe yang tersisa di default adalah never.',
                en: 'Once every union branch is handled, the remaining type in default narrows to never.',
              },
              explanation: {
                id: 'Parameter x: never langsung memunculkan error kompilasi bila varian baru ditambahkan tapi belum di-handle.',
                en: 'Parameter x: never triggers a compile error if a new union variant is left unhandled.',
              },
            },
            {
              id: 'ts_u12_l1_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai tipe never dalam sistem tipe TypeScript.',
                en: 'Evaluate this statement about the never type in TypeScript.',
              },
              statement: {
                id: 'Tipe never mewakili nilai yang tidak mungkin pernah terjadi, misalnya fungsi yang selalu melempar error.',
                en: 'The never type represents values that can never occur, such as a function that always throws.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'never adalah tipe dasar kosong (bottom type) di TypeScript.',
                en: 'never is the empty bottom type in TypeScript.',
              },
              explanation: {
                id: 'Benar! Fungsi yang selalu throw atau loop tanpa henti memiliki tipe balik never.',
                en: 'True! Functions that always throw or never terminate return never.',
              },
            },
            {
              id: 'ts_u12_l1_q3',
              type: 'predict_output',
              prompt: {
                id: 'Apa tipe hasil dari union string | never di TypeScript?',
                en: 'What does the union string | never simplify to in TypeScript?',
              },
              codeSnippet: 'type Clean = string | never;',
              options: ['string', 'never', 'unknown', 'string | undefined'],
              correctAnswer: 'string',
              conceptHint: {
                id: 'Dalam union, never adalah elemen identitas yang otomatis diserap.',
                en: 'In unions, never acts as an empty identity and drops out automatically.',
              },
              explanation: {
                id: 'string | never langsung disederhanakan menjadi string, sifat inilah yang membuat Exclude bekerja.',
                en: 'string | never simplifies directly to string, which powers utilities like Exclude.',
              },
            },
            {
              id: 'ts_u12_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci assertion function agar TypeScript menyempurnakan tipe setelah pemanggilan.',
                en: 'Fill in the keyword for an assertion function that narrows types after the call.',
              },
              codeBefore: 'function ensureString(v: unknown): ',
              codeAfter: ' v is string {\n  if (typeof v !== "string") throw new Error("Not string");\n}',
              options: ['asserts', 'checks', 'narrow', 'guards'],
              correctAnswer: 'asserts',
              conceptHint: {
                id: 'Gunakan kata kunci asserts sebelum v is string.',
                en: 'Use the asserts keyword before v is string.',
              },
              explanation: {
                id: 'asserts v is string memberi tahu compiler bahwa jika fungsi tidak throw, v pasti bertipe string.',
                en: 'asserts v is string tells the compiler that v is guaranteed to be string after the call.',
              },
            },
            {
              id: 'ts_u12_l1_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi type guard untuk memeriksa apakah nilai x bertipe number.',
                en: 'Arrange a type guard signature checking whether x is a number.',
              },
              blocks: ['x is number', 'function isNum(x: unknown):', '{ return typeof x === "number"; }'],
              correctOrder: ['function isNum(x: unknown):', 'x is number', '{ return typeof x === "number"; }'],
              conceptHint: {
                id: 'Predikat x is number ditulis sebagai return type fungsi penjaga.',
                en: 'The predicate x is number sits in the function return type position.',
              },
              explanation: {
                id: 'Type predicate x is number memungkinkan if (isNum(v)) mempersempit v menjadi number otomatis.',
                en: 'The x is number predicate lets if (isNum(v)) narrow v automatically to number.',
              },
            },
          ],
        },
        {
          id: 'ts_u12_l2',
          title: { id: 'Branded Types & Batas Runtime', en: 'Branded Types & Runtime Boundaries' },
          subtitle: {
            id: 'Mencegah salah tukar ID dan memvalidasi data asing saat masuk ke aplikasi.',
            en: 'Prevent mixed-up IDs and validate untrusted payloads at runtime boundaries.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'ts_u12_l2_q1',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai penghapusan tipe TypeScript saat runtime.',
                en: 'Evaluate this statement about TypeScript type erasure at runtime.',
              },
              statement: {
                id: 'Interface dan type alias dihapus saat kompilasi ke JS, sehingga data JSON eksternal tetap butuh validasi runtime.',
                en: 'Interfaces and type aliases are erased at runtime, so external JSON payloads still need runtime validation.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Browser hanya menjalankan hasil transpilasi JavaScript tanpa informasi interface TS.',
                en: 'Browsers run emitted JavaScript with all TypeScript interfaces stripped.',
              },
              explanation: {
                id: 'Benar! Validasi batas runtime dengan type guard menjamin data JSON cocok dengan kontrak tipe.',
                en: 'True! Runtime boundary guards ensure incoming JSON truly matches compile-time contracts.',
              },
            },
            {
              id: 'ts_u12_l2_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melewati keamanan tipe dengan type assertion berbahaya pada data JSON mentah.',
                en: 'Tap the line that bypasses type safety with an unchecked assertion on raw JSON.',
              },
              codeLines: [
                'function loadProfile(raw: string): User {',
                '  const parsed: unknown = JSON.parse(raw);',
                '  return parsed as User;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Operator as tidak memvalidasi bentuk objek saat runtime.',
                en: 'The as operator performs zero runtime validation.',
              },
              explanation: {
                id: 'Baris 3 (parsed as User) memaksa compiler percaya tanpa mengecek field. Gunakan type guard isUser(parsed).',
                en: 'Line 3 (parsed as User) silences the compiler without validating fields. Check with a guard first.',
              },
            },
            {
              id: 'ts_u12_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator irisan tipe untuk membuat Branded Type LessonId.',
                en: 'Fill in the intersection operator to create a branded LessonId type.',
              },
              codeBefore: 'type LessonId = string ',
              codeAfter: ' { readonly __brand: "LessonId" };',
              options: ['&', '|', 'extends', 'is'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Intersection type (&) menggabungkan string dengan tag merek kompilasi.',
                en: 'An intersection (&) attaches the compile-time brand tag to string.',
              },
              explanation: {
                id: 'string & { readonly __brand: "LessonId" } mencegah string polos atau UserId masuk ke parameter LessonId.',
                en: 'string & { readonly __brand: "LessonId" } stops plain strings or UserId from mixing with LessonId.',
              },
            },
            {
              id: 'ts_u12_l2_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA opsi tsconfig yang meningkatkan ketatnya pengecekan tipe.',
                en: 'Select ALL tsconfig compiler flags that strengthen type safety.',
              },
              options: [
                { id: 'a', label: { id: 'strict: true', en: 'strict: true' } },
                { id: 'b', label: { id: 'noUncheckedIndexedAccess: true', en: 'noUncheckedIndexedAccess: true' } },
                { id: 'c', label: { id: 'noImplicitAny: true', en: 'noImplicitAny: true' } },
                { id: 'd', label: { id: 'suppressErrors: true', en: 'suppressErrors: true' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'strict, noUncheckedIndexedAccess, dan noImplicitAny membantu mencegah bug null/undefined.',
                en: 'strict, noUncheckedIndexedAccess, and noImplicitAny catch null/undefined bugs early.',
              },
              explanation: {
                id: 'Mengaktifkan strict dan noUncheckedIndexedAccess menangkap bug akses indeks array yang bisa undefined.',
                en: 'Enabling strict and noUncheckedIndexedAccess catches out-of-bounds undefined array reads.',
              },
            },
            {
              id: 'ts_u12_l2_q5',
              type: 'type_code',
              prompt: {
                id: 'Ketik kata kunci impor tipe khusus agar bundler pasti menghapus impor saat runtime.',
                en: 'Type the type-only import statement for Lesson from "./types".',
              },
              placeholder: 'import type { Lesson } from "./types";',
              acceptedAnswers: ['import type { Lesson } from "./types";', "import type { Lesson } from './types';", 'import type { Lesson } from "./types"'],
              helperChips: ['import', 'type', '{', '}', 'Lesson', 'from', '"./types"', ';'],
              conceptHint: {
                id: 'Tambahkan kata kunci type tepat setelah import.',
                en: 'Place the type keyword immediately after import.',
              },
              explanation: {
                id: 'import type memastikan simbol hanya dipakai untuk pengecekan tipe dan selalu terhapus dari bundle JS.',
                en: 'import type guarantees the import is erased completely from the emitted JS bundle.',
              },
            },
          ],
        },
        {
          id: 'ts_u12_l3',
          title: { id: 'Generics Terkendala & Varians', en: 'Constrained Generics & Variance' },
          subtitle: {
            id: 'Mendesain API fungsi generik yang ekspresif dengan extends keyof dan default generic.',
            en: 'Design expressive generic APIs using extends keyof and default type parameters.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'ts_u12_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun signature fungsi generik getProp yang hanya menerima kunci valid dari objek T.',
                en: 'Arrange a generic getProp signature restricting key K to valid keys of T.',
              },
              blocks: ['<T, K extends keyof T>', 'function getProp', '(obj: T, key: K): T[K]'],
              correctOrder: ['function getProp', '<T, K extends keyof T>', '(obj: T, key: K): T[K]'],
              conceptHint: {
                id: 'Parameter tipe <T, K extends keyof T> diletakkan tepat setelah nama fungsi.',
                en: 'Type parameters <T, K extends keyof T> appear right after the function name.',
              },
              explanation: {
                id: 'K extends keyof T memaksa argumen key cocok dengan properti nyata di obj dan mengembalikan tipe eksak T[K].',
                en: 'K extends keyof T forces key to be a real property of obj and returns the exact type T[K].',
              },
            },
            {
              id: 'ts_u12_l3_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa tipe variabel result saat memanggil getProp dengan objek dan kunci "xp"?',
                en: 'What type does result receive when calling getProp with key "xp"?',
              },
              codeSnippet: 'function getProp<T, K extends keyof T>(o: T, k: K): T[K] { return o[k]; }\nconst result = getProp({ name: "Awan", xp: 450 }, "xp");',
              options: ['number', 'string', 'string | number', 'any'],
              correctAnswer: 'number',
              conceptHint: {
                id: 'T["xp"] mengacu langsung pada tipe properti xp pada objek tersebut.',
                en: 'T["xp"] resolves directly to the type of the xp property.',
              },
              explanation: {
                id: 'Indexed access type T[K] mempertahankan tipe eksak number untuk kunci "xp".',
                en: 'The indexed access type T[K] preserves the exact type number for key "xp".',
              },
            },
            {
              id: 'ts_u12_l3_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi interface ApiRes dengan parameter generik T yang memiliki default unknown.',
                en: 'Type the generic interface header ApiRes with type parameter T defaulting to unknown.',
              },
              codeSuffix: ' { data: T; }',
              placeholder: 'interface ApiRes<T = unknown>',
              acceptedAnswers: ['interface ApiRes<T = unknown>'],
              helperChips: ['interface', 'ApiRes', '<', 'T', '=', 'unknown', '>'],
              conceptHint: {
                id: 'Berikan nilai default parameter tipe memakai tanda = di dalam <...>.',
                en: 'Assign a default type parameter using = inside <...>.',
              },
              explanation: {
                id: 'Default generic <T = unknown> membuat pemanggil boleh menulis ApiRes saja tanpa wajib mengisi argumen tipe.',
                en: 'Default generic <T = unknown> allows callers to write ApiRes when no explicit type argument is given.',
              },
            },
            {
              id: 'ts_u12_l3_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai ReadonlyArray<T> di TypeScript.',
                en: 'Evaluate this statement about ReadonlyArray<T> in TypeScript.',
              },
              statement: {
                id: 'Fungsi yang menerima parameter readonly string[] tetap boleh dipanggil dengan array string[] biasa.',
                en: 'A function accepting readonly string[] can still be called with a regular mutable string[].',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Parameter readonly hanyalah janji bahwa fungsi tersebut tidak akan memutasi array yang diberikan.',
                en: 'A readonly parameter simply promises the function will not mutate the passed array.',
              },
              explanation: {
                id: 'Benar! Memakai readonly T[] pada parameter fungsi membuat API lebih fleksibel sekaligus aman.',
                en: 'True! Accepting readonly T[] makes function APIs both more flexible and safer.',
              },
            },
            {
              id: 'ts_u12_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola TypeScript lanjutan dengan masalah yang diselesaikannya.',
                en: 'Match each advanced TypeScript pattern to the problem it solves.',
              },
              pairs: [
                { id: 'p1', left: 'K extends keyof T', right: { id: 'Membatasi kunci agar selalu valid pada objek T', en: 'Constrains keys to valid properties of T' } },
                { id: 'p2', left: 'assertNever(x: never)', right: { id: 'Mendeteksi cabang union yang terlewat', en: 'Catches unhandled union variants' } },
                { id: 'p3', left: 'satisfies', right: { id: 'Validasi kontrak sambil menjaga tipe literal', en: 'Validates shape while keeping literal types' } },
                { id: 'p4', left: 'import type', right: { id: 'Menjamin impor hilang bersih di bundle JS', en: 'Guarantees erasure from emitted JS bundles' } },
              ],
              conceptHint: {
                id: 'Setiap fitur menjawab satu kebutuhan desain tipe modern di TypeScript.',
                en: 'Each feature targets a distinct design guarantee in modern TypeScript.',
              },
              explanation: {
                id: 'Menggabungkan keempat teknik ini menghasilkan arsitektur TypeScript yang sangat kokoh.',
                en: 'Combining these four techniques yields rock-solid TypeScript architectures.',
              },
            },
          ],
        },
        {
          id: 'ts_u12_l4',
          title: { id: 'Ujian Final Mastery: TypeScript', en: 'Final Mastery Boss: TypeScript' },
          subtitle: {
            id: 'Ujian puncak lintas generics, narrowing, template types, satisfies, dan exhaustive never.',
            en: 'Ultimate exam spanning generics, narrowing, template types, satisfies, and exhaustive never.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'ts_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa tipe akhir yang dihasilkan oleh Pick<User, "id" | "name">?',
                en: 'What type is produced by Pick<User, "id" | "name">?',
              },
              codeSnippet: 'interface User { id: string; name: string; xp: number; }\ntype Card = Pick<User, "id" | "name">;',
              options: ['{ id: string; name: string }', '{ xp: number }', 'Partial<User>', 'string'],
              correctAnswer: '{ id: string; name: string }',
              conceptHint: {
                id: 'Pick hanya memilih properti yang disebutkan dari tipe sumber.',
                en: 'Pick selects only the listed keys from the source type.',
              },
              explanation: {
                id: 'Pick<User, "id" | "name"> membentuk objek hanya dengan properti id dan name tanpa xp.',
                en: 'Pick<User, "id" | "name"> constructs a type with only id and name, omitting xp.',
              },
            },
            {
              id: 'ts_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik utilitas bawaan untuk membuat seluruh properti tipe Settings menjadi opsional.',
                en: 'Type the built-in utility making every property of Settings optional.',
              },
              codePrefix: 'type DraftSettings = ',
              placeholder: 'Partial<Settings>',
              acceptedAnswers: ['Partial<Settings>', 'Partial<Settings>;'],
              helperChips: ['Partial', '<', 'Settings', '>', ';'],
              conceptHint: {
                id: 'Utilitas ini menambahkan tanda tanya (?) ke seluruh properti.',
                en: 'This utility adds the optional (?) modifier to every property.',
              },
              explanation: {
                id: 'Partial<Settings> sangat berguna untuk fungsi pembaruan sebagian (patch) pengaturan.',
                en: 'Partial<Settings> is ideal for partial settings update (patch) payloads.',
              },
            },
            {
              id: 'ts_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA pernyataan yang akurat tentang sistem tipe TypeScript.',
                en: 'Select ALL accurate statements about the TypeScript type system.',
              },
              options: [
                { id: 'a', label: { id: 'TypeScript menggunakan structural typing (duck typing)', en: 'TypeScript uses structural typing' } },
                { id: 'b', label: { id: 'unknown memaksa narrowing sebelum akses properti', en: 'unknown requires narrowing before property access' } },
                { id: 'c', label: { id: 'interface otomatis memvalidasi payload JSON di browser', en: 'interfaces automatically validate JSON payloads in the browser' } },
                { id: 'd', label: { id: 'Discriminated union memudahkan narrowing dengan switch', en: 'Discriminated unions simplify narrowing with switch' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Interface hilang saat runtime sehingga tidak memvalidasi JSON secara otomatis.',
                en: 'Interfaces are erased at runtime and never validate JSON automatically.',
              },
              explanation: {
                id: 'Structural typing, keamanan unknown, dan discriminated union adalah inti kekuatan TypeScript.',
                en: 'Structural typing, unknown safety, and discriminated unions are core TypeScript strengths.',
              },
            },
            {
              id: 'ts_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar aturan strictNullChecks karena properti bisa undefined.',
                en: 'Tap the line that violates strictNullChecks because a property may be undefined.',
              },
              codeLines: [
                'interface Profile { bio?: string; }',
                'function bioLen(p: Profile): number {',
                '  return p.bio.length;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'p.bio bertipe string | undefined sehingga tidak aman langsung mengakses .length.',
                en: 'p.bio has type string | undefined, so direct .length access is unsafe.',
              },
              explanation: {
                id: 'Baris 3 (p.bio.length) harus memakai optional chaining p.bio?.length ?? 0.',
                en: 'Line 3 (p.bio.length) should use optional chaining p.bio?.length ?? 0.',
              },
            },
            {
              id: 'ts_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Pertanyaan penutup! Evaluasi pernyataan TypeScript produksi ini.',
                en: 'Final question! Evaluate this production TypeScript statement.',
              },
              statement: {
                id: 'Menggabungkan strict mode, discriminated union, dan pemeriksaan never membantu menangkap bug logika sebelum kode dijalankan.',
                en: 'Combining strict mode, discriminated unions, and never checks catches logic bugs before code ever runs.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Tujuan utama TypeScript adalah memindahkan deteksi kesalahan dari runtime ke compile-time.',
                en: 'TypeScript shines by shifting bug detection from runtime to compile time.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menaklukkan seluruh 12 Unit jalur penguasaan TypeScript di Bitloop.',
                en: 'True! Congratulations on mastering all 12 units of the TypeScript path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

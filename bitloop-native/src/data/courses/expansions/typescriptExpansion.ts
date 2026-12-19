import { CourseExpansionPack } from './composeCourse';

export const typescriptExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari anotasi tipe & narrowing hingga interface, generics, utility types, dan Ujian Final.',
    en: 'From type annotations & narrowing to interfaces, generics, utility types, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    ts_u1: {
      id: 'ts_u1_l2b',
      title: { id: 'Literal Types & Tuple Ketat', en: 'Literal Types & Strict Tuples' },
      subtitle: {
        id: 'Membatasi nilai persis dengan literal union dan mengunci posisi tuple.',
        en: 'Restrict exact values with literal unions and lock tuple positions.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'ts_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun tipe alias Mode yang hanya menerima "dark" atau "light".',
            en: 'Arrange the blocks to define type Mode accepting only "dark" or "light".',
          },
          blocks: ['type', 'Mode', '=', '"dark"', '|', '"light"'],
          correctOrder: ['type', 'Mode', '=', '"dark"', '|', '"light"'],
          conceptHint: {
            id: 'Gunakan kata kunci type, nama alias, tanda =, lalu pisahkan literal dengan |.',
            en: 'Use the type keyword, alias name, =, and separate string literals with |.',
          },
          explanation: {
            id: 'String literal union memastikan hanya nilai exact "dark" atau "light" yang sah.',
            en: 'A string literal union restricts values to exact strings "dark" or "light".',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah type Mode = "dark" | "light".',
            en: 'The correct order is type Mode = "dark" | "light".',
          },
        },
        {
          id: 'ts_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi deklarasi tuple agar hanya menampung tepat satu string lalu satu number.',
            en: 'Complete the tuple annotation to hold exactly one string followed by one number.',
          },
          codeBefore: 'const coord: ',
          codeAfter: ' = ["A1", 10];',
          options: ['[string, number]', '(string, number)', 'string[]', 'Array<string, number>'],
          correctAnswer: '[string, number]',
          conceptHint: {
            id: 'Tuple ditulis dengan tanda kurung siku berisi tipe tiap posisi.',
            en: 'Tuples use square brackets listing the type of each index position.',
          },
          explanation: {
            id: '[string, number] mengunci panjang array menjadi 2 dan tipe tiap indeks secara ketat.',
            en: '[string, number] enforces an exact length of 2 with fixed per-index types.',
          },
          mistake_diagnosis: {
            id: 'Tanda kurung biasa bukan sintaks tuple, dan Array<T> hanya menerima satu argumen tipe.',
            en: 'Parentheses are not tuple syntax, and Array<T> accepts only one type parameter.',
          },
        },
        {
          id: 'ts_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang melanggar tipe readonly tuple pada TypeScript.',
            en: 'Tap the line that violates the readonly tuple constraint in TypeScript.',
          },
          codeLines: [
            'const pair: readonly [number, number] = [3, 4];',
            'const first = pair[0];',
            'pair[0] = 9;',
            'console.log(first);',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Modifier readonly mencegah elemen tuple diubah setelah inisialisasi.',
            en: 'The readonly modifier blocks assigning to tuple indices after creation.',
          },
          explanation: {
            id: 'Baris pair[0] = 9 error saat kompilasi karena pair bertipe readonly.',
            en: 'Assigning pair[0] = 9 fails compilation because pair is readonly.',
          },
          mistake_diagnosis: {
            id: 'Membaca pair[0] diperbolehkan; yang dilarang adalah menimpa nilainya.',
            en: 'Reading pair[0] is valid; mutating pair[0] is the compile-time error.',
          },
        },
        {
          id: 'ts_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan anotasi TypeScript dengan artinya.',
            en: 'Match each TypeScript annotation with its meaning.',
          },
          pairs: [
            { id: 'p1', left: 'as const', right: { id: "Mengunci nilai jadi literal readonly", en: "Freezes values into readonly literals" } },
            { id: 'p2', left: 'unknown', right: { id: "Tipe aman sebelum dipersempit", en: "Safe top type requiring narrowing" } },
            { id: 'p3', left: 'never', right: { id: "Nilai yang mustahil terjadi", en: "Type representing an impossible value" } },
          ],
          conceptHint: {
            id: 'Ingat as const membuat properti literal, sedangkan unknown mewajibkan pengecekan tipe.',
            en: 'Remember as const freezes literal values, while unknown requires narrowing before use.',
          },
          explanation: {
            id: 'as const, unknown, dan never adalah fondasi keamanan tipe ketat di TypeScript.',
            en: 'as const, unknown, and never form the bedrock of strict TypeScript safety.',
          },
          mistake_diagnosis: {
            id: 'unknown berarti belum diketahui (perlu cek), sedangkan never berarti tidak mungkin ada nilai.',
            en: 'unknown means not yet narrowed, whereas never represents an impossible value.',
          },
        },
        {
          id: 'ts_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih tipe kembalian yang tepat untuk fungsi yang selalu melempar Error.',
            en: 'Choose the accurate return type for a function that always throws an Error.',
          },
          codeBefore: 'function fail(msg: string): ',
          codeAfter: ' {\n  throw new Error(msg);\n}',
          options: ['never', 'void', 'unknown', 'null'],
          correctAnswer: 'never',
          conceptHint: {
            id: 'Fungsi yang tidak pernah selesai secara normal memakai tipe khusus bukan void.',
            en: 'A function that never finishes normally uses a stricter type than void.',
          },
          explanation: {
            id: 'Tipe never menandakan eksekusi tidak pernah mencapai akhir fungsi.',
            en: 'The never return type signals that execution never returns to the caller.',
          },
          mistake_diagnosis: {
            id: 'void berarti selesai tanpa nilai kembali, sedangkan throw tidak pernah kembali.',
            en: 'void means returning undefined, whereas throwing never returns at all.',
          },
        },
      ],
    },
    ts_u2: {
      id: 'ts_u2_l2b',
      title: { id: 'Operator in & Optional Chaining', en: 'in Operator & Optional Chaining' },
      subtitle: {
        id: 'Mempersempit objek union memakai operator in dan mengakses properti opsional aman.',
        en: 'Narrow object unions with the in operator and safely read optional fields.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'ts_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun pemeriksaan apakah properti "role" ada di objek user.',
            en: 'Arrange the blocks to check whether the "role" property exists on user.',
          },
          blocks: ['if', '(', '"role"', 'in', 'user', ')'],
          correctOrder: ['if', '(', '"role"', 'in', 'user', ')'],
          conceptHint: {
            id: 'Operator in menempatkan nama properti string di kiri dan objek di kanan.',
            en: 'The in operator puts the property string on the left and the object on the right.',
          },
          explanation: {
            id: '"role" in user mempersempit tipe union objek ke cabang yang memiliki properti role.',
            en: '"role" in user narrows an object union to members containing the role property.',
          },
          mistake_diagnosis: {
            id: 'Nama kunci string harus di sebelah kiri kata kunci in: "role" in user.',
            en: 'The string key goes on the left of in: "role" in user.',
          },
        },
        {
          id: 'ts_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan nullish coalescing agar nilai 0 tidak tertimpa default 10.',
            en: 'Use nullish coalescing so that a value of 0 is not replaced by default 10.',
          },
          codeBefore: 'const retries = config.retries ',
          codeAfter: ' 10;',
          options: ['??', '||', '&&', '?.'],
          correctAnswer: '??',
          conceptHint: {
            id: 'Operator ?? hanya memakai nilai cadangan jika sisi kiri null atau undefined.',
            en: 'The ?? operator falls back only when the left operand is null or undefined.',
          },
          explanation: {
            id: 'Berbeda dengan ||, operator ?? mempertahankan nilai 0 dan string kosong.',
            en: 'Unlike ||, ?? preserves valid falsy values like 0 and empty strings.',
          },
          mistake_diagnosis: {
            id: 'Operator || menganggap 0 sebagai falsy sehingga keliru mengembalikan 10.',
            en: 'Logical || treats 0 as falsy and would wrongly return 10.',
          },
        },
        {
          id: 'ts_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris yang lupa mempersempit nilai opsional sebelum memanggil .toUpperCase().',
            en: 'Find the line that calls .toUpperCase() without narrowing an optional string.',
          },
          codeLines: [
            'function formatTag(tag?: string): string {',
            '  const clean = tag.toUpperCase();',
            '  return "#" + clean;',
            '}',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Parameter tag?: string bisa bernilai undefined.',
            en: 'An optional parameter tag?: string may be undefined at runtime.',
          },
          explanation: {
            id: 'Dalam strictNullChecks, tag bisa undefined sehingga perlu tag?.toUpperCase() ?? "".',
            en: 'Under strictNullChecks, tag may be undefined and requires narrowing or optional chaining.',
          },
          mistake_diagnosis: {
            id: 'Lihat baris yang langsung mengakses properti metode pada tag tanpa tanda ?.',
            en: 'Look at the line calling a method directly on tag without checking undefined.',
          },
        },
        {
          id: 'ts_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan teknik narrowing dengan jenis nilai yang diperiksa.',
            en: 'Match each narrowing guard with the runtime check it performs.',
          },
          pairs: [
            { id: 'p1', left: 'typeof x === "string"', right: { id: "Memeriksa tipe primitif", en: "Checks primitive runtime types" } },
            { id: 'p2', left: 'x instanceof Date', right: { id: "Memeriksa turunan kelas", en: "Checks class instance inheritance" } },
            { id: 'p3', left: 'Array.isArray(x)', right: { id: "Memeriksa struktur array", en: "Checks array structure safely" } },
          ],
          conceptHint: {
            id: 'typeof untuk primitif, instanceof untuk kelas, Array.isArray untuk array.',
            en: 'typeof checks primitives, instanceof checks class instances, Array.isArray checks arrays.',
          },
          explanation: {
            id: 'Memilih guard yang tepat membuat TypeScript otomatis mengenali tipe di dalam blok if.',
            en: 'Picking the right guard lets TypeScript narrow the type automatically inside the branch.',
          },
          mistake_diagnosis: {
            id: 'typeof array mengembalikan "object", jadi gunakan Array.isArray(x) untuk array.',
            en: 'typeof an array is "object", so Array.isArray(x) is required for arrays.',
          },
        },
        {
          id: 'ts_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi akses aman ke properti bersarang profile.avatar.url.',
            en: 'Complete safe access to the nested profile.avatar.url property.',
          },
          codeBefore: 'const url = user.profile',
          codeAfter: 'avatar?.url;',
          options: ['?.', '!', '.', '??'],
          correctAnswer: '?.',
          conceptHint: {
            id: 'Gunakan optional chaining agar tidak crash jika profile undefined.',
            en: 'Use optional chaining to short-circuit safely if profile is undefined.',
          },
          explanation: {
            id: 'Operator ?. mengembalikan undefined alih-alih melempar TypeError.',
            en: 'Optional chaining ?. evaluates to undefined instead of throwing a TypeError.',
          },
          mistake_diagnosis: {
            id: 'Operator ! hanya membungkam compiler tanpa melindungi saat runtime.',
            en: 'Non-null assertion ! silences the compiler without adding runtime safety.',
          },
        },
      ],
    },
    ts_u3: {
      id: 'ts_u3_l2b',
      title: { id: 'Batasan Generic & keyof', en: 'Generic Constraints & keyof' },
      subtitle: {
        id: 'Membatasi parameter generic memakai extends dan mengakses kunci aman dengan keyof.',
        en: 'Constrain generic parameters with extends and index safely using keyof.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'ts_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun parameter generic T yang wajib memiliki properti id bertipe string.',
            en: 'Arrange the blocks for a generic parameter T constrained to have string id.',
          },
          blocks: ['function', 'getId', '<T', 'extends', '{ id: string }>', '(item: T)'],
          correctOrder: ['function', 'getId', '<T', 'extends', '{ id: string }>', '(item: T)'],
          conceptHint: {
            id: 'Batasan generic memakai kata kunci extends di dalam tanda kurung sudut <...>.',
            en: 'Generic constraints use the extends keyword inside angle brackets <...>.',
          },
          explanation: {
            id: 'T extends { id: string } menjamin setiap argumen memiliki properti item.id.',
            en: 'T extends { id: string } guarantees item.id is always available on the argument.',
          },
          mistake_diagnosis: {
            id: 'Letakkan <T extends { id: string }> tepat setelah nama fungsi getId.',
            en: 'Place <T extends { id: string }> right after the function name getId.',
          },
        },
        {
          id: 'ts_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi tipe parameter key agar hanya menerima nama properti valid milik T.',
            en: 'Complete the key parameter type so it accepts only valid property names of T.',
          },
          codeBefore: 'function pick<T, K extends ',
          codeAfter: ' T>(obj: T, key: K): T[K] {\n  return obj[key];\n}',
          options: ['keyof', 'typeof', 'in', 'as'],
          correctAnswer: 'keyof',
          conceptHint: {
            id: 'Operator tipe yang menghasilkan union seluruh nama kunci objek adalah keyof.',
            en: 'The type operator producing a union of an object keys is keyof.',
          },
          explanation: {
            id: 'K extends keyof T mencegah kesalahan ketik nama properti saat memanggil pick().',
            en: 'K extends keyof T catches invalid property name typos at compile time.',
          },
          mistake_diagnosis: {
            id: 'typeof mengambil tipe variabel runtime, sedangkan keyof mengambil daftar kunci tipe.',
            en: 'typeof inspects a value type, while keyof extracts property keys from a type.',
          },
        },
        {
          id: 'ts_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang menyebabkan error karena T tidak dibatasi memiliki .length.',
            en: 'Tap the line that fails because T is not constrained to have .length.',
          },
          codeLines: [
            'function measure<T>(value: T): number {',
            '  const count = value.length;',
            '  return count;',
            '}',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Tanpa extends { length: number }, T bisa saja number atau boolean.',
            en: 'Without extends { length: number }, T could be a number or boolean.',
          },
          explanation: {
            id: 'value.length error karena compiler tidak bisa memastikan semua T punya properti length.',
            en: 'value.length errors because the compiler cannot assume arbitrary T has length.',
          },
          mistake_diagnosis: {
            id: 'Masalah terjadi pada akses properti value.length tanpa batasan generic.',
            en: 'The error occurs where value.length is read on an unconstrained generic T.',
          },
        },
        {
          id: 'ts_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan ekspresi tipe TypeScript dengan hasilnya.',
            en: 'Match each TypeScript type expression with its result.',
          },
          pairs: [
            { id: 'p1', left: 'T[K]', right: { id: 'Indexed access type untuk nilai kunci K', en: 'Indexed access type for property K' } },
            { id: 'p2', left: 'keyof User', right: { id: 'Union semua nama properti User', en: 'Union of all property names of User' } },
            { id: 'p3', left: 'T = string', right: { id: 'Parameter generic dengan tipe default', en: 'Generic parameter with a default type' } },
          ],
          conceptHint: {
            id: 'Perhatikan tanda kurung siku untuk akses tipe, keyof untuk kunci, dan = untuk default.',
            en: 'Brackets perform indexed type lookup, keyof gets keys, and = defines a default.',
          },
          explanation: {
            id: 'Kombinasi keyof, T[K], dan generic default membuat fungsi utilitas super fleksibel.',
            en: 'Combining keyof, T[K], and default generics yields strongly typed helper APIs.',
          },
          mistake_diagnosis: {
            id: 'T[K] mengambil tipe nilai pada properti K, bukan daftar kunci.',
            en: 'T[K] resolves the property value type at key K, not the key union itself.',
          },
        },
        {
          id: 'ts_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Isi tipe pengembalian fungsi generic identity agar mempertahankan tipe masukan.',
            en: 'Fill in the return type of generic identity to preserve the input type.',
          },
          codeBefore: 'function identity<T>(arg: T): ',
          codeAfter: ' {\n  return arg;\n}',
          options: ['T', 'any', 'object', 'void'],
          correctAnswer: 'T',
          conceptHint: {
            id: 'Gunakan parameter tipe yang sama dengan argumen masukan.',
            en: 'Reuse the same type parameter declared on the function.',
          },
          explanation: {
            id: 'Mengembalikan T menjaga tipe spesifik argumen tanpa kehilangan informasi tipe.',
            en: 'Returning T preserves the exact caller type rather than widening to any.',
          },
          mistake_diagnosis: {
            id: 'any menghilangkan pemeriksaan tipe; kembalikan T agar tipe tetap akurat.',
            en: 'any discards type safety; return T to retain full type inference.',
          },
        },
      ],
    },
    ts_u4: {
      id: 'ts_u4_l2b',
      title: { id: 'Abstract Class & Implements', en: 'Abstract Classes & Implements' },
      subtitle: {
        id: 'Membuat kelas dasar abstrak dan menerapkan kontrak interface dengan implements.',
        en: 'Define abstract base classes and enforce interface contracts with implements.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'ts_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun deklarasi kelas FileLogger yang menerapkan interface Logger.',
            en: 'Arrange the blocks so FileLogger implements the Logger interface.',
          },
          blocks: ['class', 'FileLogger', 'implements', 'Logger', '{', '}'],
          correctOrder: ['class', 'FileLogger', 'implements', 'Logger', '{', '}'],
          conceptHint: {
            id: 'Kelas memakai kata kunci implements untuk mematuhi kontrak interface.',
            en: 'A class uses implements to adhere to an interface contract.',
          },
          explanation: {
            id: 'implements memaksa kelas menyediakan seluruh metode dan properti yang diminta interface.',
            en: 'implements verifies that the class fulfills every member declared on the interface.',
          },
          mistake_diagnosis: {
            id: 'Gunakan class FileLogger implements Logger, bukan extends untuk interface.',
            en: 'Use class FileLogger implements Logger rather than extends for an interface.',
          },
        },
        {
          id: 'ts_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih kata kunci agar kelas Shape tidak bisa diinstansiasi langsung dengan new.',
            en: 'Choose the keyword preventing Shape from being instantiated directly with new.',
          },
          codeBefore: '',
          codeAfter: ' class Shape {\n  abstract area(): number;\n}',
          options: ['abstract', 'readonly', 'static', 'private'],
          correctAnswer: 'abstract',
          conceptHint: {
            id: 'Kelas dasar yang memiliki metode abstrak wajib memakai kata kunci yang sama.',
            en: 'A base class declaring abstract methods must carry the same modifier.',
          },
          explanation: {
            id: 'abstract class hanya boleh diwarisi oleh subclass yang mengimplementasikan metode abstraknya.',
            en: 'An abstract class can only be subclassed by concrete classes implementing its methods.',
          },
          mistake_diagnosis: {
            id: 'Modifier static atau private tidak berlaku di depan deklarasi class.',
            en: 'static and private cannot be placed before a top-level class declaration.',
          },
        },
        {
          id: 'ts_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang error karena mencoba membuat instance langsung dari abstract class.',
            en: 'Tap the line that errors by instantiating an abstract class directly.',
          },
          codeLines: [
            'abstract class Vehicle { abstract speed(): number; }',
            'class Bike extends Vehicle { speed() { return 25; } }',
            'const v = new Vehicle();',
            'const b = new Bike();',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Hanya kelas konkret Bike yang boleh dipanggil dengan operator new.',
            en: 'Only the concrete subclass Bike can be instantiated with new.',
          },
          explanation: {
            id: 'new Vehicle() ditolak TypeScript karena Vehicle bersifat abstract.',
            en: 'new Vehicle() is rejected by TypeScript because Vehicle is abstract.',
          },
          mistake_diagnosis: {
            id: 'new Bike() valid karena Bike mengimplementasikan speed(); periksa baris new Vehicle().',
            en: 'new Bike() is valid because Bike implements speed(); check new Vehicle().',
          },
        },
        {
          id: 'ts_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan modifier kelas TypeScript dengan lingkup aksesnya.',
            en: 'Match each TypeScript class modifier with its visibility scope.',
          },
          pairs: [
            { id: 'p1', left: 'private', right: { id: "Hanya dapat diakses di dalam kelas sendiri", en: "Accessible only inside the declaring class" } },
            { id: 'p2', left: 'protected', right: { id: "Dapat diakses kelas sendiri dan subclass", en: "Accessible inside the class and subclasses" } },
            { id: 'p3', left: 'override', right: { id: "Memastikan metode menimpa milik induk", en: "Verifies method overrides a base member" } },
          ],
          conceptHint: {
            id: 'protected lebih terbuka dari private bagi turunan, sementara override menjaga kesesuaian nama metode.',
            en: 'protected allows subclass access, while override checks parent method existence.',
          },
          explanation: {
            id: 'private, protected, dan override membantu menjaga enkapsulasi OOP tetap aman.',
            en: 'private, protected, and override keep OOP hierarchies clean and refactor-safe.',
          },
          mistake_diagnosis: {
            id: 'private tidak bisa diakses subclass; untuk subclass gunakan protected.',
            en: 'private blocks subclasses; use protected when subclasses need access.',
          },
        },
        {
          id: 'ts_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi parameter property shorthand di constructor agar langsung membuat field readonly.',
            en: 'Complete the constructor parameter property shorthand to declare a readonly field.',
          },
          codeBefore: 'class Account {\n  constructor(public ',
          codeAfter: ' id: string) {}\n}',
          options: ['readonly', 'const', 'static', 'final'],
          correctAnswer: 'readonly',
          conceptHint: {
            id: 'TypeScript memakai modifier readonly, bukan const atau final, pada properti kelas.',
            en: 'TypeScript uses readonly, not const or final, on class fields.',
          },
          explanation: {
            id: 'public readonly id: string otomatis membuat dan mengisi properti id yang tidak dapat diubah.',
            en: 'public readonly id: string declares and assigns an immutable field in one line.',
          },
          mistake_diagnosis: {
            id: 'final adalah kata kunci Java, dan const tidak valid untuk field kelas.',
            en: 'final is Java syntax, and const cannot modify class properties.',
          },
        },
      ],
    },
    ts_u5: {
      id: 'ts_u5_l2b',
      title: { id: 'Utility Types Esensial', en: 'Essential Utility Types' },
      subtitle: {
        id: 'Mengubah bentuk tipe yang ada dengan Partial, Pick, Omit, dan Record.',
        en: 'Transform existing types with Partial, Pick, Omit, and Record.',
      },
      xpReward: 40,
      gemReward: 15,
      questions: [
        {
          id: 'ts_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun tipe UserPatch yang membuat semua properti User menjadi opsional.',
            en: 'Arrange the blocks to define UserPatch with all User properties optional.',
          },
          blocks: ['type', 'UserPatch', '=', 'Partial', '<User>'],
          correctOrder: ['type', 'UserPatch', '=', 'Partial', '<User>'],
          conceptHint: {
            id: 'Utility type bawaan untuk menjadikan seluruh properti opsional adalah Partial<T>.',
            en: 'The built-in utility type that makes every property optional is Partial<T>.',
          },
          explanation: {
            id: 'Partial<User> cocok untuk payload update yang hanya mengubah sebagian properti.',
            en: 'Partial<User> is ideal for patch updates where only a subset of fields change.',
          },
          mistake_diagnosis: {
            id: 'Bungkus User di dalam Partial<User> setelah tanda =.',
            en: 'Wrap User inside Partial<User> right after =.',
          },
        },
        {
          id: 'ts_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih utility type untuk membuang properti "password" dari tipe Account.',
            en: 'Choose the utility type that removes the "password" property from Account.',
          },
          codeBefore: 'type PublicAccount = ',
          codeAfter: '<Account, "password">;',
          options: ['Omit', 'Pick', 'Exclude', 'Partial'],
          correctAnswer: 'Omit',
          conceptHint: {
            id: 'Omit menghilangkan kunci dari objek, sedangkan Pick hanya memilih kunci tertentu.',
            en: 'Omit removes keys from an object type, whereas Pick selects specific keys.',
          },
          explanation: {
            id: 'Omit<Account, "password"> menyalin semua properti Account kecuali password.',
            en: 'Omit<Account, "password"> constructs a type with all Account fields except password.',
          },
          mistake_diagnosis: {
            id: 'Exclude bekerja pada union type, bukan menghapus properti dari objek.',
            en: 'Exclude filters union members rather than removing object properties.',
          },
        },
        {
          id: 'ts_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang melanggar kontrak Record<string, number>.',
            en: 'Tap the line that violates the Record<string, number> type contract.',
          },
          codeLines: [
            'const scores: Record<string, number> = {',
            '  alice: 95,',
            '  bob: "88",',
            '};',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Parameter kedua Record adalah tipe nilai, yaitu number.',
            en: 'The second parameter of Record specifies the value type, which is number.',
          },
          explanation: {
            id: '"88" bertipe string, padahal Record<string, number> mewajibkan nilai number.',
            en: '"88" is a string, but Record<string, number> requires numeric values.',
          },
          mistake_diagnosis: {
            id: 'Periksa baris bob: "88" yang memakai tanda kutip sehingga menjadi string.',
            en: 'Look at bob: "88", where quotes turn the score into a string.',
          },
        },
        {
          id: 'ts_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan utility type dengan transformasi yang dilakukannya.',
            en: 'Match each utility type with the transformation it performs.',
          },
          pairs: [
            { id: 'p1', left: 'Pick<T, "id">', right: { id: "Hanya mengambil properti id", en: "Selects only the id property" } },
            { id: 'p2', left: 'Required<T>', right: { id: "Menjadikan semua properti wajib", en: "Makes every optional property required" } },
            { id: 'p3', left: 'Readonly<T>', right: { id: "Mencegah modifikasi semua properti", en: "Prevents mutating any property" } },
          ],
          conceptHint: {
            id: 'Pick memilih properti, Required menghapus tanda ?, Readonly mengunci nilai.',
            en: 'Pick selects fields, Required removes optionality, Readonly freezes fields.',
          },
          explanation: {
            id: 'Utility type menghindari duplikasi definisi interface secara manual.',
            en: 'Utility types eliminate manual duplication of interface declarations.',
          },
          mistake_diagnosis: {
            id: 'Required menjadikan opsional menjadi wajib; Readonly mencegah penulisan ulang.',
            en: 'Required makes optional fields mandatory; Readonly prevents reassignment.',
          },
        },
        {
          id: 'ts_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih utility type untuk mengekstrak tipe hasil fungsi createUser.',
            en: 'Choose the utility type that extracts the return type of createUser.',
          },
          codeBefore: 'type Created = ',
          codeAfter: '<typeof createUser>;',
          options: ['ReturnType', 'Parameters', 'Awaited', 'NonNullable'],
          correctAnswer: 'ReturnType',
          conceptHint: {
            id: 'ReturnType<F> membaca tipe kembalian dari tipe fungsi F.',
            en: 'ReturnType<F> inspects the return type of a function type F.',
          },
          explanation: {
            id: 'ReturnType<typeof createUser> otomatis selalu sinkron jika implementasi fungsi berubah.',
            en: 'ReturnType<typeof createUser> stays synchronized whenever the function return changes.',
          },
          mistake_diagnosis: {
            id: 'Parameters mengekstrak tuple argumen, bukan tipe nilai yang dikembalikan.',
            en: 'Parameters extracts the argument tuple rather than the return type.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'ts_u6',
      title: { id: 'Template Literal, Satisfies & Modul', en: 'Template Literals, Satisfies & Modules' },
      description: {
        id: 'Menyusun tipe string dinamis, validasi satisfies, dan impor tipe murni tanpa beban runtime.',
        en: 'Build dynamic string types, validate with satisfies, and use zero-cost type imports.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 6: Tipe Lanjutan & Modul', en: 'Unit 6 Cheat Sheet: Advanced Types & Modules' },
        rules: [
          {
            title: { id: 'Template Literal Types', en: 'Template Literal Types' },
            syntax: 'type EventName = `on${Capitalize<"click" | "hover">}`;\n// "onClick" | "onHover"',
            description: {
              id: 'Menggabungkan string union untuk menghasilkan pola nama event atau rute yang tervalidasi.',
              en: 'Combine string unions to generate validated event names or route patterns.',
            },
          },
          {
            title: { id: 'Operator satisfies', en: 'The satisfies Operator' },
            syntax: 'const palette = {\n  primary: "#2563EB",\n  error: [220, 38, 38],\n} satisfies Record<string, string | number[]>;',
            description: {
              id: 'Memvalidasi kecocokan bentuk tipe tanpa memperlebar inferensi properti spesifik.',
              en: 'Validates type conformance while keeping narrow per-property inference intact.',
            },
          },
          {
            title: { id: 'import type', en: 'import type' },
            syntax: 'import type { User } from "./models";',
            description: {
              id: 'Memastikan impor dihapus sepenuhnya saat transpilasi ke JavaScript.',
              en: 'Guarantees the import is erased completely when compiled to JavaScript.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'type EventName = `on${Capitalize<"click" | "hover">}`;\n// "onClick" | "onHover"',
      },
      lessons: [
        {
          id: 'ts_u6_l1',
          title: { id: 'Template Literal Types', en: 'Template Literal Types' },
          subtitle: {
            id: 'Membentuk pola string ketat menggunakan backtick pada level tipe.',
            en: 'Compose strict string patterns using backticks at the type level.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe Route yang selalu diawali garis miring "/".',
                en: 'Arrange the blocks to define type Route that always starts with "/".',
              },
              blocks: ['type', 'Route', '=', '`/${string}`'],
              correctOrder: ['type', 'Route', '=', '`/${string}`'],
              conceptHint: {
                id: 'Template literal type memakai backtick dan interpolasi ${string}.',
                en: 'Template literal types use backticks with ${string} interpolation.',
              },
              explanation: {
                id: '`/${string}` menolak string seperti "home" dan hanya menerima "/home".',
                en: '`/${string}` rejects "home" and requires a leading slash like "/home".',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah type Route = `/${string}`.',
                en: 'The correct order is type Route = `/${string}`.',
              },
            },
            {
              id: 'ts_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih helper bawaan untuk mengubah "save" menjadi "Save" pada level tipe.',
                en: 'Choose the built-in helper that turns "save" into "Save" at the type level.',
              },
              codeBefore: 'type Handler = `on${',
              codeAfter: '<"save" | "load">}`;',
              options: ['Capitalize', 'Uppercase', 'Lowercase', 'Uncapitalize'],
              correctAnswer: 'Capitalize',
              conceptHint: {
                id: 'Capitalize hanya membesarkan huruf pertama, bukan seluruh kata.',
                en: 'Capitalize uppercases only the first character, not the entire string.',
              },
              explanation: {
                id: 'Capitalize<"save" | "load"> menghasilkan "onSave" | "onLoad".',
                en: 'Capitalize<"save" | "load"> evaluates to "onSave" | "onLoad".',
              },
              mistake_diagnosis: {
                id: 'Uppercase akan menghasilkan "onSAVE", bukan "onSave".',
                en: 'Uppercase produces "onSAVE" instead of "onSave".',
              },
            },
            {
              id: 'ts_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar tipe HexColor (`#${string}`).',
                en: 'Tap the line that violates the HexColor (`#${string}`) type.',
              },
              codeLines: [
                'type HexColor = `#${string}`;',
                'const accent: HexColor = "#2563EB";',
                'const danger: HexColor = "DC2626";',
                'const subtle: HexColor = "#94A3B8";',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Setiap nilai HexColor harus diawali karakter #.',
                en: 'Every HexColor literal must begin with the # prefix.',
              },
              explanation: {
                id: '"DC2626" tidak diawali tanda #, sehingga gagal cocok dengan `#${string}`.',
                en: '"DC2626" omits the leading #, failing to match `#${string}`.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris danger yang tidak memiliki awalan #.',
                en: 'Check the danger line which is missing the leading #.',
              },
            },
            {
              id: 'ts_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan helper manipulasi string tipe dengan hasilnya pada "bitLoop".',
                en: 'Match each intrinsic string type helper with its output on "bitLoop".',
              },
              pairs: [
                { id: 'p1', left: 'Uppercase<"bitLoop">', right: { id: "\"BITLOOP\"", en: "\"BITLOOP\"" } },
                { id: 'p2', left: 'Lowercase<"bitLoop">', right: { id: "\"bitloop\"", en: "\"bitloop\"" } },
                { id: 'p3', left: 'Capitalize<"bitLoop">', right: { id: "\"BitLoop\"", en: "\"BitLoop\"" } },
              ],
              conceptHint: {
                id: 'Cocokkan huruf kapital seluruhnya, kecil seluruhnya, dan hanya huruf pertama.',
                en: 'Match all-caps, all-lowercase, and first-letter-capitalized forms.',
              },
              explanation: {
                id: 'Intrinsic string types sangat berguna untuk mengetikkan nama aksi dan properti API.',
                en: 'Intrinsic string types help strongly type action names and generated API keys.',
              },
              mistake_diagnosis: {
                id: 'Capitalize hanya mengubah huruf pertama; Uppercase mengubah seluruh huruf.',
                en: 'Capitalize alters only the first character; Uppercase transforms every letter.',
              },
            },
            {
              id: 'ts_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe ukuran CSS yang menerima angka diikuti satuan px atau rem.',
                en: 'Complete the CSS size type accepting a number followed by px or rem.',
              },
              codeBefore: 'type CssSize = `${',
              codeAfter: '}${"px" | "rem"}`;',
              options: ['number', 'int', 'float', 'digit'],
              correctAnswer: 'number',
              conceptHint: {
                id: 'TypeScript hanya memiliki satu tipe angka primitif: number.',
                en: 'TypeScript has a single primitive numeric type: number.',
              },
              explanation: {
                id: '`${number}${"px" | "rem"}` menerima "16px" atau "1.5rem" dan menolak "16em".',
                en: '`${number}${"px" | "rem"}` accepts "16px" or "1.5rem" and rejects "16em".',
              },
              mistake_diagnosis: {
                id: 'int dan float bukan tipe bawaan TypeScript; gunakan number.',
                en: 'int and float are not built-in TypeScript types; use number.',
              },
            },
          ],
        },
        {
          id: 'ts_u6_l2',
          title: { id: 'Operator satisfies & Impor Tipe', en: 'satisfies Operator & Type Imports' },
          subtitle: {
            id: 'Memvalidasi struktur konfigurasi dengan satisfies dan memisahkan import type.',
            en: 'Validate config objects with satisfies and isolate type-only imports.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pernyataan impor khusus tipe untuk Course dari "./types".',
                en: 'Arrange the blocks for a type-only import of Course from "./types".',
              },
              blocks: ['import', 'type', '{ Course }', 'from', '"./types"'],
              correctOrder: ['import', 'type', '{ Course }', 'from', '"./types"'],
              conceptHint: {
                id: 'Kata kunci type diletakkan tepat setelah import.',
                en: 'Place the type keyword immediately after import.',
              },
              explanation: {
                id: 'import type mencegah bundler menyertakan impor yang tidak dipakai saat runtime.',
                en: 'import type ensures bundlers strip the import completely at runtime.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah import type { Course } from "./types".',
                en: 'The valid syntax is import type { Course } from "./types".',
              },
            },
            {
              id: 'ts_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator yang mengecek bentuk objek tanpa menghilangkan tipe spesifik tiap kunci.',
                en: 'Choose the operator that validates object shape while preserving narrow key types.',
              },
              codeBefore: 'const theme = { bg: "#0F172A", radius: 12 } ',
              codeAfter: ' Record<string, string | number>;',
              options: ['satisfies', 'as', 'extends', 'implements'],
              correctAnswer: 'satisfies',
              conceptHint: {
                id: 'Berbeda dengan as, operator ini tidak memaksa casting yang menghilangkan inferensi.',
                en: 'Unlike as, this operator checks conformance without widening inferred property types.',
              },
              explanation: {
                id: 'Dengan satisfies, theme.bg tetap dikenali sebagai string sehingga .toLowerCase() langsung valid.',
                en: 'With satisfies, theme.bg stays typed as string so .toLowerCase() works immediately.',
              },
              mistake_diagnosis: {
                id: 'Operator as akan melebar atau melewati pengecekan aman; gunakan satisfies.',
                en: 'Using as forces an assertion and widens or bypasses checks; use satisfies.',
              },
            },
            {
              id: 'ts_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mencoba memakai hasil import type sebagai nilai runtime.',
                en: 'Tap the line that illegally uses a type-only import as a runtime value.',
              },
              codeLines: [
                'import type { UserService } from "./service";',
                'const svc: UserService = createDefault();',
                'const copy = new UserService();',
                'export { svc };',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Simbol dari import type hilang saat runtime sehingga tidak bisa dipakai dengan new.',
                en: 'Symbols from import type are erased at runtime and cannot be instantiated with new.',
              },
              explanation: {
                id: 'new UserService() gagal karena UserService diimpor hanya sebagai tipe.',
                en: 'new UserService() fails because UserService was imported with import type.',
              },
              mistake_diagnosis: {
                id: 'Anotasi `: UserService` sah; yang salah adalah pemanggilan runtime `new UserService()`.',
                en: 'Type annotation `: UserService` is valid; runtime `new UserService()` is not.',
              },
            },
            {
              id: 'ts_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan opsi tsconfig.json dengan perlindungan yang diberikannya.',
                en: 'Match each tsconfig.json compiler option with the safety it enforces.',
              },
              pairs: [
                { id: 'p1', left: 'strictNullChecks', right: { id: "Mewajibkan cek null dan undefined", en: "Enforces null and undefined checks" } },
                { id: 'p2', left: 'noUncheckedIndexedAccess', right: { id: "Menandai hasil indeks array bisa undefined", en: "Marks indexed array reads as possibly undefined" } },
                { id: 'p3', left: 'verbatimModuleSyntax', right: { id: "Mewajibkan import type untuk tipe murni", en: "Requires import type for type-only imports" } },
              ],
              conceptHint: {
                id: 'Perhatikan kata kunci Null, IndexedAccess, dan ModuleSyntax pada tiap nama opsi.',
                en: 'Match Null, IndexedAccess, and ModuleSyntax to their matching behavior.',
              },
              explanation: {
                id: 'Mengaktifkan flag ketat di tsconfig menangkap bug null dan indeks sebelum kode dijalankan.',
                en: 'Strict tsconfig flags catch null and out-of-bounds bugs before code ever runs.',
              },
              mistake_diagnosis: {
                id: 'noUncheckedIndexedAccess menambahkan undefined pada arr[i], bukan pada semua variabel.',
                en: 'noUncheckedIndexedAccess specifically adds undefined to indexed lookups like arr[i].',
              },
            },
            {
              id: 'ts_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi modul agar tidak error saat mengekspor tipe murni.',
                en: 'Complete the re-export syntax for exporting a type only.',
              },
              codeBefore: 'export ',
              codeAfter: ' { Lesson, Unit } from "./types";',
              options: ['type', 'interface', 'declare', 'readonly'],
              correctAnswer: 'type',
              conceptHint: {
                id: 'Pasangan dari import type untuk ekspor ulang adalah export type.',
                en: 'The counterpart to import type for re-exporting is export type.',
              },
              explanation: {
                id: 'export type memberi tahu bundler bahwa simbol tersebut hanya dipakai saat pengecekan tipe.',
                en: 'export type informs bundlers that these symbols exist only for type checking.',
              },
              mistake_diagnosis: {
                id: 'Gunakan kata kunci type langsung setelah export.',
                en: 'Use the type keyword directly after export.',
              },
            },
          ],
        },
        {
          id: 'ts_u6_l3',
          title: { id: 'Discriminated Union & Exhaustive Check', en: 'Discriminated Unions & Exhaustive Checks' },
          subtitle: {
            id: 'Memodelkan state UI yang mustahil invalid dan memeriksa semua cabang dengan never.',
            en: 'Model impossible states out of UI types and verify all branches with never.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun cabang default yang memverifikasi semua kasus union telah ditangani.',
                en: 'Arrange the blocks for a default branch verifying exhaustive handling.',
              },
              blocks: ['default:', 'const', 'check:', 'never', '=', 'state'],
              correctOrder: ['default:', 'const', 'check:', 'never', '=', 'state'],
              conceptHint: {
                id: 'Menetapkan state ke variabel bertipe never di cabang default mendeteksi kasus terlewat.',
                en: 'Assigning state to a never variable in default catches unhandled union cases.',
              },
              explanation: {
                id: 'Jika ada varian baru yang lupa ditangani, TypeScript langsung melaporkan error pada baris never.',
                en: 'If a new union variant is missed, TypeScript reports an error on the never assignment.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah default: const check: never = state.',
                en: 'The correct order is default: const check: never = state.',
              },
            },
            {
              id: 'ts_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Isi nama properti pembeda (discriminant) yang umum pada state jaringan.',
                en: 'Fill in the discriminant literal value for the success branch.',
              },
              codeBefore: 'type Result<T> =\n  | { status: "ok"; data: T }\n  | { status: ',
              codeAfter: '; message: string };',
              options: ['"error"', 'boolean', 'string', 'any'],
              correctAnswer: '"error"',
              conceptHint: {
                id: 'Properti discriminant harus berupa tipe literal yang unik dan tidak saling tumpang tindih.',
                en: 'A discriminant property must be a distinct literal type on each branch.',
              },
              explanation: {
                id: 'Literal "ok" dan "error" memungkinkan switch (res.status) mempersempit data atau message otomatis.',
                en: 'Distinct literals "ok" and "error" let switch (res.status) narrow data and message cleanly.',
              },
              mistake_diagnosis: {
                id: 'Memakai string umum merusak narrowing karena "ok" juga termasuk string.',
                en: 'Using wide string breaks narrowing because "ok" is also assignable to string.',
              },
            },
            {
              id: 'ts_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengakses properti data pada cabang status "loading".',
                en: 'Tap the line accessing data inside the "loading" branch where it does not exist.',
              },
              codeLines: [
                'type LoadState = { status: "loading" } | { status: "ready"; data: string };',
                'function render(s: LoadState): string {',
                '  if (s.status === "loading") return s.data;',
                '  return s.data;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Varian status "loading" tidak memiliki field data.',
                en: 'The "loading" variant has no data property.',
              },
              explanation: {
                id: 'Setelah if (s.status === "loading"), TypeScript tahu s.data tidak ada di cabang tersebut.',
                en: 'Inside the "loading" check, TypeScript narrows s to { status: "loading" } which lacks data.',
              },
              mistake_diagnosis: {
                id: 'Baris return s.data di bawah aman karena "loading" sudah return lebih dulu.',
                en: 'The bottom return s.data is safe after returning early; the bug is inside the loading if.',
              },
            },
            {
              id: 'ts_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan pola desain tipe dengan manfaat utamanya.',
                en: 'Match each type modeling pattern with its primary advantage.',
              },
              pairs: [
                { id: 'p1', left: 'Discriminated Union', right: { id: "Menghilangkan kombinasi state mustahil", en: "Eliminates impossible state combinations" } },
                { id: 'p2', left: 'Exhaustive never', right: { id: "Error kompilasi bila varian baru lupa ditangani", en: "Compile error if a new variant is unhandled" } },
                { id: 'p3', left: 'Branded Type', right: { id: "Membedakan UserId dan OrderId sesama string", en: "Distinguishes UserId and OrderId strings" } },
              ],
              conceptHint: {
                id: 'Discriminated union memodelkan state, never menguji kelengkapan, Branded membedakan ID.',
                en: 'Discriminated unions model states, never verifies exhaustiveness, brands distinguish IDs.',
              },
              explanation: {
                id: 'Ketiga pola ini merupakan standar arsitektur aplikasi TypeScript skala produksi.',
                en: 'These three patterns are staples of production TypeScript domain modeling.',
              },
              mistake_diagnosis: {
                id: 'Branded type khusus untuk mencegah tertukarnya dua ID yang sama-sama bertipe string.',
                en: 'Branded types specifically stop mixing up two domain IDs that share string.',
              },
            },
            {
              id: 'ts_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih utility type untuk mengekstrak hanya cabang { status: "ok" } dari Result.',
                en: 'Choose the utility type that extracts only the { status: "ok" } member from Result.',
              },
              codeBefore: 'type OkResult = ',
              codeAfter: '<Result<number>, { status: "ok" }>;',
              options: ['Extract', 'Pick', 'Exclude', 'Omit'],
              correctAnswer: 'Extract',
              conceptHint: {
                id: 'Extract memilih anggota union yang cocok dengan kondisi tipe kedua.',
                en: 'Extract keeps union members assignable to the second type argument.',
              },
              explanation: {
                id: 'Extract<Union, Filter> menyaring anggota discriminated union dengan sangat rapi.',
                en: 'Extract<Union, Filter> isolates matching branches from a discriminated union.',
              },
              mistake_diagnosis: {
                id: 'Pick mengambil properti objek, sedangkan Extract menyaring anggota union.',
                en: 'Pick selects object properties, whereas Extract filters union members.',
              },
            },
          ],
        },
        {
          id: 'ts_u6_l4',
          title: { id: 'Ujian Unit 6: Tipe Lanjutan & Modul', en: 'Unit 6 Checkpoint: Advanced Types & Modules' },
          subtitle: {
            id: 'Uji penguasaan template literal, satisfies, import type, dan exhaustive check.',
            en: 'Test your mastery of template literals, satisfies, type imports, and exhaustive checks.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe ApiPath yang menggabungkan "/api/" dengan string apa saja.',
                en: 'Arrange the blocks for type ApiPath combining "/api/" with any string.',
              },
              blocks: ['type', 'ApiPath', '=', '`/api/${string}`'],
              correctOrder: ['type', 'ApiPath', '=', '`/api/${string}`'],
              conceptHint: {
                id: 'Gunakan backtick untuk menyusun template literal type.',
                en: 'Use backticks to author a template literal type.',
              },
              explanation: {
                id: '`/api/${string}` memastikan semua jalur API memakai prefiks yang konsisten.',
                en: '`/api/${string}` ensures every API path begins with a consistent prefix.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah type ApiPath = `/api/${string}`.',
                en: 'The exact order is type ApiPath = `/api/${string}`.',
              },
            },
            {
              id: 'ts_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Validasi objek endpoints dengan satisfies tanpa melebarkan tipe literal tiap URL.',
                en: 'Validate endpoints with satisfies without widening literal URL types.',
              },
              codeBefore: 'const endpoints = { users: "/api/users" } ',
              codeAfter: ' Record<string, `/api/${string}`>;',
              options: ['satisfies', 'as', 'is', 'in'],
              correctAnswer: 'satisfies',
              conceptHint: {
                id: 'Operator validasi tipe yang menjaga inferensi sempit adalah satisfies.',
                en: 'The validation operator preserving narrow inference is satisfies.',
              },
              explanation: {
                id: 'satisfies mengecek prefiks "/api/" sekaligus mempertahankan tipe endpoints.users.',
                en: 'satisfies checks the "/api/" prefix while keeping endpoints.users narrowly typed.',
              },
              mistake_diagnosis: {
                id: 'Operator as akan memaksa tipe menjadi Record umum dan menghapus nama kunci spesifik.',
                en: 'Using as widens the value to a generic Record and loses specific key checking.',
              },
            },
            {
              id: 'ts_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang gagal pada exhaustive check karena kasus "paused" belum ditangani.',
                en: 'Find the line that fails exhaustiveness because "paused" was not handled.',
              },
              codeLines: [
                'type Mode = "idle" | "run" | "paused";',
                'function label(m: Mode): string {',
                '  if (m === "idle") return "Idle";',
                '  if (m === "run") return "Running";',
                '  const exhaustive: never = m;',
                '  return exhaustive;',
                '}',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Nilai m yang tersisa masih mungkin "paused", bukan never.',
                en: 'The remaining type of m is still "paused", not never.',
              },
              explanation: {
                id: 'Baris `const exhaustive: never = m` sengaja menangkap bug kasus "paused" yang terlewat.',
                en: '`const exhaustive: never = m` catches the forgotten "paused" branch at compile time.',
              },
              mistake_diagnosis: {
                id: 'Error muncul tepat saat menetapkan m (yang bertipe "paused") ke tipe never.',
                en: 'The compiler error triggers on assigning m (typed "paused") to never.',
              },
            },
            {
              id: 'ts_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur TypeScript dengan masalah yang diselesaikannya.',
                en: 'Match each TypeScript feature with the problem it solves.',
              },
              pairs: [
                { id: 'p1', left: 'import type', right: { id: "Menghapus impor tipe dari bundle JS", en: "Erases type imports from the JS bundle" } },
                { id: 'p2', left: 'satisfies', right: { id: "Validasi kontrak tanpa melebar tipe", en: "Validates shape without widening literal types" } },
                { id: 'p3', left: 'Extract<U, F>', right: { id: "Memilih cabang tertentu dari union", en: "Extracts matching branches from a union" } },
              ],
              conceptHint: {
                id: 'Hubungkan bundle JS dengan import type, validasi sempit dengan satisfies.',
                en: 'Connect bundle erasure to import type and narrow validation to satisfies.',
              },
              explanation: {
                id: 'Fitur-fitur modern ini menjaga kode tetap ringkas, aman, dan bebas overhead runtime.',
                en: 'These modern features keep codebases type-safe with zero runtime overhead.',
              },
              mistake_diagnosis: {
                id: 'Extract menyaring union type, bukan menghapus impor modul.',
                en: 'Extract filters union members rather than stripping module imports.',
              },
            },
            {
              id: 'ts_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe agar mengekstrak nama kunci objek menjadi nama getter "getId" | "getName".',
                en: 'Complete the mapped key clause to turn keys into "getId" | "getName".',
              },
              codeBefore: 'type Getters<T> = {\n  [K in keyof T ',
              codeAfter: ' `get${Capitalize<string & K>}`]: () => T[K];\n};',
              options: ['as', 'in', 'extends', 'of'],
              correctAnswer: 'as',
              conceptHint: {
                id: 'Key remapping pada mapped type menggunakan kata kunci as.',
                en: 'Key remapping inside a mapped type uses the as keyword.',
              },
              explanation: {
                id: '[K in keyof T as ...] memungkinkan perubahan nama kunci secara otomatis pada mapped type.',
                en: '[K in keyof T as ...] lets mapped types rename keys dynamically.',
              },
              mistake_diagnosis: {
                id: 'Kata kunci as dipakai untuk key remapping setelah keyof T.',
                en: 'Use the as keyword for key remapping after keyof T.',
              },
            },
            {
              id: 'ts_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun utility type untuk menyingkirkan null dan undefined dari tipe Maybe.',
                en: 'Arrange the blocks to strip null and undefined from Maybe.',
              },
              blocks: ['type', 'Clean', '=', 'NonNullable', '<Maybe>'],
              correctOrder: ['type', 'Clean', '=', 'NonNullable', '<Maybe>'],
              conceptHint: {
                id: 'Utility bawaan TypeScript untuk membuang null dan undefined adalah NonNullable<T>.',
                en: 'The built-in utility stripping null and undefined is NonNullable<T>.',
              },
              explanation: {
                id: 'NonNullable<string | null | undefined> menyederhanakan tipe menjadi string.',
                en: 'NonNullable<string | null | undefined> simplifies cleanly to string.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah type Clean = NonNullable<Maybe>.',
                en: 'The correct order is type Clean = NonNullable<Maybe>.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u7',
      title: { id: 'Conditional Types, Infer & Ujian Final', en: 'Conditional Types, Infer & Final Boss' },
      description: {
        id: 'Menguasai conditional types, kata kunci infer, arsitektur API ketat, dan Ujian Final TypeScript.',
        en: 'Master conditional types, the infer keyword, strict API architecture, and the TypeScript Final Boss.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 7: Arsitektur Tipe Master', en: 'Unit 7 Cheat Sheet: Master Type Architecture' },
        rules: [
          {
            title: { id: 'Conditional Types', en: 'Conditional Types' },
            syntax: 'type IsArray<T> = T extends readonly unknown[] ? true : false;',
            description: {
              id: 'Memilih tipe hasil secara dinamis berdasarkan relasi extends.',
              en: 'Select an output type conditionally using an extends check.',
            },
          },
          {
            title: { id: 'Kata Kunci infer', en: 'The infer Keyword' },
            syntax: 'type Unwrap<T> = T extends Promise<infer U> ? U : T;',
            description: {
              id: 'Menangkap tipe di dalam struktur generic seperti Promise, Array, atau fungsi.',
              en: 'Capture an inner type from a Promise, Array, or function signature.',
            },
          },
          {
            title: { id: 'DeepReadonly Rekursif', en: 'Recursive DeepReadonly' },
            syntax: 'type DeepReadonly<T> = {\n  readonly [K in keyof T]: DeepReadonly<T[K]>;\n};',
            description: {
              id: 'Menerapkan readonly secara rekursif hingga seluruh objek bersarang.',
              en: 'Recursively marks nested object trees immutable.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'type IsArray<T> = T extends readonly unknown[] ? true : false;',
      },
      lessons: [
        {
          id: 'ts_u7_l1',
          title: { id: 'Conditional Types & infer', en: 'Conditional Types & infer' },
          subtitle: {
            id: 'Menulis percabangan tipe dan mengekstrak tipe bagian dalam dengan infer.',
            en: 'Write type-level conditionals and extract inner types with infer.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'ts_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun conditional type untuk mengekstrak tipe elemen array memakai infer.',
                en: 'Arrange the blocks to extract an array element type using infer.',
              },
              blocks: ['type', 'Elem<T>', '=', 'T extends (infer U)[]', '?', 'U', ':', 'T'],
              correctOrder: ['type', 'Elem<T>', '=', 'T extends (infer U)[]', '?', 'U', ':', 'T'],
              conceptHint: {
                id: 'Bentuk conditional type mirip ternary: Kondisi ? CabangBenar : CabangSalah.',
                en: 'Conditional types mirror ternary syntax: Check ? TrueBranch : FalseBranch.',
              },
              explanation: {
                id: 'Elem<string[]> mengevaluasi menjadi string, sedangkan Elem<number> tetap number.',
                en: 'Elem<string[]> resolves to string, while Elem<number> stays number.',
              },
              mistake_diagnosis: {
                id: 'Letakkan `T extends (infer U)[]` sebelum tanda `?`, lalu `U : T`.',
                en: 'Place `T extends (infer U)[]` before `?`, followed by `U : T`.',
              },
            },
            {
              id: 'ts_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi conditional type untuk membuka isi Promise<T>.',
                en: 'Complete the conditional type to unwrap a Promise<T>.',
              },
              codeBefore: 'type Unwrap<T> = T extends Promise<',
              codeAfter: ' U> ? U : T;',
              options: ['infer', 'typeof', 'keyof', 'extends'],
              correctAnswer: 'infer',
              conceptHint: {
                id: 'Kata kunci khusus untuk mendeklarasikan variabel tipe sementara di cabang extends adalah infer.',
                en: 'The keyword introducing a captured type variable inside extends is infer.',
              },
              explanation: {
                id: 'infer U meminta TypeScript menyimpulkan tipe internal di dalam Promise.',
                en: 'infer U asks TypeScript to deduce the inner resolved type of the Promise.',
              },
              mistake_diagnosis: {
                id: 'infer hanya valid di dalam klausa extends pada conditional type.',
                en: 'infer is the exact keyword designed for capturing types inside extends.',
              },
            },
            {
              id: 'ts_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menempatkan kata kunci infer di luar conditional type.',
                en: 'Tap the line that illegally uses infer outside a conditional type.',
              },
              codeLines: [
                'type FirstArg<F> = F extends (a: infer A) => unknown ? A : never;',
                'type Broken<T> = infer T[];',
                'type Check = FirstArg<(x: number) => void>;',
                'const val: Check = 42;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'infer hanya boleh muncul di dalam klausa `extends` milik conditional type.',
                en: 'infer is only permitted within the extends clause of a conditional type.',
              },
              explanation: {
                id: '`type Broken<T> = infer T[]` tidak valid karena tidak memiliki `extends ... ? ... : ...`.',
                en: '`type Broken<T> = infer T[]` is invalid outside an extends conditional.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris Broken<T> yang memakai infer secara langsung tanpa extends.',
                en: 'Look at Broken<T>, which uses infer without a surrounding conditional type.',
              },
            },
            {
              id: 'ts_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan hasil evaluasi conditional type berikut.',
                en: 'Match each conditional type evaluation with its resulting type.',
              },
              pairs: [
                { id: 'p1', left: 'string extends string ? 1 : 0', right: { id: "1", en: "1" } },
                { id: 'p2', left: 'number extends string ? 1 : 0', right: { id: "0", en: "0" } },
                { id: 'p3', left: 'never extends string ? 1 : 0', right: { id: "1", en: "1" } },
              ],
              conceptHint: {
                id: 'never adalah bottom type sehingga bisa ditetapkan ke tipe apa saja.',
                en: 'never is the bottom type and is assignable to every type.',
              },
              explanation: {
                id: 'Memahami relasi subtype seperti never membantu menghindari kejutan pada tipe distributif.',
                en: 'Understanding subtype rules like never prevents surprises in distributive types.',
              },
              mistake_diagnosis: {
                id: 'never selalu memenuhi `never extends T`, jadi hasilnya adalah cabang benar (1).',
                en: 'never always satisfies `never extends T`, evaluating to the true branch (1).',
              },
            },
            {
              id: 'ts_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Bungkus T dalam tuple agar conditional type TIDAK terdistribusi pada union.',
                en: 'Wrap T in a tuple so the conditional type does NOT distribute over unions.',
              },
              codeBefore: 'type StrictCheck<T> = ',
              codeAfter: ' extends [string] ? true : false;',
              options: ['[T]', '(T)', '{T}', '<T>'],
              correctAnswer: '[T]',
              conceptHint: {
                id: 'Membungkus kedua sisi dengan tanda kurung siku mematikan distribusi union.',
                en: 'Wrapping both sides in square brackets disables union distribution.',
              },
              explanation: {
                id: '[T] extends [string] membandingkan seluruh union sekaligus, bukan elemen demi elemen.',
                en: '[T] extends [string] checks the entire union as one unit rather than distributing.',
              },
              mistake_diagnosis: {
                id: 'Gunakan tuple [T] agar cocok dengan sisi kanan [string].',
                en: 'Use tuple brackets [T] to match [string] on the right side.',
              },
            },
          ],
        },
        {
          id: 'ts_u7_l2',
          title: { id: 'Tipe Rekursif & Deep Utility', en: 'Recursive Types & Deep Utilities' },
          subtitle: {
            id: 'Menulis tipe JSON dan DeepReadonly yang memanggil dirinya sendiri secara aman.',
            en: 'Author self-referencing JSON and DeepReadonly utility types safely.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'ts_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe rekursif JsonValue untuk nilai JSON yang valid.',
                en: 'Arrange the blocks for a recursive JsonValue type.',
              },
              blocks: ['type', 'JsonValue', '=', 'string | number | boolean | null', '|', 'JsonValue[]'],
              correctOrder: ['type', 'JsonValue', '=', 'string | number | boolean | null', '|', 'JsonValue[]'],
              conceptHint: {
                id: 'Tipe alias boleh mereferensikan dirinya sendiri di dalam struktur array atau objek.',
                en: 'A type alias may reference itself inside an array or object property.',
              },
              explanation: {
                id: 'JsonValue[] membuat array JSON bersarang berapa pun kedalamannya tetap tervalidasi.',
                en: 'JsonValue[] validates nested JSON arrays of arbitrary depth.',
              },
              mistake_diagnosis: {
                id: 'Gabungkan primitif JSON dengan `| JsonValue[]` di bagian akhir.',
                en: 'Combine JSON primitives with `| JsonValue[]` at the end.',
              },
            },
            {
              id: 'ts_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi DeepReadonly agar setiap properti bersarang ikut terkunci readonly.',
                en: 'Complete DeepReadonly so nested properties are also recursively frozen.',
              },
              codeBefore: 'type DeepReadonly<T> = {\n  readonly [K in keyof T]: ',
              codeAfter: '<T[K]>;\n};',
              options: ['DeepReadonly', 'Readonly', 'Partial', 'Record'],
              correctAnswer: 'DeepReadonly',
              conceptHint: {
                id: 'Panggil tipe yang sama secara rekursif pada nilai T[K].',
                en: 'Recursively invoke the same utility type on T[K].',
              },
              explanation: {
                id: 'Memanggil DeepReadonly<T[K]> membekukan seluruh lapisan objek, bukan hanya level teratas.',
                en: 'Applying DeepReadonly<T[K]> freezes every nested level rather than just top-level keys.',
              },
              mistake_diagnosis: {
                id: 'Readonly<T[K]> hanya berhenti di kedalaman 2; gunakan rekursi DeepReadonly.',
                en: 'Readonly<T[K]> stops at depth 2; recurse with DeepReadonly instead.',
              },
            },
            {
              id: 'ts_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar immutability pada properti bersarang DeepReadonly.',
                en: 'Tap the line that violates immutability on a nested DeepReadonly field.',
              },
              codeLines: [
                'type Config = { api: { timeout: number } };',
                'const cfg: DeepReadonly<Config> = { api: { timeout: 3500 } };',
                'const ms = cfg.api.timeout;',
                'cfg.api.timeout = 5000;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'DeepReadonly melarang perubahan properti meskipun berada di dalam objek api.',
                en: 'DeepReadonly prevents mutation even on deeply nested properties like api.timeout.',
              },
              explanation: {
                id: 'cfg.api.timeout = 5000 ditolak compiler karena seluruh cabang ditandai readonly.',
                en: 'cfg.api.timeout = 5000 fails compilation because every nested level is readonly.',
              },
              mistake_diagnosis: {
                id: 'Membaca cfg.api.timeout sah; yang dilarang adalah penetapan nilai baru.',
                en: 'Reading cfg.api.timeout is valid; reassigning it triggers the error.',
              },
            },
            {
              id: 'ts_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan struktur data rekursif dengan contoh penggunaannya.',
                en: 'Match each recursive type structure with its practical use case.',
              },
              pairs: [
                { id: 'p1', left: 'TreeNode<T>', right: { id: "Menu bertingkat dan struktur folder", en: "Nested menus and folder trees" } },
                { id: 'p2', left: 'JsonValue', right: { id: "Validasi payload API tanpa any", en: "Validates API payloads without using any" } },
                { id: 'p3', left: 'DeepPartial<T>', right: { id: "Patch konfigurasi berlapis", en: "Deeply nested configuration patches" } },
              ],
              conceptHint: {
                id: 'TreeNode untuk pohon hierarki, JsonValue untuk payload API, DeepPartial untuk patch.',
                en: 'TreeNode models trees, JsonValue models API payloads, DeepPartial models nested patches.',
              },
              explanation: {
                id: 'Tipe rekursif menggantikan `any` pada struktur data dunia nyata yang bersarang.',
                en: 'Recursive types replace unsafe `any` in real-world nested data structures.',
              },
              mistake_diagnosis: {
                id: 'DeepPartial memudahkan update konfigurasi bertingkat, bukan struktur pohon menu.',
                en: 'DeepPartial is tailored for nested configuration updates.',
              },
            },
            {
              id: 'ts_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe TreeNode agar setiap node punya array anak bertipe sama.',
                en: 'Complete TreeNode so each node holds an array of child nodes of the same type.',
              },
              codeBefore: 'interface TreeNode<T> {\n  value: T;\n  children: ',
              codeAfter: '[];\n}',
              options: ['TreeNode<T>', 'T', 'object', 'unknown'],
              correctAnswer: 'TreeNode<T>',
              conceptHint: {
                id: 'Setiap elemen children adalah node utuh, bukan sekadar nilai T.',
                en: 'Each child entry is a full node, not just a raw T value.',
              },
              explanation: {
                id: 'TreeNode<T>[] membentuk pohon dengan kedalaman bebas sambil menjaga tipe value tetap T.',
                en: 'TreeNode<T>[] models arbitrary tree depth while keeping every node value typed as T.',
              },
              mistake_diagnosis: {
                id: 'T[] hanya menyimpan nilai daun tanpa sub-anak; gunakan TreeNode<T>[].',
                en: 'T[] stores flat values without subtrees; use TreeNode<T>[].',
              },
            },
          ],
        },
        {
          id: 'ts_u7_l3',
          title: { id: 'Arsitektur API & Type-Safe Client', en: 'API Architecture & Type-Safe Clients' },
          subtitle: {
            id: 'Menghubungkan peta endpoint, fungsi generic fetch, dan validasi runtime.',
            en: 'Connect endpoint maps, generic fetch wrappers, and runtime type guards.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'ts_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tanda tangan fungsi generic getEndpoint yang terikat ke peta ApiMap.',
                en: 'Arrange the blocks for generic getEndpoint constrained to keys of ApiMap.',
              },
              blocks: ['async function', 'getEndpoint', '<K extends keyof ApiMap>', '(path: K):', 'Promise<ApiMap[K]>'],
              correctOrder: ['async function', 'getEndpoint', '<K extends keyof ApiMap>', '(path: K):', 'Promise<ApiMap[K]>'],
              conceptHint: {
                id: 'K dibatasi ke keyof ApiMap, dan hasil async adalah Promise<ApiMap[K]>.',
                en: 'Constrain K to keyof ApiMap and return Promise<ApiMap[K]>.',
              },
              explanation: {
                id: 'Pemanggil langsung mendapat tipe respons yang akurat hanya dari string path.',
                en: 'Callers automatically receive the exact response type inferred from the path key.',
              },
              mistake_diagnosis: {
                id: 'Letakkan <K extends keyof ApiMap> sebelum (path: K): Promise<ApiMap[K]>.',
                en: 'Place <K extends keyof ApiMap> before (path: K): Promise<ApiMap[K]>.',
              },
            },
            {
              id: 'ts_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe yang tepat untuk data JSON mentah dari response.json() sebelum divalidasi.',
                en: 'Choose the safest type for raw response.json() output before validation.',
              },
              codeBefore: 'const raw: ',
              codeAfter: ' = await res.json();',
              options: ['unknown', 'any', 'object', 'never'],
              correctAnswer: 'unknown',
              conceptHint: {
                id: 'Tipe aman yang memaksa pemeriksaan runtime sebelum mengakses properti adalah unknown.',
                en: 'The safe top type that forces runtime validation before property access is unknown.',
              },
              explanation: {
                id: 'Menandai payload eksternal sebagai unknown mencegah bug ketika bentuk API berubah.',
                en: 'Typing external payloads as unknown prevents crashes if an API response shape shifts.',
              },
              mistake_diagnosis: {
                id: 'Memakai any menonaktifkan seluruh pengaman TypeScript pada data jaringan.',
                en: 'Using any disables all TypeScript checks on untrusted network data.',
              },
            },
            {
              id: 'ts_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa memeriksa properti sebelum mengembalikan true pada type guard.',
                en: 'Find the line with a faulty type predicate that trusts raw data blindly.',
              },
              codeLines: [
                'interface Lesson { id: string; xp: number }',
                'function isLesson(x: unknown): x is Lesson {',
                '  return typeof x === "object";',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'typeof null juga "object", dan kita belum mengecek id maupun xp.',
                en: 'typeof null is also "object", and neither id nor xp was checked.',
              },
              explanation: {
                id: 'Type guard harus memeriksa x !== null serta keberadaan dan tipe field id dan xp.',
                en: 'A safe type guard must check x !== null plus the types of id and xp.',
              },
              mistake_diagnosis: {
                id: 'Baris return typeof x === "object" terlalu lemah untuk menjamin x is Lesson.',
                en: 'Returning typeof x === "object" is far too weak to guarantee x is Lesson.',
              },
            },
            {
              id: 'ts_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan lapisan keamanan TypeScript dengan perannya.',
                en: 'Match each TypeScript safety layer with its responsibility.',
              },
              pairs: [
                { id: 'p1', left: 'ApiMap[K]', right: { id: 'Menghubungkan rute dengan tipe respons', en: 'Maps each API route to its response type' } },
                { id: 'p2', left: 'x is User', right: { id: 'Validasi batas data saat runtime', en: 'Validates untrusted data at runtime' } },
                { id: 'p3', left: 'Awaited<T>', right: { id: 'Membuka tipe hasil Promise bertingkat', en: 'Unwraps nested Promise return types' } },
              ],
              conceptHint: {
                id: 'ApiMap[K] untuk peta rute, x is User untuk guard runtime, Awaited untuk Promise.',
                en: 'ApiMap[K] maps routes, x is User guards runtime data, Awaited unwraps Promises.',
              },
              explanation: {
                id: 'Menggabungkan tipe statis dan guard runtime membuat klien API tangguh dari ujung ke ujung.',
                en: 'Combining static types with runtime guards builds end-to-end resilient API clients.',
              },
              mistake_diagnosis: {
                id: 'Awaited hanya bekerja di level tipe untuk Promise, bukan validasi runtime.',
                en: 'Awaited unwraps Promises at compile time rather than validating runtime data.',
              },
            },
            {
              id: 'ts_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi assertDefined memakai assertion signature TypeScript.',
                en: 'Complete assertDefined using a TypeScript assertion signature.',
              },
              codeBefore: 'function assertDefined<T>(val: T): ',
              codeAfter: ' val is NonNullable<T> {\n  if (val == null) throw new Error("Missing");\n}',
              options: ['asserts', 'is', 'ensures', 'checks'],
              correctAnswer: 'asserts',
              conceptHint: {
                id: 'Fungsi assertion yang melempar error memakai kata kunci asserts di tipe kembalian.',
                en: 'Assertion functions that throw use the asserts keyword in their return signature.',
              },
              explanation: {
                id: 'asserts val is NonNullable<T> mempersempit tipe val untuk semua baris kode setelah pemanggilan.',
                en: 'asserts val is NonNullable<T> narrows val for all code following the call.',
              },
              mistake_diagnosis: {
                id: 'Kata kunci is dipakai untuk fungsi boolean, sedangkan asserts untuk fungsi yang melempar error.',
                en: 'is is for boolean predicates; asserts is for throwing assertion functions.',
              },
            },
          ],
        },
        {
          id: 'ts_u7_l4',
          title: { id: 'Ujian Final TypeScript: Master Sistem Tipe', en: 'TypeScript Final Boss: Type System Master' },
          subtitle: {
            id: 'Tantangan pamungkas menggabungkan generics, infer, narrowing, satisfies, dan arsitektur tipe.',
            en: 'Ultimate challenge combining generics, infer, narrowing, satisfies, and type architecture.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'ts_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe ReturnOf<F> untuk mengekstrak tipe kembalian fungsi memakai infer.',
                en: 'Arrange the blocks for ReturnOf<F> extracting a function return type with infer.',
              },
              blocks: ['type', 'ReturnOf<F>', '=', 'F extends (...args: never[]) => infer R', '?', 'R', ':', 'never'],
              correctOrder: ['type', 'ReturnOf<F>', '=', 'F extends (...args: never[]) => infer R', '?', 'R', ':', 'never'],
              conceptHint: {
                id: 'Cocokkan pola fungsi dengan `=> infer R`, lalu kembalikan `R : never`.',
                en: 'Match the function pattern with `=> infer R`, then yield `R : never`.',
              },
              explanation: {
                id: 'Ini persis cara kerja utility bawaan ReturnType<T> di pustaka standar TypeScript.',
                en: 'This is the exact mechanism powering TypeScript built-in ReturnType<T>.',
              },
              mistake_diagnosis: {
                id: 'Letakkan kondisi extends sebelum `? R : never`.',
                en: 'Place the extends condition before `? R : never`.',
              },
            },
            {
              id: 'ts_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe gabungan yang tepat untuk membuat kunci "id" tetap wajib sementara sisanya opsional.',
                en: 'Choose the intersection keeping "id" required while making all other fields optional.',
              },
              codeBefore: 'type UpdateInput<T extends { id: string }> = Pick<T, "id"> ',
              codeAfter: ' Partial<Omit<T, "id">>;',
              options: ['&', '|', '+', 'extends'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Intersection type memakai tanda & untuk menggabungkan properti dari dua tipe.',
                en: 'Intersection types use & to merge required and optional properties together.',
              },
              explanation: {
                id: 'Pick<T, "id"> & Partial<Omit<T, "id">> adalah pola CRUD update paling populer di TypeScript.',
                en: 'Pick<T, "id"> & Partial<Omit<T, "id">> is a flagship CRUD patch pattern in TypeScript.',
              },
              mistake_diagnosis: {
                id: 'Union | berarti salah satu saja, bukan gabungan keduanya; gunakan &.',
                en: 'Union | means either one, not both combined; use intersection &.',
              },
            },
            {
              id: 'ts_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris bug saat mereduksi tipe union pada fungsi state reducer.',
                en: 'Find the bug line where an action payload is accessed on the wrong union branch.',
              },
              codeLines: [
                'type Action = { type: "inc"; by: number } | { type: "reset" };',
                'function reduce(count: number, act: Action): number {',
                '  if (act.type === "inc") return count + act.by;',
                '  return count + act.by;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Setelah cabang "inc" selesai, tipe act menyempit menjadi { type: "reset" }.',
                en: 'After the "inc" early return, act narrows to { type: "reset" }.',
              },
              explanation: {
                id: 'Varian "reset" tidak punya properti `by`; seharusnya mengembalikan 0.',
                en: 'The "reset" action has no `by` property; it should return 0 instead.',
              },
              mistake_diagnosis: {
                id: 'Baris if sudah valid; kesalahan ada pada baris return kedua.',
                en: 'The if branch is valid; the error is on the second return statement.',
              },
            },
            {
              id: 'ts_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep master TypeScript dengan penerapannya.',
                en: 'Match each master TypeScript concept with its real-world role.',
              },
              pairs: [
                { id: 'p1', left: 'K extends keyof T', right: { id: "Mengunci nama properti objek generic", en: "Constrains valid keys of a generic object" } },
                { id: 'p2', left: 'satisfies', right: { id: "Validasi objek sambil menjaga literal", en: "Validates an object while preserving literals" } },
                { id: 'p3', left: 'infer U', right: { id: "Menangkap tipe di dalam conditional type", en: "Captures a type inside a conditional type" } },
              ],
              conceptHint: {
                id: 'Cocokkan keyof dengan properti objek, satisfies dengan literal, infer dengan conditional.',
                en: 'Match keyof to object keys, satisfies to literals, and infer to conditionals.',
              },
              explanation: {
                id: 'Menguasai tiga pilar ini membuka kemampuan merancang library TypeScript yang ergonomis.',
                en: 'Mastering these three pillars lets you design ergonomic, bulletproof TypeScript APIs.',
              },
              mistake_diagnosis: {
                id: 'infer digunakan di dalam conditional type, sedangkan keyof untuk kunci objek.',
                en: 'infer works inside conditional types, whereas keyof extracts object keys.',
              },
            },
            {
              id: 'ts_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi mapped type untuk menghapus modifier readonly dari semua properti T.',
                en: 'Complete the mapped type to remove the readonly modifier from all fields of T.',
              },
              codeBefore: 'type Mutable<T> = {\n  ',
              codeAfter: 'readonly [K in keyof T]: T[K];\n};',
              options: ['-', '!', '~', 'not '],
              correctAnswer: '-',
              conceptHint: {
                id: 'Prefiks minus (-) pada mapped type menghapus modifier seperti readonly atau ?.',
                en: 'The minus (-) mapping modifier strips readonly or optional ? flags.',
              },
              explanation: {
                id: '-readonly mengubah semua properti readonly kembali menjadi mutable.',
                en: '-readonly strips readonly from every mapped property.',
              },
              mistake_diagnosis: {
                id: 'TypeScript memakai `-readonly`, bukan `!readonly` atau `not readonly`.',
                en: 'TypeScript uses `-readonly`, not `!readonly` or `not readonly`.',
              },
            },
            {
              id: 'ts_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe Events yang menghasilkan kunci "onStart" dan "onStop".',
                en: 'Arrange the blocks for Events producing keys "onStart" and "onStop".',
              },
              blocks: ['type', 'Events', '=', '`on${Capitalize<"start" | "stop">}`'],
              correctOrder: ['type', 'Events', '=', '`on${Capitalize<"start" | "stop">}`'],
              conceptHint: {
                id: 'Gabungkan prefiks on dengan Capitalize pada union "start" | "stop".',
                en: 'Combine the on prefix with Capitalize over the union "start" | "stop".',
              },
              explanation: {
                id: 'Template literal type mendistribusikan union otomatis menghasilkan "onStart" | "onStop".',
                en: 'Template literal types distribute over unions to generate "onStart" | "onStop".',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah type Events = `on${Capitalize<"start" | "stop">}`.',
                en: 'The exact order is type Events = `on${Capitalize<"start" | "stop">}`.',
              },
            },
          ],
        },
      ],
    },
  ],
};

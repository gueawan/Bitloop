import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { typescriptExpansion } from './expansions/typescriptExpansion';
import { typescriptAdvanced } from './expansions/typescriptAdvanced';
import { typescriptMastery } from './expansions/typescriptMastery';
import { typescriptCapstone } from './expansions/typescriptCapstone';

const baseTypescriptCourse: Course = {
  id: 'typescript_basics',
  languageKey: 'typescript',
  title: { id: 'TypeScript', en: 'TypeScript' },
  subtitle: {
    id: 'Pengetikan statis, interface, union types, generics, dan kode aman sejak kompilasi.',
    en: 'Static typing, interfaces, union types, generics, and compile-time safety.',
  },
  units: [
    {
      id: 'ts_u1',
      title: { id: 'Dasar Tipe & Variabel', en: 'Basics & Type Annotations' },
      description: {
        id: 'Pelajari anotasi tipe dasar, type inference, literal types, dan array bertipe.',
        en: 'Learn primitive type annotations, type inference, literal types, and typed arrays.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 1: Anotasi Tipe',
          en: 'TypeScript Unit 1 Cheat Sheet: Type Annotations',
        },
        rules: [
          {
            title: { id: 'Anotasi Variabel', en: 'Variable Annotations' },
            description: {
              id: 'Tulis titik dua lalu nama tipe setelah nama variabel: string, number, atau boolean.',
              en: 'Place a colon and type name after the variable name: string, number, or boolean.',
            },
            syntax: 'const name: string = "Lina";\nlet score: number = 90;\nlet passed: boolean = true;',
          },
          {
            title: { id: 'Array Bertipe', en: 'Typed Arrays' },
            description: {
              id: 'Gunakan sintaks T[] atau Array<T> agar semua elemen memiliki tipe konsisten.',
              en: 'Use T[] or Array<T> so every array element enforces a single type.',
            },
            syntax: 'const scores: number[] = [80, 92, 100];',
          },
          {
            title: { id: 'Tuple Tetap', en: 'Fixed Tuples' },
            description: {
              id: 'Tuple menetapkan jumlah dan tipe tiap posisi elemen secara berurutan.',
              en: 'Tuples fix the exact length and element type at each position.',
            },
            syntax: 'const point: [number, number] = [10, 20];',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode:
          'const course: string = "TypeScript";\nconst units: number = 3;\nconst tags: string[] = ["typed", "safe"];\nconsole.log(course, units, tags.length);',
      },
      lessons: [
        {
          id: 'ts_u1_l1',
          title: { id: 'Anotasi Primitif', en: 'Primitive Annotations' },
          subtitle: {
            id: 'Menentukan tipe string, number, dan boolean pada variabel.',
            en: 'Declare string, number, and boolean types on variables.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'ts_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun blok untuk mendeklarasikan variabel score bertipe number bernilai 100.',
                en: 'Arrange the blocks to declare a number variable score with value 100.',
              },
              blocks: ['=', 'score:', '100;', 'let', 'number'],
              correctOrder: ['let', 'score:', 'number', '=', '100;'],
              conceptHint: {
                id: 'Urutannya adalah kata kunci let, nama variabel diikuti titik dua, tipe, lalu nilai.',
                en: 'Order: let keyword, variable name with colon, type name, equals, and value.',
              },
              explanation: {
                id: 'TypeScript memakai pola let nama: tipe = nilai untuk anotasi tipe eksplisit.',
                en: 'TypeScript uses let name: type = value for explicit type annotations.',
              },
            },
            {
              id: 'ts_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe data untuk variabel teks username.',
                en: 'Complete the type annotation for the text variable username.',
              },
              codeBefore: 'const username: ',
              codeAfter: ' = "raka";',
              options: ['string', 'String', 'text', 'char'],
              correctAnswer: 'string',
              conceptHint: {
                id: 'Gunakan tipe primitif huruf kecil untuk teks di TypeScript.',
                en: 'Always prefer lowercase primitive types for strings in TypeScript.',
              },
              explanation: {
                id: 'Tipe primitif teks di TypeScript adalah string (huruf kecil), bukan objek String.',
                en: 'The primitive text type in TypeScript is lowercase string, not the String wrapper.',
              },
            },
            {
              id: 'ts_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar aturan tipe TypeScript.',
                en: 'Tap the line that causes a TypeScript type error.',
              },
              codeLines: [
                'let active: boolean = true;',
                'let total: number = 40;',
                'total = "empat puluh";',
                'console.log(active, total);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel number tidak boleh diisi ulang dengan string.',
                en: 'A variable typed as number cannot be reassigned to a string.',
              },
              explanation: {
                id: 'Baris 3 mencoba memasukkan string ke variabel total yang bertipe number.',
                en: 'Line 3 assigns a string literal to total, which is typed as number.',
              },
            },
            {
              id: 'ts_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan anotasi TypeScript dengan maknanya.',
                en: 'Match each TypeScript type with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'number', right: { id: 'Bilangan bulat atau desimal', en: 'Integer or floating-point number' } },
                { id: 'p2', left: 'boolean', right: { id: 'Nilai benar atau salah', en: 'True or false value' } },
                { id: 'p3', left: 'string', right: { id: 'Urutan karakter teks', en: 'Sequence of text characters' } },
                { id: 'p4', left: 'unknown', right: { id: 'Tipe aman yang perlu dicek dulu', en: 'Safe top type requiring narrowing' } },
              ],
              conceptHint: {
                id: 'unknown lebih aman dibanding any karena wajib dicek sebelum dipakai.',
                en: 'unknown is safer than any because you must narrow its type before use.',
              },
              explanation: {
                id: 'Memilih tipe primitif yang tepat dan unknown menjaga keamanan tipe sejak kompilasi.',
                en: 'Choosing accurate primitive types and unknown keeps compile-time checks strict.',
              },
            },
            {
              id: 'ts_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe array untuk menyimpan daftar angka.',
                en: 'Choose the array type annotation for a list of numbers.',
              },
              codeBefore: 'const ages: ',
              codeAfter: ' = [18, 21, 25];',
              options: ['number[]', 'int[]', '[number]', 'numbers'],
              correctAnswer: 'number[]',
              conceptHint: {
                id: 'Tambahkan kurung siku kosong [] setelah nama tipe elemen.',
                en: 'Append empty square brackets [] after the element type.',
              },
              explanation: {
                id: 'number[] berarti array dengan panjang bebas yang seluruh elemennya bertipe number.',
                en: 'number[] defines a variable-length array where every element is a number.',
              },
            },
          ],
        },
        {
          id: 'ts_u1_l2',
          title: { id: 'Tuple, Alias & Union', en: 'Tuples, Aliases & Unions' },
          subtitle: {
            id: 'Menggabungkan tipe memakai type alias, union (|), dan tuple.',
            en: 'Combine types using type aliases, union types (|), and tuples.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'ts_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi type alias bernama UserId untuk string atau number.',
                en: 'Arrange a type alias named UserId accepting string or number.',
              },
              blocks: ['string', '|', 'type', 'number;', 'UserId', '='],
              correctOrder: ['type', 'UserId', '=', 'string', '|', 'number;'],
              conceptHint: {
                id: 'Gunakan kata kunci type, nama alias, tanda =, lalu simbol | untuk union.',
                en: 'Use the type keyword, alias name, =, and | to form a union.',
              },
              explanation: {
                id: 'Operator | pada tipe berarti nilai boleh berupa salah satu dari tipe yang terdaftar.',
                en: 'The | union operator allows a value to be any one of the listed types.',
              },
            },
            {
              id: 'ts_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi union literal agar status hanya boleh "idle" atau "done".',
                en: 'Complete the literal union so status only accepts "idle" or "done".',
              },
              codeBefore: 'type Status = "idle" ',
              codeAfter: ' "done";',
              options: ['|', '&', '||', '+'],
              correctAnswer: '|',
              conceptHint: {
                id: 'Union tipe memakai satu garis vertikal, bukan dua.',
                en: 'Type unions use a single vertical pipe, not a logical OR.',
              },
              explanation: {
                id: 'Simbol | membentuk union type sehingga hanya literal "idle" atau "done" yang sah.',
                en: 'A single | builds a union type allowing only "idle" or "done".',
              },
            },
            {
              id: 'ts_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyalahi urutan tipe tuple.',
                en: 'Find the line that violates the tuple element types.',
              },
              codeLines: [
                'type Entry = [string, number];',
                'const first: Entry = ["Python", 1];',
                'const second: Entry = [2, "Java"];',
                'console.log(first, second);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Tuple Entry mewajibkan elemen pertama string dan elemen kedua number.',
                en: 'The Entry tuple requires a string first and a number second.',
              },
              explanation: {
                id: 'Baris 3 menukar urutan menjadi [number, string], padahal Entry adalah [string, number].',
                en: 'Line 3 reverses the order to [number, string], violating [string, number].',
              },
            },
            {
              id: 'ts_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan sintaks TypeScript dengan kegunaannya.',
                en: 'Match each TypeScript syntax with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'type A = ...', right: { id: 'Membuat nama alias tipe', en: 'Defines a type alias' } },
                { id: 'p2', left: 'string | null', right: { id: 'Boleh string atau null', en: 'Allows string or null' } },
                { id: 'p3', left: '[string, number]', right: { id: 'Tuple 2 elemen tetap', en: 'Fixed 2-element tuple' } },
                { id: 'p4', left: 'readonly string[]', right: { id: 'Array yang tidak bisa diubah', en: 'Immutable array type' } },
              ],
              conceptHint: {
                id: 'readonly mencegah mutasi seperti push() pada array.',
                en: 'readonly prevents mutating methods like push() on an array.',
              },
              explanation: {
                id: 'Union, tuple, alias, dan readonly memperjelas kontrak data aplikasi.',
                en: 'Unions, tuples, aliases, and readonly clarify your data contracts.',
              },
            },
            {
              id: 'ts_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Isi kata kunci agar properti array tidak dapat dimutasi.',
                en: 'Fill the modifier so the array cannot be mutated.',
              },
              codeBefore: 'const codes: ',
              codeAfter: ' number[] = [200, 404];',
              options: ['readonly', 'const', 'final', 'static'],
              correctAnswer: 'readonly',
              conceptHint: {
                id: 'TypeScript menyediakan modifier khusus sebelum tipe array.',
                en: 'TypeScript provides a dedicated modifier before array types.',
              },
              explanation: {
                id: 'readonly number[] melarang pemanggilan push, pop, atau penugasan indeks.',
                en: 'readonly number[] blocks push, pop, and index reassignment.',
              },
            },
          ],
        },
        {
          id: 'ts_u1_l3',
          title: { id: 'Ujian Unit 1: Tipe Dasar', en: 'Unit 1 Checkpoint: Core Types' },
          subtitle: {
            id: 'Uji pemahaman anotasi primitif, array, tuple, dan union type.',
            en: 'Test your mastery of primitives, arrays, tuples, and union types.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi array konstan names bertipe string[] dengan satu elemen.',
                en: 'Arrange a constant string[] array named names with one item.',
              },
              blocks: ['names:', '["Ari"];', 'const', 'string[]', '='],
              correctOrder: ['const', 'names:', 'string[]', '=', '["Ari"];'],
              conceptHint: {
                id: 'Mulai dengan const, nama: tipe, lalu tanda = dan literal array.',
                en: 'Start with const, name: type, equals, then the array literal.',
              },
              explanation: {
                id: 'const names: string[] = ["Ari"]; mendeklarasikan array bertipe string secara eksplisit.',
                en: 'const names: string[] = ["Ari"]; explicitly types a string array.',
              },
            },
            {
              id: 'ts_u1_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe literal yang valid untuk variabel direction.',
                en: 'Choose a valid value for the literal union variable direction.',
              },
              codeBefore: 'let direction: "up" | "down" = ',
              codeAfter: ';',
              options: ['"up"', '"left"', '1', 'true'],
              correctAnswer: '"up"',
              conceptHint: {
                id: 'Hanya salah satu string dalam union yang diperbolehkan.',
                en: 'Only one of the exact strings in the union is allowed.',
              },
              explanation: {
                id: '"up" termasuk dalam union literal "up" | "down".',
                en: '"up" matches the literal union type "up" | "down".',
              },
            },
            {
              id: 'ts_u1_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menghasilkan kesalahan kompilasi.',
                en: 'Tap the line that fails TypeScript compilation.',
              },
              codeLines: [
                'type Mode = "dark" | "light";',
                'let current: Mode = "dark";',
                'const levels: readonly number[] = [1, 2];',
                'levels.push(3);',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Array bertipe readonly tidak memiliki metode push().',
                en: 'A readonly array does not permit calling push().',
              },
              explanation: {
                id: 'Baris 4 memanggil push() pada readonly number[], yang ditolak oleh kompiler TypeScript.',
                en: 'Line 4 calls push() on a readonly number[], which TypeScript rejects.',
              },
            },
            {
              id: 'ts_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan nilai dengan tipe TypeScript paling spesifik.',
                en: 'Match each value with its most accurate TypeScript type.',
              },
              pairs: [
                { id: 'p1', left: '42', right: { id: 'number', en: 'number' } },
                { id: 'p2', left: '[true, false]', right: { id: 'boolean[]', en: 'boolean[]' } },
                { id: 'p3', left: '["id", 7]', right: { id: '[string, number]', en: '[string, number]' } },
                { id: 'p4', left: 'null', right: { id: 'null', en: 'null' } },
              ],
              conceptHint: {
                id: 'Array homogen memakai T[], sedangkan pasangan beda tipe memakai tuple.',
                en: 'Homogeneous arrays use T[], while mixed fixed pairs use tuples.',
              },
              explanation: {
                id: 'Mengenali perbedaan array homogen dan tuple menghindari bug struktur data.',
                en: 'Distinguishing homogeneous arrays from tuples prevents structural bugs.',
              },
            },
            {
              id: 'ts_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi agar variable id boleh berisi number atau null.',
                en: 'Complete the type so id can hold either a number or null.',
              },
              codeBefore: 'let id: number ',
              codeAfter: ' null = null;',
              options: ['|', '&', '?', ':'],
              correctAnswer: '|',
              conceptHint: {
                id: 'Gunakan operator union agar tipe menerima lebih dari satu kemungkinan.',
                en: 'Use the union operator to allow multiple possible types.',
              },
              explanation: {
                id: 'number | null mengizinkan nilai angka atau null secara eksplisit dan aman.',
                en: 'number | null explicitly allows either a number or null.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u2',
      title: { id: 'Alur Kontrol & Type Narrowing', en: 'Control Flow & Narrowing' },
      description: {
        id: 'Persempit union type secara aman dengan typeof, in, discriminated union, dan perulangan.',
        en: 'Safely narrow union types with typeof, in, discriminated unions, and loops.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 2: Narrowing',
          en: 'TypeScript Unit 2 Cheat Sheet: Type Narrowing',
        },
        rules: [
          {
            title: { id: 'Pemeriksaan typeof', en: 'typeof Guards' },
            description: {
              id: 'Gunakan typeof x === "string" di dalam if agar TypeScript mengetahui tipe pasti di blok tersebut.',
              en: 'Check typeof x === "string" inside an if branch so TypeScript narrows the type.',
            },
            syntax: 'if (typeof val === "string") {\n  console.log(val.toUpperCase());\n}',
          },
          {
            title: { id: 'Discriminated Union', en: 'Discriminated Unions' },
            description: {
              id: 'Gunakan properti literal pembeda seperti kind untuk memilih cabang pada switch.',
              en: 'Use a shared literal tag such as kind to branch cleanly inside switch.',
            },
            syntax: 'type Res = { kind: "ok"; data: string } | { kind: "err"; msg: string };',
          },
          {
            title: { id: 'Loop for...of Bertipe', en: 'Typed for...of Loops' },
            description: {
              id: 'for...of otomatis mewarisi tipe elemen array tanpa anotasi manual tambahan.',
              en: 'for...of automatically infers the element type from a typed array.',
            },
            syntax: 'for (const item of items) {\n  console.log(item);\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 2', en: 'Unit 2 Complete Example' },
        exampleCode:
          'function formatId(id: string | number): string {\n  if (typeof id === "number") {\n    return "#" + id.toFixed(0);\n  }\n  return id.toUpperCase();\n}',
      },
      lessons: [
        {
          id: 'ts_u2_l1',
          title: { id: 'Type Guard typeof & null', en: 'typeof & Null Guards' },
          subtitle: {
            id: 'Memeriksa tipe union dan nilai opsional sebelum memanggil metode.',
            en: 'Check union types and optional values before calling methods.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'ts_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kondisi if untuk memeriksa apakah input bertipe string.',
                en: 'Arrange the if condition to check whether input is a string.',
              },
              blocks: ['===', 'if', '(typeof', '"string")', 'input'],
              correctOrder: ['if', '(typeof', 'input', '===', '"string")'],
              conceptHint: {
                id: 'typeof ditulis tepat sebelum nama variabel yang diperiksa.',
                en: 'Place typeof directly before the variable name.',
              },
              explanation: {
                id: 'if (typeof input === "string") mempersempit tipe input menjadi string di dalam blok.',
                en: 'if (typeof input === "string") narrows input to string inside the block.',
              },
            },
            {
              id: 'ts_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan operator yang memeriksa keberadaan properti "email" pada objek user.',
                en: 'Use the operator that checks if property "email" exists on user.',
              },
              codeBefore: 'if ("email" ',
              codeAfter: ' user) { console.log(user.email); }',
              options: ['in', 'of', 'has', 'is'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Operator dua huruf di JavaScript/TypeScript untuk mengecek nama kunci objek.',
                en: 'A two-letter operator that tests whether a key exists on an object.',
              },
              explanation: {
                id: 'Operator in mempersempit union objek berdasarkan properti yang dimiliki.',
                en: 'The in operator narrows object unions based on property presence.',
              },
            },
            {
              id: 'ts_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang tidak aman karena note bisa bernilai null.',
                en: 'Tap the unsafe line because note might be null.',
              },
              codeLines: [
                'function printLen(note: string | null) {',
                '  console.log(note.length);',
                '  if (note !== null) {',
                '    console.log(note.trim());',
                '  }',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Properti .length dipanggil sebelum pengecekan null dilakukan.',
                en: '.length is accessed before checking whether note is null.',
              },
              explanation: {
                id: 'Pada baris 2, note masih bertipe string | null sehingga akses note.length ditolak saat strictNullChecks aktif.',
                en: 'On line 2, note is still string | null, so accessing note.length fails strict null checks.',
              },
            },
            {
              id: 'ts_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik narrowing dengan kasus pemakaiannya.',
                en: 'Match each narrowing technique with its use case.',
              },
              pairs: [
                { id: 'p1', left: 'typeof x === "number"', right: { id: 'Membedakan tipe primitif', en: 'Distinguishes primitive types' } },
                { id: 'p2', left: '"role" in user', right: { id: 'Mengecek properti objek', en: 'Checks for an object property' } },
                { id: 'p3', left: 'Array.isArray(x)', right: { id: 'Memastikan nilai adalah array', en: 'Confirms a value is an array' } },
                { id: 'p4', left: 'x ?? "default"', right: { id: 'Fallback untuk null/undefined', en: 'Fallback for null or undefined' } },
              ],
              conceptHint: {
                id: 'Operator ?? hanya aktif saat nilai null atau undefined.',
                en: 'The ?? operator falls back only on null or undefined.',
              },
              explanation: {
                id: 'TypeScript memahami guard standar JavaScript seperti typeof, in, dan Array.isArray.',
                en: 'TypeScript natively understands standard JavaScript guards like typeof, in, and Array.isArray.',
              },
            },
            {
              id: 'ts_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator nullish coalescing untuk memberi nilai cadangan 0.',
                en: 'Select the nullish coalescing operator to provide fallback 0.',
              },
              codeBefore: 'const count: number = maybeCount ',
              codeAfter: ' 0;',
              options: ['??', '&&', '?:', '|'],
              correctAnswer: '??',
              conceptHint: {
                id: 'Operator dua tanda tanya menjaga nilai 0 atau string kosong tetap dipertahankan.',
                en: 'Two question marks keep 0 and empty strings intact while replacing null/undefined.',
              },
              explanation: {
                id: 'maybeCount ?? 0 mengembalikan 0 hanya ketika maybeCount adalah null atau undefined.',
                en: 'maybeCount ?? 0 returns 0 only when maybeCount is null or undefined.',
              },
            },
          ],
        },
        {
          id: 'ts_u2_l2',
          title: { id: 'Switch, Loop & Never', en: 'Switch, Loops & Never' },
          subtitle: {
            id: 'Memproses discriminated union dengan switch dan perulangan bertipe.',
            en: 'Handle discriminated unions with switch and typed iteration.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'ts_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun loop for...of untuk menjumlahkan elemen array prices.',
                en: 'Arrange a for...of loop to iterate over the prices array.',
              },
              blocks: ['prices)', 'for', 'of', '(const price', '{ total += price; }'],
              correctOrder: ['for', '(const price', 'of', 'prices)', '{ total += price; }'],
              conceptHint: {
                id: 'Gunakan for (const item of collection) untuk membaca setiap elemen.',
                en: 'Use for (const item of collection) to read each array element.',
              },
              explanation: {
                id: 'for...of langsung memberikan nilai tiap elemen beserta inferensi tipe dari array.',
                en: 'for...of yields each element directly with full type inference from the array.',
              },
            },
            {
              id: 'ts_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tipe apa yang mewakili cabang yang seharusnya tidak pernah tercapai?',
                en: 'Which TypeScript type represents an impossible branch in exhaustive checks?',
              },
              codeBefore: 'const exhaustive: ',
              codeAfter: ' = action;',
              options: ['never', 'void', 'null', 'empty'],
              correctAnswer: 'never',
              conceptHint: {
                id: 'Nama tipenya berarti "tidak pernah" terjadi.',
                en: 'The type name literally means it can never happen.',
              },
              explanation: {
                id: 'Tipe never memastikan semua kasus dalam switch discriminated union sudah ditangani.',
                en: 'Assigning to never verifies that every branch of a discriminated union was handled.',
              },
            },
            {
              id: 'ts_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengakses properti milik varian union yang salah.',
                en: 'Tap the line accessing a property from the wrong union variant.',
              },
              codeLines: [
                'type Result = { ok: true; value: number } | { ok: false; error: string };',
                'function read(res: Result) {',
                '  if (res.ok) {',
                '    return res.error;',
                '  }',
                '  return res.error;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Saat res.ok bernilai true, objek hanya memiliki properti value.',
                en: 'When res.ok is true, the object only has a value property.',
              },
              explanation: {
                id: 'Di dalam if (res.ok), TypeScript mempersempit res ke varian sukses yang tidak punya res.error.',
                en: 'Inside if (res.ok), res is narrowed to the success branch which has no error field.',
              },
            },
            {
              id: 'ts_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe khusus TypeScript dengan maknanya.',
                en: 'Match each special TypeScript type with its role.',
              },
              pairs: [
                { id: 'p1', left: 'void', right: { id: 'Fungsi tidak mengembalikan nilai', en: 'Function returns no value' } },
                { id: 'p2', left: 'never', right: { id: 'Cabang mustahil atau selalu throw', en: 'Impossible branch or always throws' } },
                { id: 'p3', left: 'unknown', right: { id: 'Nilai belum diketahui, wajib dicek', en: 'Unknown value requiring a type guard' } },
                { id: 'p4', left: 'undefined', right: { id: 'Nilai tidak diisi atau absen', en: 'Unassigned or absent value' } },
              ],
              conceptHint: {
                id: 'void untuk fungsi tanpa return berguna; never untuk fungsi yang tidak pernah selesai normal.',
                en: 'void is for functions with no useful return; never is for unreachable states.',
              },
              explanation: {
                id: 'Membedakan void, never, unknown, dan undefined membuat alur kontrol jauh lebih akurat.',
                en: 'Distinguishing void, never, unknown, and undefined makes control flow exact.',
              },
            },
            {
              id: 'ts_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi switch untuk memeriksa properti pembeda kind.',
                en: 'Complete the switch header to branch on the kind tag.',
              },
              codeBefore: 'switch (shape.',
              codeAfter: ') { case "circle": return 1; }',
              options: ['kind', 'typeof', 'class', 'union'],
              correctAnswer: 'kind',
              conceptHint: {
                id: 'Gunakan nama properti pembeda literal pada objek shape.',
                en: 'Read the shared literal discriminant property on shape.',
              },
              explanation: {
                id: 'switch (shape.kind) memungkinkan TypeScript mempersempit tiap case secara otomatis.',
                en: 'switch (shape.kind) lets TypeScript narrow each case branch automatically.',
              },
            },
          ],
        },
        {
          id: 'ts_u2_l3',
          title: { id: 'Ujian Unit 2: Narrowing', en: 'Unit 2 Checkpoint: Narrowing' },
          subtitle: {
            id: 'Selesaikan ujian alur kontrol, type guard, dan discriminated union.',
            en: 'Complete the checkpoint on control flow, type guards, and discriminated unions.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun guard Array.isArray untuk memeriksa parameter data.',
                en: 'Arrange an Array.isArray guard checking parameter data.',
              },
              blocks: ['(Array.isArray(data))', 'return', 'if', '{', 'data.length; }'],
              correctOrder: ['if', '(Array.isArray(data))', '{', 'return', 'data.length; }'],
              conceptHint: {
                id: 'Mulai dari if, lalu kondisi Array.isArray(data), kurung buka, dan return.',
                en: 'Start with if, the Array.isArray(data) condition, opening brace, and return.',
              },
              explanation: {
                id: 'Array.isArray(data) mempersempit tipe union menjadi array agar data.length aman diakses.',
                en: 'Array.isArray(data) narrows a union to an array so data.length is safe.',
              },
            },
            {
              id: 'ts_u2_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi akses opsional agar aman saat user mungkin undefined.',
                en: 'Complete optional chaining to safely read name when user may be undefined.',
              },
              codeBefore: 'const label = user',
              codeAfter: '.name ?? "Tamu";',
              options: ['?', '!', '&', ':'],
              correctAnswer: '?',
              conceptHint: {
                id: 'Optional chaining memakai tanda tanya sebelum titik.',
                en: 'Optional chaining uses a question mark right before the dot.',
              },
              explanation: {
                id: 'user?.name mengembalikan undefined dengan aman jika user bernilai null atau undefined.',
                en: 'user?.name safely returns undefined when user is null or undefined.',
              },
            },
            {
              id: 'ts_u2_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mencoba memanggil metode string pada tipe unknown tanpa guard.',
                en: 'Tap the line calling a string method on unknown without narrowing.',
              },
              codeLines: [
                'function clean(raw: unknown): string {',
                '  const trimmed = raw.trim();',
                '  if (typeof raw === "string") {',
                '    return raw.trim();',
                '  }',
                '  return "";',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'raw masih bertipe unknown sebelum blok if (typeof raw === "string").',
                en: 'raw is still unknown before the typeof check.',
              },
              explanation: {
                id: 'Baris 2 memanggil raw.trim() sebelum memastikan typeof raw === "string".',
                en: 'Line 2 calls raw.trim() before proving raw is a string.',
              },
            },
            {
              id: 'ts_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator alur aman dengan hasilnya.',
                en: 'Match each safe control operator with its behavior.',
              },
              pairs: [
                { id: 'p1', left: 'obj?.title', right: { id: 'Akses properti tanpa error null', en: 'Safe property access on nullish values' } },
                { id: 'p2', left: 'val ?? 10', right: { id: 'Ganti null/undefined dengan 10', en: 'Replaces null or undefined with 10' } },
                { id: 'p3', left: 'typeof x', right: { id: 'Mengembalikan nama tipe primitif', en: 'Returns primitive type name string' } },
                { id: 'p4', left: 'x instanceof Date', right: { id: 'Mengecek turunan kelas Date', en: 'Checks whether x is a Date instance' } },
              ],
              conceptHint: {
                id: 'instanceof digunakan untuk memeriksa instance dari suatu class.',
                en: 'instanceof checks whether an object comes from a specific class.',
              },
              explanation: {
                id: 'Gabungan ?., ??, typeof, dan instanceof menjaga kode tetap aman saat runtime maupun kompilasi.',
                en: 'Combining ?., ??, typeof, and instanceof keeps both compile-time and runtime safe.',
              },
            },
            {
              id: 'ts_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe kembalian untuk fungsi yang hanya mencetak log tanpa return.',
                en: 'Choose the return type for a function that only logs and returns nothing.',
              },
              codeBefore: 'function logStep(step: string): ',
              codeAfter: ' { console.log(step); }',
              options: ['void', 'never', 'null', 'string'],
              correctAnswer: 'void',
              conceptHint: {
                id: 'Fungsi yang selesai normal tanpa nilai kembalian memakai void.',
                en: 'Functions that complete normally without returning a value use void.',
              },
              explanation: {
                id: 'void menandakan fungsi tidak mengembalikan nilai yang dipakai pemanggil.',
                en: 'void signals that the function does not return a usable value.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u3',
      title: { id: 'Fungsi, Interface & Generics', en: 'Functions, Interfaces & Generics' },
      description: {
        id: 'Rancang kontrak objek dengan interface, parameter opsional, generics, dan utility types.',
        en: 'Design object contracts with interfaces, optional parameters, generics, and utility types.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 3: Interface & Generics',
          en: 'TypeScript Unit 3 Cheat Sheet: Interfaces & Generics',
        },
        rules: [
          {
            title: { id: 'Interface Objek', en: 'Object Interfaces' },
            description: {
              id: 'Definisikan bentuk objek dengan interface dan tambahkan ? untuk properti opsional.',
              en: 'Define object shapes with interface and mark optional fields with ?.',
            },
            syntax: 'interface Course {\n  id: string;\n  xp: number;\n  badge?: string;\n}',
          },
          {
            title: { id: 'Fungsi Generik <T>', en: 'Generic Functions <T>' },
            description: {
              id: 'Parameter tipe <T> menjaga hubungan tipe antara input dan output fungsi.',
              en: 'A type parameter <T> preserves the relationship between input and output types.',
            },
            syntax: 'function first<T>(list: T[]): T | undefined {\n  return list[0];\n}',
          },
          {
            title: { id: 'Utility Types', en: 'Utility Types' },
            description: {
              id: 'Gunakan Partial<T>, Pick<T, K>, dan Record<K, V> untuk mentransformasi tipe yang ada.',
              en: 'Use Partial<T>, Pick<T, K>, and Record<K, V> to derive new types.',
            },
            syntax: 'type Draft = Partial<Course>;\ntype Scores = Record<string, number>;',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 3', en: 'Unit 3 Complete Example' },
        exampleCode:
          'interface Lesson {\n  id: string;\n  xp: number;\n}\nfunction wrap<T>(value: T): { data: T } {\n  return { data: value };\n}\nconst box = wrap<Lesson>({ id: "l1", xp: 25 });',
      },
      lessons: [
        {
          id: 'ts_u3_l1',
          title: { id: 'Interface & Fungsi Bertipe', en: 'Interfaces & Typed Functions' },
          subtitle: {
            id: 'Menulis interface objek, properti opsional, dan tipe kembalian fungsi.',
            en: 'Write object interfaces, optional fields, and typed function returns.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'ts_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tanda tangan fungsi add yang menerima dua number dan mengembalikan number.',
                en: 'Arrange the signature of function add taking two numbers and returning number.',
              },
              blocks: ['(a: number, b: number):', 'function', 'number', 'add', '{ return a + b; }'],
              correctOrder: ['function', 'add', '(a: number, b: number):', 'number', '{ return a + b; }'],
              conceptHint: {
                id: 'Tipe kembalian ditulis setelah tanda tutup kurung dan titik dua.',
                en: 'The return type goes after the closing parenthesis and colon.',
              },
              explanation: {
                id: 'Anotasi parameter dan kembalian menjamin pemanggil serta isi fungsi tetap sinkron.',
                en: 'Parameter and return annotations keep callers and implementations aligned.',
              },
            },
            {
              id: 'ts_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tandai properti subtitle pada interface agar bersifat opsional.',
                en: 'Mark the subtitle property on the interface as optional.',
              },
              codeBefore: 'interface Card { title: string; subtitle',
              codeAfter: ': string; }',
              options: ['?', '!', '*', '~'],
              correctAnswer: '?',
              conceptHint: {
                id: 'Simbol tanda tanya setelah nama properti menjadikannya opsional.',
                en: 'A question mark right after the property name makes it optional.',
              },
              explanation: {
                id: 'subtitle?: string berarti properti subtitle boleh tidak disertakan saat membuat objek Card.',
                en: 'subtitle?: string allows omitting subtitle when creating a Card object.',
              },
            },
            {
              id: 'ts_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar kontrak interface User.',
                en: 'Tap the line that breaks the User interface contract.',
              },
              codeLines: [
                'interface User { id: number; name: string; }',
                'const a: User = { id: 1, name: "Budi" };',
                'const b: User = { id: 2 };',
                'console.log(a.name, b.id);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Properti name bersifat wajib karena tidak memakai tanda ?.',
                en: 'The name field is required because it has no ? modifier.',
              },
              explanation: {
                id: 'Baris 3 tidak menyertakan properti wajib name yang diminta interface User.',
                en: 'Line 3 omits the required name property defined in User.',
              },
            },
            {
              id: 'ts_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur interface dengan contoh sintaksnya.',
                en: 'Match each interface feature with its syntax.',
              },
              pairs: [
                { id: 'p1', left: 'bio?: string', right: { id: 'Properti opsional', en: 'Optional property' } },
                { id: 'p2', left: 'readonly id: string', right: { id: 'Properti tidak bisa diubah', en: 'Read-only property' } },
                { id: 'p3', left: 'interface B extends A', right: { id: 'Mewarisi properti interface', en: 'Inherits interface properties' } },
                { id: 'p4', left: '(x: number) => boolean', right: { id: 'Tipe fungsi panah', en: 'Function type expression' } },
              ],
              conceptHint: {
                id: 'Kata kunci extends dipakai interface untuk mewarisi interface lain.',
                en: 'Interfaces use extends to inherit members from another interface.',
              },
              explanation: {
                id: 'Interface mendukung pewarisan, field opsional, readonly, dan tipe fungsi.',
                en: 'Interfaces support inheritance, optional fields, readonly fields, and function types.',
              },
            },
            {
              id: 'ts_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pewarisan agar Admin mewarisi semua properti Member.',
                en: 'Complete the declaration so Admin inherits all fields from Member.',
              },
              codeBefore: 'interface Admin ',
              codeAfter: ' Member { level: number; }',
              options: ['extends', 'implements', 'inherits', 'uses'],
              correctAnswer: 'extends',
              conceptHint: {
                id: 'Antar-interface menggunakan kata kunci yang sama dengan pewarisan kelas.',
                en: 'Between interfaces, use the same keyword used for class inheritance.',
              },
              explanation: {
                id: 'interface Admin extends Member menyalin seluruh kontrak properti Member ke Admin.',
                en: 'interface Admin extends Member inherits every property defined on Member.',
              },
            },
          ],
        },
        {
          id: 'ts_u3_l2',
          title: { id: 'Generics & Utility Types', en: 'Generics & Utility Types' },
          subtitle: {
            id: 'Menulis fungsi generik <T> serta memakai Partial, Pick, dan Record.',
            en: 'Write generic <T> functions and apply Partial, Pick, and Record.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'ts_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi generik identity yang menerima T dan mengembalikan T.',
                en: 'Arrange a generic identity function taking T and returning T.',
              },
              blocks: ['(val: T): T', 'function', '{ return val; }', 'identity<T>'],
              correctOrder: ['function', 'identity<T>', '(val: T): T', '{ return val; }'],
              conceptHint: {
                id: 'Parameter tipe <T> ditulis tepat setelah nama fungsi.',
                en: 'Place the <T> type parameter right after the function name.',
              },
              explanation: {
                id: 'identity<T>(val: T): T mempertahankan tipe asli argumen saat dipanggil.',
                en: 'identity<T>(val: T): T preserves the exact argument type at the call site.',
              },
            },
            {
              id: 'ts_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih utility type yang membuat semua properti User menjadi opsional.',
                en: 'Choose the utility type that makes every property of User optional.',
              },
              codeBefore: 'type UserPatch = ',
              codeAfter: '<User>;',
              options: ['Partial', 'Required', 'Optional', 'Readonly'],
              correctAnswer: 'Partial',
              conceptHint: {
                id: 'Nama utility bawaan TypeScript untuk pembaruan sebagian objek.',
                en: 'The built-in TypeScript utility for partial object updates.',
              },
              explanation: {
                id: 'Partial<User> mengubah seluruh properti User menjadi opsional sehingga cocok untuk patch.',
                en: 'Partial<User> marks every property on User as optional, ideal for updates.',
              },
            },
            {
              id: 'ts_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar tipe Record<string, number>.',
                en: 'Tap the line that violates Record<string, number>.',
              },
              codeLines: [
                'const xpMap: Record<string, number> = {',
                '  python: 120,',
                '  sql: "90",',
                '};',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Semua nilai di dalam Record<string, number> wajib berupa number.',
                en: 'Every value in Record<string, number> must be a number.',
              },
              explanation: {
                id: 'Baris 3 memberi nilai string "90" padahal nilai peta harus bertipe number.',
                en: 'Line 3 assigns the string "90" where a number is required.',
              },
            },
            {
              id: 'ts_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utility type TypeScript dengan efeknya.',
                en: 'Match each TypeScript utility type with its effect.',
              },
              pairs: [
                { id: 'p1', left: 'Partial<T>', right: { id: 'Semua properti jadi opsional', en: 'Makes all properties optional' } },
                { id: 'p2', left: 'Readonly<T>', right: { id: 'Semua properti jadi read-only', en: 'Makes all properties read-only' } },
                { id: 'p3', left: 'Pick<T, K>', right: { id: 'Memilih sebagian properti tertentu', en: 'Selects a subset of properties' } },
                { id: 'p4', left: 'Omit<T, K>', right: { id: 'Menghapus properti tertentu', en: 'Removes specific properties' } },
              ],
              conceptHint: {
                id: 'Pick mengambil kunci yang dipilih, sedangkan Omit membuang kunci tersebut.',
                en: 'Pick keeps the specified keys, while Omit removes them.',
              },
              explanation: {
                id: 'Utility types mengurangi duplikasi interface saat membuat variasi model data.',
                en: 'Utility types avoid duplicating interfaces when deriving data model variants.',
              },
            },
            {
              id: 'ts_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Batasi parameter generik T agar pasti memiliki properti length.',
                en: 'Constrain generic parameter T so it must have a length property.',
              },
              codeBefore: 'function size<T ',
              codeAfter: ' { length: number }>(item: T): number { return item.length; }',
              options: ['extends', 'implements', 'is', 'of'],
              correctAnswer: 'extends',
              conceptHint: {
                id: 'Batasan generik (generic constraint) selalu memakai kata kunci extends.',
                en: 'Generic constraints always use the extends keyword.',
              },
              explanation: {
                id: 'T extends { length: number } menjamin item.length selalu valid di dalam fungsi.',
                en: 'T extends { length: number } guarantees item.length is valid inside the function.',
              },
            },
          ],
        },
        {
          id: 'ts_u3_l3',
          title: { id: 'Ujian Unit 3: Interface & Generics', en: 'Unit 3 Checkpoint: Interfaces & Generics' },
          subtitle: {
            id: 'Tuntaskan ujian akhir TypeScript meliputi interface, fungsi, generics, dan utility types.',
            en: 'Complete the final TypeScript checkpoint on interfaces, functions, generics, and utility types.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun peta skor bertipe Record<string, number> yang kosong.',
                en: 'Arrange an empty score map typed as Record<string, number>.',
              },
              blocks: ['=', 'Record<string, number>', 'const', 'scores:', '{};'],
              correctOrder: ['const', 'scores:', 'Record<string, number>', '=', '{};'],
              conceptHint: {
                id: 'Gunakan pola const nama: tipe = nilai;',
                en: 'Follow const name: Type = value;',
              },
              explanation: {
                id: 'Record<string, number> mengetik objek kamus berkunci string dan bernilai number.',
                en: 'Record<string, number> types a dictionary mapping string keys to numbers.',
              },
            },
            {
              id: 'ts_u3_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan utility type untuk memilih hanya "id" dan "title" dari Course.',
                en: 'Use the utility type that selects only "id" and "title" from Course.',
              },
              codeBefore: 'type CourseSummary = ',
              codeAfter: '<Course, "id" | "title">;',
              options: ['Pick', 'Omit', 'Partial', 'Extract'],
              correctAnswer: 'Pick',
              conceptHint: {
                id: 'Kita ingin mengambil dua properti spesifik dari interface Course.',
                en: 'We want to select two specific properties from Course.',
              },
              explanation: {
                id: 'Pick<Course, "id" | "title"> menghasilkan tipe baru yang hanya berisi id dan title.',
                en: 'Pick<Course, "id" | "title"> constructs a type containing only id and title.',
              },
            },
            {
              id: 'ts_u3_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengembalikan tipe berbeda dari kontrak fungsi.',
                en: 'Tap the line that returns the wrong type for the function signature.',
              },
              codeLines: [
                'interface Box<T> { value: T; }',
                'function unwrap(box: Box<number>): number {',
                '  return String(box.value);',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Fungsi menjanjikan kembalian number, bukan string.',
                en: 'The function promises a number return type, not a string.',
              },
              explanation: {
                id: 'Baris 3 mengonversi box.value ke string lewat String(), menyalahi tipe kembalian number.',
                en: 'Line 3 converts box.value to a string via String(), violating the number return type.',
              },
            },
            {
              id: 'ts_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep TypeScript dengan contohnya.',
                en: 'Match each TypeScript concept with its example.',
              },
              pairs: [
                { id: 'p1', left: 'keyof User', right: { id: 'Union semua nama properti User', en: 'Union of all User property keys' } },
                { id: 'p2', left: 'Box<string>', right: { id: 'Instansiasi tipe generik', en: 'Generic type instantiation' } },
                { id: 'p3', left: 'Omit<User, "id">', right: { id: 'User tanpa properti id', en: 'User without the id field' } },
                { id: 'p4', left: 'age = 18', right: { id: 'Parameter default fungsi', en: 'Default function parameter' } },
              ],
              conceptHint: {
                id: 'keyof mengekstrak seluruh kunci properti sebuah tipe menjadi union literal.',
                en: 'keyof extracts all property names of a type as a string literal union.',
              },
              explanation: {
                id: 'Menguasai keyof, generics, dan utility types membuka kekuatan penuh sistem tipe TypeScript.',
                en: 'Mastering keyof, generics, and utility types unlocks the full TypeScript type system.',
              },
            },
            {
              id: 'ts_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi generik agar mengembalikan elemen pertama atau undefined.',
                en: 'Complete the return type of the generic function returning the first element or undefined.',
              },
              codeBefore: 'function head<T>(arr: T[]): ',
              codeAfter: ' | undefined { return arr[0]; }',
              options: ['T', 'any', 'T[]', 'number'],
              correctAnswer: 'T',
              conceptHint: {
                id: 'Elemen tunggal dari array T[] memiliki tipe parameter generik itu sendiri.',
                en: 'A single element from T[] has the generic type parameter itself.',
              },
              explanation: {
                id: 'arr[0] dari array T[] bertipe T (atau undefined jika array kosong).',
                en: 'arr[0] from T[] has type T, or undefined when the array is empty.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u4',
      title: { id: 'Kelas, Enum & Modifier Akses', en: 'Classes, Enums & Access Modifiers' },
      description: {
        id: 'Terapkan public, private, readonly, kelas abstrak, implements, serta const union/enum aman.',
        en: 'Apply public, private, readonly, abstract classes, implements, and type-safe unions/enums.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 4: Kelas & Enum',
          en: 'TypeScript Unit 4 Cheat Sheet: Classes & Enums',
        },
        rules: [
          {
            title: { id: 'Parameter Properties Konstruktor', en: 'Constructor Parameter Properties' },
            description: {
              id: 'Tambahkan private, public, atau readonly langsung di parameter konstruktor untuk mendeklarasikan field.',
              en: 'Prefix constructor params with private, public, or readonly to declare and assign fields in one step.',
            },
            syntax: 'class CourseCard {\n  constructor(public readonly id: string, private xp: number) {}\n}',
          },
          {
            title: { id: 'Kontrak implements', en: 'implements Contracts' },
            description: {
              id: 'Gunakan implements agar TypeScript memeriksa kelas memenuhi seluruh properti dan metode interface.',
              en: 'Use implements so TypeScript verifies a class satisfies an interface contract.',
            },
            syntax: 'class LocalStore implements StoragePort {\n  save(data: string): void {}\n}',
          },
          {
            title: { id: 'Literal Union & as const', en: 'Literal Unions & as const' },
            description: {
              id: 'Objek dengan as const atau enum membatasi pilihan nilai seperti status pelajaran secara ketat.',
              en: 'as const objects or enums strictly constrain domain states like lesson status.',
            },
            syntax: 'const Status = { Locked: "locked", Done: "done" } as const;',
          },
        ],
        exampleTitle: { id: 'Contoh Kelas & Kontrak', en: 'Class & Contract Example' },
        exampleCode: 'interface Trackable { xp: number; }\nclass Learner implements Trackable {\n  constructor(public xp: number) {}\n}',
      },
      lessons: [
        {
          id: 'ts_u4_l1',
          title: { id: 'Modifier Akses & Readonly', en: 'Access Modifiers & Readonly' },
          subtitle: {
            id: 'Melindungi state kelas memakai private, protected, dan readonly.',
            en: 'Protect class state with private, protected, and readonly.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun konstruktor TypeScript dengan parameter property readonly id bertipe string.',
                en: 'Arrange a TypeScript constructor declaring a public readonly string id.',
              },
              blocks: ['readonly', 'id: string)', 'constructor(', 'public', '{}'],
              correctOrder: ['constructor(', 'public', 'readonly', 'id: string)', '{}'],
              conceptHint: {
                id: 'Modifier akses (public) ditulis sebelum readonly lalu nama dan tipe parameter.',
                en: 'Write the access modifier (public) before readonly, then the parameter name and type.',
              },
              explanation: {
                id: 'constructor(public readonly id: string) {} otomatis membuat dan mengisi properti this.id yang read-only.',
                en: 'constructor(public readonly id: string) {} automatically declares and initializes readonly this.id.',
              },
              mistake_diagnosis: {
                id: 'Urutan modifier yang benar adalah public readonly id: string di dalam tanda kurung constructor(...).',
                en: 'The valid modifier order is public readonly id: string inside constructor(...).',
              },
            },
            {
              id: 'ts_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih modifier akses yang hanya mengizinkan kelas itu sendiri dan subkelasnya membaca field.',
                en: 'Choose the access modifier visible to the class itself and its subclasses only.',
              },
              codeBefore: 'class BaseUnit {\n  ',
              codeAfter: ' score = 0;\n}',
              options: ['protected', 'private', 'public', 'internal'],
              correctAnswer: 'protected',
              conceptHint: {
                id: 'private hanya untuk kelas sendiri; modifier ini membuka akses khusus untuk kelas turunan.',
                en: 'private restricts to the declaring class; this modifier also allows subclasses.',
              },
              explanation: {
                id: 'protected menyembunyikan properti dari pemanggil luar sambil tetap dapat diakses subkelas.',
                en: 'protected hides a member from external callers while keeping it accessible to subclasses.',
              },
              mistake_diagnosis: {
                id: 'private memblokir subkelas dan public terbuka bagi semua; gunakan protected untuk pewarisan.',
                en: 'private blocks subclasses and public exposes everywhere; protected allows subclasses.',
              },
            },
            {
              id: 'ts_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar properti readonly setelah objek selesai dibuat.',
                en: 'Tap the line attempting to reassign a readonly property after construction.',
              },
              codeLines: [
                'class Badge { constructor(public readonly id: string) {} }',
                'const b = new Badge("py_1");',
                'b.id = "js_1";',
                'console.log(b.id);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Properti readonly hanya boleh ditetapkan satu kali di dalam konstruktor.',
                en: 'A readonly property can only be assigned during initialization or in the constructor.',
              },
              explanation: {
                id: 'Baris 3 menimpa b.id padahal id bertanda readonly sehingga TypeScript melaporkan error kompilasi.',
                en: 'Line 3 reassigns b.id even though id is readonly, triggering a compile-time error.',
              },
              mistake_diagnosis: {
                id: 'Properti bertanda readonly mencegah perubahan nilai setelah konstruktor selesai dijalankan.',
                en: 'Readonly properties forbid reassignment after the constructor completes.',
              },
            },
            {
              id: 'ts_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur kelas TypeScript dengan kegunaannya.',
                en: 'Match each TypeScript class feature with its role.',
              },
              pairs: [
                { id: 'm1', left: 'private', right: { id: 'Hanya dapat diakses di dalam kelas', en: 'Accessible only within declaring class' } },
                { id: 'm2', left: 'protected', right: { id: 'Dapat diakses kelas & turunannya', en: 'Accessible to class and subclasses' } },
                { id: 'm3', left: 'abstract class', right: { id: 'Kelas dasar yang tak bisa di-new langsung', en: 'Base class that cannot be instantiated directly' } },
                { id: 'm4', left: 'implements', right: { id: 'Memastikan kelas mematuhi interface', en: 'Verifies class satisfies an interface' } },
              ],
              conceptHint: {
                id: 'Kelas abstract menyediakan cetak biru untuk diwarisi oleh kelas konkret.',
                en: 'An abstract class serves as a blueprint meant to be extended by concrete subclasses.',
              },
              explanation: {
                id: 'Modifier akses, abstract class, dan implements membuat arsitektur TypeScript terstruktur.',
                en: 'Access modifiers, abstract classes, and implements keep TypeScript architectures disciplined.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa abstract class tidak dapat diinstansiasi dengan new secara langsung.',
                en: 'Remember an abstract class cannot be directly instantiated with new.',
              },
            },
            {
              id: 'ts_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pastikan kelas OfflineRepo memenuhi kontrak interface CourseRepo.',
                en: 'Ensure OfflineRepo satisfies the CourseRepo interface contract.',
              },
              codeBefore: 'class OfflineRepo ',
              codeAfter: ' CourseRepo {\n  load() { return []; }\n}',
              options: ['implements', 'extends', 'uses', 'matches'],
              correctAnswer: 'implements',
              conceptHint: {
                id: 'Untuk mewarisi kelas gunakan extends; untuk menerapkan interface gunakan kata kunci ini.',
                en: 'Classes extend other classes, and apply interfaces with this keyword.',
              },
              explanation: {
                id: 'implements CourseRepo meminta kompiler memeriksa seluruh metode wajib di OfflineRepo.',
                en: 'implements CourseRepo tells the compiler to verify all required methods on OfflineRepo.',
              },
              mistake_diagnosis: {
                id: 'Kelas tidak bisa memakai extends pada interface; gunakan implements.',
                en: 'A class cannot extend an interface; it must use implements.',
              },
            },
          ],
        },
        {
          id: 'ts_u4_l2',
          title: { id: 'Enum, Literal & as const', en: 'Enums, Literals & as const' },
          subtitle: {
            id: 'Membatasi nilai domain dengan string enum, union literal, dan satisfies.',
            en: 'Constrain domain values using string enums, literal unions, and satisfies.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi string enum ThemeMode dengan anggota Dark dan Light.',
                en: 'Arrange a string enum ThemeMode with Dark and Light members.',
              },
              blocks: ['ThemeMode', '{ Dark = "dark", Light = "light" }', 'enum'],
              correctOrder: ['enum', 'ThemeMode', '{ Dark = "dark", Light = "light" }'],
              conceptHint: {
                id: 'Deklarasi enum dimulai dengan kata kunci enum diikuti nama bertipe PascalCase.',
                en: 'Enum declarations start with enum followed by the PascalCase name and member block.',
              },
              explanation: {
                id: 'String enum menghasilkan nilai teks yang mudah dibaca saat debugging maupun disimpan di JSON.',
                en: 'String enums produce readable values during debugging and JSON serialization.',
              },
              mistake_diagnosis: {
                id: 'Awali deklarasi dengan kata kunci enum, diikuti nama ThemeMode lalu kurung kurawal anggotanya.',
                en: 'Begin with enum, then the name ThemeMode, followed by the brace-enclosed members.',
              },
            },
            {
              id: 'ts_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Bekukan tipe objek agar seluruh propertinya dibaca sebagai literal read-only yang sempit.',
                en: 'Freeze an object literal type so every property is inferred as a narrow readonly literal.',
              },
              codeBefore: 'const ROLES = { admin: "admin", student: "student" } as ',
              codeAfter: ';',
              options: ['const', 'readonly', 'enum', 'literal'],
              correctAnswer: 'const',
              conceptHint: {
                id: 'Assertion dua kata paling populer di TypeScript modern: as ...',
                en: 'The two-word modern TypeScript assertion: as ...',
              },
              explanation: {
                id: 'as const mempersempit tipe string umum menjadi literal exact "admin" dan "student" secara readonly.',
                en: 'as const narrows broad string fields into exact readonly literals "admin" and "student".',
              },
              mistake_diagnosis: {
                id: 'TypeScript menyediakan sintaks as const (bukan as readonly) untuk const assertion.',
                en: 'TypeScript provides as const (not as readonly) for const assertions.',
              },
            },
            {
              id: 'ts_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengirim nilai literal di luar union Locale ("id" | "en").',
                en: 'Tap the line passing a literal outside the Locale union ("id" | "en").',
              },
              codeLines: [
                'type Locale = "id" | "en";',
                'function setLang(lang: Locale) { return lang; }',
                'setLang("id");',
                'setLang("fr");',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Periksa argumen pemanggilan setLang dibandingkan definisi type Locale.',
                en: 'Compare each setLang argument against the Locale union.',
              },
              explanation: {
                id: 'Baris 4 mengirim "fr" yang tidak terdaftar dalam union "id" | "en".',
                en: 'Line 4 passes "fr", which is not assignable to "id" | "en".',
              },
              mistake_diagnosis: {
                id: 'Union literal Locale hanya mengizinkan tepat "id" atau "en"; nilai string lain ditolak saat kompilasi.',
                en: 'The Locale literal union accepts only "id" or "en"; any other string fails type-checking.',
              },
            },
            {
              id: 'ts_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik pengetikan konstanta TypeScript dengan hasilnya.',
                en: 'Match each TypeScript constant typing technique with its result.',
              },
              pairs: [
                { id: 'm1', left: 'as const', right: { id: 'Tipe literal sempit & readonly', en: 'Narrow readonly literal types' } },
                { id: 'm2', left: 'satisfies Config', right: { id: 'Validasi bentuk tanpa melebarkan tipe', en: 'Validates shape while preserving inference' } },
                { id: 'm3', left: 'typeof OBJ', right: { id: 'Mengambil tipe dari nilai runtime', en: 'Extracts TypeScript type from a value' } },
                { id: 'm4', left: 'readonly [number, number]', right: { id: 'Tuple 2 angka yang tidak bisa diubah', en: 'Immutable 2-number tuple' } },
              ],
              conceptHint: {
                id: 'Operator satisfies memvalidasi objek terhadap tipe tanpa menghilangkan detail literal propertinya.',
                en: 'satisfies validates an object against a type while preserving specific literal types.',
              },
              explanation: {
                id: 'as const, satisfies, dan typeof OBJ memberi keamanan tipe ketat tanpa kode berlebih.',
                en: 'as const, satisfies, and typeof OBJ give tight type safety with minimal boilerplate.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa typeof di posisi tipe membaca tipe dari variabel runtime, sedangkan satisfies memvalidasi bentuk nilai.',
                en: 'Remember typeof in type position extracts a variable type, while satisfies validates a value shape.',
              },
            },
            {
              id: 'ts_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Validasi objek tema terhadap Record<string, string> sambil mempertahankan nama kunci pastinya.',
                en: 'Validate a palette against Record<string, string> while keeping exact key inference.',
              },
              codeBefore: 'const palette = { bg: "#181214", accent: "#ff8fa3" } ',
              codeAfter: ' Record<string, string>;',
              options: ['satisfies', 'as', 'extends', 'is'],
              correctAnswer: 'satisfies',
              conceptHint: {
                id: 'Operator TypeScript 4.9+ yang memeriksa kesesuaian tipe tanpa melebarkan inferensi.',
                en: 'The TypeScript 4.9+ operator that checks conformance without widening inferred keys.',
              },
              explanation: {
                id: 'satisfies memastikan semua nilai adalah string sekaligus menjaga palette.bg tetap dikenali.',
                en: 'satisfies verifies all values are strings while keeping palette.bg statically known.',
              },
              mistake_diagnosis: {
                id: 'Memakai as Record<string, string> melebarkan tipe sehingga typo kunci tak terdeteksi; gunakan satisfies.',
                en: 'Using as Record<string, string> widens the type and hides key typos; use satisfies.',
              },
            },
          ],
        },
        {
          id: 'ts_u4_l3',
          title: { id: 'Ujian Unit 4: Kelas & Enum', en: 'Unit 4 Checkpoint: Classes & Enums' },
          subtitle: {
            id: 'Uji penerapan modifier akses, kelas abstrak, enum, dan satisfies.',
            en: 'Test your mastery of access modifiers, abstract classes, enums, and satisfies.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe union kunci dari objek runtime PRESETS.',
                en: 'Arrange a type alias for the union of keys of runtime object PRESETS.',
              },
              blocks: ['typeof PRESETS;', 'type PresetKey =', 'keyof'],
              correctOrder: ['type PresetKey =', 'keyof', 'typeof PRESETS;'],
              conceptHint: {
                id: 'keyof bekerja pada tipe, sehingga objek runtime perlu diubah dulu lewat typeof.',
                en: 'keyof operates on types, so apply typeof to the runtime object first.',
              },
              explanation: {
                id: 'keyof typeof PRESETS otomatis selalu sinkron setiap kali kunci baru ditambahkan ke PRESETS.',
                en: 'keyof typeof PRESETS stays automatically in sync whenever keys are added to PRESETS.',
              },
              mistake_diagnosis: {
                id: 'Urutannya harus keyof typeof PRESETS; (bukan typeof keyof) karena typeof mengubah nilai menjadi tipe.',
                en: 'The order must be keyof typeof PRESETS; (not typeof keyof) because typeof converts the value to a type.',
              },
            },
            {
              id: 'ts_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tandai metode kelas dasar agar wajib diimplementasikan oleh setiap subkelas.',
                en: 'Mark a base class method so every concrete subclass must implement it.',
              },
              codeBefore: 'abstract class LessonRunner {\n  ',
              codeAfter: ' run(): void;\n}',
              options: ['abstract', 'virtual', 'required', 'override'],
              correctAnswer: 'abstract',
              conceptHint: {
                id: 'Kata kunci yang sama dengan penanda kelas dasar tersebut.',
                en: 'The same keyword used to mark the enclosing base class.',
              },
              explanation: {
                id: 'Metode abstract tidak memiliki isi di kelas induk dan memaksa subkelas menyediakannya.',
                en: 'An abstract method has no body on the base class and requires subclasses to implement it.',
              },
              mistake_diagnosis: {
                id: 'TypeScript memakai kata kunci abstract (bukan virtual atau required) untuk metode kontrak subkelas.',
                en: 'TypeScript uses abstract (not virtual or required) for subclass contract methods.',
              },
            },
            {
              id: 'ts_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mencoba membuat instance langsung dari abstract class.',
                en: 'Tap the line attempting to instantiate an abstract class directly.',
              },
              codeLines: [
                'abstract class Shape { abstract area(): number; }',
                'class Square extends Shape { area() { return 4; } }',
                'const a = new Square();',
                'const b = new Shape();',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Hanya kelas konkret (Square) yang boleh dipanggil dengan operator new.',
                en: 'Only concrete classes (Square) can be instantiated with new.',
              },
              explanation: {
                id: 'Baris 4 memanggil new Shape() padahal Shape adalah abstract class.',
                en: 'Line 4 calls new Shape(), which is forbidden because Shape is abstract.',
              },
              mistake_diagnosis: {
                id: 'Abstract class hanya bisa diwarisi lewat extends, tidak pernah bisa dibuat langsung dengan new.',
                en: 'An abstract class can only be extended, never instantiated directly with new.',
              },
            },
            {
              id: 'ts_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola OOP & Enum TypeScript dengan fungsinya.',
                en: 'Match each TypeScript OOP or Enum pattern with its behavior.',
              },
              pairs: [
                { id: 'm1', left: 'override render()', right: { id: 'Memastikan metode benar-benar menimpa induk', en: 'Verifies method overrides a superclass member' } },
                { id: 'm2', left: 'static version = 2', right: { id: 'Properti milik kelas, bukan instance', en: 'Property on the class itself' } },
                { id: 'm3', left: 'ReadonlyArray<string>', right: { id: 'Array tanpa metode mutasi push/pop', en: 'Array disallowing push/pop mutations' } },
                { id: 'm4', left: 'enum Dir { Up = "UP" }', right: { id: 'String enum eksplisit', en: 'Explicit string enum' } },
              ],
              conceptHint: {
                id: 'ReadonlyArray melarang mutasi seperti .push() atau .splice() pada level tipe.',
                en: 'ReadonlyArray disallows mutating methods like .push() at compile time.',
              },
              explanation: {
                id: 'override, static, ReadonlyArray, dan string enum memperketat keamanan basis kode besar.',
                en: 'override, static, ReadonlyArray, and string enums harden large TypeScript codebases.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali peran override (cek penimpaan metode induk) dan ReadonlyArray (cegah mutasi array).',
                en: 'Review override (checks parent method match) and ReadonlyArray (prevents array mutation).',
              },
            },
            {
              id: 'ts_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lindungi array parameter agar pemanggil yakin daftar tidak akan dimutasi di dalam fungsi.',
                en: 'Protect an array parameter so callers know it will not be mutated inside the function.',
              },
              codeBefore: 'function countStars(stars: ',
              codeAfter: ' number[]): number { return stars.length; }',
              options: ['readonly', 'const', 'fixed', 'final'],
              correctAnswer: 'readonly',
              conceptHint: {
                id: 'Modifier delapan huruf yang diletakkan tepat sebelum number[].',
                en: 'The eight-letter modifier placed right before number[].',
              },
              explanation: {
                id: 'readonly number[] melarang stars.push() di dalam fungsi sehingga aman dari efek samping.',
                en: 'readonly number[] forbids stars.push() inside the function, preventing accidental mutation.',
              },
              mistake_diagnosis: {
                id: 'TypeScript memakai modifier readonly (bukan const atau final) pada tipe array parameter.',
                en: 'TypeScript uses readonly (not const or final) on immutable array parameter types.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ts_u5',
      title: { id: 'Type Guards, Mapped Types & Async', en: 'Type Guards, Mapped Types & Async Typing' },
      description: {
        id: 'Tulis custom type predicates (x is T), discriminated unions, mapped types, dan tipe Promise/Async.',
        en: 'Write custom type predicates (x is T), discriminated unions, mapped types, and typed Promises.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan TypeScript Unit 5: Type Guards & Async',
          en: 'TypeScript Unit 5 Cheat Sheet: Type Guards & Async',
        },
        rules: [
          {
            title: { id: 'Custom Type Predicate (x is T)', en: 'Custom Type Predicates (x is T)' },
            description: {
              id: 'Kembalikan x is Tipe agar blok if otomatis mempersempit variabel menjadi Tipe.',
              en: 'Return x is TargetType so if-branches automatically narrow the variable.',
            },
            syntax: 'function isCourse(v: unknown): v is Course {\n  return typeof v === "object" && v !== null && "id" in v;\n}',
          },
          {
            title: { id: 'Discriminated Union & Exhaustiveness', en: 'Discriminated Unions & Exhaustiveness' },
            description: {
              id: 'Gunakan field pembeda seperti type atau kind lalu tangani seluruh cabang dengan switch.',
              en: 'Tag union variants with a shared literal field like type and handle every branch in a switch.',
            },
            syntax: 'type Result = { ok: true; xp: number } | { ok: false; err: string };',
          },
          {
            title: { id: 'Async & Awaited<T>', en: 'Async & Awaited<T>' },
            description: {
              id: 'Fungsi async selalu mengembalikan Promise<T>, dan Awaited<P> mengekstrak tipe nilai dalamnya.',
              en: 'async functions always return Promise<T>, and Awaited<P> unwraps the resolved type.',
            },
            syntax: 'async function loadCourse(id: string): Promise<Course | null> { ... }',
          },
        ],
        exampleTitle: { id: 'Contoh Discriminated Union', en: 'Discriminated Union Example' },
        exampleCode: 'type LoadState = { status: "loading" } | { status: "ready"; count: number };\nfunction label(s: LoadState) {\n  return s.status === "ready" ? `${s.count}` : "...";\n}',
      },
      lessons: [
        {
          id: 'ts_u5_l1',
          title: { id: 'Custom Type Guards & Discriminated Union', en: 'Type Guards & Discriminated Unions' },
          subtitle: {
            id: 'Mempersempit unknown dengan x is T dan menangani state dengan aman.',
            en: 'Narrow unknown values with x is T and model states with discriminated unions.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header custom type guard isString yang mempersempit unknown menjadi string.',
                en: 'Arrange a custom type guard header isString narrowing unknown to string.',
              },
              blocks: ['v is string', 'function isString(v: unknown):', '{ return typeof v === "string"; }'],
              correctOrder: ['function isString(v: unknown):', 'v is string', '{ return typeof v === "string"; }'],
              conceptHint: {
                id: 'Type predicate (v is string) ditulis tepat pada posisi tipe kembalian fungsi.',
                en: 'The type predicate (v is string) sits in the function return type position.',
              },
              explanation: {
                id: 'Predikat v is string memberi tahu kompiler bahwa di dalam cabang true, v pasti bertipe string.',
                en: 'The v is string predicate informs TypeScript that v is narrowed to string inside true branches.',
              },
              mistake_diagnosis: {
                id: 'Letakkan predikat v is string tepat setelah titik dua tipe kembalian fungsi sebelum blok isi.',
                en: 'Place v is string directly after the return type colon and before the function body.',
              },
            },
            {
              id: 'ts_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci type predicate pada fungsi pemeriksa tipe.',
                en: 'Complete the keyword forming a custom type predicate.',
              },
              codeBefore: 'function isUser(val: unknown): val ',
              codeAfter: ' User { return Boolean(val); }',
              options: ['is', 'as', 'extends', 'typeof'],
              correctAnswer: 'is',
              conceptHint: {
                id: 'Kata kunci dua huruf yang menghubungkan nama parameter dengan tipe target.',
                en: 'The two-letter keyword linking the parameter name to the narrowed type.',
              },
              explanation: {
                id: 'val is User mengaktifkan narrowing otomatis setiap kali isUser(x) dipakai dalam if atau filter.',
                en: 'val is User enables automatic narrowing whenever isUser(x) is checked in if or filter.',
              },
              mistake_diagnosis: {
                id: 'as melakukan paksaan tipe (type assertion), sedangkan custom type guard memakai kata kunci is.',
                en: 'as performs a type assertion, whereas custom type guards require the keyword is.',
              },
            },
            {
              id: 'ts_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengakses properti data tanpa mengecek field pembeda status === "ready".',
                en: 'Tap the line accessing data without narrowing the discriminated union first.',
              },
              codeLines: [
                'type State = { status: "idle" } | { status: "ready"; data: string };',
                'function show(s: State): string {',
                '  return s.data;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Pada varian { status: "idle" }, properti data tidak ada.',
                en: 'The { status: "idle" } variant does not have a data property.',
              },
              explanation: {
                id: 'Baris 3 langsung membaca s.data sebelum mengecek if (s.status === "ready").',
                en: 'Line 3 reads s.data before checking if (s.status === "ready").',
              },
              mistake_diagnosis: {
                id: 'Pada discriminated union, selalu periksa tag pembeda (s.status) sebelum mengakses field milik salah satu varian.',
                en: 'Always narrow on the discriminant tag (s.status) before reading variant-specific fields.',
              },
            },
            {
              id: 'ts_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik narrowing TypeScript dengan contohnya.',
                en: 'Match each TypeScript narrowing tool with its example.',
              },
              pairs: [
                { id: 'm1', left: '"xp" in obj', right: { id: 'Cek keberadaan properti pada objek', en: 'Checks property presence on an object' } },
                { id: 'm2', left: 'x is Course', right: { id: 'Custom type guard return predicate', en: 'Custom type guard return predicate' } },
                { id: 'm3', left: 'never', right: { id: 'Memastikan switch menangani semua cabang', en: 'Checks switch exhaustiveness' } },
                { id: 'm4', left: 'Array.isArray(x)', right: { id: 'Mempersempit union menjadi array', en: 'Narrows union to an array' } },
              ],
              conceptHint: {
                id: 'Menugaskan cabang default switch ke tipe never memastikan tidak ada varian union yang terlewat.',
                en: 'Assigning a switch default to never guarantees every union variant was handled.',
              },
              explanation: {
                id: 'Operator in, predikat is, Array.isArray, dan exhaustiveness check never mencegah bug runtime.',
                en: 'The in operator, is predicates, Array.isArray, and never exhaustiveness checks prevent runtime bugs.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan "xp" in obj untuk cek properti dan never untuk memastikan semua kasus union sudah ditangani.',
                en: 'Match "xp" in obj to property checks and never to exhaustive switch checks.',
              },
            },
            {
              id: 'ts_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Periksa apakah objek tidak dikenal memiliki properti "lessons" secara aman.',
                en: 'Safely check whether an object contains a "lessons" property.',
              },
              codeBefore: 'if ("lessons" ',
              codeAfter: ' unit) { console.log(unit.lessons); }',
              options: ['in', 'of', 'has', 'on'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Operator dua huruf JavaScript yang juga dikenali TypeScript untuk type narrowing.',
                en: 'The two-letter JavaScript operator that TypeScript uses for property narrowing.',
              },
              explanation: {
                id: '"lessons" in unit mempersempit tipe union ke anggota yang memiliki properti lessons.',
                en: '"lessons" in unit narrows a union to variants defining a lessons property.',
              },
              mistake_diagnosis: {
                id: 'Gunakan operator in ("prop" in obj) untuk narrowing properti di TypeScript, bukan of atau has.',
                en: 'Use the in operator ("prop" in obj) for property narrowing, not of or has.',
              },
            },
          ],
        },
        {
          id: 'ts_u5_l2',
          title: { id: 'Mapped Types & Async Typing', en: 'Mapped Types & Async Typing' },
          subtitle: {
            id: 'Mengetik Promise<T>, Awaited<T>, dan mentransformasi tipe secara dinamis.',
            en: 'Type Promise<T>, Awaited<T>, and transform object types via mapped types.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'ts_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tanda tangan fungsi async loadCourse yang mengembalikan Promise<Course | null>.',
                en: 'Arrange an async loadCourse signature returning Promise<Course | null>.',
              },
              blocks: ['loadCourse(id: string):', 'async function', 'Promise<Course | null>'],
              correctOrder: ['async function', 'loadCourse(id: string):', 'Promise<Course | null>'],
              conceptHint: {
                id: 'Fungsi async wajib mendeklarasikan tipe kembalian yang dibungkus Promise<...>.',
                en: 'An async function must declare its return type wrapped in Promise<...>.',
              },
              explanation: {
                id: 'async function loadCourse(id: string): Promise<Course | null> menjelaskan kemungkinan hasil atau null secara jujur.',
                en: 'async function loadCourse(id: string): Promise<Course | null> models both found and missing courses cleanly.',
              },
              mistake_diagnosis: {
                id: 'Urutan tanda tangan adalah async function, nama dan parameter diikuti titik dua, lalu Promise<Course | null>.',
                en: 'Order the signature as async function, name(params):, then Promise<Course | null>.',
              },
            },
            {
              id: 'ts_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan utility type bawaan TypeScript untuk membongkar tipe hasil dari Promise<Course>.',
                en: 'Use the built-in TypeScript utility that unwraps the resolved type of Promise<Course>.',
              },
              codeBefore: 'type ResolvedCourse = ',
              codeAfter: '<Promise<Course>>;',
              options: ['Awaited', 'Unwrap', 'Resolved', 'ReturnType'],
              correctAnswer: 'Awaited',
              conceptHint: {
                id: 'Nama utility ini berasal dari kata await untuk membuka bungkus Promise.',
                en: 'This utility name mirrors the await keyword for unwrapping Promises.',
              },
              explanation: {
                id: 'Awaited<Promise<Course>> menghasilkan tipe Course bahkan untuk Promise bersarang.',
                en: 'Awaited<Promise<Course>> recursively unwraps nested Promises to yield Course.',
              },
              mistake_diagnosis: {
                id: 'TypeScript menyediakan utility bawaan Awaited<T> untuk membongkar tipe di dalam Promise.',
                en: 'TypeScript provides built-in Awaited<T> to unwrap a Promise type.',
              },
            },
            {
              id: 'ts_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris fungsi async yang lupa membungkus tipe kembaliannya dengan Promise<...>.',
                en: 'Tap the async function line forgetting to wrap its return type in Promise<...>.',
              },
              codeLines: [
                'async function getStars(): number {',
                '  return 12;',
                '}',
                'const p = getStars();',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Setiap fungsi async secara otomatis selalu mengembalikan Promise saat runtime.',
                en: 'Every async function always returns a Promise at runtime.',
              },
              explanation: {
                id: 'Baris 1 harus menulis Promise<number> sebagai tipe kembalian karena fungsi bertanda async.',
                en: 'Line 1 must declare Promise<number> as the return type because the function is async.',
              },
              mistake_diagnosis: {
                id: 'Tipe kembalian fungsi async di TypeScript tidak boleh primitif mentah seperti number; harus Promise<number>.',
                en: 'An async function return type in TypeScript cannot be a bare primitive like number; it must be Promise<number>.',
              },
            },
            {
              id: 'ts_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe utilitas lanjutan TypeScript dengan hasilnya.',
                en: 'Match each advanced TypeScript utility type with its result.',
              },
              pairs: [
                { id: 'm1', left: 'ReturnType<typeof fn>', right: { id: 'Mengambil tipe kembalian fungsi fn', en: 'Extracts the return type of fn' } },
                { id: 'm2', left: 'Awaited<Promise<T>>', right: { id: 'Membongkar tipe T dari Promise', en: 'Unwraps T from a Promise' } },
                { id: 'm3', left: 'NonNullable<T>', right: { id: 'Menghapus null dan undefined dari union', en: 'Strips null and undefined from a union' } },
                { id: 'm4', left: '{ [K in keyof T]: boolean }', right: { id: 'Mapped type mengubah semua nilai jadi boolean', en: 'Mapped type turning all fields to boolean' } },
              ],
              conceptHint: {
                id: 'Mapped type memakai sintaks [K in keyof T] untuk mengulang setiap kunci tipe T.',
                en: 'Mapped types iterate every key of T using [K in keyof T].',
              },
              explanation: {
                id: 'ReturnType, Awaited, NonNullable, dan mapped types menghindari penulisan tipe berulang.',
                en: 'ReturnType, Awaited, NonNullable, and mapped types eliminate redundant type definitions.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan [K in keyof T] sebagai mapped type dan NonNullable<T> untuk menghapus null/undefined.',
                en: 'Match [K in keyof T] to mapped types and NonNullable<T> to stripping null/undefined.',
              },
            },
            {
              id: 'ts_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi mapped type yang memetakan setiap kunci K dari tipe T menjadi tipe boolean.',
                en: 'Complete the mapped type mapping every key K of T to boolean.',
              },
              codeBefore: 'type Flags<T> = { [K ',
              codeAfter: ' keyof T]: boolean };',
              options: ['in', 'of', 'extends', 'is'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Mapped type mengiterasi anggota union keyof T menggunakan kata kunci dua huruf.',
                en: 'Mapped types iterate over the keyof T union with a two-letter keyword.',
              },
              explanation: {
                id: '[K in keyof T]: boolean menghasilkan objek baru dengan seluruh kunci T bernilai boolean.',
                en: '[K in keyof T]: boolean produces a new object type mapping every key of T to boolean.',
              },
              mistake_diagnosis: {
                id: 'Sintaks baku mapped type di TypeScript adalah [K in keyof T], bukan of atau extends.',
                en: 'TypeScript mapped type syntax requires [K in keyof T], not of or extends.',
              },
            },
          ],
        },
        {
          id: 'ts_u5_l3',
          title: { id: 'Ujian Akhir TypeScript: Arsitektur Tipe', en: 'TypeScript Final Checkpoint: Type Architecture' },
          subtitle: {
            id: 'Tuntaskan ujian puncak Unit 5 untuk menguasai seluruh jalur TypeScript.',
            en: 'Finish the Unit 5 final checkpoint to complete the full TypeScript track.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'ts_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tipe generik ApiResult<T> berbentuk discriminated union sukses atau error.',
                en: 'Arrange a generic discriminated union ApiResult<T> for success or error.',
              },
              blocks: ['{ ok: true; data: T }', 'type ApiResult<T> =', '| { ok: false; error: string };'],
              correctOrder: ['type ApiResult<T> =', '{ ok: true; data: T }', '| { ok: false; error: string };'],
              conceptHint: {
                id: 'Pisahkan dua varian objek menggunakan simbol pipe (|) setelah deklarasi type.',
                en: 'Separate the two object variants with the union pipe (|) after the alias declaration.',
              },
              explanation: {
                id: 'ApiResult<T> membuat penanganan sukses dan gagal wajib dicek lewat if (res.ok).',
                en: 'ApiResult<T> forces callers to check if (res.ok) before accessing res.data.',
              },
              mistake_diagnosis: {
                id: 'Mulai dari type ApiResult<T> =, lalu cabang pertama, dan akhiri dengan cabang | { ok: false; ... }.',
                en: 'Begin with type ApiResult<T> =, then the ok: true branch, ending with | { ok: false; ... }.',
              },
            },
            {
              id: 'ts_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe yang lebih aman daripada any saat menerima data JSON mentah yang belum divalidasi.',
                en: 'Choose the safer alternative to any when receiving unvalidated JSON input.',
              },
              codeBefore: 'function validateBackup(raw: ',
              codeAfter: '): boolean { return typeof raw === "object" && raw !== null; }',
              options: ['unknown', 'any', 'object', 'never'],
              correctAnswer: 'unknown',
              conceptHint: {
                id: 'Tipe ini memaksa kamu melakukan narrowing sebelum membaca properti apa pun.',
                en: 'This top type forces you to narrow the value before reading any properties.',
              },
              explanation: {
                id: 'unknown menjaga keamanan tipe pada batas I/O seperti JSON.parse() tanpa mematikan pemeriksaan kompiler.',
                en: 'unknown preserves type safety at I/O boundaries like JSON.parse() without disabling checks.',
              },
              mistake_diagnosis: {
                id: 'any mematikan seluruh pemeriksaan tipe TypeScript; selalu gunakan unknown untuk data luar yang belum diverifikasi.',
                en: 'any disables type checking entirely; prefer unknown for untrusted external data.',
              },
            },
            {
              id: 'ts_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang kehilangan pemeriksaan null sebelum memanggil .toUpperCase() pada tipe opsional.',
                en: 'Tap the line missing a null check before calling .toUpperCase() on an optional value.',
              },
              codeLines: [
                'function formatTitle(title: string | undefined): string {',
                '  const safe = title ?? "Tanpa Judul";',
                '  const bad = title.toUpperCase();',
                '  return safe;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel title masih bisa bernilai undefined pada baris 3.',
                en: 'title may still be undefined when line 3 runs.',
              },
              explanation: {
                id: 'Baris 3 memanggil title.toUpperCase() tanpa narrowing; seharusnya gunakan safe.toUpperCase() atau title?.toUpperCase().',
                en: 'Line 3 calls title.toUpperCase() without narrowing; call safe.toUpperCase() or title?.toUpperCase().',
              },
              mistake_diagnosis: {
                id: 'Di mode strictNullChecks, nilai string | undefined harus dipersempit dulu atau memakai ?. sebelum memanggil metode.',
                en: 'Under strictNullChecks, string | undefined must be narrowed or accessed with ?. before calling methods.',
              },
            },
            {
              id: 'ts_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan praktik terbaik TypeScript produksi dengan manfaatnya.',
                en: 'Match each production TypeScript best practice with its benefit.',
              },
              pairs: [
                { id: 'm1', left: 'unknown', right: { id: 'Mewajibkan validasi data eksternal', en: 'Forces validation of external data' } },
                { id: 'm2', left: 'import type { Course }', right: { id: 'Dihapus total dari output JS runtime', en: 'Erased completely from runtime JS bundle' } },
                { id: 'm3', left: 'Record<string, number>', right: { id: 'Peta kunci string ke angka terketik', en: 'Typed string-to-number map' } },
                { id: 'm4', left: 'Partial<Settings>', right: { id: 'Pembaruan sebagian konfigurasi', en: 'Partial settings update payload' } },
              ],
              conceptHint: {
                id: 'import type memastikan bundler tidak memasukkan impor tipe ke berkas JavaScript hasil build.',
                en: 'import type guarantees the bundler strips type-only imports from emitted JavaScript.',
              },
              explanation: {
                id: 'import type, unknown, Record, dan Partial adalah ciri khas proyek TypeScript yang rapi dan cepat.',
                en: 'import type, unknown, Record, and Partial are hallmarks of clean, fast TypeScript projects.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa import type hanya ada saat kompilasi dan dihapus sepenuhnya dari bundle JavaScript.',
                en: 'Remember import type exists only at compile time and is stripped from the JS bundle.',
              },
            },
            {
              id: 'ts_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Impor hanya definisi tipe Course tanpa membawa kode runtime ke dalam bundle.',
                en: 'Import only the Course type definition with zero runtime bundle cost.',
              },
              codeBefore: 'import ',
              codeAfter: ' { Course } from "./types";',
              options: ['type', 'only', 'interface', 'static'],
              correctAnswer: 'type',
              conceptHint: {
                id: 'Kata kunci empat huruf tepat setelah import untuk impor khusus tipe.',
                en: 'The four-letter modifier placed right after import for type-only imports.',
              },
              explanation: {
                id: 'import type { Course } membuat batas antara tipe kompilasi dan kode runtime menjadi eksplisit.',
                en: 'import type { Course } keeps compile-time types cleanly separated from runtime imports.',
              },
              mistake_diagnosis: {
                id: 'TypeScript menyediakan sintaks import type { ... } untuk mengimpor tipe tanpa biaya runtime.',
                en: 'TypeScript uses import type { ... } for zero-runtime type-only imports.',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const typescriptCourse: Course = composeExpandedCourse(
  baseTypescriptCourse,
  typescriptExpansion,
  typescriptAdvanced,
  typescriptMastery,
  typescriptCapstone
);

import { CourseCapstonePack } from './composeCourse';
import {
  buildUnit,
  qArrange,
  qBool,
  qBug,
  qFill,
  qMatch,
  qMulti,
  qPredict,
  qType,
  t,
} from './unitBuilder';

export const typescriptCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'Template Literal, Satisfies & Pola Produksi',
    'Template Literals, Satisfies & Production Patterns'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari anotasi tipe hingga Type Predicates, Branded Types, Module Augmentation, dan Ujian Final.',
    '16 complete units (80 levels): from type annotations to Type Predicates, Branded Types, Module Augmentation, and the Final Boss.'
  ),
  capstoneUnits: [
    buildUnit({
      id: 'ts_u13',
      title: t('Type Predicates & Assertion Functions', 'Type Predicates & Assertion Functions'),
      description: t(
        'Sempitkan tipe secara presisi memakai x is User, asserts x is T, operator in, serta pengecekan exhaustive never.',
        'Narrow types precisely with x is User predicates, asserts x is T, in checks, and exhaustive never guards.'
      ),
      cheatTitle: t(
        'Ringkasan TypeScript Unit 13: Predicates & Assertions',
        'TypeScript Unit 13 Cheat Sheet: Predicates & Assertions'
      ),
      rules: [
        {
          title: t('Type Predicate x is T', 'Type Predicate x is T'),
          description: t(
            'Fungsi ber-return x is User memberi tahu kompiler bahwa x bertipe User di cabang true.',
            'A function returning x is User tells the compiler x is a User inside the true branch.'
          ),
          syntax: 'function isUser(x: unknown): x is User { ... }',
        },
        {
          title: t('Assertion Function asserts x is T', 'Assertion Function asserts x is T'),
          description: t(
            'Assertion function melempar error jika gagal dan mempersempit tipe untuk baris berikutnya.',
            'An assertion function throws on failure and narrows the type for all following lines.'
          ),
          syntax: 'function assertStr(x: unknown): asserts x is string {}',
        },
        {
          title: t('Narrowing dengan Operator in', 'Narrowing with the in Operator'),
          description: t(
            'Operator "prop" in obj membedakan anggota union berdasarkan keberadaan properti unik.',
            'The "prop" in obj check distinguishes union members by unique property presence.'
          ),
          syntax: 'if ("role" in account) { account.role; }',
        },
        {
          title: t('Exhaustiveness Check never', 'Exhaustiveness Check with never'),
          description: t(
            'Menetapkan cabang default ke never memaksa error kompilasi bila varian union baru terlupa.',
            'Assigning the default branch to never forces a compile error if a new union variant is missed.'
          ),
          syntax: 'function unreachable(x: never): never { throw x; }',
        },
      ],
      exampleTitle: t('Contoh Predicate & Exhaustive never', 'Predicate & Exhaustive never Example'),
      exampleCode:
        'type Box = { kind: "box"; w: number };\ntype Shape = { kind: "dot" } | Box;\nfunction isBox(s: Shape): s is Box {\n  return "w" in s;\n}\nfunction fail(x: never): never {\n  throw new Error(String(x));\n}',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'ts_u13_l1',
          title: t('Type Predicates (x is User)', 'Type Predicates (x is User)'),
          subtitle: t(
            'Menulis type guard kustom yang bekerja mulus bersama if dan Array.filter().',
            'Author custom type guards that work seamlessly with if checks and Array.filter().'
          ),
          questions: [
            qArrange(
              'ts_u13_l1_q1',
              t(
                'Susun signature fungsi type predicate isUser yang menerima input unknown.',
                'Arrange the type predicate signature isUser taking an unknown input.'
              ),
              ['function', 'isUser(x: unknown):', 'x is User', '{ return Boolean(x); }'],
              t(
                'Tipe kembalian type predicate ditulis dengan pola <parameter> is <TipeTarget>.',
                'A type predicate return type uses the syntax <param> is <TargetType>.'
              ),
              t(
                'x is User memberi sinyal ke TypeScript bahwa cabang true menjamin x bertipe User.',
                'x is User signals to TypeScript that the true branch guarantees x has type User.'
              ),
              t(
                'Pastikan nama parameter x di return type persis sama dengan nama parameter fungsinya.',
                'Ensure the parameter name x in x is User matches the function parameter name.'
              )
            ),
            qFill(
              'ts_u13_l1_q2',
              t(
                'Lengkapi kata kunci dua huruf untuk mendeklarasikan tipe kembalian type predicate.',
                'Complete the two-letter keyword declaring a type predicate return annotation.'
              ),
              'function isString(v: unknown): v ',
              ' string {\n  return typeof v === "string";\n}',
              ['is', 'as', 'in', 'of'],
              'is',
              t(
                'Kata kunci ini menghubungkan parameter v dengan tipe hasil penyempitan string.',
                'This keyword links parameter v to its narrowed type string.'
              ),
              t(
                'v is string membuat TypeScript otomatis mempersempit tipe v menjadi string setelah if (isString(v)).',
                'v is string lets TypeScript narrow v to string automatically inside if (isString(v)).'
              ),
              t(
                'Jangan gunakan as (type assertion) pada signature return; type predicate memakai kata kunci is.',
                'Do not use as (type assertion) in the return type; type predicates require is.'
              )
            ),
            qPredict(
              'ts_u13_l1_q3',
              t(
                'Apa tipe yang disimpulkan TypeScript untuk variabel clean pada potongan kode berikut?',
                'What type does TypeScript infer for clean in the snippet below?'
              ),
              'const raw: (string | null)[] = ["a", null, "b"];\nconst isText = (v: string | null): v is string => v !== null;\nconst clean = raw.filter(isText);',
              ['string[]', '(string | null)[]', 'unknown[]', 'null[]'],
              'string[]',
              t(
                'Overload Array.prototype.filter mengenali fungsi type predicate v is string.',
                'Array.prototype.filter has a specialized overload for type predicate callbacks.'
              ),
              t(
                'Berkat predicate v is string, tipe hasil raw.filter(isText) otomatis menyempit menjadi string[].',
                'Because of v is string, raw.filter(isText) narrows cleanly to string[].'
              ),
              t(
                'Type predicate pada filter() menghilangkan kebutuhan cast as string[] yang tidak aman.',
                'Using a type predicate with filter() avoids unsafe as string[] type casts.'
              )
            ),
            qBool(
              'ts_u13_l1_q4',
              t(
                'Evaluasi apakah TypeScript memverifikasi logika runtime di dalam tubuh type predicate.',
                'Evaluate whether TypeScript fully proves the runtime logic inside a type predicate body.'
              ),
              t(
                'Jika tubuh fungsi x is User salah mengembalikan true untuk angka, TypeScript tetap mempercayai klaim predicate tersebut.',
                'If an x is User function mistakenly returns true for a number, TypeScript still trusts that predicate claim.'
              ),
              true,
              t(
                'Type predicate adalah kontrak yang dipercaya kompiler atas tanggung jawab programmer.',
                'A type predicate is a contract the compiler trusts the author to implement accurately.'
              ),
              t(
                'Benar! Kompiler tidak membuktikan kebenaran logika runtime di dalam guard, jadi tulis cek yang cermat.',
                'True! The compiler cannot prove arbitrary runtime checks, so guard bodies must be written carefully.'
              ),
              t(
                'Selalu uji unit type guard kustom terhadap input null, primitif, dan objek parsial.',
                'Always unit-test custom type guards with null, primitives, and malformed objects.'
              )
            ),
            qType(
              'ts_u13_l1_q5',
              'typescript',
              t(
                'Ketik anotasi return type predicate untuk memeriksa bahwa parameter val bertipe number.',
                'Type the return type predicate asserting that parameter val is a number.'
              ),
              ['val is number'],
              t(
                'Tulis nama parameter val diikuti kata kunci is lalu tipe number.',
                'Write parameter name val followed by is and the type number.'
              ),
              t(
                'val is number memberi tahu TypeScript agar mempersempit val ke number di blok true.',
                'val is number instructs TypeScript to narrow val to number in the true branch.'
              ),
              t(
                'Periksa ejaan tipe primitif huruf kecil: number, bukan Number.',
                'Check lowercase primitive spelling: number, not Number.'
              ),
              {
                codePrefix: 'function isNum(val: unknown): ',
                codeSuffix: ' {\n  return typeof val === "number";\n}',
                placeholder: 'val is number',
                helperChips: ['val', 'is', 'number'],
              }
            ),
          ],
        },
        {
          id: 'ts_u13_l2',
          title: t('Assertion Functions (asserts x is T)', 'Assertion Functions (asserts x is T)'),
          subtitle: t(
            'Memvalidasi invarian runtime dan mempersempit tipe untuk sisa fungsi secara otomatis.',
            'Validate runtime invariants and narrow types for the remainder of a function automatically.'
          ),
          questions: [
            qBug(
              'ts_u13_l2_q1',
              t(
                'Ketuk baris yang menyebabkan error TypeScript karena assertion function tidak memakai anotasi tipe eksplisit saat berupa const arrow.',
                'Tap the line that triggers a TypeScript error because an assertion arrow function lacks an explicit type annotation.'
              ),
              [
                'const assertOk = (v: unknown): asserts v is string => {',
                '  if (typeof v !== "string") throw new Error("bad");',
                '};',
                'function run(x: unknown) {',
                '  assertOk(x);',
                '  return x.toUpperCase();',
                '}',
              ],
              4,
              t(
                'TypeScript mensyaratkan assertion function ditulis dengan deklarasi function atau variabel beranotasi tipe eksplisit.',
                'TypeScript requires assertion functions to be declared with function or an explicitly typed const.'
              ),
              t(
                'Baris 5 memicu TS2775 ("Assertions require every name in the call target to be declared with an explicit type annotation").',
                'Line 5 triggers TS2775 because const assertOk needs an explicit variable type or function declaration.'
              ),
              t(
                'Gunakan function assertOk(v: unknown): asserts v is string { ... } agar TS2775 tidak muncul.',
                'Prefer function assertOk(v: unknown): asserts v is string { ... } to satisfy TS2775.'
              )
            ),
            qMatch(
              'ts_u13_l2_q2',
              t(
                'Cocokkan bentuk guard TypeScript dengan pola pemakaiannya.',
                'Match each TypeScript guard style with how it is used.'
              ),
              [
                ['x is User', 'Dipakai di kondisi if (...) dan filter', 'Used inside if (...) and filter'],
                ['asserts x is User', 'Melempar error bila bukan User', 'Throws an error if not User'],
                ['asserts cond', 'Menjamin ekspresi boolean true', 'Guarantees a boolean condition holds'],
                ['never', 'Fungsi yang selalu throw atau loop', 'Function that always throws or loops'],
              ],
              t(
                'Bedakan guard yang mengembalikan boolean dari assertion yang melempar exception.',
                'Separate boolean-returning guards from throwing assertion functions.'
              ),
              t(
                'Type predicates bercabang lewat if, sedangkan assertion function menyempitkan tipe secara linear.',
                'Type predicates narrow inside branches, while assertion functions narrow linearly onward.'
              ),
              t(
                'Periksa kembali: asserts cond memeriksa kondisi boolean, sedangkan asserts x is T mempersempit tipe x.',
                'Review: asserts cond narrows a condition, while asserts x is T narrows parameter x.'
              )
            ),
            qMulti(
              'ts_u13_l2_q3',
              t(
                'Pilih SEMUA syarat penting ketika membuat assertion function di TypeScript.',
                'Select ALL key rules when writing an assertion function in TypeScript.'
              ),
              [
                ['a', 'Harus melempar error (throw) jika kondisi tidak terpenuhi', 'Must throw an error when the condition fails'],
                ['b', 'Gunakan deklarasi function atau anotasi tipe variabel eksplisit', 'Use a function declaration or explicit variable type annotation'],
                ['c', 'Mempersempit tipe variabel pada semua baris setelah pemanggilannya', 'Narrows the variable type for all lines following the call'],
                ['d', 'Wajib mengembalikan nilai boolean true saat sukses', 'Must return boolean true on success'],
              ],
              ['a', 'b', 'c'],
              t(
                'Assertion function bertipe kembalian void secara runtime (cukup selesai tanpa throw).',
                'Assertion functions return void at runtime (simply returning normally without throwing).'
              ),
              t(
                'Assertion function harus throw saat gagal, beranotasi eksplisit, dan mempersempit sisa blok.',
                'Assertion functions throw on failure, require explicit declaration, and narrow subsequent lines.'
              ),
              t(
                'Jangan mengembalikan boolean dari assertion function; return type-nya adalah asserts ... (void).',
                'Do not return booleans from assertion functions; their runtime return is void.'
              )
            ),
            qFill(
              'ts_u13_l2_q4',
              t(
                'Lengkapi kata kunci TypeScript untuk membuat fungsi assertDefined mempersempit val menjadi non-null.',
                'Complete the TypeScript keyword so assertDefined narrows val to non-null.'
              ),
              'function assertDefined<T>(val: T): ',
              ' val is NonNullable<T> {\n  if (val == null) throw new Error("missing");\n}',
              ['asserts', 'is', 'ensures', 'checks'],
              'asserts',
              t(
                'Kata kunci 7 huruf berakhiran s yang mengawali klausa assertion function.',
                'The 7-letter keyword ending in s that opens an assertion signature.'
              ),
              t(
                'asserts val is NonNullable<T> membuang null dan undefined dari tipe val setelah baris pemanggilan.',
                'asserts val is NonNullable<T> strips null and undefined from val after the call site.'
              ),
              t(
                'Periksa ejaan: asserts (dengan huruf s di akhir), bukan assert.',
                'Check spelling: asserts (with a trailing s), not assert.'
              )
            ),
            qPredict(
              'ts_u13_l2_q5',
              t(
                'Apa tipe variabel token pada baris terakhir setelah pemanggilan assertToken(token)?',
                'What is the inferred type of token on the last line after assertToken(token)?'
              ),
              'function assertToken(v: string | undefined): asserts v is string {\n  if (!v) throw new Error("No token");\n}\nfunction send(token: string | undefined) {\n  assertToken(token);\n  // tipe token di sini?\n}',
              ['string', 'string | undefined', 'unknown', 'never'],
              'string',
              t(
                'Karena assertToken bertipe asserts v is string, TypeScript menyempitkan token untuk baris berikutnya.',
                'Because assertToken declares asserts v is string, TypeScript narrows token afterward.'
              ),
              t(
                'Jika token undefined, assertToken sudah melempar error, sehingga baris berikutnya pasti bertipe string.',
                'If token were undefined, assertToken would have thrown, so the next line is guaranteed string.'
              ),
              t(
                'Assertion function menjaga kode tetap datar tanpa nested if yang dalam.',
                'Assertion functions keep control flow flat without deep nested if blocks.'
              )
            ),
          ],
        },
        {
          id: 'ts_u13_l3',
          title: t('Narrowing in & Exhaustive never', 'in Narrowing & Exhaustive never'),
          subtitle: t(
            'Menjamin setiap kasus union ditangani tuntas saat kompilasi tanpa celah.',
            'Guarantee every union case is handled at compile time with zero gaps.'
          ),
          questions: [
            qType(
              'ts_u13_l3_q1',
              'typescript',
              t(
                'Ketik tipe TypeScript yang mewakili kondisi mustahil untuk pengecekan exhaustiveness di cabang default.',
                'Type the TypeScript type representing the impossible case for exhaustiveness checks in default.'
              ),
              ['never'],
              t(
                'Tipe dasar yang tidak memiliki satu pun nilai valid di TypeScript.',
                'The bottom type that has no valid values in TypeScript.'
              ),
              t(
                'const _check: never = action; akan langsung error di kompilasi jika ada varian union belum ditangani.',
                'const _check: never = action; triggers a compile error if any union variant was missed.'
              ),
              t(
                'Gunakan never (bukan void atau unknown) untuk membuktikan switch sudah menyeluruh.',
                'Use never (not void or unknown) to prove a switch covers every variant.'
              ),
              {
                codePrefix: 'default: {\n  const _exhaustive: ',
                codeSuffix: ' = action;\n  return _exhaustive;\n}',
                placeholder: 'never',
                helperChips: ['never', 'unknown', 'void'],
              }
            ),
            qArrange(
              'ts_u13_l3_q2',
              t(
                'Susun kondisi narrowing menggunakan operator in untuk memeriksa properti "fly" pada pet.',
                'Arrange the in narrowing condition checking property "fly" on pet.'
              ),
              ['if (', '"fly"', 'in pet)', '{ pet.fly(); }'],
              t(
                'Operator in meletakkan nama properti string di sisi kiri dan objek di sisi kanan.',
                'The in operator puts the string property name on the left and the object on the right.'
              ),
              t(
                'if ("fly" in pet) mempersempit union Bird | Fish ke tipe yang memiliki metode fly.',
                'if ("fly" in pet) narrows a Bird | Fish union to the member defining fly.'
              ),
              t(
                'Urutannya adalah "namaProperti" in objek, bukan objek in "namaProperti".',
                'Order is "propName" in object, never object in "propName".'
              )
            ),
            qBug(
              'ts_u13_l3_q3',
              t(
                'Ketuk baris yang melumpuhkan pengecekan exhaustive never karena tipe parameter terlalu longgar.',
                'Tap the line that defeats the exhaustive never check because its parameter type is too wide.'
              ),
              [
                'type Mode = "fast" | "safe";',
                'function assertNever(x: unknown): never {',
                '  throw new Error(String(x));',
                '}',
                'function label(m: Mode): string {',
                '  if (m === "fast") return "F";',
                '  return assertNever(m);',
                '}',
              ],
              1,
              t(
                'Parameter x pada helper assertNever harus bertipe never agar menolak varian yang terlewat.',
                'Parameter x in assertNever must be typed as never so missed variants fail compilation.'
              ),
              t(
                'Baris 2 memakai x: unknown sehingga "safe" yang terlupa lolos kompilasi tanpa error.',
                'Line 2 uses x: unknown, allowing the unhandled "safe" case to compile silently.'
              ),
              t(
                'Ubah signature menjadi function assertNever(x: never): never agar kasus terlewat tertangkap TS.',
                'Change the signature to function assertNever(x: never): never so missed cases fail to compile.'
              )
            ),
            qBool(
              'ts_u13_l3_q4',
              t(
                'Evaluasi kemampuan operator in pada TypeScript 4.9+ terhadap objek bertipe unknown atau object.',
                'Evaluate how the in operator works on narrowed objects in TypeScript 4.9+.'
              ),
              t(
                'Setelah mengecek typeof x === "object" && x !== null && "id" in x, TypeScript mengenali keberadaan properti x.id dengan tipe unknown.',
                'After checking typeof x === "object" && x !== null && "id" in x, TypeScript recognizes x.id with type unknown.'
              ),
              true,
              t(
                'TypeScript 4.9 menambahkan penyempitan properti tak terdaftar dengan operator in.',
                'TypeScript 4.9 introduced unlisted property narrowing via the in operator.'
              ),
              t(
                'Benar! x dipersempit menjadi object & Record<"id", unknown>, sehingga x.id bisa diperiksa tanpa cast.',
                'True! x narrows to object & Record<"id", unknown>, letting you inspect x.id without casting.'
              ),
              t(
                'Fitur ini sangat membantu saat menulis type guard aman untuk payload JSON bertipe unknown.',
                'This makes writing safe type guards for unknown JSON payloads much cleaner.'
              )
            ),
            qMulti(
              'ts_u13_l3_q5',
              t(
                'Pilih SEMUA teknik narrowing bawaan TypeScript yang diakui control-flow analysis.',
                'Select ALL built-in narrowing techniques recognized by TypeScript control-flow analysis.'
              ),
              [
                ['a', 'typeof x === "string" dan Array.isArray(x)', 'typeof x === "string" and Array.isArray(x)'],
                ['b', '"prop" in obj dan x instanceof Date', '"prop" in obj and x instanceof Date'],
                ['c', 'Discriminated union melalui properti literal seperti msg.kind === "ok"', 'Discriminated union checks like msg.kind === "ok"'],
                ['d', 'Menulis komentar // @ts-ignore di atas baris akses properti', 'Adding a // @ts-ignore comment above property access'],
              ],
              ['a', 'b', 'c'],
              t(
                '// @ts-ignore hanya membungkam error tanpa mempersempit atau memvalidasi tipe.',
                '// @ts-ignore merely suppresses errors without narrowing or validating types.'
              ),
              t(
                'typeof, Array.isArray, in, instanceof, dan discriminated union semuanya narrowing aman.',
                'typeof, Array.isArray, in, instanceof, and discriminated unions are all safe narrowing tools.'
              ),
              t(
                'Hindari @ts-ignore; gunakan guard nyata agar bug tertangkap saat kompilasi.',
                'Avoid @ts-ignore; use real narrowing guards so bugs are caught at compile time.'
              )
            ),
          ],
        },
        {
          id: 'ts_u13_l4',
          title: t('Ujian Unit: Predicates & Assertions', 'Unit Checkpoint: Predicates & Assertions'),
          subtitle: t(
            'Uji penguasaan type predicates, assertion functions, in, dan exhaustive never.',
            'Verify command of type predicates, assertion functions, in checks, and exhaustive never.'
          ),
          questions: [
            qMatch(
              'ts_u13_l4_q1',
              t(
                'Cocokkan cuplikan TypeScript dengan hasil penyempitannya.',
                'Match each TypeScript snippet with its narrowing effect.'
              ),
              [
                ['(x): x is Error', 'Menyempitkan di if dan filter()', 'Narrows in if and filter()'],
                ['(x): asserts x is T', 'Throw bila salah, sempitkan lanjut', 'Throws on fail, narrows onward'],
                ['"err" in res', 'Bedakan cabang union via kunci', 'Splits union by property key'],
                ['const _: never = s', 'Tangkap varian union terlewat', 'Catches unhandled union variants'],
              ],
              t(
                'Kaitkan setiap sintaks dengan tempat ia bekerja dalam alur kontrol kode.',
                'Link each syntax to how it shapes control-flow narrowing.'
              ),
              t(
                'Keempat teknik ini membuat kode TypeScript bebas dari cast as yang rapuh.',
                'These four techniques keep TypeScript code free of fragile as casts.'
              ),
              t(
                'Periksa kembali perbedaan guard bercabang (x is T) dan assertion linear (asserts x is T).',
                'Review branching guards (x is T) versus linear assertions (asserts x is T).'
              )
            ),
            qPredict(
              'ts_u13_l4_q2',
              t(
                'Jika varian baru "paused" ditambahkan ke type Status, apa yang terjadi pada fungsi berikut?',
                'If a new variant "paused" is added to type Status, what happens to this function?'
              ),
              'type Status = "idle" | "run" | "paused";\nfunction code(s: Status): number {\n  switch (s) {\n    case "idle": return 0;\n    case "run": return 1;\n    default: const _: never = s; return _;\n  }\n}',
              ['Error kompilasi pada baris default', 'Mengembalikan undefined', 'Lolos kompilasi tanpa peringatan', 'Error runtime saja'],
              'Error kompilasi pada baris default',
              t(
                'Di cabang default, tipe s tersisa "paused" yang tidak bisa di-assign ke never.',
                'In default, s has remaining type "paused", which is not assignable to never.'
              ),
              t(
                'TypeScript langsung melaporkan error: Type \'"paused"\' is not assignable to type \'never\'.',
                'TypeScript immediately reports: Type \'"paused"\' is not assignable to type \'never\'.'
              ),
              t(
                'Inilah manfaat utama exhaustive check: penambahan varian union langsung terdeteksi di seluruh proyek.',
                'That is the power of exhaustiveness checks: new union members are flagged project-wide.'
              )
            ),
            qBug(
              'ts_u13_l4_q3',
              t(
                'Ketuk baris yang keliru karena memakai kata kunci assert (tanpa s) pada assertion function.',
                'Tap the line with a syntax error using assert instead of asserts.'
              ),
              [
                'function ensureNum(v: unknown): assert v is number {',
                '  if (typeof v !== "number") {',
                '    throw new TypeError("Expected number");',
                '  }',
                '}',
              ],
              0,
              t(
                'Kata kunci resmi TypeScript untuk assertion function memakai huruf s: asserts.',
                'The official TypeScript keyword for assertion functions ends in s: asserts.'
              ),
              t(
                'Baris 1 harus ditulis function ensureNum(v: unknown): asserts v is number {.',
                'Line 1 must read function ensureNum(v: unknown): asserts v is number {.'
              ),
              t(
                'Selalu gunakan asserts (dengan s), baik untuk asserts cond maupun asserts v is T.',
                'Always write asserts (with s) for both asserts cond and asserts v is T.'
              )
            ),
            qType(
              'ts_u13_l4_q4',
              'typescript',
              t(
                'Ketik klausa return assertion function yang menjamin parameter user bertipe Admin.',
                'Type the assertion return clause guaranteeing parameter user is Admin.'
              ),
              ['asserts user is Admin'],
              t(
                'Gabungkan asserts, nama parameter user, kata kunci is, lalu tipe Admin.',
                'Combine asserts, parameter name user, keyword is, and type Admin.'
              ),
              t(
                'asserts user is Admin mempersempit user menjadi Admin untuk seluruh kode setelah pemanggilan.',
                'asserts user is Admin narrows user to Admin for all code after the assertion call.'
              ),
              t(
                'Periksa ejaan: asserts user is Admin (lengkap dengan huruf s pada asserts).',
                'Check spelling: asserts user is Admin (including the s in asserts).'
              ),
              {
                codePrefix: 'function requireAdmin(user: User): ',
                codeSuffix: ' {\n  if (user.role !== "admin") throw new Error();\n}',
                placeholder: 'asserts user is Admin',
                helperChips: ['asserts', 'user', 'is', 'Admin'],
              }
            ),
            qMulti(
              'ts_u13_l4_q5',
              t(
                'Pilih SEMUA manfaat mengganti type assertion (x as User) dengan type predicate (isUser(x)).',
                'Select ALL benefits of replacing type assertions (x as User) with a type predicate (isUser(x)).'
              ),
              [
                ['a', 'Melakukan validasi struktur data sungguhan saat runtime', 'Performs genuine runtime structure validation'],
                ['b', 'Dapat digunakan ulang di berbagai berkas dan Array.filter()', 'Reusable across files and compatible with Array.filter()'],
                ['c', 'Mencegah crash diam-diam saat data API tidak sesuai ekspektasi', 'Prevents silent crashes when API payloads drift'],
                ['d', 'Menghapus seluruh kode pemeriksaan if saat dikompilasi ke JS', 'Strips all runtime if checks when compiled to JS'],
              ],
              ['a', 'b', 'c'],
              t(
                'Justru x as User yang hilang saat kompilasi, sedangkan fungsi isUser tetap berjalan di runtime.',
                'x as User is erased at compile time, whereas isUser stays active at runtime.'
              ),
              t(
                'Type predicate memadukan keamanan runtime dan narrowing statis yang dapat dipakai ulang.',
                'Type predicates combine real runtime checks with reusable compile-time narrowing.'
              ),
              t(
                'Gunakan type predicate atau library schema pada batas input eksternal seperti API dan storage.',
                'Use type predicates or schema validators at external boundaries like APIs and storage.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'ts_u14',
      title: t('Recursive & Branded Nominal Types', 'Recursive & Branded Nominal Types'),
      description: t(
        'Modelkan struktur bersarang dengan recursive JsonValue, bedakan ID lewat Branded Types, kendalikan inferensi NoInfer<T>, dan susun tuple variadik.',
        'Model nested data with recursive JsonValue, separate IDs via Branded Types, control inference with NoInfer<T>, and compose variadic tuples.'
      ),
      cheatTitle: t(
        'Ringkasan TypeScript Unit 14: Recursive & Branded',
        'TypeScript Unit 14 Cheat Sheet: Recursive & Branded'
      ),
      rules: [
        {
          title: t('Tipe Rekursif JsonValue', 'Recursive JsonValue Type'),
          description: t(
            'Type alias dapat merujuk ke dirinya sendiri untuk memodelkan pohon atau data JSON.',
            'A type alias can reference itself to model trees or arbitrary JSON structures.'
          ),
          syntax: 'type Json = string | number | Json[]\n  | { [k: string]: Json };',
        },
        {
          title: t('Branded Nominal Type', 'Branded Nominal Types'),
          description: t(
            'Menambah properti phantom readonly __brand mencegah tertukarnya UserId dan OrderId.',
            'Intersecting a phantom readonly __brand stops UserId and OrderId from mixing.'
          ),
          syntax: 'type UserId = string & { readonly __brand: "UserId" };',
        },
        {
          title: t('Kendali Inferensi NoInfer<T>', 'Inference Control with NoInfer<T>'),
          description: t(
            'NoInfer<T> mencegah parameter tertentu ikut menentukan tipe generik T (TS 5.4+).',
            'NoInfer<T> stops a parameter from widening or driving generic inference for T (TS 5.4+).'
          ),
          syntax: 'function pick<T>(list: T[], fallback: NoInfer<T>) {}',
        },
        {
          title: t('Variadic Tuple Types', 'Variadic Tuple Types'),
          description: t(
            'Operator spread ...T di dalam tipe tuple menggabungkan dua tuple sambil menjaga tiap posisi.',
            'Spreading ...T inside tuple types concatenates tuples while keeping exact element types.'
          ),
          syntax: 'type Join<A extends unknown[], B extends unknown[]> =\n  [...A, ...B];',
        },
      ],
      exampleTitle: t('Contoh Branded ID & NoInfer', 'Branded ID & NoInfer Example'),
      exampleCode:
        'type Brand<T, B> = T & { readonly __brand: B };\ntype UserId = Brand<string, "UserId">;\nconst toUserId = (s: string) => s as UserId;\n\nfunction choose<T extends string>(\n  items: readonly T[],\n  def: NoInfer<T>\n): T { return items[0] ?? def; }',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'ts_u14_l1',
          title: t('Tipe Rekursif (JsonValue & Tree)', 'Recursive Types (JsonValue & Trees)'),
          subtitle: t(
            'Memodelkan data bersarang tak terbatas seperti JSON dan struktur pohon dengan aman.',
            'Type arbitrarily nested structures like JSON payloads and trees safely.'
          ),
          questions: [
            qArrange(
              'ts_u14_l1_q1',
              t(
                'Susun deklarasi tipe rekursif JsonValue untuk primitif, array, dan objek JSON.',
                'Arrange a recursive JsonValue type covering JSON primitives, arrays, and objects.'
              ),
              ['type JsonValue =', 'string | number | boolean | null', '| JsonValue[]', '| { [k: string]: JsonValue };'],
              t(
                'Awali dengan type JsonValue = diikuti primitif JSON, lalu referensi diri untuk array dan objek.',
                'Start with type JsonValue = followed by JSON primitives, then self-referencing array and object.'
              ),
              t(
                'TypeScript mengizinkan referensi rekursif pada elemen array dan properti objek di dalam type alias.',
                'TypeScript allows self-references inside array elements and object properties of a type alias.'
              ),
              t(
                'Pastikan deklarasi diawali dengan type JsonValue = sebelum daftar anggota union.',
                'Ensure type JsonValue = comes first before the union members.'
              )
            ),
            qFill(
              'ts_u14_l1_q2',
              t(
                'Lengkapi tipe rekursif DeepReadonly<T> untuk menerapkan readonly secara mendalam pada setiap properti.',
                'Complete recursive DeepReadonly<T> to apply readonly deeply to every property.'
              ),
              'type DeepReadonly<T> = {\n  readonly [K in keyof T]: ',
              '<T[K]>;\n};',
              ['DeepReadonly', 'Readonly', 'Partial', 'Record'],
              'DeepReadonly',
              t(
                'Agar berlaku hingga tingkat bersarang terdalam, mapped type harus memanggil dirinya sendiri.',
                'To reach every nested level, the mapped type must recurse into itself.'
              ),
              t(
                'DeepReadonly<T[K]> membekukan seluruh objek anak di dalam T secara rekursif.',
                'DeepReadonly<T[K]> recursively marks every nested child object inside T as readonly.'
              ),
              t(
                'Readonly<T> bawaan hanya dangkal satu tingkat; DeepReadonly<T[K]> menjadikannya rekursif.',
                'Built-in Readonly<T> is shallow; recursing with DeepReadonly<T[K]> makes it deep.'
              )
            ),
            qPredict(
              'ts_u14_l1_q3',
              t(
                'Apakah nilai { a: [1, { b: true }] } valid terhadap tipe JsonValue standar?',
                'Is { a: [1, { b: true }] } assignable to a standard recursive JsonValue type?'
              ),
              'type JsonVal = string | number | boolean | null | JsonVal[] | { [k: string]: JsonVal };\nconst ok: JsonVal = { a: [1, { b: true }] };',
              ['Valid tanpa error', 'Error karena array campuran', 'Error karena nested terlalu dalam', 'Error karena boolean'],
              'Valid tanpa error',
              t(
                'Angka 1, boolean true, objek bersarang, dan array berisi JsonVal semuanya anggota JsonVal.',
                'Number 1, boolean true, nested objects, and arrays of JsonVal all satisfy JsonVal.'
              ),
              t(
                'Tipe rekursif JsonVal memvalidasi struktur JSON sedalam apa pun selama setiap daun adalah primitif JSON.',
                'Recursive JsonVal validates JSON of any depth as long as every leaf is a valid JSON primitive.'
              ),
              t(
                'Jika ada nilai Date atau function di dalamnya, barulah TypeScript menolaknya.',
                'Only non-JSON values like Date or functions would be rejected by JsonVal.'
              )
            ),
            qBool(
              'ts_u14_l1_q4',
              t(
                'Evaluasi keabsahan alias tipe rekursif langsung tanpa pembungkus seperti type Loop = Loop.',
                'Evaluate whether a direct circular alias like type Loop = Loop is legal in TypeScript.'
              ),
              t(
                'Deklarasi type Loop = Loop | string; ditolak TypeScript dengan error circular reference (TS2456).',
                'Declaring type Loop = Loop | string; is rejected by TypeScript with a circular reference error (TS2456).'
              ),
              true,
              t(
                'Rekursi tipe harus berada di dalam posisi tertunda seperti array, tuple, objek, atau generic.',
                'Type recursion must occur inside a deferred position like an array, tuple, object, or generic.'
              ),
              t(
                'Benar! Referensi diri langsung di level atas union memicu TS2456 karena tidak bisa dievaluasi.',
                'True! Direct top-level self-reference in a union triggers TS2456 because it cannot expand.'
              ),
              t(
                'Bungkus referensi rekursif di dalam array (T[]), objek ({ next?: T }), atau conditional type.',
                'Wrap recursive references inside arrays (T[]), objects ({ next?: T }), or conditional types.'
              )
            ),
            qType(
              'ts_u14_l1_q5',
              'typescript',
              t(
                'Ketik tipe properti children pada interface TreeNode<T> agar node dapat memiliki daftar anak bertipe sama.',
                'Type the children property type on TreeNode<T> so a node holds an array of child nodes.'
              ),
              ['TreeNode<T>[]', 'Array<TreeNode<T>>'],
              t(
                'Gunakan referensi diri TreeNode<T> dalam bentuk array.',
                'Reference TreeNode<T> as an array type.'
              ),
              t(
                'children: TreeNode<T>[] memodelkan struktur pohon bertingkat dengan tipe data T yang konsisten.',
                'children: TreeNode<T>[] models multi-level trees with a consistent payload type T.'
              ),
              t(
                'Jangan lupa menyertakan parameter generik <T> pada TreeNode<T>[].',
                'Remember to include the generic parameter <T> in TreeNode<T>[].'
              ),
              {
                codePrefix: 'interface TreeNode<T> {\n  value: T;\n  children: ',
                codeSuffix: ';\n}',
                placeholder: 'TreeNode<T>[]',
                helperChips: ['TreeNode', '<T>', '[]'],
              }
            ),
          ],
        },
        {
          id: 'ts_u14_l2',
          title: t('Branded Nominal Types', 'Branded Nominal Types'),
          subtitle: t(
            'Mencegah tertukarnya string serupa seperti UserId dan OrderId saat kompilasi.',
            'Prevent mixing lookalike strings like UserId and OrderId at compile time.'
          ),
          questions: [
            qBug(
              'ts_u14_l2_q1',
              t(
                'Ketuk baris yang tertangkap error kompilasi oleh Branded Type karena argumen ID tertukar.',
                'Tap the line caught as a compile-time error by Branded Types due to swapped IDs.'
              ),
              [
                'type UserId = string & { readonly __brand: "User" };',
                'type OrderId = string & { readonly __brand: "Order" };',
                'declare function getOrder(id: OrderId): void;',
                'declare const uid: UserId;',
                'getOrder(uid);',
              ],
              4,
              t(
                'UserId memiliki __brand: "User" sedangkan getOrder meminta __brand: "Order".',
                'UserId carries __brand: "User" while getOrder requires __brand: "Order".'
              ),
              t(
                'Baris 5 langsung ditolak TypeScript meskipun keduanya sama-sama string di runtime!',
                'Line 5 is rejected by TypeScript even though both values are plain strings at runtime!'
              ),
              t(
                'Inilah keunggulan Branded Nominal Types: keamanan nominal dengan nol biaya memori di runtime.',
                'That is the beauty of Branded Nominal Types: nominal safety with zero runtime overhead.'
              )
            ),
            qMatch(
              'ts_u14_l2_q2',
              t(
                'Cocokkan istilah sistem tipe dengan definisinya di TypeScript.',
                'Match each type-system term with its meaning in TypeScript.'
              ),
              [
                ['Structural typing', 'Tipe cocok jika bentuknya sama', 'Types match when shapes match'],
                ['Branded type', 'Simulasi nominal pakai phantom tag', 'Nominal safety via phantom tag'],
                ['unique symbol', 'Tag brand privat anti-tabrakan', 'Collision-free private brand tag'],
                ['Zero runtime cost', 'Brand dihapus saat kompilasi ke JS', 'Brand erased when compiled to JS'],
              ],
              t(
                'Hubungkan sifat bawaan TypeScript (struktural) dengan cara Branded Type meniru nominal.',
                'Connect TypeScript default structural typing with how branding emulates nominal typing.'
              ),
              t(
                'Branded type memanfaatkan intersection phantom tag yang seluruhnya terhapus di output JS.',
                'Branded types use a phantom tag intersection that completely erases in emitted JS.'
              ),
              t(
                'Menggunakan declare const brand: unique symbol membuat tag brand tidak bisa dipalsukan dari luar.',
                'Using declare const brand: unique symbol keeps brand tags unforgeable outside the module.'
              )
            ),
            qMulti(
              'ts_u14_l2_q3',
              t(
                'Pilih SEMUA hal yang benar mengenai Branded Type seperti type Email = string & { readonly __brand: "Email" }.',
                'Select ALL true statements about Branded Types like type Email = string & { readonly __brand: "Email" }.'
              ),
              [
                ['a', 'Nilai Email tetap dapat diteruskan ke fungsi yang mengharapkan string biasa', 'An Email value can still be passed where a plain string is expected'],
                ['b', 'String mentah "abc" tidak bisa langsung di-assign ke Email tanpa validator/constructor', 'A raw string "abc" cannot be assigned directly to Email without a constructor'],
                ['c', 'Tidak menambah properti atau biaya memori apa pun pada string saat runtime', 'Adds zero properties or memory overhead to the string at runtime'],
                ['d', 'Otomatis menambahkan properti __brand pada objek string di JavaScript hasil kompilasi', 'Automatically attaches a __brand property on the string in emitted JS'],
              ],
              ['a', 'b', 'c'],
              t(
                'Properti __brand hanya eksis di level tipe TypeScript, tidak pernah ada di runtime JS.',
                'The __brand property exists solely in the TypeScript type layer, never in runtime JS.'
              ),
              t(
                'Email adalah subtipe dari string, menolak string mentah, dan 100% zero-cost di runtime.',
                'Email is a subtype of string, rejects raw strings, and incurs zero runtime cost.'
              ),
              t(
                'Selalu bungkus pembuatan Branded Type dalam fungsi parse/validasi agar invarian terjamin.',
                'Always construct Branded Types via a validating parser function so invariants hold.'
              )
            ),
            qFill(
              'ts_u14_l2_q4',
              t(
                'Lengkapi operator tipe untuk menggabungkan tipe dasar number dengan tag brand.',
                'Complete the type operator combining base type number with its brand tag.'
              ),
              'type Cents = number ',
              ' { readonly __brand: "Cents" };',
              ['&', '|', '+', 'extends'],
              '&',
              t(
                'Gunakan intersection type agar Cents sekaligus merupakan number dan membawa tag brand.',
                'Use an intersection type so Cents is both a number and carries the brand tag.'
              ),
              t(
                'number & { readonly __brand: "Cents" } menciptakan tipe nominal Cents yang tidak bisa tertukar dengan Dollars.',
                'number & { readonly __brand: "Cents" } creates a nominal Cents type incompatible with Dollars.'
              ),
              t(
                'Operator | adalah union (salah satu), sedangkan & adalah intersection (keduanya sekaligus).',
                'The | operator is a union (either), whereas & is an intersection (both at once).'
              )
            ),
            qPredict(
              'ts_u14_l2_q5',
              t(
                'Apa output runtime dari ekspresi typeof id pada variabel bertipe Branded UserId berikut?',
                'What is the runtime output of typeof id for a variable typed as Branded UserId?'
              ),
              'type UserId = string & { readonly __brand: "UserId" };\nconst id = "u_42" as UserId;\nconsole.log(typeof id, "__brand" in Object(id));',
              ['string false', 'object true', 'string true', 'UserId false'],
              'string false',
              t(
                'Semua tipe TypeScript termasuk __brand dihapus total saat dikompilasi ke JavaScript.',
                'All TypeScript types including __brand are completely erased during JS compilation.'
              ),
              t(
                'Di runtime, id hanyalah string biasa "u_42", sehingga typeof adalah "string" dan __brand tidak ada.',
                'At runtime, id is just the plain string "u_42", so typeof is "string" and __brand does not exist.'
              ),
              t(
                'Ingat prinsip type erasure: Branded Type melindungi kode saat kompilasi tanpa mengubah data runtime.',
                'Remember type erasure: Branded Types guard compile-time usage without altering runtime values.'
              )
            ),
          ],
        },
        {
          id: 'ts_u14_l3',
          title: t('NoInfer<T> & Variadic Tuples', 'NoInfer<T> & Variadic Tuples'),
          subtitle: t(
            'Mengendalikan posisi inferensi generik dan merangkai tipe tuple fleksibel.',
            'Control generic inference sites and compose flexible tuple types.'
          ),
          questions: [
            qType(
              'ts_u14_l3_q1',
              'typescript',
              t(
                'Ketik tipe utilitas bawaan TS 5.4+ untuk mencegah parameter fallback memperluas inferensi T.',
                'Type the built-in TS 5.4+ utility that prevents fallback from widening generic inference of T.'
              ),
              ['NoInfer<T>'],
              t(
                'Gabungan No dan Infer yang membungkus parameter tipe T.',
                'Combine No and Infer wrapping type parameter T.'
              ),
              t(
                'NoInfer<T> memaksa TypeScript menyimpulkan T hanya dari items, lalu memvalidasi fallback terhadap T itu.',
                'NoInfer<T> forces TypeScript to infer T solely from items and then validate fallback against T.'
              ),
              t(
                'Periksa kapitalisasi PascalCase: NoInfer<T> dengan huruf N dan I kapital.',
                'Check PascalCase spelling: NoInfer<T> with capital N and I.'
              ),
              {
                codePrefix: 'function pick<T extends string>(items: T[], fallback: ',
                codeSuffix: '): T { return items[0] ?? fallback; }',
                placeholder: 'NoInfer<T>',
                helperChips: ['NoInfer', '<', 'T', '>'],
              }
            ),
            qArrange(
              'ts_u14_l3_q2',
              t(
                'Susun tipe generik Prepend yang menyisipkan satu elemen Head di depan tuple Tail.',
                'Arrange a generic Prepend type placing element Head before tuple Tail.'
              ),
              ['type Prepend<', 'Head,', 'Tail extends unknown[]', '> = [Head, ...Tail];'],
              t(
                'Tail harus dibatasi extends unknown[] agar boleh di-spread dengan ...Tail di dalam tuple.',
                'Tail must be constrained to extends unknown[] so ...Tail is valid inside a tuple.'
              ),
              t(
                '[Head, ...Tail] adalah contoh variadic tuple type yang mempertahankan tipe setiap posisi.',
                '[Head, ...Tail] is a variadic tuple type preserving exact positional element types.'
              ),
              t(
                'Pastikan Tail dibatasi extends unknown[] sebelum dipakai dengan spread ...Tail.',
                'Ensure Tail extends unknown[] before spreading ...Tail inside the tuple.'
              )
            ),
            qBug(
              'ts_u14_l3_q3',
              t(
                'Ketuk baris yang menyebabkan error TypeScript karena spread ...T dipakai tanpa constraint array/tuple.',
                'Tap the line that fails to compile because ...T is spread without an array/tuple constraint.'
              ),
              [
                'type Wrap<T> = [string, ...T];',
                'type Valid<T extends unknown[]> = [string, ...T];',
                'type Pair = Valid<[number, boolean]>;',
              ],
              0,
              t(
                'Elemen variadic tuple (...T) mensyaratkan T bertipe array atau tuple (extends unknown[]).',
                'A variadic tuple spread (...T) requires T to be constrained to an array/tuple (extends unknown[]).'
              ),
              t(
                'Baris 1 memicu TS2574 ("A rest element type must be an array type"); tambahkan T extends unknown[].',
                'Line 1 triggers TS2574 because T is unconstrained; add T extends unknown[].'
              ),
              t(
                'Selalu batasi parameter generik tuple dengan extends unknown[] atau extends readonly unknown[].',
                'Always constrain tuple type parameters with extends unknown[] or extends readonly unknown[].'
              )
            ),
            qBool(
              'ts_u14_l3_q4',
              t(
                'Evaluasi manfaat penggunaan NoInfer<T> pada panggilan pick(["red", "blue"], "green").',
                'Evaluate what NoInfer<T> achieves on the call pick(["red", "blue"], "green").'
              ),
              t(
                'Dengan fallback: NoInfer<T>, panggilan pick(["red", "blue"], "green") langsung ditolak error karena "green" tidak ada di daftar pilihan.',
                'With fallback: NoInfer<T>, calling pick(["red", "blue"], "green") is rejected as an error because "green" is not in the choices.'
              ),
              true,
              t(
                'Tanpa NoInfer<T>, TypeScript justru memperluas T menjadi "red" | "blue" | "green" dan meloloskan bug typo.',
                'Without NoInfer<T>, TypeScript widens T to "red" | "blue" | "green" and lets the typo pass.'
              ),
              t(
                'Benar! NoInfer<T> mengunci inferensi T ke "red" | "blue" sehingga "green" langsung tertangkap salah.',
                'True! NoInfer<T> locks T to "red" | "blue", immediately catching "green" as invalid.'
              ),
              t(
                'Gunakan NoInfer<T> pada argumen default/fallback atau callback agar tipe utama tetap menjadi sumber kebenaran.',
                'Use NoInfer<T> on default/fallback arguments so the primary argument stays the single source of truth.'
              )
            ),
            qMulti(
              'ts_u14_l3_q5',
              t(
                'Pilih SEMUA hasil evaluasi tipe variadic tuple yang benar di TypeScript.',
                'Select ALL accurate variadic tuple type evaluations in TypeScript.'
              ),
              [
                ['a', '[string, ...[number, boolean]] menjadi [string, number, boolean]', '[string, ...[number, boolean]] evaluates to [string, number, boolean]'],
                ['b', '[...[1, 2], ...[3]] menjadi [1, 2, 3]', '[...[1, 2], ...[3]] evaluates to [1, 2, 3]'],
                ['c', '[...number[], string] valid untuk mengetik argumen terakhir bertipe string', '[...number[], string] is valid for typing a trailing string element'],
                ['d', 'Variadic tuple mengubah ukuran array saat runtime menjadi tetap', 'Variadic tuples freeze array length at runtime'],
              ],
              ['a', 'b', 'c'],
              t(
                'TypeScript 4.0+ mendukung leading/middle rest elements dan penggabungan tuple di level tipe saja.',
                'TypeScript 4.0+ supports leading/middle rest elements and tuple spreads strictly at compile time.'
              ),
              t(
                'Spread tuple meratakan tipe posisi dengan presisi dan mendukung elemen di akhir, tanpa efek runtime.',
                'Tuple spreads flatten positional types cleanly and allow trailing elements, with zero runtime change.'
              ),
              t(
                'Semua fitur tuple TypeScript adalah pemeriksaan statis dan tidak membekukan array di JS.',
                'All TypeScript tuple features are compile-time only and never freeze runtime arrays.'
              )
            ),
          ],
        },
        {
          id: 'ts_u14_l4',
          title: t('Ujian Unit: Recursive & Branded Types', 'Unit Checkpoint: Recursive & Branded Types'),
          subtitle: t(
            'Uji rancangan tipe rekursif, nominal branding, NoInfer<T>, dan variadic tuples.',
            'Test recursive type modeling, nominal branding, NoInfer<T>, and variadic tuples.'
          ),
          questions: [
            qMatch(
              'ts_u14_l4_q1',
              t(
                'Cocokkan teknik tipe tingkat lanjut TypeScript dengan masalah yang diselesaikannya.',
                'Match each advanced TypeScript type pattern with the problem it solves.'
              ),
              [
                ['Recursive JsonValue', 'Mengetik struktur JSON sedalam apa pun', 'Type arbitrarily nested JSON'],
                ['Branded UserId', 'Cegah ID string berbeda tertukar', 'Stop distinct string IDs mixing'],
                ['NoInfer<T>', 'Blokir pelebaran inferensi argumen', 'Block unwanted generic widening'],
                ['[...A, ...B]', 'Gabung tipe parameter fungsi/tuple', 'Concatenate tuple/parameter types'],
              ],
              t(
                'Pasangkan tiap fitur dengan celah bug statis yang ditutupnya.',
                'Pair each type feature with the compile-time bug class it prevents.'
              ),
              t(
                'Keempat pola ini banyak digunakan di SDK, router, dan desain domain TypeScript modern.',
                'These four patterns power modern TypeScript SDKs, routers, and domain models.'
              ),
              t(
                'Tinjau ulang: NoInfer mengontrol inferensi generik, sedangkan Branded memisahkan tipe nominal.',
                'Review: NoInfer controls generic inference, while Branded separates nominal types.'
              )
            ),
            qPredict(
              'ts_u14_l4_q2',
              t(
                'Apa tipe hasil dari type Tail<[boolean, number, string]> berikut?',
                'What does type Tail<[boolean, number, string]> resolve to?'
              ),
              'type Tail<T extends unknown[]> = T extends [unknown, ...infer Rest] ? Rest : never;\ntype Res = Tail<[boolean, number, string]>;',
              ['[number, string]', '[boolean, number]', 'string', 'never'],
              '[number, string]',
              t(
                'Pola [unknown, ...infer Rest] membuang elemen pertama (boolean) dan menangkap sisa tuple.',
                'The pattern [unknown, ...infer Rest] drops the first element (boolean) and captures the rest.'
              ),
              t(
                'Rest menangkap dua elemen tersisa dengan urutan tepat: [number, string].',
                'Rest captures the remaining two elements in exact order: [number, string].'
              ),
              t(
                'Kombinasi conditional type dan variadic ...infer Rest memungkinkan manipulasi tuple rekursif.',
                'Combining conditional types with variadic ...infer Rest powers recursive tuple transforms.'
              )
            ),
            qBug(
              'ts_u14_l4_q3',
              t(
                'Ketuk baris yang keliru karena memakai union (|) alih-alih intersection (&) saat membuat Branded Type.',
                'Tap the line that wrongly uses a union (|) instead of an intersection (&) for a Branded Type.'
              ),
              [
                'type Brand<T, Tag extends string> =',
                '  T | { readonly __brand: Tag };',
                'type Token = Brand<string, "Token">;',
                'const t: Token = "raw-unvalidated";',
              ],
              1,
              t(
                'Union T | { __brand } justru mengizinkan string mentah lolos begitu saja!',
                'A union T | { __brand } lets any raw string pass straight through!'
              ),
              t(
                'Baris 2 membuat Brand menjadi union sehingga string mentah diterima; ganti | menjadi &.',
                'Line 2 defines Brand as a union so raw strings are accepted; change | to &.'
              ),
              t(
                'Branded Type wajib memakai intersection (&) agar nilai harus memenuhi tipe dasar sekaligus tag.',
                'Branded Types must use intersection (&) so values require both the base type and the tag.'
              )
            ),
            qType(
              'ts_u14_l4_q4',
              'typescript',
              t(
                'Ketik ekspresi variadic tuple yang menggabungkan tuple generik A dan B secara berurutan.',
                'Type the variadic tuple expression concatenating generic tuples A and B in order.'
              ),
              ['[...A, ...B]'],
              t(
                'Bungkus spread ...A dan ...B di dalam tanda kurung siku tuple.',
                'Wrap ...A and ...B spreads inside tuple square brackets.'
              ),
              t(
                '[...A, ...B] menghasilkan tuple gabungan yang mempertahankan tipe tiap elemen dari A lalu B.',
                '[...A, ...B] produces a combined tuple preserving exact element types from A then B.'
              ),
              t(
                'Pastikan memakai tiga titik (...) di depan A dan di depan B.',
                'Make sure to include three dots (...) before both A and B.'
              ),
              {
                codePrefix: 'type Join<A extends unknown[], B extends unknown[]> = ',
                codeSuffix: ';',
                placeholder: '[...A, ...B]',
                helperChips: ['[', '...', 'A', ',', 'B', ']'],
              }
            ),
            qMulti(
              'ts_u14_l4_q5',
              t(
                'Pilih SEMUA kasus di mana Branded Nominal Type sangat bernilai di aplikasi produksi.',
                'Select ALL cases where Branded Nominal Types add strong safety in production apps.'
              ),
              [
                ['a', 'Membedakan UserId, TeamId, dan InvoiceId yang sama-sama string', 'Distinguishing UserId, TeamId, and InvoiceId strings'],
                ['b', 'Membedakan satuan angka seperti Milliseconds vs Seconds atau Cents vs Dollars', 'Separating numeric units like Milliseconds vs Seconds or Cents vs Dollars'],
                ['c', 'Menandai string yang sudah divalidasi/disanitasi seperti SafeHtml', 'Tagging validated or sanitized strings like SafeHtml'],
                ['d', 'Mengenkripsi nilai string secara otomatis saat dikirim ke server', 'Automatically encrypting strings before sending over the network'],
              ],
              ['a', 'b', 'c'],
              t(
                'Branded Type murni bekerja saat kompilasi dan tidak mengubah nilai string di runtime.',
                'Branded Types operate purely at compile time and never transform runtime values.'
              ),
              t(
                'Memisahkan ID, satuan ukuran, dan string tervalidasi adalah tiga kasus emas Branded Types.',
                'Separating IDs, measurement units, and validated strings are the three classic Branded Type wins.'
              ),
              t(
                'Untuk enkripsi atau sanitasi, tetap lakukan proses nyata di fungsi constructor yang mengembalikan Branded Type.',
                'Perform real sanitization or validation inside the constructor function that returns the Branded Type.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'ts_u15',
      title: t('Module Augmentation & Deklarasi .d.ts', 'Module Augmentation & .d.ts Declarations'),
      description: t(
        'Perluas tipe pustaka pihak ketiga dengan declare module, tambahkan global lewat declare global, pisahkan export type, dan kuasai flag ketat tsconfig.',
        'Extend third-party types via declare module, augment globals with declare global, use export type, and master strict tsconfig flags.'
      ),
      cheatTitle: t(
        'Ringkasan TypeScript Unit 15: Augmentation & .d.ts',
        'TypeScript Unit 15 Cheat Sheet: Augmentation & .d.ts'
      ),
      rules: [
        {
          title: t('Module Augmentation', 'Module Augmentation'),
          description: t(
            'declare module memperluas interface dari paket eksternal tanpa mengubah file node_modules.',
            'declare module merges extra properties into external package interfaces safely.'
          ),
          syntax: 'declare module "express" {\n  interface Request { userId?: string; }\n}',
        },
        {
          title: t('Deklarasi declare global', 'Global Augmentation'),
          description: t(
            'Di dalam file modul (punya import/export), declare global menambah properti pada Window.',
            'Inside a module file (with import/export), declare global augments Window or global types.'
          ),
          syntax: 'export {};\ndeclare global {\n  interface Window { appVer: string; }\n}',
        },
        {
          title: t('Type-Only Import & Export', 'Type-Only Import & Export'),
          description: t(
            'export type dan import type menjamin simbol tipe terhapus 100% saat transpiler single-file bekerja.',
            'export type and import type guarantee 100% type erasure for single-file transpilers.'
          ),
          syntax: 'export type { User, Role } from "./models";',
        },
        {
          title: t('Flag Ketat tsconfig.json', 'Strict tsconfig.json Flags'),
          description: t(
            'noUncheckedIndexedAccess dan exactOptionalPropertyTypes menangkap bug undefined tersembunyi.',
            'noUncheckedIndexedAccess and exactOptionalPropertyTypes catch hidden undefined bugs.'
          ),
          syntax: '"strict": true,\n"noUncheckedIndexedAccess": true',
        },
      ],
      exampleTitle: t('Contoh Augmentation & export type', 'Augmentation & export type Example'),
      exampleCode:
        'export type { Session } from "./auth";\n\ndeclare global {\n  interface Window {\n    __APP_ENV__?: "dev" | "prod";\n  }\n}\n\nexport {};',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'ts_u15_l1',
          title: t('Deklarasi .d.ts & declare module', '.d.ts Files & declare module'),
          subtitle: t(
            'Menulis tipe ambient untuk pustaka JS dan memperluas tipe paket pihak ketiga.',
            'Write ambient types for JS libraries and augment third-party package definitions.'
          ),
          questions: [
            qArrange(
              'ts_u15_l1_q1',
              t(
                'Susun blok module augmentation untuk menambahkan properti traceId ke Request di modul "http-kit".',
                'Arrange a module augmentation adding traceId to Request inside module "http-kit".'
              ),
              ['declare module', '"http-kit" {', 'interface Request {', 'traceId?: string; } }'],
              t(
                'Awali dengan declare module "nama-paket" { ... } lalu deklarasikan ulang interface target.',
                'Open with declare module "pkg-name" { ... } and redeclare the target interface inside.'
              ),
              t(
                'TypeScript menggabungkan (declaration merging) interface Request baru dengan definisi aslinya.',
                'TypeScript declaration-merges the augmented Request interface with the original definition.'
              ),
              t(
                'Pastikan nama modul string persis sama dengan jalur impor aslinya.',
                'Ensure the module specifier string matches the exact imported package path.'
              )
            ),
            qFill(
              'ts_u15_l1_q2',
              t(
                'Lengkapi ekstensi berkas khusus TypeScript yang hanya berisi deklarasi tipe tanpa kode JS runtime.',
                'Complete the TypeScript file extension reserved solely for ambient type declarations.'
              ),
              'src/types/env',
              '',
              ['.d.ts', '.ts.d', '.types', '.dts'],
              '.d.ts',
              t(
                'Huruf d adalah singkatan dari declaration sebelum ekstensi .ts.',
                'The letter d stands for declaration right before .ts.'
              ),
              t(
                'Berkas .d.ts mendeskripsikan bentuk API untuk kompiler dan tidak pernah menghasilkan file .js.',
                '.d.ts files describe API shapes for the compiler and never emit runtime .js files.'
              ),
              t(
                'Selalu gunakan ekstensi .d.ts (dengan dua titik), bukan .dts atau .types.',
                'Always use the .d.ts extension (two dots), not .dts or .types.'
              )
            ),
            qPredict(
              'ts_u15_l1_q3',
              t(
                'Mengapa berkas .d.ts dapat berisi declare function tanpa tubuh fungsi { ... }?',
                'What does TypeScript emit as JavaScript output for a .d.ts declaration file?'
              ),
              '// math-lib.d.ts\nexport declare function clamp(n: number, min: number, max: number): number;',
              ['Tidak menghasilkan file JS apa pun', 'Menghasilkan fungsi clamp kosong', 'Menghasilkan throw Error', 'Error kompilasi'],
              'Tidak menghasilkan file JS apa pun',
              t(
                'Berkas deklarasi .d.ts hanya memberi informasi tipe untuk kode yang implementasinya ada di tempat lain.',
                'Declaration .d.ts files only describe types for implementations supplied elsewhere.'
              ),
              t(
                'Kompiler membaca .d.ts untuk pemeriksaan tipe dan IntelliSense, tanpa memancarkan output .js.',
                'The compiler reads .d.ts for type checking and IntelliSense without emitting any .js file.'
              ),
              t(
                'Kata kunci declare menandakan simbol tersebut sudah tersedia di runtime eksternal.',
                'The declare keyword tells TypeScript the symbol already exists at runtime.'
              )
            ),
            qBool(
              'ts_u15_l1_q4',
              t(
                'Evaluasi syarat agar declare module "pkg" memperluas modul yang sudah ada alih-alih menimpanya.',
                'Evaluate what makes declare module "pkg" augment an existing module rather than replace it.'
              ),
              t(
                'File yang berisi declare module "pkg" harus menjadi modul (memiliki setidaknya satu import atau export) agar terjadi augmentation.',
                'A file containing declare module "pkg" must be a module (have at least one import or export) to perform augmentation.'
              ),
              true,
              t(
                'Tanpa import/export di level atas, file dianggap script ambient yang justru mendeklarasikan ulang modul dari nol.',
                'Without a top-level import or export, the file is an ambient script that redeclares the module from scratch.'
              ),
              t(
                'Benar! Tambahkan import "pkg"; atau export {}; agar declare module "pkg" menggabungkan tipe secara aman.',
                'True! Include import "pkg"; or export {}; so declare module "pkg" merges into the existing module.'
              ),
              t(
                'Ingat jebakan umum ini: file augmentation wajib berisi minimal satu import atau export {}.',
                'Remember this common gotcha: augmentation files need at least one import or export {}.'
              )
            ),
            qType(
              'ts_u15_l1_q5',
              'typescript',
              t(
                'Ketik dua kata kunci untuk membuka blok deklarasi modul ambient bagi aset "*.svg".',
                'Type the two keywords opening an ambient module declaration for "*.svg" assets.'
              ),
              ['declare module'],
              t(
                'Awali dengan declare lalu diikuti kata kunci module.',
                'Start with declare followed by the module keyword.'
              ),
              t(
                'declare module "*.svg" memberi tahu TypeScript tipe hasil impor berkas SVG di bundler.',
                'declare module "*.svg" informs TypeScript what importing an SVG file returns in a bundler.'
              ),
              t(
                'Periksa ejaan keduanya dalam huruf kecil: declare module.',
                'Check lowercase spelling for both keywords: declare module.'
              ),
              {
                codeSuffix: ' "*.svg" {\n  const src: string;\n  export default src;\n}',
                placeholder: 'declare module',
                helperChips: ['declare', 'module', 'global'],
              }
            ),
          ],
        },
        {
          id: 'ts_u15_l2',
          title: t('declare global & export type', 'declare global & export type'),
          subtitle: t(
            'Menambah tipe ke ruang lingkup global secara aman dan memisahkan ekspor tipe murni.',
            'Extend global scope safely and separate type-only exports cleanly.'
          ),
          questions: [
            qBug(
              'ts_u15_l2_q1',
              t(
                'Ketuk baris yang menyebabkan error saat verbatimModuleSyntax / isolatedModules aktif karena re-export interface tanpa kata kunci type.',
                'Tap the line that fails under verbatimModuleSyntax / isolatedModules because an interface is re-exported without type.'
              ),
              [
                'import type { User } from "./user";',
                'export interface Role { name: string; }',
                'export { User };',
                'export const DEFAULT_ROLE = "member";',
              ],
              2,
              t(
                'Simbol yang diimpor dengan import type atau murni bertipe harus diekspor ulang memakai export type.',
                'Symbols imported via import type or representing pure types must be re-exported with export type.'
              ),
              t(
                'Baris 3 memicu error TS1205/TS1362; tulis export type { User }; agar bundler menghapusnya bersih.',
                'Line 3 fails with TS1205/TS1362; write export type { User }; so transpilers erase it cleanly.'
              ),
              t(
                'Selalu gunakan export type { ... } untuk mengekspor ulang interface dan type alias.',
                'Always use export type { ... } when re-exporting interfaces and type aliases.'
              )
            ),
            qMatch(
              'ts_u15_l2_q2',
              t(
                'Cocokkan sintaks deklarasi TypeScript dengan perannya.',
                'Match each TypeScript declaration syntax with its purpose.'
              ),
              [
                ['declare global { ... }', 'Memperluas tipe global dari file modul', 'Augment global scope from a module'],
                ['export {};', 'Menandai file sebagai modul ES', 'Marks a file as an ES module'],
                ['export type { T }', 'Ekspor khusus tipe tanpa output JS', 'Type-only export with zero JS output'],
                ['import type { T }', 'Impor khusus tipe untuk erase aman', 'Type-only import for safe erasure'],
              ],
              t(
                'Hubungkan deklarasi ruang lingkup global dengan aturan modul ES dan pemisahan tipe.',
                'Connect global scope augmentation with ES module markers and type-only syntax.'
              ),
              t(
                'Keempat sintaks ini penting agar TypeScript berjalan mulus dengan Vite, esbuild, dan SWC.',
                'These four constructs keep TypeScript rock-solid with Vite, esbuild, and SWC.'
              ),
              t(
                'Periksa kembali fungsi export {}; yang mengubah file script menjadi module scope.',
                'Review export {}; which turns a plain script file into module scope.'
              )
            ),
            qMulti(
              'ts_u15_l2_q3',
              t(
                'Pilih SEMUA alasan mengaktifkan import type / export type (verbatimModuleSyntax) di proyek modern.',
                'Select ALL reasons to use import type / export type (verbatimModuleSyntax) in modern projects.'
              ),
              [
                ['a', 'Mencegah impor modul yang tidak sengaja tersisa sebagai side-effect di JS', 'Prevents accidental leftover side-effect imports in emitted JS'],
                ['b', 'Memungkinkan transpiler cepat (esbuild/SWC) menghapus tipe tanpa analisis lintas file', 'Lets fast single-file transpilers (esbuild/SWC) strip types safely'],
                ['c', 'Memperjelas batas mana simbol tipe kompilasi dan mana nilai runtime', 'Makes the boundary between compile-time types and runtime values explicit'],
                ['d', 'Mengubah interface menjadi objek kelas JavaScript di runtime', 'Turns interfaces into runtime JavaScript class objects'],
              ],
              ['a', 'b', 'c'],
              t(
                'Interface tidak pernah menjadi objek runtime di JavaScript; tujuan import/export type justru memastikan penghapusannya.',
                'Interfaces never exist at runtime; import/export type exists precisely to guarantee clean erasure.'
              ),
              t(
                'Sintaks type-only mencegah side-effect tak terduga, kompatibel dengan esbuild/SWC, dan sangat jelas dibaca.',
                'Type-only syntax prevents stray imports, speeds up esbuild/SWC builds, and clarifies intent.'
              ),
              t(
                'Aktifkan "verbatimModuleSyntax": true di tsconfig.json untuk penegakan otomatis.',
                'Enable "verbatimModuleSyntax": true in tsconfig.json to enforce this automatically.'
              )
            ),
            qFill(
              'ts_u15_l2_q4',
              t(
                'Lengkapi blok deklarasi untuk menambahkan properti buildId pada interface Window dari dalam modul.',
                'Complete the block keyword to add buildId onto Window from inside a module file.'
              ),
              'export {};\ndeclare ',
              ' {\n  interface Window {\n    buildId?: string;\n  }\n}',
              ['global', 'window', 'ambient', 'namespace'],
              'global',
              t(
                'Kata kunci 6 huruf yang merujuk ke ruang lingkup global TypeScript.',
                'The 6-letter keyword referring to TypeScript global scope.'
              ),
              t(
                'declare global { interface Window { ... } } menggabungkan properti baru ke Window global.',
                'declare global { interface Window { ... } } merges new properties into global Window.'
              ),
              t(
                'Jangan menulis declare window; ruang lingkup global selalu memakai declare global.',
                'Do not write declare window; global augmentation always uses declare global.'
              )
            ),
            qPredict(
              'ts_u15_l2_q5',
              t(
                'Apa output JavaScript setelah mengompilasi berkas TypeScript berikut?',
                'What JavaScript output is emitted after compiling this TypeScript file?'
              ),
              'import type { Course } from "./models";\nexport type CourseId = Course["id"];\nexport const VERSION = 2;',
              ['export const VERSION = 2;', 'import { Course } from "./models";\nexport const VERSION = 2;', 'export const CourseId = undefined;\nexport const VERSION = 2;', 'Berkas kosong'],
              'export const VERSION = 2;',
              t(
                'Seluruh pernyataan import type dan export type dihapus total saat kompilasi ke JS.',
                'All import type and export type declarations are completely erased when emitting JS.'
              ),
              t(
                'Hanya nilai runtime export const VERSION = 2; yang tersisa di bundel JavaScript akhir.',
                'Only the runtime value export const VERSION = 2; remains in the emitted JavaScript.'
              ),
              t(
                'Pemisahan import type dan export type membuat output JS ramping dan bebas impor mati.',
                'Using import type and export type keeps emitted JS lean and free of dead imports.'
              )
            ),
          ],
        },
        {
          id: 'ts_u15_l3',
          title: t('Flag Ketat tsconfig.json', 'Strict tsconfig.json Flags'),
          subtitle: t(
            'Mengonfigurasi jaring pengaman kompiler untuk menutup celah undefined dan array out-of-bounds.',
            'Configure compiler safety nets to eliminate hidden undefined and out-of-bounds bugs.'
          ),
          questions: [
            qType(
              'ts_u15_l3_q1',
              'typescript',
              t(
                'Ketik nama opsi compilerOptions tsconfig yang menyertakan undefined pada setiap akses indeks array/Record.',
                'Type the tsconfig compilerOptions flag that includes undefined in every array/Record index access.'
              ),
              ['noUncheckedIndexedAccess', '"noUncheckedIndexedAccess"'],
              t(
                'Gabungan camelCase dari no + Unchecked + Indexed + Access.',
                'CamelCase combination of no + Unchecked + Indexed + Access.'
              ),
              t(
                'noUncheckedIndexedAccess membuat arr[0] bertipe T | undefined sehingga akses indeks kosong tertangkap.',
                'noUncheckedIndexedAccess types arr[0] as T | undefined so out-of-bounds reads are caught.'
              ),
              t(
                'Periksa kapitalisasi setiap kata: noUncheckedIndexedAccess.',
                'Check the capitalization of each word: noUncheckedIndexedAccess.'
              ),
              {
                codePrefix: '{\n  "compilerOptions": {\n    "strict": true,\n    "',
                codeSuffix: '": true\n  }\n}',
                placeholder: 'noUncheckedIndexedAccess',
                helperChips: ['noUnchecked', 'Indexed', 'Access'],
              }
            ),
            qArrange(
              'ts_u15_l3_q2',
              t(
                'Susun blok compilerOptions ketat standar di dalam tsconfig.json.',
                'Arrange a standard strict compilerOptions block in tsconfig.json.'
              ),
              ['"compilerOptions": {', '"strict": true,', '"noUncheckedIndexedAccess": true,', '"verbatimModuleSyntax": true }'],
              t(
                'Buka dengan kunci "compilerOptions": { lalu susun flag boolean ketat di dalamnya.',
                'Open with "compilerOptions": { followed by the strict boolean flags inside.'
              ),
              t(
                'Tiga flag ini membentuk standar keamanan TypeScript produksi modern.',
                'These three flags form the gold standard for modern production TypeScript safety.'
              ),
              t(
                'Ingat bahwa format tsconfig.json adalah JSON sehingga kunci string memakai tanda kutip ganda.',
                'Remember tsconfig.json uses JSON syntax with double-quoted property keys.'
              )
            ),
            qBug(
              'ts_u15_l3_q3',
              t(
                'Ketuk baris yang langsung ditolak ketika noUncheckedIndexedAccess: true diaktifkan.',
                'Tap the line that fails to compile when noUncheckedIndexedAccess: true is enabled.'
              ),
              [
                'const names: string[] = ["Dina", "Bima"];',
                'const first = names[0];',
                'const upper = first.toUpperCase();',
                'console.log(upper);',
              ],
              2,
              t(
                'Dengan noUncheckedIndexedAccess, tipe first adalah string | undefined, bukan string.',
                'Under noUncheckedIndexedAccess, first has type string | undefined, not string.'
              ),
              t(
                'Baris 3 memanggil first.toUpperCase() tanpa mengecek if (first) atau memakai first?.toUpperCase().',
                'Line 3 calls first.toUpperCase() without guarding if (first) or using first?.toUpperCase().'
              ),
              t(
                'Tangani kemungkinan undefined dari akses indeks dengan if (first !== undefined) atau optional chaining.',
                'Handle potential undefined index reads with an if guard or optional chaining.'
              )
            ),
            qBool(
              'ts_u15_l3_q4',
              t(
                'Evaluasi apakah "strict": true sudah otomatis mengaktifkan noUncheckedIndexedAccess.',
                'Evaluate whether "strict": true automatically enables noUncheckedIndexedAccess.'
              ),
              t(
                'Mengatur "strict": true di tsconfig.json otomatis mengaktifkan noUncheckedIndexedAccess tanpa perlu menulisnya terpisah.',
                'Setting "strict": true in tsconfig.json automatically enables noUncheckedIndexedAccess without listing it separately.'
              ),
              false,
              t(
                'strict mengaktifkan strictNullChecks, noImplicitAny, dll., tetapi tidak termasuk noUncheckedIndexedAccess.',
                'strict enables strictNullChecks, noImplicitAny, etc., but does not include noUncheckedIndexedAccess.'
              ),
              t(
                'Salah! noUncheckedIndexedAccess dan exactOptionalPropertyTypes harus diaktifkan secara eksplisit di luar strict.',
                'False! noUncheckedIndexedAccess and exactOptionalPropertyTypes must be opted into explicitly.'
              ),
              t(
                'Selalu tambahkan "noUncheckedIndexedAccess": true di samping "strict": true untuk proteksi maksimal.',
                'Explicitly add "noUncheckedIndexedAccess": true alongside "strict": true for maximum safety.'
              )
            ),
            qMulti(
              'ts_u15_l3_q5',
              t(
                'Pilih SEMUA pemeriksaan yang otomatis ikut aktif ketika "strict": true dipasang di tsconfig.json.',
                'Select ALL checks automatically enabled by "strict": true in tsconfig.json.'
              ),
              [
                ['a', 'strictNullChecks', 'strictNullChecks'],
                ['b', 'noImplicitAny', 'noImplicitAny'],
                ['c', 'strictFunctionTypes dan strictBindCallApply', 'strictFunctionTypes and strictBindCallApply'],
                ['d', 'noUncheckedIndexedAccess', 'noUncheckedIndexedAccess'],
              ],
              ['a', 'b', 'c'],
              t(
                'Keluarga strict meliputi strictNullChecks, noImplicitAny, strictFunctionTypes, dan strictPropertyInitialization.',
                'The strict family covers strictNullChecks, noImplicitAny, strictFunctionTypes, and strictPropertyInitialization.'
              ),
              t(
                'strictNullChecks, noImplicitAny, dan strictFunctionTypes otomatis aktif; noUncheckedIndexedAccess terpisah.',
                'strictNullChecks, noImplicitAny, and strictFunctionTypes turn on with strict; noUncheckedIndexedAccess is opt-in.'
              ),
              t(
                'Periksa dokumentasi tsconfig agar tahu mana flag bawaan strict dan mana flag ekstra.',
                'Know which checks belong to the strict umbrella and which extra flags need explicit opt-in.'
              )
            ),
          ],
        },
        {
          id: 'ts_u15_l4',
          title: t('Ujian Unit: Module Augmentation & .d.ts', 'Unit Checkpoint: Module Augmentation & .d.ts'),
          subtitle: t(
            'Pastikan kesiapan mengelola deklarasi tipe, augmentation, dan konfigurasi tsconfig ketat.',
            'Verify readiness for managing type declarations, augmentation, and strict tsconfig setups.'
          ),
          questions: [
            qMatch(
              'ts_u15_l4_q1',
              t(
                'Cocokkan opsi tsconfig.json dengan perlindungan yang diberikannya.',
                'Match each tsconfig.json option with the protection it provides.'
              ),
              [
                ['strictNullChecks', 'Pisahkan null/undefined dari tipe', 'Separates null/undefined from types'],
                ['noUncheckedIndexedAccess', 'Akses arr[i] bertipe T | undefined', 'Types arr[i] as T | undefined'],
                ['exactOptionalPropertyTypes', 'Bedakan hilang vs eksplisit undefined', 'Distinguishes omitted vs undefined'],
                ['verbatimModuleSyntax', 'Wajib import/export type eksplisit', 'Requires explicit import/export type'],
              ],
              t(
                'Cocokkan nama flag dengan kasus bug spesifik yang dicegahnya.',
                'Pair each compiler flag with the specific bug category it prevents.'
              ),
              t(
                'Memahami flag ketat tsconfig mencegah ratusan bug runtime sebelum kode menyentuh produksi.',
                'Mastering strict tsconfig flags prevents whole classes of runtime bugs before production.'
              ),
              t(
                'Periksa kembali exactOptionalPropertyTypes yang melarang { a: undefined } jika properti hanya a?: string.',
                'Review exactOptionalPropertyTypes, which rejects { a: undefined } when a property is only a?: string.'
              )
            ),
            qPredict(
              'ts_u15_l4_q2',
              t(
                'Dengan exactOptionalPropertyTypes: true, apakah penetapan berikut lolos kompilasi?',
                'With exactOptionalPropertyTypes: true, does this assignment compile?'
              ),
              'interface Opts { theme?: "light" | "dark"; }\nconst o: Opts = { theme: undefined };',
              ['Error kompilasi', 'Lolos tanpa error', 'Berubah menjadi "light"', 'Error runtime'],
              'Error kompilasi',
              t(
                'exactOptionalPropertyTypes membedakan properti yang tidak ditulis ({}) dari properti bernilai undefined.',
                'exactOptionalPropertyTypes distinguishes an omitted property ({}) from an explicit undefined value.'
              ),
              t(
                'TypeScript menolak { theme: undefined } kecuali tipenya ditulis eksplisit theme?: "light" | "dark" | undefined.',
                'TypeScript rejects { theme: undefined } unless typed explicitly as theme?: "light" | "dark" | undefined.'
              ),
              t(
                'Flag ini mencegah bug saat Object.keys() atau spread menimpa nilai default dengan undefined.',
                'This flag prevents bugs where Object.keys() or object spread overwrites defaults with undefined.'
              )
            ),
            qBug(
              'ts_u15_l4_q3',
              t(
                'Ketuk baris yang keliru karena declare global ditulis di file script biasa (tanpa import/export) dengan sintaks salah.',
                'Tap the line causing TS2669 ("Augmentations for the global scope can only be directly nested in external modules").'
              ),
              [
                '// file: globals.d.ts (tanpa import atau export)',
                'declare global {',
                '  interface Window {',
                '    appReady: boolean;',
                '  }',
                '}',
              ],
              1,
              t(
                'declare global hanya diizinkan di dalam file modul (yang memiliki import atau export).',
                'declare global is only allowed inside an external module file (one with import or export).'
              ),
              t(
                'Baris 2 memicu TS2669; tambahkan export {}; di file tersebut atau tulis interface Window langsung.',
                'Line 2 triggers TS2669; either add export {}; or declare interface Window directly at top level.'
              ),
              t(
                'Aturan cepat: file modul memakai declare global + export {}; file script global menulis interface langsung.',
                'Quick rule: module files use declare global + export {}; ambient scripts declare interfaces directly.'
              )
            ),
            qType(
              'ts_u15_l4_q4',
              'typescript',
              t(
                'Ketik pernyataan re-export khusus tipe untuk tipe User dari "./models".',
                'Type the type-only re-export statement for User from "./models".'
              ),
              [
                'export type { User } from "./models";',
                "export type { User } from './models';",
                'export type { User } from "./models"',
                "export type { User } from './models'",
              ],
              t(
                'Gunakan export type { User } diikuti from "./models";.',
                'Use export type { User } followed by from "./models";.'
              ),
              t(
                'export type { User } from "./models"; memastikan re-export tipe 100% aman bagi bundler.',
                'export type { User } from "./models"; keeps type re-exports 100% safe for all bundlers.'
              ),
              t(
                'Pastikan kata kunci type berada tepat setelah export sebelum kurung kurawal.',
                'Place the type keyword immediately after export before the curly braces.'
              ),
              {
                placeholder: 'export type { User } from "./models";',
                helperChips: ['export', 'type', '{ User }', 'from', '"./models";'],
              }
            ),
            qMulti(
              'ts_u15_l4_q5',
              t(
                'Pilih SEMUA praktik terbaik untuk mengelola file deklarasi .d.ts dan konfigurasi TypeScript.',
                'Select ALL best practices for managing .d.ts declarations and TypeScript configuration.'
              ),
              [
                ['a', 'Aktifkan strict dan noUncheckedIndexedAccess di tsconfig.json', 'Enable strict and noUncheckedIndexedAccess in tsconfig.json'],
                ['b', 'Gunakan declare module untuk menambah tipe pustaka tanpa menyentuh node_modules', 'Use declare module to augment libraries without editing node_modules'],
                ['c', 'Pisahkan impor/ekspor tipe dengan import type dan export type', 'Separate type-only imports/exports with import type and export type'],
                ['d', 'Edit langsung file .d.ts di dalam folder node_modules agar cepat', 'Edit .d.ts files directly inside node_modules for quick fixes'],
              ],
              ['a', 'b', 'c'],
              t(
                'Perubahan di dalam node_modules akan hilang setiap kali npm install dijalankan.',
                'Any edits inside node_modules are wiped out on the next npm install.'
              ),
              t(
                'Flag ketat, declare module di folder proyek sendiri, dan type-only syntax adalah standar profesional.',
                'Strict flags, local declare module files, and type-only imports/exports are production standards.'
              ),
              t(
                'Simpan semua file augmentation di folder src/types/ yang dilacak Git.',
                'Keep all augmentation files inside src/types/ tracked in Git.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'ts_u16',
      title: t('Ujian Final TypeScript', 'TypeScript Final Exam'),
      description: t(
        'Tantangan akhir menyeluruh 16 unit TypeScript: generics, satisfies, type predicates, branded types, variadic tuples, dan .d.ts.',
        'Comprehensive final exam across all 16 TypeScript units: generics, satisfies, type predicates, branded types, variadic tuples, and .d.ts.'
      ),
      cheatTitle: t(
        'Ringkasan Final TypeScript: Pola Arsitektur',
        'TypeScript Final Cheat Sheet: Architecture Patterns'
      ),
      rules: [
        {
          title: t('Guard & Exhaustive Check', 'Guards & Exhaustive Checks'),
          description: t(
            'Gabungkan type predicate (x is T), assertion (asserts x is T), dan exhaustive never.',
            'Combine type predicates (x is T), assertions (asserts x is T), and exhaustive never.'
          ),
          syntax: 'function assertNever(x: never): never { throw x; }',
        },
        {
          title: t('Nominal Safety via Brand', 'Nominal Safety via Branding'),
          description: t(
            'Lindungi ID dan satuan dengan Brand<T, Tag> zero-cost dan NoInfer<T>.',
            'Guard IDs and units with zero-cost Brand<T, Tag> and NoInfer<T>.'
          ),
          syntax: 'type Brand<T, B> = T & { readonly __brand: B };',
        },
        {
          title: t('Validasi Tanpa Hilang Literal', 'Validate Without Widening'),
          description: t(
            'Operator satisfies memeriksa kontrak tipe sambil mempertahankan tipe literal yang sempit.',
            'The satisfies operator validates a contract while preserving narrow literal types.'
          ),
          syntax: 'const cfg = { port: 8080 }\n  satisfies Record<string, number>;',
        },
        {
          title: t('Deklarasi & Konfigurasi Ketat', 'Declarations & Strict Config'),
          description: t(
            'Gunakan declare module, export type, dan noUncheckedIndexedAccess.',
            'Use declare module, export type, and noUncheckedIndexedAccess.'
          ),
          syntax: 'export type { Config } from "./config";',
        },
      ],
      exampleTitle: t('Pola Produksi TypeScript Lengkap', 'Complete Production TypeScript Pattern'),
      exampleCode:
        'type Id<B> = string & { readonly __b: B };\ntype UserId = Id<"User">;\nfunction isUserId(v: unknown): v is UserId {\n  return typeof v === "string" && v.startsWith("u_");\n}\nexport type { UserId };',
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'ts_u16_l1',
          title: t('Final Bagian 1: Generics & Satisfies', 'Final Part 1: Generics & Satisfies'),
          subtitle: t(
            'Menguji conditional types, mapped types, template literals, dan satisfies.',
            'Test conditional types, mapped types, template literals, and satisfies.'
          ),
          questions: [
            qPredict(
              'ts_u16_l1_q1',
              t(
                'Apa tipe yang disimpulkan TypeScript untuk routes.home saat memakai operator satisfies?',
                'What type does TypeScript infer for routes.home when using satisfies?'
              ),
              'const routes = {\n  home: "/",\n  about: "/about",\n} satisfies Record<string, `/${string}`>;',
              ['string', 'unknown', 'Record<string, string>', 'Error kompilasi'],
              'string',
              t(
                'Objek literal tanpa as const memperluas nilai properti "/" menjadi string, namun keys ("home" | "about") tetap sempit.',
                'An object literal without as const widens property values to string while keeping keys ("home" | "about") exact.'
              ),
              t(
                'routes.home bertipe string dan TypeScript tetap tahu hanya kunci "home" dan "about" yang ada (bukan sembarang string).',
                'routes.home has type string, while routes still knows only "home" and "about" exist (unlike : Record<...>).'
              ),
              t(
                'Tambahkan as const sebelum satisfies jika ingin routes.home menyempit menjadi literal "/".',
                'Add as const before satisfies if you want routes.home narrowed to the literal "/".'
              )
            ),
            qBug(
              'ts_u16_l1_q2',
              t(
                'Ketuk baris yang gagal dikompilasi karena template literal type mewajibkan awalan "on".',
                'Tap the line that fails compilation because the template literal type requires an "on" prefix.'
              ),
              [
                'type EventName = `on${Capitalize<"click" | "hover">}`;',
                'const e1: EventName = "onClick";',
                'const e2: EventName = "onHover";',
                'const e3: EventName = "onclick";',
              ],
              3,
              t(
                'Capitalize<"click" | "hover"> menghasilkan "Click" | "Hover" dengan huruf awal kapital.',
                'Capitalize<"click" | "hover"> produces "Click" | "Hover" with uppercase initials.'
              ),
              t(
                'Baris 4 memakai "onclick" (huruf c kecil) sehingga tidak cocok dengan "onClick" | "onHover".',
                'Line 4 uses lowercase "onclick", which does not match "onClick" | "onHover".'
              ),
              t(
                'Template literal bersama helper seperti Capitalize memvalidasi konvensi penamaan sejak kompilasi.',
                'Template literals with intrinsics like Capitalize enforce naming conventions at compile time.'
              )
            ),
            qArrange(
              'ts_u16_l1_q3',
              t(
                'Susun conditional type untuk mengekstrak tipe elemen dari sebuah array T.',
                'Arrange a conditional type extracting the element type from an array T.'
              ),
              ['type Elem<T> =', 'T extends (infer U)[]', '? U', ': T;'],
              t(
                'Gunakan infer U di dalam pola (infer U)[] pada sisi kanan extends.',
                'Place infer U inside (infer U)[] on the right side of extends.'
              ),
              t(
                'Elem<number[]> menghasilkan number, sedangkan Elem<string> tetap mengembalikan string.',
                'Elem<number[]> resolves to number, while Elem<string> falls back to string.'
              ),
              t(
                'Pastikan urutan ternary tipe selalu: Kondisi ? CabangTrue : CabangFalse.',
                'Remember type conditional order: Condition ? TrueBranch : FalseBranch.'
              )
            ),
            qBool(
              'ts_u16_l1_q4',
              t(
                'Evaluasi perbedaan anotasi : Record<string, number> dibanding operator satisfies Record<string, number>.',
                'Evaluate the difference between : Record<string, number> and satisfies Record<string, number>.'
              ),
              t(
                'Dengan satisfies Record<string, number>, TypeScript tetap mengenali nama kunci spesifik objek dan menolak akses properti typo.',
                'With satisfies Record<string, number>, TypeScript retains the exact object keys and catches typo property accesses.'
              ),
              true,
              t(
                'Anotasi : Record<string, number> menghapus informasi kunci spesifik, sedangkan satisfies mempertahankannya.',
                'A : Record<string, number> annotation widens away specific keys, whereas satisfies preserves them.'
              ),
              t(
                'Benar! satisfies memvalidasi kesesuaian nilai tanpa membuang tipe kunci spesifik milik objek.',
                'True! satisfies validates value conformance without discarding the object specific keys.'
              ),
              t(
                'Pilih satisfies untuk objek konfigurasi, peta rute, dan tabel tema di TypeScript modern.',
                'Prefer satisfies for config objects, route tables, and theme maps in modern TypeScript.'
              )
            ),
            qType(
              'ts_u16_l1_q5',
              'typescript',
              t(
                'Ketik tipe utilitas bawaan untuk membuat semua properti interface User menjadi opsional dan readonly sekaligus.',
                'Type the built-in utility types making all properties of User both readonly and optional.'
              ),
              ['Readonly<Partial<User>>', 'Partial<Readonly<User>>'],
              t(
                'Kombinasikan dua utility type bawaan: Readonly<...> dan Partial<...>.',
                'Compose the two built-in utility types: Readonly<...> and Partial<...>.'
              ),
              t(
                'Readonly<Partial<User>> dan Partial<Readonly<User>> keduanya menghasilkan properti opsional sekaligus tidak bisa diubah.',
                'Readonly<Partial<User>> and Partial<Readonly<User>> both produce optional, readonly properties.'
              ),
              t(
                'Periksa kapitalisasi huruf awal: Readonly dan Partial.',
                'Check initial capitalization: Readonly and Partial.'
              ),
              {
                codePrefix: 'type UserPatch = ',
                codeSuffix: ';',
                placeholder: 'Readonly<Partial<User>>',
                helperChips: ['Readonly<', 'Partial<', 'User', '>>'],
              }
            ),
          ],
        },
        {
          id: 'ts_u16_l2',
          title: t('Final Bagian 2: Predicates & Narrowing', 'Final Part 2: Predicates & Narrowing'),
          subtitle: t(
            'Menggabungkan type guard, assertion functions, in, dan exhaustive checks.',
            'Combine type guards, assertion functions, in checks, and exhaustiveness.'
          ),
          questions: [
            qFill(
              'ts_u16_l2_q1',
              t(
                'Lengkapi signature assertion function agar setelah pemanggilan, data dijamin bertipe Payload.',
                'Complete the assertion signature so data is guaranteed to be Payload after the call.'
              ),
              'function checkPayload(data: unknown): ',
              ' data is Payload {\n  if (!isPayload(data)) throw new Error("bad");\n}',
              ['asserts', 'is', 'returns', 'narrow'],
              'asserts',
              t(
                'Kata kunci assertion function diletakkan sebelum data is Payload.',
                'The assertion keyword precedes data is Payload.'
              ),
              t(
                'asserts data is Payload menyempitkan variabel data secara permanen di sisa blok fungsi pemanggil.',
                'asserts data is Payload narrows data for the rest of the caller function scope.'
              ),
              t(
                'Pastikan memakai asserts (dengan s) untuk fungsi yang melempar error saat validasi gagal.',
                'Use asserts (with s) for functions that throw on validation failure.'
              )
            ),
            qMatch(
              'ts_u16_l2_q2',
              t(
                'Cocokkan cara penanganan input unknown dengan tingkat keamanannya.',
                'Match each way of handling unknown input with its safety property.'
              ),
              [
                ['val as User', 'Tidak dicek saat runtime (berisiko)', 'No runtime check (risky)'],
                ['isUser(val)', 'Validasi runtime + narrowing if', 'Runtime check + if narrowing'],
                ['assertUser(val)', 'Throw bila gagal + narrowing lurus', 'Throws on fail + linear narrowing'],
                ['const _: never = x', 'Pastikan semua cabang ditangani', 'Guarantees all cases handled'],
              ],
              t(
                'Bandingkan cast buta (as) dengan pemeriksaan runtime dan bukti kompilasi.',
                'Contrast blind casts (as) with runtime guards and compile-time proofs.'
              ),
              t(
                'Menggabungkan guard runtime di batas sistem dan exhaustive never di logika inti meminimalkan bug.',
                'Pairing runtime guards at system boundaries with exhaustive never in core logic minimizes bugs.'
              ),
              t(
                'Hindari as untuk data eksternal yang belum tervalidasi; pilih predicate atau assertion function.',
                'Avoid as on unvalidated external data; choose a predicate or assertion function.'
              )
            ),
            qPredict(
              'ts_u16_l2_q3',
              t(
                'Apa tipe hasil dari pemanggilan filter berikut dengan predicate bawaan?',
                'What is the inferred type of nums after filtering with this type predicate?'
              ),
              'const mix: (number | string)[] = [1, "a", 2];\nconst isNum = (x: number | string): x is number => typeof x === "number";\nconst nums = mix.filter(isNum);',
              ['number[]', '(number | string)[]', 'string[]', 'unknown[]'],
              'number[]',
              t(
                'Predicate x is number memberi tahu Array.filter bahwa hanya number yang lolos.',
                'The predicate x is number tells Array.filter that only numbers pass through.'
              ),
              t(
                'nums otomatis bertipe number[] sehingga metode angka seperti toFixed() langsung aman dipanggil.',
                'nums is inferred as number[] so numeric methods like toFixed() work immediately.'
              ),
              t(
                'Di TypeScript 5.5+, banyak fungsi predicate sederhana bahkan bisa disimpulkan otomatis oleh kompiler.',
                'In TypeScript 5.5+, simple inline predicate functions can even be inferred automatically.'
              )
            ),
            qBug(
              'ts_u16_l2_q4',
              t(
                'Ketuk baris yang keliru karena mencoba membaca properti dari unknown tanpa narrowing.',
                'Tap the line that fails to compile by reading a property on unknown without narrowing.'
              ),
              [
                'function readTitle(input: unknown): string {',
                '  if (typeof input === "object" && input !== null) {',
                '    return String(input.title);',
                '  }',
                '  return "";',
                '}',
              ],
              2,
              t(
                'Mengecek typeof === "object" && !== null belum membuktikan properti "title" ada di input.',
                'Checking typeof === "object" && !== null does not prove property "title" exists on input.'
              ),
              t(
                'Baris 3 memicu error TS2339; tambahkan pengecekan "title" in input sebelum mengakses input.title.',
                'Line 3 fails with TS2339; add a "title" in input check before reading input.title.'
              ),
              t(
                'Dengan "title" in input, TypeScript mempersempit input sehingga input.title sah diakses.',
                'Adding "title" in input narrows input so input.title can be read safely.'
              )
            ),
            qMulti(
              'ts_u16_l2_q5',
              t(
                'Pilih SEMUA kondisi di mana tipe unknown jauh lebih aman daripada tipe any.',
                'Select ALL reasons why unknown is far safer than any.'
              ),
              [
                ['a', 'Memaksa programmer melakukan narrowing sebelum mengakses properti atau memanggil fungsi', 'Forces narrowing before accessing properties or calling methods'],
                ['b', 'Tidak menular mematikan type checking pada variabel lain', 'Does not infect other variables by disabling type checking'],
                ['c', 'Ideal sebagai tipe parameter fungsi validasi dan blok catch(err: unknown)', 'Ideal for validator parameters and catch(err: unknown) blocks'],
                ['d', 'Membolehkan pemanggilan x.apaSaja() tanpa peringatan kompiler', 'Allows calling x.anything() without compiler warnings'],
              ],
              ['a', 'b', 'c'],
              t(
                'Membolehkan x.apaSaja() adalah perilaku berbahaya dari any, bukan unknown.',
                'Allowing x.anything() is the dangerous behavior of any, not unknown.'
              ),
              t(
                'unknown adalah top type aman yang mewajibkan verifikasi sebelum digunakan.',
                'unknown is the type-safe top type that demands verification before use.'
              ),
              t(
                'Gunakan unknown sebagai pengganti default setiap kali tipe data belum diketahui pasti.',
                'Reach for unknown by default whenever an incoming value type is not yet known.'
              )
            ),
          ],
        },
        {
          id: 'ts_u16_l3',
          title: t('Final Bagian 3: Branded, Tuples & .d.ts', 'Final Part 3: Branded, Tuples & .d.ts'),
          subtitle: t(
            'Menyatukan tipe nominal, NoInfer<T>, variadic tuples, dan deklarasi modul.',
            'Unify nominal branding, NoInfer<T>, variadic tuples, and module declarations.'
          ),
          questions: [
            qType(
              'ts_u16_l3_q1',
              'typescript',
              t(
                'Ketik definisi tipe Branded bernama Email berbasis string dengan properti readonly __brand: "Email".',
                'Type a Branded type Email based on string intersected with { readonly __brand: "Email" }.'
              ),
              [
                'string & { readonly __brand: "Email" }',
                "string & { readonly __brand: 'Email' }",
              ],
              t(
                'Gunakan operator intersection & antara string dan objek { readonly __brand: "Email" }.',
                'Use the intersection & between string and { readonly __brand: "Email" }.'
              ),
              t(
                'string & { readonly __brand: "Email" } menciptakan tipe nominal Email tanpa biaya runtime.',
                'string & { readonly __brand: "Email" } creates a zero-cost nominal Email type.'
              ),
              t(
                'Pastikan memakai & (intersection), bukan | (union).',
                'Ensure you use & (intersection), not | (union).'
              ),
              {
                codePrefix: 'type Email = ',
                codeSuffix: ';',
                placeholder: 'string & { readonly __brand: "Email" }',
                helperChips: ['string', '&', '{ readonly __brand: "Email" }'],
              }
            ),
            qArrange(
              'ts_u16_l3_q2',
              t(
                'Susun berkas modul untuk menambahkan variabel global __DEBUG__ pada interface Window.',
                'Arrange a module file augmenting Window with global property __DEBUG__.'
              ),
              ['export {};', 'declare global {', 'interface Window {', '__DEBUG__?: boolean; } }'],
              t(
                'Sertakan export {}; agar file diperlakukan sebagai modul sebelum membuka declare global.',
                'Include export {}; so the file is treated as a module before declare global.'
              ),
              t(
                'export {}; bersama declare global { interface Window { ... } } adalah pola standar global augmentation.',
                'export {}; with declare global { interface Window { ... } } is the standard global augmentation pattern.'
              ),
              t(
                'Tanpa export {}; atau import, declare global memicu error kompilasi TS2669.',
                'Without export {}; or an import, declare global triggers compile error TS2669.'
              )
            ),
            qPredict(
              'ts_u16_l3_q3',
              t(
                'Apa tipe yang disimpulkan untuk variabel first dengan noUncheckedIndexedAccess: true?',
                'What type is inferred for first when noUncheckedIndexedAccess: true is active?'
              ),
              'const scores: number[] = [10, 20];\nconst first = scores[0];',
              ['number | undefined', 'number', '10', 'unknown'],
              'number | undefined',
              t(
                'noUncheckedIndexedAccess menambahkan | undefined pada hasil pembacaan indeks array dinamis.',
                'noUncheckedIndexedAccess adds | undefined to dynamic array index lookups.'
              ),
              t(
                'Karena panjang array number[] tidak dijamin saat kompilasi, first bertipe number | undefined.',
                'Since a number[] length is not guaranteed statically, first has type number | undefined.'
              ),
              t(
                'Gunakan if (first !== undefined) atau scores[0] ?? 0 untuk menangani kemungkinan array kosong.',
                'Use if (first !== undefined) or scores[0] ?? 0 to safely handle empty arrays.'
              )
            ),
            qBool(
              'ts_u16_l3_q4',
              t(
                'Evaluasi peran NoInfer<T> pada fungsi generik TypeScript 5.4+.',
                'Evaluate the role of NoInfer<T> in TypeScript 5.4+ generic functions.'
              ),
              t(
                'Membungkus parameter dengan NoInfer<T> mencegah TypeScript menyimpulkan tipe generik T dari argumen tersebut.',
                'Wrapping a parameter in NoInfer<T> stops TypeScript from inferring generic T from that argument.'
              ),
              true,
              t(
                'Argumen NoInfer<T> hanya diperiksa kecocokannya terhadap T yang disimpulkan dari parameter lain.',
                'A NoInfer<T> parameter is checked against T inferred from other parameters.'
              ),
              t(
                'Benar! NoInfer<T> menjaga inferensi tetap akurat dan menangkap kesalahan nilai default lebih awal.',
                'True! NoInfer<T> keeps inference focused and catches mismatched defaults early.'
              ),
              t(
                'Pola ini sangat berguna untuk fungsi seperti createStore(initial, defaultKey) atau select(items, fallback).',
                'This shines in helpers like createStore(initial, defaultKey) or select(items, fallback).'
              )
            ),
            qMulti(
              'ts_u16_l3_q5',
              t(
                'Pilih SEMUA pernyataan yang tepat tentang deklarasi .d.ts dan module augmentation.',
                'Select ALL accurate statements about .d.ts declarations and module augmentation.'
              ),
              [
                ['a', 'Berkas .d.ts tidak memancarkan file JavaScript saat build', '.d.ts files emit no JavaScript files during build'],
                ['b', 'declare module "lib" menggabungkan interface baru ke modul eksternal', 'declare module "lib" merges new interface members into external modules'],
                ['c', 'export type menjamin penghapusan bersih di esbuild dan SWC', 'export type ensures clean type erasure in esbuild and SWC'],
                ['d', 'declare module boleh mengubah logika implementasi fungsi runtime milik paket', 'declare module can override runtime function bodies inside a package'],
              ],
              ['a', 'b', 'c'],
              t(
                'declare module hanya memperluas atau mendeskripsikan tipe; ia tidak pernah menyentuh kode runtime.',
                'declare module only extends or describes types; it never modifies runtime behavior.'
              ),
              t(
                'Berkas .d.ts bersifat zero-emit, declare module memperluas interface, dan export type aman untuk bundler.',
                '.d.ts files emit zero JS, declare module merges interfaces, and export type guarantees clean erasure.'
              ),
              t(
                'Pastikan properti tambahan yang dideklarasikan lewat declare module benar-benar diisi oleh middleware/kode runtime.',
                'Make sure any properties added via declare module are actually populated at runtime.'
              )
            ),
          ],
        },
        {
          id: 'ts_u16_l4',
          title: t('Ujian Final Boss TypeScript', 'TypeScript Final Boss Exam'),
          subtitle: t(
            'Tuntaskan 5 tantangan pamungkas untuk menamatkan seluruh jalur TypeScript!',
            'Conquer 5 ultimate challenges to graduate from the complete TypeScript track!'
          ),
          questions: [
            qMatch(
              'ts_u16_l4_q1',
              t(
                'Cocokkan kebutuhan arsitektur TypeScript dengan solusi paling idiomatik.',
                'Match each TypeScript architectural need with the most idiomatic solution.'
              ),
              [
                ['Validasi config tanpa hilang literal', 'satisfies', 'satisfies'],
                ['Cegah UserId tertukar OrderId', 'Branded Nominal Type', 'Branded Nominal Type'],
                ['Sempitkan hasil Array.filter()', 'Type Predicate (x is T)', 'Type Predicate (x is T)'],
                ['Tambah field ke Request Express', 'declare module "express"', 'declare module "express"'],
              ],
              t(
                'Hubungkan masing-masing skenario nyata dengan fitur TypeScript modern yang paling pas.',
                'Match each real-world scenario to the modern TypeScript feature built for it.'
              ),
              t(
                'Memilih fitur tipe yang tepat menghasilkan codebase aman tanpa mengorbankan ergonomi developer.',
                'Choosing the right type feature produces safe codebases with great developer ergonomics.'
              ),
              t(
                'Periksa kembali perbedaan satisfies (validasi bentuk objek) dan Branded Type (keamanan nominal).',
                'Review satisfies (shape validation without widening) versus Branded Types (nominal safety).'
              )
            ),
            qPredict(
              'ts_u16_l4_q2',
              t(
                'Apa tipe yang dihasilkan oleh type Result pada kombinasi variadic tuple dan conditional type berikut?',
                'What type does Result evaluate to in this variadic tuple and conditional type snippet?'
              ),
              'type Push<T extends unknown[], V> = [...T, V];\ntype Result = Push<[string, number], boolean>;',
              ['[string, number, boolean]', '[boolean, string, number]', '(string | number | boolean)[]', 'never'],
              '[string, number, boolean]',
              t(
                '[...T, V] menaruh seluruh elemen T terlebih dahulu lalu menambahkan V di posisi terakhir.',
                '[...T, V] spreads all elements of T first and appends V at the final position.'
              ),
              t(
                'Result menjadi tuple tepat 3 elemen: [string, number, boolean].',
                'Result resolves to the exact 3-element tuple [string, number, boolean].'
              ),
              t(
                'Variadic tuple mempertahankan urutan dan panjang persis, berbeda dari array union biasa.',
                'Variadic tuples preserve exact ordering and length, unlike widened union arrays.'
              )
            ),
            qBug(
              'ts_u16_l4_q3',
              t(
                'Ketuk baris yang meloloskan bug karena fallback tidak dibungkus NoInfer<T>.',
                'Tap the line whose signature lets an invalid fallback widen T instead of failing compilation.'
              ),
              [
                'function selectTheme<T extends string>(',
                '  themes: readonly T[],',
                '  defaultTheme: T',
                '): T {',
                '  return defaultTheme;',
                '}',
                'selectTheme(["dark", "light"], "neon");',
              ],
              2,
              t(
                'Karena defaultTheme bertipe T (bukan NoInfer<T>), "neon" ikut masuk ke union T dan lolos tanpa error.',
                'Because defaultTheme is T (not NoInfer<T>), "neon" widens T and compiles without error.'
              ),
              t(
                'Baris 3 seharusnya defaultTheme: NoInfer<T> agar "neon" langsung ditolak saat kompilasi.',
                'Line 3 should be defaultTheme: NoInfer<T> so "neon" is immediately rejected at compile time.'
              ),
              t(
                'Bungkus argumen sekunder dengan NoInfer<T> agar tidak pernah merusak inferensi parameter utama.',
                'Wrap secondary arguments in NoInfer<T> so they never corrupt inference from primary inputs.'
              )
            ),
            qType(
              'ts_u16_l4_q4',
              'typescript',
              t(
                'Ketik tipe return helper assertNever yang selalu melempar error dan menjamin exhaustiveness.',
                'Type the parameter and return annotation for assertNever to enforce exhaustiveness.'
              ),
              ['(x: never): never'],
              t(
                'Baik parameter x maupun nilai kembalian fungsi harus bertipe never.',
                'Both parameter x and the return type must be typed as never.'
              ),
              t(
                'function assertNever(x: never): never menolak nilai union tersisa saat kompilasi dan tidak pernah kembali.',
                'function assertNever(x: never): never rejects leftover union variants statically and never returns.'
              ),
              t(
                'Periksa tanda titik dua dan tanda kurung: (x: never): never.',
                'Check colons and parentheses: (x: never): never.'
              ),
              {
                codePrefix: 'function assertNever',
                codeSuffix: ' {\n  throw new Error("Unexpected");\n}',
                placeholder: '(x: never): never',
                helperChips: ['(x: ', 'never', '): ', 'never'],
              }
            ),
            qMulti(
              'ts_u16_l4_q5',
              t(
                'Pilih SEMUA ciri arsitektur TypeScript kelas produksi yang tangguh.',
                'Select ALL hallmarks of a resilient production TypeScript architecture.'
              ),
              [
                ['a', 'tsconfig ketat: strict, noUncheckedIndexedAccess, dan verbatimModuleSyntax', 'Strict tsconfig: strict, noUncheckedIndexedAccess, and verbatimModuleSyntax'],
                ['b', 'Validasi input unknown di batas sistem dengan type predicates atau assertion functions', 'Validating unknown boundary inputs via type predicates or assertion functions'],
                ['c', 'Memisahkan ID domain dengan Branded Nominal Types dan memakai exhaustive never', 'Separating domain IDs with Branded Types and enforcing exhaustive never'],
                ['d', 'Menaburkan as any dan @ts-ignore agar proyek cepat terkompilasi', 'Sprinkling as any and @ts-ignore so the build passes quickly'],
              ],
              ['a', 'b', 'c'],
              t(
                'Menaburkan as any dan @ts-ignore melumpuhkan jaminan keamanan yang justru diberikan TypeScript.',
                'Sprinkling as any and @ts-ignore destroys the compile-time guarantees TypeScript provides.'
              ),
              t(
                'Konfigurasi ketat, guard runtime di batas input, Branded Types, dan exhaustive never adalah standar emas TS.',
                'Strict config, boundary guards, Branded Types, and exhaustive never form the TypeScript gold standard.'
              ),
              t(
                'Gunakan sistem tipe sebagai dokumentasi hidup yang diverifikasi otomatis setiap kali build berjalan.',
                'Treat the type system as living documentation verified automatically on every build.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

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

export const javascriptCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'Keamanan Web & Pola Reaktif',
    'Web Security & Reactive Patterns'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari ES6 modern hingga Proxy, Symbol, Generator, Streams, Web Workers, dan Ujian Final.',
    '16 complete units (80 levels): from modern ES6 to Proxy, Symbol, Generators, Streams, Web Workers, and the Final Boss.'
  ),
  capstoneUnits: [
    buildUnit({
      id: 'js_u13',
      title: t('Proxy, Reflect & Symbol', 'Proxy, Reflect & Symbol'),
      description: t(
        'Intersepsi akses properti dengan new Proxy dan Reflect, buat protokol unik lewat Symbol.iterator, serta simpan metadata aman dengan WeakMap.',
        'Intercept property access with new Proxy and Reflect, build custom iterables via Symbol.iterator, and store GC-safe metadata with WeakMap.'
      ),
      cheatTitle: t(
        'Ringkasan JavaScript Unit 13: Proxy, Reflect & Symbol',
        'JavaScript Unit 13 Cheat Sheet: Proxy, Reflect & Symbol'
      ),
      rules: [
        {
          title: t('Intersepsi dengan new Proxy', 'Interception with new Proxy'),
          description: t(
            'Proxy membungkus objek target dengan handler trap seperti get dan set.',
            'Proxy wraps a target object with handler traps such as get and set.'
          ),
          syntax: 'const p = new Proxy(obj, {\n  get(t, k) { return t[k]; }\n});',
        },
        {
          title: t('Penerusan lewat Reflect', 'Forwarding via Reflect'),
          description: t(
            'Reflect.get dan Reflect.set meneruskan operasi default secara aman bersama receiver.',
            'Reflect.get and Reflect.set forward default operations safely with receiver binding.'
          ),
          syntax: 'return Reflect.get(target, prop, receiver);',
        },
        {
          title: t('Protokol Symbol.iterator', 'The Symbol.iterator Protocol'),
          description: t(
            'Menentukan metode [Symbol.iterator]() membuat objek bisa dipakai dengan for...of dan spread.',
            'Defining [Symbol.iterator]() makes any object usable with for...of and spread syntax.'
          ),
          syntax: 'const id = Symbol("id");\nobj[Symbol.iterator] = fn;',
        },
        {
          title: t('Metadata Aman dengan WeakMap', 'GC-Safe Metadata with WeakMap'),
          description: t(
            'WeakMap hanya menerima kunci objek dan tidak mencegah garbage collection saat kunci dihapus.',
            'WeakMap accepts only object keys and never blocks garbage collection when keys drop.'
          ),
          syntax: 'const meta = new WeakMap();\nmeta.set(node, { hits: 1 });',
        },
      ],
      exampleTitle: t('Contoh Proxy Validasi & Reflect', 'Validation Proxy & Reflect Example'),
      exampleCode:
        'const state = { xp: 10 };\nconst safe = new Proxy(state, {\n  set(target, prop, val, recv) {\n    if (val < 0) return false;\n    return Reflect.set(target, prop, val, recv);\n  }\n});\nsafe.xp = 25;\nconsole.log(safe.xp);',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'js_u13_l1',
          title: t('new Proxy & Handler Traps', 'new Proxy & Handler Traps'),
          subtitle: t(
            'Mencegat operasi baca dan tulis properti untuk validasi serta reaktivitas.',
            'Intercept property reads and writes for validation and reactivity.'
          ),
          questions: [
            qArrange(
              'js_u13_l1_q1',
              t(
                'Susun ekspresi untuk membuat objek Proxy dari target dan handler.',
                'Arrange the expression to create a Proxy from target and handler.'
              ),
              ['const', 'proxy =', 'new Proxy(', 'target, handler);'],
              t(
                'Proxy dipanggil sebagai konstruktor dengan kata kunci new dan dua argumen.',
                'Proxy is instantiated with new and two arguments: target and handler.'
              ),
              t(
                'new Proxy(target, handler) mengembalikan pembungkus reaktif di atas objek target.',
                'new Proxy(target, handler) returns a trap-enabled wrapper around target.'
              ),
              t(
                'Selalu gunakan kata kunci new sebelum Proxy(target, handler).',
                'Always include the new keyword before Proxy(target, handler).'
              )
            ),
            qFill(
              'js_u13_l1_q2',
              t(
                'Lengkapi nama trap handler Proxy yang dijalankan setiap kali properti dibaca.',
                'Complete the Proxy trap name triggered whenever a property is read.'
              ),
              'const p = new Proxy(user, {\n  ',
              '(target, key) { return target[key] ?? "N/A"; }\n});',
              ['get', 'read', 'fetch', 'access'],
              'get',
              t(
                'Nama trap pembacaan properti adalah kata kerja tiga huruf yang berpasangan dengan set.',
                'The property-read trap is the three-letter verb paired with set.'
              ),
              t(
                'Trap get(target, key, receiver) mencegat setiap pembacaan seperti p.name atau p["name"].',
                'The get(target, key, receiver) trap intercepts reads like p.name or p["name"].'
              ),
              t(
                'Nama trap resmi spesifikasi ECMAScript untuk membaca properti adalah get, bukan read.',
                'The ECMAScript trap name for property reads is get, not read.'
              )
            ),
            qPredict(
              'js_u13_l1_q3',
              t(
                'Apa output konsol dari Proxy dengan nilai fallback berikut?',
                'What does this fallback Proxy print to the console?'
              ),
              'const cfg = new Proxy({ mode: "dev" }, {\n  get(t, k) { return k in t ? t[k] : "none"; }\n});\nconsole.log(cfg.mode, cfg.host);',
              ['dev none', 'dev undefined', 'none none', 'TypeError'],
              'dev none',
              t(
                'Properti mode ada di target sehingga mengembalikan "dev", sedangkan host tidak ada.',
                'mode exists on target so it returns "dev", while host triggers the fallback.'
              ),
              t(
                'k in t bernilai true untuk "mode" ("dev") dan false untuk "host" ("none").',
                'k in t is true for "mode" ("dev") and false for "host" ("none").'
              ),
              t(
                'Periksa operator in: ia mengecek apakah kunci properti ada pada objek target.',
                'Check the in operator: it tests whether the property key exists on target.'
              )
            ),
            qBool(
              'js_u13_l1_q4',
              t(
                'Evaluasi perilaku trap set pada Proxy di dalam strict mode JavaScript.',
                'Evaluate how a Proxy set trap behaves in strict mode JavaScript.'
              ),
              t(
                'Dalam strict mode, jika trap set mengembalikan false, penetapan properti akan melempar TypeError.',
                'In strict mode, returning false from a Proxy set trap throws a TypeError.'
              ),
              true,
              t(
                'Trap set harus mengembalikan boolean: true menandakan sukses, false menandakan penolakan.',
                'The set trap returns a boolean: true signals success, false signals rejection.'
              ),
              t(
                'Benar! Di ES modules dan strict mode, return false dari trap set langsung melempar TypeError.',
                'True! In strict mode and ES modules, returning false from set throws a TypeError.'
              ),
              t(
                'Selalu kembalikan true (atau hasil Reflect.set) di akhir trap set bila operasi valid.',
                'Always return true (or Reflect.set result) at the end of a valid set trap.'
              )
            ),
            qType(
              'js_u13_l1_q5',
              'javascript',
              t(
                'Ketik ekspresi untuk membungkus objek data dengan handler bernama rules memakai Proxy.',
                'Type the expression wrapping data with handler rules using Proxy.'
              ),
              ['new Proxy(data, rules)'],
              t(
                'Gunakan konstruktor new Proxy dengan argumen pertama data dan argumen kedua rules.',
                'Use the new Proxy constructor with data first and rules second.'
              ),
              t(
                'new Proxy(data, rules) mengaktifkan seluruh trap yang didefinisikan di objek rules.',
                'new Proxy(data, rules) activates every trap defined on the rules handler object.'
              ),
              t(
                'Periksa huruf kapital P pada Proxy dan urutan argumen (data, rules).',
                'Check the capital P in Proxy and argument order (data, rules).'
              ),
              {
                codePrefix: 'const guarded = ',
                codeSuffix: ';',
                placeholder: 'new Proxy(data, rules)',
                helperChips: ['new', 'Proxy(', 'data', ',', 'rules', ')'],
              }
            ),
          ],
        },
        {
          id: 'js_u13_l2',
          title: t('Reflect API & Receiver', 'Reflect API & Receiver'),
          subtitle: t(
            'Meneruskan operasi default objek secara konsisten di dalam trap Proxy.',
            'Forward default object operations cleanly inside Proxy traps.'
          ),
          questions: [
            qBug(
              'js_u13_l2_q1',
              t(
                'Ketuk baris yang kehilangan return boolean pada trap set sehingga memicu TypeError di strict mode.',
                'Tap the line where missing a boolean return in the set trap causes a TypeError in strict mode.'
              ),
              [
                'const box = { count: 0 };',
                'const p = new Proxy(box, {',
                '  set(t, k, v, r) {',
                '    Reflect.set(t, k, v, r);',
                '  }',
                '});',
              ],
              3,
              t(
                'Reflect.set mengembalikan boolean, tetapi hasilnya harus di-return dari trap set.',
                'Reflect.set returns a boolean, which must be returned from the set trap.'
              ),
              t(
                'Baris 4 tidak me-return hasil Reflect.set sehingga trap mengembalikan undefined (falsy).',
                'Line 4 drops the return value of Reflect.set, returning undefined (falsy) instead.'
              ),
              t(
                'Tulis return Reflect.set(t, k, v, r); agar status keberhasilan diteruskan ke runtime.',
                'Write return Reflect.set(t, k, v, r); so the boolean outcome propagates properly.'
              )
            ),
            qMatch(
              'js_u13_l2_q2',
              t(
                'Cocokkan metode Reflect dengan operasi JavaScript yang diwakilinya.',
                'Match each Reflect method with the JavaScript operation it represents.'
              ),
              [
                ['Reflect.get(t, k, r)', 'Membaca properti objek', 'Reading an object property'],
                ['Reflect.set(t, k, v, r)', 'Menetapkan nilai properti', 'Assigning a property value'],
                ['Reflect.has(t, k)', 'Operator in (cek kunci)', 'The in operator (key check)'],
                ['Reflect.deleteProperty(t, k)', 'Operator delete properti', 'The delete property operator'],
              ],
              t(
                'Setiap metode Reflect memiliki padanan 1-ke-1 dengan trap Proxy dan operator JS.',
                'Every Reflect method maps 1-to-1 with a Proxy trap and JS operator.'
              ),
              t(
                'Reflect menyediakan bentuk fungsi terstandar dari operasi internal objek JavaScript.',
                'Reflect exposes standardized function forms of JavaScript internal object operations.'
              ),
              t(
                'Ingat bahwa Reflect.has mewakili operator in, bukan hasOwnProperty.',
                'Remember Reflect.has mirrors the in operator, not hasOwnProperty.'
              )
            ),
            qMulti(
              'js_u13_l2_q3',
              t(
                'Pilih SEMUA alasan memakai Reflect.get(target, prop, receiver) dibanding target[prop] di dalam Proxy.',
                'Select ALL reasons to use Reflect.get(target, prop, receiver) instead of target[prop] inside a Proxy.'
              ),
              [
                ['a', 'Menjaga nilai this yang benar pada getter di target atau prototipe', 'Preserves the proper this binding for getters on target or prototypes'],
                ['b', 'Memiliki tanda tangan argumen identik dengan trap Proxy', 'Matches the exact parameter signature of Proxy traps'],
                ['c', 'Menghapus kebutuhan membuat objek handler Proxy', 'Eliminates the need for a Proxy handler object'],
                ['d', 'Membuat perilaku penerusan operasi konsisten dengan spesifikasi JS', 'Keeps default forwarding semantics faithful to the JS spec'],
              ],
              ['a', 'b', 'd'],
              t(
                'Parameter receiver penting saat target punya getter yang membaca this.propertiLain.',
                'Passing receiver matters whenever a getter reads another property via this.'
              ),
              t(
                'Reflect.get meneruskan receiver untuk getter, cocok persis dengan trap, dan mengikuti spesifikasi.',
                'Reflect.get forwards receiver for getters, matches trap signatures, and obeys spec semantics.'
              ),
              t(
                'Proxy tetap membutuhkan objek handler; Reflect hanya membantu implementasi isi trap.',
                'Proxy still requires a handler object; Reflect helps implement the trap body cleanly.'
              )
            ),
            qFill(
              'js_u13_l2_q4',
              t(
                'Lengkapi metode Reflect yang setara dengan operator "key in obj".',
                'Complete the Reflect method equivalent to the "key in obj" operator.'
              ),
              'const exists = Reflect.',
              '(config, "timeout");',
              ['has', 'in', 'includes', 'contains'],
              'has',
              t(
                'Nama metodenya tiga huruf dan sama persis dengan nama trap Proxy untuk operator in.',
                'The method name is three letters and matches the Proxy trap for the in operator.'
              ),
              t(
                'Reflect.has(config, "timeout") mengembalikan true jika properti ada di objek atau prototipenya.',
                'Reflect.has(config, "timeout") returns true if the key exists on the object or prototype.'
              ),
              t(
                'Gunakan Reflect.has (bukan Reflect.in yang tidak ada di standar).',
                'Use Reflect.has (there is no Reflect.in method in the standard).'
              )
            ),
            qPredict(
              'js_u13_l2_q5',
              t(
                'Apa output dari getter yang diteruskan dengan receiver melalui Reflect.get berikut?',
                'What does this getter forwarded with receiver via Reflect.get print?'
              ),
              'const base = { _v: 2, get doubled() { return this._v * 2; } };\nconst child = Object.create(base);\nchild._v = 5;\nconsole.log(Reflect.get(base, "doubled", child));',
              ['10', '4', 'undefined', 'NaN'],
              '10',
              t(
                'Argumen ketiga (child) menentukan nilai this ketika getter doubled dieksekusi.',
                'The third argument (child) sets this when the doubled getter runs.'
              ),
              t(
                'Karena receiver adalah child (child._v = 5), getter menghitung 5 * 2 = 10.',
                'With child as receiver (child._v = 5), the getter evaluates 5 * 2 = 10.'
              ),
              t(
                'Tanpa meneruskan receiver, this akan merujuk ke base sehingga hasilnya 4, bukan 10.',
                'Without forwarding receiver, this points to base and returns 4 instead of 10.'
              )
            ),
          ],
        },
        {
          id: 'js_u13_l3',
          title: t('Symbol, Symbol.iterator & WeakMap', 'Symbol, Symbol.iterator & WeakMap'),
          subtitle: t(
            'Menciptakan kunci unik anti-bentrok, objek iterable, dan cache ramah garbage collector.',
            'Create collision-free keys, custom iterables, and garbage-collector-friendly caches.'
          ),
          questions: [
            qType(
              'js_u13_l3_q1',
              'javascript',
              t(
                'Ketik well-known symbol yang dipakai untuk menjadikan objek dapat diiterasi oleh for...of.',
                'Type the well-known symbol used to make an object iterable by for...of.'
              ),
              ['Symbol.iterator'],
              t(
                'Properti statis pada Symbol bernama iterator.',
                'The static property on Symbol named iterator.'
              ),
              t(
                'Objek yang mengimplementasikan metode [Symbol.iterator]() mendukung for...of dan spread (...).',
                'An object defining [Symbol.iterator]() works seamlessly with for...of and spread (...).'
              ),
              t(
                'Perhatikan huruf kapital S pada Symbol dan titik sebelum iterator.',
                'Check the capital S in Symbol and the dot before iterator.'
              ),
              {
                codePrefix: 'const range = { [',
                codeSuffix: ']() { /* ... */ } };',
                placeholder: 'Symbol.iterator',
                helperChips: ['Symbol', '.', 'iterator'],
              }
            ),
            qArrange(
              'js_u13_l3_q2',
              t(
                'Susun kode pembuatan WeakMap untuk menyimpan data privat milik objek user.',
                'Arrange the code creating a WeakMap to attach private data to object user.'
              ),
              ['const cache =', 'new WeakMap();', 'cache.set(', 'user, { token: 1 });'],
              t(
                'Instansiasi new WeakMap() lalu panggil cache.set(objekKunci, nilai).',
                'Instantiate new WeakMap() and then call cache.set(objectKey, value).'
              ),
              t(
                'WeakMap menyimpan pasangan kunci-objek tanpa menghalangi GC saat user tidak lagi dipakai.',
                'WeakMap stores object-keyed entries without blocking GC once user is unreachable.'
              ),
              t(
                'Pastikan new WeakMap() dipanggil sebelum metode cache.set(...).',
                'Make sure new WeakMap() is created before calling cache.set(...).'
              )
            ),
            qBug(
              'js_u13_l3_q3',
              t(
                'Ketuk baris yang melempar TypeError karena WeakMap menolak kunci primitif string.',
                'Tap the line that throws a TypeError because WeakMap rejects primitive string keys.'
              ),
              [
                'const wm = new WeakMap();',
                'const node = { id: 1 };',
                'wm.set(node, "ok");',
                'wm.set("node-1", "fail");',
                'console.log(wm.get(node));',
              ],
              3,
              t(
                'Kunci WeakMap harus berupa objek (atau Symbol non-terdaftar), tidak boleh string primitif.',
                'WeakMap keys must be objects (or non-registered symbols), never primitive strings.'
              ),
              t(
                'Baris 4 memakai string "node-1" sebagai kunci WeakMap sehingga langsung melempar TypeError.',
                'Line 4 passes string "node-1" as a WeakMap key, which immediately throws TypeError.'
              ),
              t(
                'Jika kunci berupa string atau angka, gunakan Map biasa, bukan WeakMap.',
                'When keys are strings or numbers, use a regular Map instead of WeakMap.'
              )
            ),
            qBool(
              'js_u13_l3_q4',
              t(
                'Evaluasi keunikan dua pemanggilan Symbol("id") dengan deskripsi yang sama.',
                'Evaluate the uniqueness of two Symbol("id") calls with the same description.'
              ),
              t(
                'Ekspresi Symbol("id") === Symbol("id") bernilai false karena setiap Symbol selalu unik.',
                'The expression Symbol("id") === Symbol("id") evaluates to false because every Symbol is unique.'
              ),
              true,
              t(
                'String di dalam Symbol("id") hanyalah label debug, bukan identitas nilai.',
                'The string inside Symbol("id") is only a debug label, not a value identity.'
              ),
              t(
                'Benar! Setiap pemanggilan Symbol() menghasilkan nilai unik; gunakan Symbol.for() jika ingin berbagi.',
                'True! Every Symbol() call creates a unique value; use Symbol.for() to share across realms.'
              ),
              t(
                'Keunikan Symbol mencegah tabrakan nama properti ketika menambah metadata pada objek pihak ketiga.',
                'Symbol uniqueness prevents property key collisions when attaching metadata to external objects.'
              )
            ),
            qMulti(
              'js_u13_l3_q5',
              t(
                'Pilih SEMUA karakteristik yang benar mengenai WeakMap di JavaScript.',
                'Select ALL accurate characteristics of WeakMap in JavaScript.'
              ),
              [
                ['a', 'Entri otomatis dibersihkan GC saat kunci objek tak lagi direferensikan', 'Entries can be garbage-collected once the key object has no other references'],
                ['b', 'Tidak memiliki properti .size dan tidak bisa diiterasi dengan for...of', 'Has no .size property and cannot be iterated with for...of'],
                ['c', 'Mendukung metode get, set, has, dan delete', 'Supports get, set, has, and delete methods'],
                ['d', 'Bisa memakai kunci bertipe number seperti wm.set(42, "x")', 'Accepts number keys like wm.set(42, "x")'],
              ],
              ['a', 'b', 'c'],
              t(
                'WeakMap sengaja tidak dapat diiterasi karena waktu garbage collection bersifat non-deterministik.',
                'WeakMap intentionally forbids iteration because garbage collection timing is non-deterministic.'
              ),
              t(
                'WeakMap mendukung get/set/has/delete, tidak punya .size, ramah GC, dan hanya menerima kunci objek.',
                'WeakMap provides get/set/has/delete, lacks .size, is GC-friendly, and requires object keys.'
              ),
              t(
                'Ingat: primitif seperti angka 42 ditolak oleh WeakMap dengan TypeError.',
                'Remember: primitive keys like 42 are rejected by WeakMap with a TypeError.'
              )
            ),
          ],
        },
        {
          id: 'js_u13_l4',
          title: t('Ujian Unit: Proxy, Reflect & Symbol', 'Unit Checkpoint: Proxy, Reflect & Symbol'),
          subtitle: t(
            'Uji pemahaman metaprogramming JS lewat Proxy, Reflect, Symbol, dan WeakMap.',
            'Test JavaScript metaprogramming across Proxy, Reflect, Symbol, and WeakMap.'
          ),
          questions: [
            qMatch(
              'js_u13_l4_q1',
              t(
                'Cocokkan fitur metaprogramming JS dengan kegunaan utamanya.',
                'Match each JS metaprogramming feature with its primary role.'
              ),
              [
                ['new Proxy', 'Mencegat operasi objek via trap', 'Intercept object ops via traps'],
                ['Reflect.set', 'Meneruskan assignment properti', 'Forward property assignment'],
                ['Symbol.iterator', 'Mengaktifkan for...of kustom', 'Enable custom for...of loops'],
                ['WeakMap', 'Cache objek bebas bocor memori', 'Leak-free object-keyed cache'],
              ],
              t(
                'Kaitkan setiap API dengan pola desain yang biasa dibangun dengannya.',
                'Link each API to the design pattern it enables.'
              ),
              t(
                'Framework reaktif modern banyak memanfaatkan Proxy, Reflect, dan WeakMap di balik layar.',
                'Modern reactive frameworks rely heavily on Proxy, Reflect, and WeakMap under the hood.'
              ),
              t(
                'Tinjau ulang peran Reflect (meneruskan operasi) dibanding Proxy (mencegat operasi).',
                'Review Reflect (forwarding operations) versus Proxy (intercepting operations).'
              )
            ),
            qPredict(
              'js_u13_l4_q2',
              t(
                'Apa output dari Object.keys() pada objek yang memiliki kunci Symbol berikut?',
                'What does Object.keys() print for an object containing a Symbol property?'
              ),
              'const secret = Symbol("s");\nconst obj = { a: 1, [secret]: 2 };\nconsole.log(Object.keys(obj).length);',
              ['1', '2', '0', 'undefined'],
              '1',
              t(
                'Properti berkunci Symbol tidak muncul di Object.keys(), for...in, maupun JSON.stringify().',
                'Symbol-keyed properties are skipped by Object.keys(), for...in, and JSON.stringify().'
              ),
              t(
                'Object.keys(obj) hanya mengembalikan ["a"], sehingga panjangnya adalah 1.',
                'Object.keys(obj) only returns ["a"], so its length is 1.'
              ),
              t(
                'Untuk membaca kunci Symbol secara eksplisit, gunakan Object.getOwnPropertySymbols(obj).',
                'To inspect Symbol keys explicitly, call Object.getOwnPropertySymbols(obj).'
              )
            ),
            qBug(
              'js_u13_l4_q3',
              t(
                'Ketuk baris yang keliru karena mencoba memanggil new pada Symbol.',
                'Tap the line that throws a TypeError by calling Symbol with new.'
              ),
              [
                'const tagA = Symbol("tag");',
                'const tagB = new Symbol("tag");',
                'const map = { [tagA]: true };',
                'console.log(map[tagA]);',
              ],
              1,
              t(
                'Symbol adalah fungsi pembuat primitif, bukan konstruktor kelas.',
                'Symbol is a primitive factory function, not a constructor.'
              ),
              t(
                'Baris 2 melempar TypeError: Symbol is not a constructor; panggil Symbol("tag") tanpa new.',
                'Line 2 throws TypeError: Symbol is not a constructor; call Symbol("tag") without new.'
              ),
              t(
                'Selalu buat symbol dengan Symbol("label"), jangan pernah new Symbol("label").',
                'Always create symbols with Symbol("label"), never new Symbol("label").'
              )
            ),
            qType(
              'js_u13_l4_q4',
              'javascript',
              t(
                'Ketik baris penerusan standar di dalam trap get(t, k, r) menggunakan Reflect.',
                'Type the standard forwarding return inside a get(t, k, r) trap using Reflect.'
              ),
              ['return Reflect.get(t, k, r);', 'return Reflect.get(t, k, r)'],
              t(
                'Kembalikan hasil Reflect.get dengan ketiga parameter t, k, dan r.',
                'Return Reflect.get passing all three arguments t, k, and r.'
              ),
              t(
                'return Reflect.get(t, k, r); meneruskan pembacaan properti sambil mempertahankan receiver.',
                'return Reflect.get(t, k, r); forwards property reads while preserving the receiver.'
              ),
              t(
                'Periksa urutan argumen: target (t), property key (k), lalu receiver (r).',
                'Check argument order: target (t), property key (k), then receiver (r).'
              ),
              {
                codePrefix: 'get(t, k, r) {\n  ',
                codeSuffix: '\n}',
                placeholder: 'return Reflect.get(t, k, r);',
                helperChips: ['return', 'Reflect.get(', 't, k, r', ');'],
              }
            ),
            qMulti(
              'js_u13_l4_q5',
              t(
                'Pilih SEMUA konstruksi JavaScript yang otomatis memakai protokol [Symbol.iterator].',
                'Select ALL JavaScript constructs that automatically consume the [Symbol.iterator] protocol.'
              ),
              [
                ['a', 'Loop for (const x of obj)', 'for (const x of obj) loops'],
                ['b', 'Operator spread [...obj]', 'Spread syntax [...obj]'],
                ['c', 'Destructuring array const [a, b] = obj', 'Array destructuring const [a, b] = obj'],
                ['d', 'Loop for (const k in obj)', 'for (const k in obj) loops'],
              ],
              ['a', 'b', 'c'],
              t(
                'for...in mengiterasi kunci properti enumerable, bukan protokol Symbol.iterator.',
                'for...in enumerates string property keys rather than invoking Symbol.iterator.'
              ),
              t(
                'for...of, spread [...obj], dan array destructuring semuanya memanggil [Symbol.iterator]().',
                'for...of, [...obj] spread, and array destructuring all invoke [Symbol.iterator]().'
              ),
              t(
                'Bedakan for...of (nilai iterable lewat Symbol.iterator) dan for...in (nama properti objek).',
                'Distinguish for...of (iterable values via Symbol.iterator) from for...in (property names).'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'js_u14',
      title: t('Generator, Iterator & Streams', 'Generators, Iterators & Streams'),
      description: t(
        'Buat alur data lazy dengan function*, delegasi yield*, async iteration for await...of, dan Web ReadableStream.',
        'Build lazy pipelines with function*, yield* delegation, async for await...of, and Web ReadableStream.'
      ),
      cheatTitle: t(
        'Ringkasan JavaScript Unit 14: Generator & Streams',
        'JavaScript Unit 14 Cheat Sheet: Generators & Streams'
      ),
      rules: [
        {
          title: t('Fungsi Generator function*', 'Generator Functions function*'),
          description: t(
            'function* mengembalikan objek iterator yang dijeda pada setiap yield hingga .next() dipanggil.',
            'function* returns an iterator that pauses at each yield until .next() resumes it.'
          ),
          syntax: 'function* ids() {\n  yield 1;\n  yield 2;\n}',
        },
        {
          title: t('Delegasi dengan yield*', 'Delegation with yield*'),
          description: t(
            'yield* mendelegasikan iterasi ke iterable atau generator lain tanpa loop manual.',
            'yield* delegates iteration to another iterable or generator without a manual loop.'
          ),
          syntax: 'function* all() {\n  yield* [1, 2];\n  yield 3;\n}',
        },
        {
          title: t('Async Iterator for await...of', 'Async Iteration for await...of'),
          description: t(
            'async function* menghasilkan chunk asinkron yang dikonsumsi dengan for await...of.',
            'async function* yields asynchronous chunks consumed cleanly via for await...of.'
          ),
          syntax: 'for await (const chunk of stream) {\n  process(chunk);\n}',
        },
        {
          title: t('Web ReadableStream', 'Web ReadableStream'),
          description: t(
            'ReadableStream memproses data bertahap per potongan memakai getReader() atau iterasi asinkron.',
            'ReadableStream processes data chunk by chunk via getReader() or async iteration.'
          ),
          syntax: 'const reader = res.body.getReader();\nconst { value, done } = await reader.read();',
        },
      ],
      exampleTitle: t('Contoh Generator & Delegasi yield*', 'Generator & yield* Delegation Example'),
      exampleCode:
        'function* base() {\n  yield "A";\n  yield "B";\n}\nfunction* combo() {\n  yield* base();\n  yield "C";\n}\nconsole.log([...combo()].join("-"));',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'js_u14_l1',
          title: t('function* & Protokol Iterator', 'function* & Iterator Protocol'),
          subtitle: t(
            'Menjeda eksekusi fungsi dengan yield dan memahami objek { value, done }.',
            'Pause function execution with yield and master { value, done } steps.'
          ),
          questions: [
            qArrange(
              'js_u14_l1_q1',
              t(
                'Susun fungsi generator sederhana yang menghasilkan angka 10 lalu 20.',
                'Arrange a minimal generator function that yields 10 then 20.'
              ),
              ['function*', 'steps() {', 'yield 10;', 'yield 20; }'],
              t(
                'Tanda bintang (*) menempel pada kata kunci function untuk mendeklarasikan generator.',
                'An asterisk (*) attaches to function to declare a generator.'
              ),
              t(
                'function* steps() menghasilkan iterator yang berhenti di yield 10 lalu yield 20.',
                'function* steps() returns an iterator pausing at yield 10 and then yield 20.'
              ),
              t(
                'Pastikan function* berada paling depan sebelum nama fungsi steps().',
                'Ensure function* appears first before the function name steps().'
              )
            ),
            qFill(
              'js_u14_l1_q2',
              t(
                'Lengkapi metode pada objek generator untuk mengambil langkah { value, done } berikutnya.',
                'Complete the generator method that advances to the next { value, done } result.'
              ),
              'const it = steps();\nconst first = it.',
              '();',
              ['next', 'step', 'pull', 'yield'],
              'next',
              t(
                'Metode standar protokol Iterator JavaScript bernama empat huruf: next.',
                'The standard JavaScript Iterator protocol method is four letters: next.'
              ),
              t(
                'it.next() melanjutkan generator hingga yield berikutnya dan mengembalikan { value, done }.',
                'it.next() resumes the generator up to the next yield and returns { value, done }.'
              ),
              t(
                'Ingat protokol iterator JS: selalu panggil .next() pada objek iterator.',
                'Remember the JS iterator protocol: always call .next() on the iterator object.'
              )
            ),
            qPredict(
              'js_u14_l1_q3',
              t(
                'Apa output dari potongan generator berikut saat next() dipanggil dua kali?',
                'What does this generator print when next() is called twice?'
              ),
              'function* gen() {\n  yield "go";\n  return "end";\n}\nconst g = gen();\nconsole.log(g.next().value, g.next().done);',
              ['go true', 'go false', 'end true', 'undefined false'],
              'go true',
              t(
                'Panggilan pertama menghasilkan { value: "go", done: false }; panggilan kedua mencapai return.',
                'The first call yields { value: "go", done: false }; the second hits return with done: true.'
              ),
              t(
                'g.next().value pertama adalah "go", lalu g.next() kedua selesai dengan done bernilai true.',
                'The first g.next().value is "go", and the second g.next() finishes with done equal to true.'
              ),
              t(
                'Nilai return pada generator memiliki done: true dan dilewati oleh for...of.',
                'A generator return value produces done: true and is skipped by for...of.'
              )
            ),
            qBool(
              'js_u14_l1_q4',
              t(
                'Evaluasi apakah tubuh fungsi generator langsung berjalan saat dipanggil.',
                'Evaluate whether a generator function body executes immediately when invoked.'
              ),
              t(
                'Memanggil const g = myGen() langsung mengeksekusi seluruh baris sebelum yield pertama.',
                'Calling const g = myGen() immediately runs all lines before the first yield.'
              ),
              false,
              t(
                'Generator bersifat malas (lazy): pemanggilan fungsi hanya membuat objek generator.',
                'Generators are lazy: invoking the function only creates the suspended generator object.'
              ),
              t(
                'Salah! Kode di dalam function* baru mulai berjalan saat g.next() pertama dipanggil.',
                'False! Code inside function* only starts running on the very first g.next() call.'
              ),
              t(
                'Ingat sifat lazy generator: myGen() belum menjalankan apa pun sampai .next() dipanggil.',
                'Remember generators start suspended: myGen() executes nothing until .next() is called.'
              )
            ),
            qType(
              'js_u14_l1_q5',
              'javascript',
              t(
                'Ketik kata kunci di dalam generator untuk memancarkan variabel item lalu menjeda eksekusi.',
                'Type the statement inside a generator to emit item and pause execution.'
              ),
              ['yield item;', 'yield item'],
              t(
                'Gunakan kata kunci yield diikuti nama variabel item.',
                'Use the yield keyword followed by the variable item.'
              ),
              t(
                'yield item; mengirim nilai item sebagai properti value dari hasil .next().',
                'yield item; emits item as the value property of the .next() result.'
              ),
              t(
                'Periksa ejaan yield (huruf i sebelum e) dan nama variabel item.',
                'Check the spelling of yield (i before e) and the variable name item.'
              ),
              {
                codePrefix: 'function* emit(item) {\n  ',
                codeSuffix: '\n}',
                placeholder: 'yield item;',
                helperChips: ['yield', 'item', ';'],
              }
            ),
          ],
        },
        {
          id: 'js_u14_l2',
          title: t('yield* & Async Generator', 'yield* & Async Generators'),
          subtitle: t(
            'Menggabungkan sub-generator dengan yield* dan mengonsumsi aliran data asinkron.',
            'Compose sub-generators with yield* and consume asynchronous data sequences.'
          ),
          questions: [
            qBug(
              'js_u14_l2_q1',
              t(
                'Ketuk baris yang keliru karena memakai for...of biasa untuk mengonsumsi async generator.',
                'Tap the line that wrongly uses plain for...of on an async generator.'
              ),
              [
                'async function* pages() {',
                '  yield await Promise.resolve(1);',
                '  yield await Promise.resolve(2);',
                '}',
                'async function run() {',
                '  for (const p of pages()) console.log(p);',
                '}',
              ],
              5,
              t(
                'Async generator menerapkan Symbol.asyncIterator sehingga membutuhkan kata kunci await di loop.',
                'Async generators implement Symbol.asyncIterator and require await in the loop.'
              ),
              t(
                'Baris 6 melempar TypeError karena pages() bukan sync iterable; pakai for await (const p of pages()).',
                'Line 6 throws TypeError because pages() is async iterable; use for await (const p of pages()).'
              ),
              t(
                'Selalu gunakan for await (const x of asyncIter) untuk mengonsumsi async generator.',
                'Always use for await (const x of asyncIter) to consume an async generator.'
              )
            ),
            qMatch(
              'js_u14_l2_q2',
              t(
                'Cocokkan sintaks generator dengan perilakunya.',
                'Match each generator construct with its behavior.'
              ),
              [
                ['yield x', 'Memancarkan satu nilai x', 'Emits a single value x'],
                ['yield* arr', 'Mendelegasikan tiap elemen arr', 'Delegates every element of arr'],
                ['async function*', 'Generator yang menghasilkan Promise', 'Generator yielding Promises'],
                ['for await...of', 'Loop pengonsumsi async iterable', 'Loop consuming async iterables'],
              ],
              t(
                'Bedakan yield tunggal, delegasi yield*, dan pasangan async generator dengan loopnya.',
                'Separate single yield, yield* delegation, and the async generator plus its loop.'
              ),
              t(
                'Kombinasi yield* dan async generator memudahkan komposisi pipeline streaming yang bersih.',
                'Combining yield* and async generators makes streaming pipeline composition concise.'
              ),
              t(
                'Periksa tanda bintang pada yield* (delegasi ke iterable) dibanding yield biasa.',
                'Notice the asterisk in yield* (iterable delegation) versus plain yield.'
              )
            ),
            qMulti(
              'js_u14_l2_q3',
              t(
                'Pilih SEMUA objek yang valid diberikan ke kanan operator yield*.',
                'Select ALL valid targets that can appear on the right side of yield*.'
              ),
              [
                ['a', 'Generator lain hasil function*', 'Another generator from function*'],
                ['b', 'Array biasa seperti [1, 2, 3]', 'A plain array like [1, 2, 3]'],
                ['c', 'String seperti "abc" (memancarkan tiap karakter)', 'A string like "abc" (yields each character)'],
                ['d', 'Angka primitif seperti 42', 'A primitive number like 42'],
              ],
              ['a', 'b', 'c'],
              t(
                'yield* bekerja pada setiap nilai yang iterable (memiliki [Symbol.iterator]).',
                'yield* works on any iterable value implementing [Symbol.iterator].'
              ),
              t(
                'Generator, array, dan string semuanya iterable; angka 42 tidak iterable dan memicu TypeError.',
                'Generators, arrays, and strings are iterable; the number 42 is not and throws TypeError.'
              ),
              t(
                'Pastikan target yield* adalah iterable sebelum mendelegasikan iterasi.',
                'Verify the yield* operand is iterable before delegating to it.'
              )
            ),
            qFill(
              'js_u14_l2_q4',
              t(
                'Lengkapi operator delegasi agar sub-array [2, 3] dipancarkan elemen demi elemen.',
                'Complete the delegation operator so [2, 3] is yielded item by item.'
              ),
              'function* seq() {\n  yield 1;\n  ',
              ' [2, 3];\n}',
              ['yield*', 'yield', 'spread', 'await'],
              'yield*',
              t(
                'Tambahkan bintang (*) pada yield untuk membongkar seluruh elemen iterable.',
                'Add an asterisk (*) to yield to flatten all items of the iterable.'
              ),
              t(
                'yield* [2, 3] memancarkan 2 lalu 3 secara terpisah, menghasilkan urutan 1, 2, 3.',
                'yield* [2, 3] yields 2 and then 3 separately, producing the sequence 1, 2, 3.'
              ),
              t(
                'Tanpa *, yield [2, 3] akan memancarkan satu objek array utuh [2, 3].',
                'Without *, yield [2, 3] emits a single nested array [2, 3] instead of separate numbers.'
              )
            ),
            qPredict(
              'js_u14_l2_q5',
              t(
                'Apa output dari delegasi yield* ke string berikut?',
                'What does delegating yield* to a string print?'
              ),
              'function* letters() {\n  yield* "JS";\n  yield "!";\n}\nconsole.log([...letters()].join(","));',
              ['J,S,!', 'JS,!', 'J,S', 'TypeError'],
              'J,S,!',
              t(
                'String bersifat iterable per karakter sehingga yield* "JS" menghasilkan "J" lalu "S".',
                'Strings iterate character by character, so yield* "JS" yields "J" then "S".'
              ),
              t(
                '[...letters()] mengumpulkan ["J", "S", "!"], lalu .join(",") menghasilkan "J,S,!".',
                '[...letters()] collects ["J", "S", "!"], and .join(",") prints "J,S,!".'
              ),
              t(
                'Ingat bahwa yield* membongkar setiap elemen iterable, termasuk karakter dalam string.',
                'Remember yield* unpacks every element of an iterable, including characters of a string.'
              )
            ),
          ],
        },
        {
          id: 'js_u14_l3',
          title: t('ReadableStream & Backpressure', 'ReadableStream & Backpressure'),
          subtitle: t(
            'Membaca data besar bertahap dengan Web Streams API tanpa memenuhi memori.',
            'Process large payloads incrementally using the Web Streams API without exhausting RAM.'
          ),
          questions: [
            qType(
              'js_u14_l3_q1',
              'javascript',
              t(
                'Ketik pemanggilan metode pada ReadableStream res.body untuk memperoleh reader terkunci.',
                'Type the method call on ReadableStream res.body to obtain a locked reader.'
              ),
              ['res.body.getReader()'],
              t(
                'Gunakan metode getReader() pada properti res.body.',
                'Invoke getReader() on the res.body stream.'
              ),
              t(
                'res.body.getReader() mengunci stream ke satu reader dan menyediakan metode async read().',
                'res.body.getReader() locks the stream to one reader and exposes async read().'
              ),
              t(
                'Periksa kapitalisasi camelCase: getReader() lengkap dengan tanda kurung.',
                'Check camelCase spelling: getReader() including parentheses.'
              ),
              {
                codePrefix: 'const reader = ',
                codeSuffix: ';',
                placeholder: 'res.body.getReader()',
                helperChips: ['res.body.', 'getReader', '()'],
              }
            ),
            qArrange(
              'js_u14_l3_q2',
              t(
                'Susun konstruksi ReadableStream baru yang mengirim satu chunk lalu menutup stream.',
                'Arrange a new ReadableStream that enqueues one chunk and closes.'
              ),
              ['new ReadableStream({', 'start(c) {', 'c.enqueue("ok");', 'c.close(); } });'],
              t(
                'ReadableStream menerima objek underlying source dengan metode start(controller).',
                'ReadableStream accepts an underlying source object with start(controller).'
              ),
              t(
                'controller.enqueue() mendorong chunk ke antrean konsumen dan controller.close() menandai selesai.',
                'controller.enqueue() pushes a chunk to consumers and controller.close() signals completion.'
              ),
              t(
                'Selalu panggil c.enqueue(...) sebelum c.close() agar chunk tidak ditolak.',
                'Always call c.enqueue(...) before c.close() so the chunk is accepted.'
              )
            ),
            qBug(
              'js_u14_l3_q3',
              t(
                'Ketuk baris yang keliru karena tidak me-await reader.read() di dalam loop.',
                'Tap the line with a bug because reader.read() is not awaited inside the loop.'
              ),
              [
                'async function consume(stream) {',
                '  const reader = stream.getReader();',
                '  while (true) {',
                '    const { value, done } = reader.read();',
                '    if (done) break;',
                '  }',
                '}',
              ],
              3,
              t(
                'reader.read() mengembalikan Promise<{ value, done }>, bukan objek hasil langsung.',
                'reader.read() returns a Promise<{ value, done }>, not the plain result object.'
              ),
              t(
                'Baris 4 mendestruktur Promise tanpa await sehingga done selalu undefined dan memicu loop tak terbatas.',
                'Line 4 destructures a Promise without await, leaving done undefined and causing an infinite loop.'
              ),
              t(
                'Tambahkan await: const { value, done } = await reader.read();.',
                'Add await: const { value, done } = await reader.read();.'
              )
            ),
            qBool(
              'js_u14_l3_q4',
              t(
                'Evaluasi mekanisme penguncian (locking) pada Web ReadableStream.',
                'Evaluate how stream locking works on a Web ReadableStream.'
              ),
              t(
                'Saat sebuah ReadableStream sedang dikunci oleh getReader(), memanggil getReader() kedua kali akan melempar TypeError.',
                'While a ReadableStream is locked by getReader(), calling getReader() a second time throws a TypeError.'
              ),
              true,
              t(
                'Satu stream hanya boleh memiliki satu reader aktif pada satu waktu hingga releaseLock() dipanggil.',
                'A stream allows only one active reader at a time until releaseLock() is called.'
              ),
              t(
                'Benar! Stream terkunci menolak reader ganda; gunakan stream.tee() jika butuh dua cabang konsumen.',
                'True! A locked stream rejects a second reader; use stream.tee() to split into two branches.'
              ),
              t(
                'Panggil reader.releaseLock() saat selesai atau gunakan stream.tee() untuk dua pembaca bersamaan.',
                'Call reader.releaseLock() when done or use stream.tee() for two concurrent consumers.'
              )
            ),
            qMulti(
              'js_u14_l3_q5',
              t(
                'Pilih SEMUA keunggulan memproses respons besar dengan ReadableStream dibanding await res.text().',
                'Select ALL advantages of processing large responses with ReadableStream over await res.text().'
              ),
              [
                ['a', 'Mulai memproses chunk pertama sebelum seluruh unduhan selesai', 'Starts processing the first chunk before the full transfer ends'],
                ['b', 'Menjaga penggunaan memori tetap rendah untuk berkas ratusan MB', 'Keeps memory usage low for multi-hundred-MB payloads'],
                ['c', 'Mendukung transformasi berantai lewat pipeThrough(new TextDecoderStream())', 'Supports chained transforms via pipeThrough(new TextDecoderStream())'],
                ['d', 'Menghilangkan kebutuhan kode asinkron (async/await)', 'Eliminates the need for asynchronous code (async/await)'],
              ],
              ['a', 'b', 'c'],
              t(
                'Web Streams tetap bersifat asinkron, tetapi bekerja bertahap per potongan data.',
                'Web Streams remain asynchronous while streaming incrementally chunk by chunk.'
              ),
              t(
                'Streaming memberi latensi awal rendah, hemat RAM, dan komposisi transformasi via pipeThrough.',
                'Streaming delivers low time-to-first-byte processing, low RAM, and pipeThrough pipelines.'
              ),
              t(
                'Pembacaan stream tetap menggunakan async/await atau for await...of.',
                'Consuming streams still requires async/await or for await...of.'
              )
            ),
          ],
        },
        {
          id: 'js_u14_l4',
          title: t('Ujian Unit: Generator, Iterator & Streams', 'Unit Checkpoint: Generators, Iterators & Streams'),
          subtitle: t(
            'Pastikan penguasaan function*, yield*, async iteration, dan ReadableStream.',
            'Verify mastery of function*, yield*, async iteration, and ReadableStream.'
          ),
          questions: [
            qMatch(
              'js_u14_l4_q1',
              t(
                'Cocokkan API aliran data JavaScript dengan skenario terbaiknya.',
                'Match each JavaScript streaming/iteration API with its ideal scenario.'
              ),
              [
                ['function* + yield', 'Urutan data lazy sinkron', 'Synchronous lazy sequences'],
                ['yield*', 'Menggabung beberapa generator', 'Composing multiple generators'],
                ['for await...of', 'Membaca halaman API bertahap', 'Reading paginated async results'],
                ['pipeThrough()', 'Menyambung TransformStream', 'Chaining a TransformStream'],
              ],
              t(
                'Cocokkan alat sinkron dengan generator biasa dan alat asinkron dengan stream/async.',
                'Pair synchronous tools with regular generators and async tools with streams.'
              ),
              t(
                'Keempat API ini menangani aliran data dari memori kecil hingga jaringan berkecepatan tinggi.',
                'These four APIs handle data flows from in-memory sequences to high-throughput streams.'
              ),
              t(
                'Ingat: pipeThrough() menyambungkan ReadableStream ke TransformStream seperti TextDecoderStream.',
                'Remember: pipeThrough() connects a ReadableStream to a TransformStream like TextDecoderStream.'
              )
            ),
            qPredict(
              'js_u14_l4_q2',
              t(
                'Apa output dari generator terbatas yang dihentikan break di for...of berikut?',
                'What does this infinite generator stopped by break inside for...of print?'
              ),
              'function* naturals() {\n  let n = 1;\n  while (true) yield n++;\n}\nconst out = [];\nfor (const v of naturals()) {\n  out.push(v);\n  if (v === 3) break;\n}\nconsole.log(out.join("-"));',
              ['1-2-3', '1-2', '0-1-2', 'Infinite loop'],
              '1-2-3',
              t(
                'n++ mengembalikan nilai sebelum dinaikkan, dan if (v === 3) break menghentikan loop setelah push(3).',
                'n++ yields the current value before incrementing, and break exits right after pushing 3.'
              ),
              t(
                'Generator memancarkan 1, 2, lalu 3; setelah push(3) loop berhenti sehingga tercetak "1-2-3".',
                'The generator yields 1, 2, then 3; after pushing 3 the loop breaks and logs "1-2-3".'
              ),
              t(
                'while (true) di dalam generator aman selama pemanggil berhenti meminta elemen baru.',
                'while (true) inside a generator is safe as long as the consumer stops pulling values.'
              )
            ),
            qBug(
              'js_u14_l4_q3',
              t(
                'Ketuk baris yang menyebabkan error sintaks karena arrow function tidak boleh menjadi generator.',
                'Tap the line with a syntax error because arrow functions cannot be generators.'
              ),
              [
                'function* validGen() {',
                '  yield 1;',
                '}',
                'const badGen = *() => { yield 2; };',
                'console.log(validGen().next().value);',
              ],
              3,
              t(
                'JavaScript tidak mendukung sintaks generator pada arrow function.',
                'JavaScript does not allow generator syntax on arrow functions.'
              ),
              t(
                'Baris 4 tidak valid karena arrow function tidak bisa memakai * atau yield; pakai function*().',
                'Line 4 is a SyntaxError because arrow functions cannot use * or yield; use function*().'
              ),
              t(
                'Gunakan deklarasi function* nama() atau ekspresi const f = function*() untuk generator.',
                'Use function* name() or const f = function*() expressions for generators.'
              )
            ),
            qType(
              'js_u14_l4_q4',
              'javascript',
              t(
                'Ketik header loop untuk mengonsumsi setiap chunk dari async iterable stream.',
                'Type the loop header that consumes each chunk from async iterable stream.'
              ),
              ['for await (const chunk of stream)'],
              t(
                'Sisipkan kata kunci await tepat setelah for sebelum tanda kurung.',
                'Insert the await keyword right after for before the parentheses.'
              ),
              t(
                'for await (const chunk of stream) menunggu setiap Promise chunk secara berurutan.',
                'for await (const chunk of stream) awaits each chunk Promise sequentially.'
              ),
              t(
                'Periksa urutan kata kunci: for await (const chunk of stream).',
                'Check keyword order: for await (const chunk of stream).'
              ),
              {
                codeSuffix: ' {\n  handle(chunk);\n}',
                placeholder: 'for await (const chunk of stream)',
                helperChips: ['for', 'await', '(const', 'chunk', 'of', 'stream)'],
              }
            ),
            qMulti(
              'js_u14_l4_q5',
              t(
                'Pilih SEMUA pernyataan yang tepat tentang protokol Iterator dan Async Iterator di JS.',
                'Select ALL accurate statements about JS Iterator and Async Iterator protocols.'
              ),
              [
                ['a', 'Iterator sinkron mengembalikan { value, done } dari next()', 'Sync iterators return { value, done } from next()'],
                ['b', 'Async iterator mengembalikan Promise<{ value, done }> dari next()', 'Async iterators return Promise<{ value, done }> from next()'],
                ['c', 'ReadableStream modern mendukung for await...of di lingkungan terbaru', 'Modern ReadableStream supports for await...of in current runtimes'],
                ['d', 'Memanggil return() pada generator mengabaikan blok finally di dalamnya', 'Calling return() on a generator skips its finally block'],
              ],
              ['a', 'b', 'c'],
              t(
                'Menghentikan generator lebih awal (break atau return()) tetap menjalankan blok finally.',
                'Terminating a generator early (via break or return()) still runs its finally block.'
              ),
              t(
                'Sync/async iterator membedakan hasil langsung vs Promise, dan ReadableStream kini async iterable.',
                'Sync vs async iterators differ by plain result vs Promise, and ReadableStream is async iterable.'
              ),
              t(
                'Blok try...finally di dalam generator sangat berguna untuk membersihkan resource saat loop di-break.',
                'A try...finally block inside a generator cleanly releases resources when a loop breaks early.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'js_u15',
      title: t('Web Workers, Storage & Performa', 'Web Workers, Storage & Performance'),
      description: t(
        'Pindahkan komputasi berat ke Web Worker via postMessage, simpan data localStorage aman, gandakan objek dengan structuredClone, dan terapkan debounce.',
        'Offload heavy compute to Web Workers via postMessage, persist safely in localStorage, deep-copy with structuredClone, and apply debounce.'
      ),
      cheatTitle: t(
        'Ringkasan JavaScript Unit 15: Workers, Storage & Performa',
        'JavaScript Unit 15 Cheat Sheet: Workers, Storage & Performance'
      ),
      rules: [
        {
          title: t('Komunikasi Web Worker', 'Web Worker Messaging'),
          description: t(
            'Web Worker menjalankan JS di thread terpisah dan bertukar pesan melalui postMessage().',
            'Web Workers run JS off the main thread and exchange data via postMessage().'
          ),
          syntax: 'const w = new Worker("calc.js");\nw.postMessage({ n: 40 });',
        },
        {
          title: t('Penyimpanan localStorage', 'Persisting with localStorage'),
          description: t(
            'localStorage hanya menyimpan string; serialisasi objek memakai JSON.stringify dan JSON.parse.',
            'localStorage stores strings only; serialize objects with JSON.stringify and JSON.parse.'
          ),
          syntax: 'localStorage.setItem("cfg", JSON.stringify(obj));',
        },
        {
          title: t('Deep Clone structuredClone', 'Deep Cloning with structuredClone'),
          description: t(
            'structuredClone() menyalin dalam objek bersarang, Date, Map, Set, dan referensi siklik.',
            'structuredClone() deep-copies nested objects, Date, Map, Set, and circular references.'
          ),
          syntax: 'const copy = structuredClone(original);',
        },
        {
          title: t('Pola debounce Event', 'Event Debouncing Pattern'),
          description: t(
            'debounce menunda eksekusi fungsi hingga pengguna berhenti memicu event selama durasi ms.',
            'debounce delays execution until events stop firing for the specified millisecond window.'
          ),
          syntax: 'clearTimeout(id);\nid = setTimeout(() => fn(val), ms);',
        },
      ],
      exampleTitle: t('Contoh Debounce & structuredClone', 'Debounce & structuredClone Example'),
      exampleCode:
        'function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\nconst snap = structuredClone({ tags: ["js"] });',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'js_u15_l1',
          title: t('Web Workers & postMessage', 'Web Workers & postMessage'),
          subtitle: t(
            'Menjaga UI tetap 60fps dengan memindahkan tugas CPU berat ke thread latar.',
            'Keep the UI responsive at 60fps by moving heavy CPU tasks off the main thread.'
          ),
          questions: [
            qArrange(
              'js_u15_l1_q1',
              t(
                'Susun kode membuat Web Worker dan mengirim payload pesan pertamanya.',
                'Arrange the code to spawn a Web Worker and send its first message payload.'
              ),
              ['const worker =', 'new Worker("worker.js");', 'worker.postMessage(', '{ task: "sort" });'],
              t(
                'Buat instance dengan new Worker(url) lalu panggil worker.postMessage(data).',
                'Create the worker with new Worker(url) then call worker.postMessage(data).'
              ),
              t(
                'postMessage() menyalin data (via structured clone) dari main thread ke thread worker.',
                'postMessage() clones data (via structured clone) from the main thread to the worker.'
              ),
              t(
                'Worker harus dibuat terlebih dahulu sebelum worker.postMessage() dapat dipanggil.',
                'The Worker instance must be created before calling worker.postMessage().'
              )
            ),
            qFill(
              'js_u15_l1_q2',
              t(
                'Lengkapi properti pada objek MessageEvent yang berisi data kiriman dari worker.',
                'Complete the MessageEvent property holding the payload sent by the worker.'
              ),
              'worker.onmessage = (event) => {\n  console.log(event.',
              ');\n};',
              ['data', 'body', 'payload', 'value'],
              'data',
              t(
                'Properti standar MessageEvent untuk isi pesan bernama empat huruf: data.',
                'The standard MessageEvent property carrying the message is four letters: data.'
              ),
              t(
                'event.data menyimpan salinan nilai yang dikirim oleh postMessage() dari worker.',
                'event.data holds the cloned value sent via postMessage() from the worker.'
              ),
              t(
                'Jangan gunakan event.payload atau event.body; API Web Worker memakai event.data.',
                'Do not use event.payload or event.body; the Web Worker API uses event.data.'
              )
            ),
            qPredict(
              'js_u15_l1_q3',
              t(
                'Apa yang terjadi jika kode di dalam Web Worker mencoba mengakses document.body?',
                'What happens when code inside a Web Worker tries to access document.body?'
              ),
              '// di dalam worker.js\nself.onmessage = () => {\n  console.log(typeof document);\n};',
              ['undefined', 'object', 'function', 'null'],
              'undefined',
              t(
                'Web Worker berjalan di thread terpisah yang tidak memiliki akses ke DOM atau window.',
                'Web Workers run on a background thread with no access to the DOM or window.'
              ),
              t(
                'Di dalam worker, document tidak didefinisikan sehingga typeof document menghasilkan "undefined".',
                'Inside a worker, document is not defined, so typeof document returns "undefined".'
              ),
              t(
                'Worker hanya memproses data lalu mengirim hasilnya kembali ke main thread untuk memperbarui DOM.',
                'Workers compute data and post results back to the main thread to update the DOM.'
              )
            ),
            qBool(
              'js_u15_l1_q4',
              t(
                'Evaluasi bagaimana objek biasa dikirim melalui worker.postMessage(obj).',
                'Evaluate how plain objects are passed through worker.postMessage(obj).'
              ),
              t(
                'Secara default, postMessage(obj) menyalin objek (structured clone) sehingga mutasi di worker tidak mengubah objek asli di main thread.',
                'By default, postMessage(obj) clones the object (structured clone) so worker mutations do not alter the original on the main thread.'
              ),
              true,
              t(
                'Worker tidak berbagi memori objek JS biasa; data diduplikasi kecuali memakai Transferable/SharedArrayBuffer.',
                'Workers do not share regular JS object memory; data is copied unless using Transferable or SharedArrayBuffer.'
              ),
              t(
                'Benar! Isolasi salinan ini mencegah data race antar thread secara otomatis.',
                'True! Copy isolation prevents classic shared-memory data races automatically.'
              ),
              t(
                'Untuk buffer biner besar tanpa biaya salin, kirim ArrayBuffer melalui daftar transfer postMessage(buf, [buf]).',
                'For huge binary buffers with zero copy cost, transfer an ArrayBuffer via postMessage(buf, [buf]).'
              )
            ),
            qType(
              'js_u15_l1_q5',
              'javascript',
              t(
                'Ketik pemanggilan di dalam worker untuk mengirim hasil total kembali ke main thread.',
                'Type the call inside a worker to send total back to the main thread.'
              ),
              ['self.postMessage(total);', 'self.postMessage(total)', 'postMessage(total);', 'postMessage(total)'],
              t(
                'Gunakan postMessage(total) atau self.postMessage(total) di dalam worker.',
                'Call postMessage(total) or self.postMessage(total) inside the worker.'
              ),
              t(
                'self.postMessage(total) meneruskan hasil perhitungan ke handler onmessage di main thread.',
                'self.postMessage(total) delivers the computed value to the main thread onmessage handler.'
              ),
              t(
                'Periksa ejaan camelCase postMessage dengan huruf M kapital.',
                'Check camelCase spelling: postMessage with a capital M.'
              ),
              {
                codePrefix: 'self.onmessage = (e) => {\n  const total = e.data * 2;\n  ',
                codeSuffix: '\n};',
                placeholder: 'self.postMessage(total);',
                helperChips: ['self.', 'postMessage(', 'total', ');'],
              }
            ),
          ],
        },
        {
          id: 'js_u15_l2',
          title: t('localStorage & structuredClone', 'localStorage & structuredClone'),
          subtitle: t(
            'Menyimpan preferensi pengguna secara persisten dan menyalin struktur objek kompleks.',
            'Persist user preferences reliably and deep-clone complex object graphs.'
          ),
          questions: [
            qBug(
              'js_u15_l2_q1',
              t(
                'Ketuk baris yang menyimpan "[object Object]" ke localStorage karena lupa JSON.stringify().',
                'Tap the line that stores "[object Object]" in localStorage because it omits JSON.stringify().'
              ),
              [
                'const prefs = { theme: "dark" };',
                'localStorage.setItem("prefs", prefs);',
                'const raw = localStorage.getItem("prefs");',
                'console.log(raw);',
              ],
              1,
              t(
                'localStorage otomatis memanggil toString() pada nilai non-string jika tidak diserialisasi.',
                'localStorage coerces non-string values with toString() unless serialized first.'
              ),
              t(
                'Baris 2 menyimpan "[object Object]"; bungkus prefs dengan JSON.stringify(prefs).',
                'Line 2 saves "[object Object]"; wrap prefs with JSON.stringify(prefs).'
              ),
              t(
                'Selalu gunakan JSON.stringify() saat setItem dan JSON.parse() saat getItem untuk objek.',
                'Always pair JSON.stringify() on setItem with JSON.parse() on getItem for objects.'
              )
            ),
            qMatch(
              'js_u15_l2_q2',
              t(
                'Cocokkan teknik penyalinan atau penyimpanan JavaScript dengan sifat utamanya.',
                'Match each JavaScript cloning or storage technique with its key trait.'
              ),
              [
                ['{ ...obj }', 'Shallow copy satu tingkat saja', 'Shallow copy of top level only'],
                ['structuredClone(obj)', 'Deep copy termasuk Date & Map', 'Deep copy including Date & Map'],
                ['localStorage', 'Persisten lintas sesi tab', 'Persists across browser sessions'],
                ['sessionStorage', 'Hilang saat tab ditutup', 'Cleared when the tab closes'],
              ],
              t(
                'Bedakan salinan dangkal vs dalam, dan penyimpanan permanen vs per-tab.',
                'Distinguish shallow vs deep copy, and persistent vs per-tab storage.'
              ),
              t(
                'Memilih structuredClone dan storage yang tepat mencegah mutasi tak sengaja serta kebocoran state.',
                'Choosing structuredClone and the right storage prevents accidental mutation and state leaks.'
              ),
              t(
                'Ingat bahwa spread { ...obj } tetap berbagi referensi objek bersarang di dalamnya.',
                'Remember that spread { ...obj } still shares references to nested objects.'
              )
            ),
            qMulti(
              'js_u15_l2_q3',
              t(
                'Pilih SEMUA tipe data yang DAPAT disalin dengan benar oleh structuredClone() (namun gagal atau rusak di JSON.parse(JSON.stringify())).',
                'Select ALL types handled properly by structuredClone() (where JSON round-trip fails or loses type).'
              ),
              [
                ['a', 'Objek Date (tetap bertipe Date, bukan string)', 'Date objects (remain Date instances, not strings)'],
                ['b', 'Struktur Map dan Set', 'Map and Set collections'],
                ['c', 'Objek dengan referensi melingkar (circular reference)', 'Objects containing circular references'],
                ['d', 'Fungsi (function) dan node DOM', 'Functions and DOM nodes'],
              ],
              ['a', 'b', 'c'],
              t(
                'structuredClone melempar DataCloneError jika menemui fungsi atau elemen DOM.',
                'structuredClone throws DataCloneError if given functions or DOM elements.'
              ),
              t(
                'structuredClone menjaga Date, Map, Set, dan referensi siklik dengan aman tanpa kehilangan tipe.',
                'structuredClone faithfully preserves Date, Map, Set, and circular references.'
              ),
              t(
                'Fungsi dan node DOM tidak dapat di-clone oleh algoritma structured clone.',
                'Functions and DOM nodes are non-cloneable under the structured clone algorithm.'
              )
            ),
            qFill(
              'js_u15_l2_q4',
              t(
                'Lengkapi fungsi bawaan browser/Node untuk melakukan deep copy objek state.',
                'Complete the built-in browser/Node function that deep-clones state.'
              ),
              'const draft = ',
              '(state);',
              ['structuredClone', 'deepCopy', 'Object.clone', 'cloneDeep'],
              'structuredClone',
              t(
                'Fungsi global standar modern ini memakai nama algoritma penyalinan Web Worker.',
                'This modern global helper shares its name with the Web Worker clone algorithm.'
              ),
              t(
                'structuredClone(state) membuat salinan mendalam independen tanpa dependensi eksternal.',
                'structuredClone(state) creates an independent deep copy with zero external dependencies.'
              ),
              t(
                'Periksa kapitalisasi camelCase: structuredClone (bukan Object.clone).',
                'Check camelCase spelling: structuredClone (not Object.clone).'
              )
            ),
            qPredict(
              'js_u15_l2_q5',
              t(
                'Apa output dari perbandingan objek bersarang hasil structuredClone berikut?',
                'What does this nested mutation test with structuredClone print?'
              ),
              'const a = { user: { xp: 10 } };\nconst b = structuredClone(a);\nb.user.xp = 99;\nconsole.log(a.user.xp, b.user.xp);',
              ['10 99', '99 99', '10 10', 'TypeError'],
              '10 99',
              t(
                'structuredClone menyalin objek bersarang user secara terpisah, bukan sekadar referensi.',
                'structuredClone copies the nested user object independently rather than sharing its reference.'
              ),
              t(
                'Mengubah b.user.xp menjadi 99 tidak memengaruhi a.user.xp yang tetap 10.',
                'Mutating b.user.xp to 99 leaves a.user.xp untouched at 10.'
              ),
              t(
                'Jika sebelumnya memakai { ...a }, maka keduanya akan berubah menjadi 99.',
                'With shallow spread { ...a }, both would have mutated to 99.'
              )
            ),
          ],
        },
        {
          id: 'js_u15_l3',
          title: t('Debounce, Throttle & Performa', 'Debounce, Throttle & Performance'),
          subtitle: t(
            'Mengendalikan event berfrekuensi tinggi seperti input pencarian dan scroll.',
            'Tame high-frequency events like search typing and scroll listeners.'
          ),
          questions: [
            qType(
              'js_u15_l3_q1',
              'javascript',
              t(
                'Ketik pemanggilan untuk membatalkan timer sebelumnya bernama timerId di dalam fungsi debounce.',
                'Type the call that cancels the previous timer named timerId inside a debounce wrapper.'
              ),
              ['clearTimeout(timerId);', 'clearTimeout(timerId)'],
              t(
                'Pasangan pembatalan untuk setTimeout() adalah clearTimeout().',
                'The cancellation counterpart to setTimeout() is clearTimeout().'
              ),
              t(
                'clearTimeout(timerId) membatalkan jadwal lama setiap kali event baru datang sebelum jeda habis.',
                'clearTimeout(timerId) cancels the pending call whenever a new event arrives too soon.'
              ),
              t(
                'Periksa kapitalisasi T pada clearTimeout(timerId).',
                'Check the capital T in clearTimeout(timerId).'
              ),
              {
                codePrefix: 'function onInput(q) {\n  ',
                codeSuffix: '\n  timerId = setTimeout(() => search(q), 300);\n}',
                placeholder: 'clearTimeout(timerId);',
                helperChips: ['clearTimeout(', 'timerId', ');'],
              }
            ),
            qArrange(
              'js_u15_l3_q2',
              t(
                'Susun isi closure debounce yang menjadwalkan ulang fungsi fn setelah delay ms.',
                'Arrange the debounce closure body that reschedules fn after delay ms.'
              ),
              ['return (...args) => {', 'clearTimeout(id);', 'id = setTimeout(', '() => fn(...args), ms); };'],
              t(
                'Batalkan timer lama dulu dengan clearTimeout(id), baru pasang setTimeout baru.',
                'Cancel the old timer first with clearTimeout(id), then register the new setTimeout.'
              ),
              t(
                'Setiap pemanggilan baru me-reset timer sehingga fn hanya jalan sekali setelah jeda tenang.',
                'Each call resets the timer so fn runs once after the burst of events settles.'
              ),
              t(
                'Pastikan clearTimeout(id) selalu dijalankan sebelum menetapkan id = setTimeout(...).',
                'Always invoke clearTimeout(id) before assigning the new id = setTimeout(...).'
              )
            ),
            qBug(
              'js_u15_l3_q3',
              t(
                'Ketuk baris yang membuat debounce gagal karena variabel timer dibuat ulang di setiap panggilan.',
                'Tap the line that breaks debounce because the timer variable resets on every call.'
              ),
              [
                'function debounce(fn, ms) {',
                '  return (...args) => {',
                '    let timer;',
                '    clearTimeout(timer);',
                '    timer = setTimeout(() => fn(...args), ms);',
                '  };',
                '}',
              ],
              2,
              t(
                'Variabel timer harus bertahan antar panggilan lewat closure di luar fungsi yang dikembalikan.',
                'The timer variable must persist across calls in the outer closure scope.'
              ),
              t(
                'Baris 3 mendeklarasikan let timer di dalam fungsi inner sehingga selalu undefined; pindahkan ke baris 2.',
                'Line 3 declares let timer inside the inner function so it is always undefined; hoist it above return.'
              ),
              t(
                'Letakkan let timer; di tubuh debounce() sebelum return (...args) => { ... }.',
                'Place let timer; in the outer debounce() scope before return (...args) => { ... }.'
              )
            ),
            qBool(
              'js_u15_l3_q4',
              t(
                'Evaluasi perbedaan utama antara debounce dan throttle.',
                'Evaluate the core difference between debounce and throttle.'
              ),
              t(
                'debounce menunggu jeda tenang setelah event terakhir, sedangkan throttle membatasi eksekusi maksimal sekali setiap interval waktu.',
                'debounce waits for a quiet pause after the last event, whereas throttle limits execution to at most once per time interval.'
              ),
              true,
              t(
                'Kotak pencarian biasanya memakai debounce; pelacakan posisi scroll sering memakai throttle.',
                'Search boxes typically use debounce; scroll progress tracking often uses throttle.'
              ),
              t(
                'Benar! Debounce menggabung burst menjadi satu panggilan akhir; throttle memberi tempo tetap.',
                'True! Debounce collapses a burst into one trailing call; throttle enforces a steady cadence.'
              ),
              t(
                'Pilih debounce untuk input ketikan pengguna dan throttle untuk event berkelanjutan seperti resize/scroll.',
                'Pick debounce for typing inputs and throttle for continuous events like scroll or resize.'
              )
            ),
            qMulti(
              'js_u15_l3_q5',
              t(
                'Pilih SEMUA teknik nyata untuk mencegah jank (lag) pada main thread browser.',
                'Select ALL effective techniques for preventing main-thread jank in browsers.'
              ),
              [
                ['a', 'Memindahkan parsing atau komputasi berat ke Web Worker', 'Offloading heavy parsing or compute to a Web Worker'],
                ['b', 'Menerapkan debounce/throttle pada listener input dan scroll', 'Applying debounce/throttle to input and scroll listeners'],
                ['c', 'Menjadwalkan animasi visual memakai requestAnimationFrame', 'Scheduling visual animations via requestAnimationFrame'],
                ['d', 'Menjalankan loop while sinkron selama 2 detik di click handler', 'Running a 2-second synchronous while loop inside a click handler'],
              ],
              ['a', 'b', 'c'],
              t(
                'Loop sinkron panjang memblokir render frame dan membuat seluruh halaman membeku.',
                'Long synchronous loops block frame painting and freeze the entire page.'
              ),
              t(
                'Web Workers, debounce/throttle, dan requestAnimationFrame menjaga frame rate mulus di 60fps.',
                'Web Workers, debounce/throttle, and requestAnimationFrame keep rendering smooth at 60fps.'
              ),
              t(
                'Hindari blocking main thread lebih dari beberapa milidetik dalam satu tugas sinkron.',
                'Avoid blocking the main thread for long synchronous stretches during UI interaction.'
              )
            ),
          ],
        },
        {
          id: 'js_u15_l4',
          title: t('Ujian Unit: Workers, Storage & Performa', 'Unit Checkpoint: Workers, Storage & Performance'),
          subtitle: t(
            'Uji kombinasi Web Worker, localStorage, structuredClone, dan kontrol event.',
            'Test your command of Web Workers, localStorage, structuredClone, and event throttling.'
          ),
          questions: [
            qMatch(
              'js_u15_l4_q1',
              t(
                'Cocokkan masalah performa/state web dengan solusi JavaScript yang tepat.',
                'Match each web performance or state problem with the right JavaScript tool.'
              ),
              [
                ['UI macet saat olah data besar', 'Web Worker + postMessage', 'Web Worker + postMessage'],
                ['Request API tiap ketikan huruf', 'debounce(fetchSearch, 300)', 'debounce(fetchSearch, 300)'],
                ['Butuh deep copy Map & Date', 'structuredClone(data)', 'structuredClone(data)'],
                ['Simpan tema antar kunjungan', 'localStorage.setItem', 'localStorage.setItem'],
              ],
              t(
                'Pasangkan gejala masalah di kiri dengan API standar yang dirancang menanganinya.',
                'Pair each symptom on the left with the standard API designed to solve it.'
              ),
              t(
                'Alat bawaan browser ini sering kali cukup tanpa perlu menambah pustaka berat.',
                'These native browser APIs solve real bottlenecks without adding heavy libraries.'
              ),
              t(
                'Periksa kembali: UI macet karena CPU butuh Web Worker, sedangkan burst ketikan butuh debounce.',
                'Review: CPU UI freezes need a Web Worker, while typing bursts need debounce.'
              )
            ),
            qPredict(
              'js_u15_l4_q2',
              t(
                'Apa output ketika kunci tidak ada di localStorage lalu dibaca dengan getItem()?',
                'What does reading a missing key from localStorage with getItem() log?'
              ),
              'const val = localStorage.getItem("missing_key");\nconsole.log(val === null, typeof val);',
              ['true object', 'false undefined', 'true undefined', 'false string'],
              'true object',
              t(
                'localStorage.getItem() mengembalikan null (bukan undefined) saat kunci tidak ditemukan.',
                'localStorage.getItem() returns null (not undefined) when a key does not exist.'
              ),
              t(
                'val === null bernilai true, dan di JavaScript typeof null secara historis adalah "object".',
                'val === null is true, and in JavaScript typeof null is historically "object".'
              ),
              t(
                'Selalu periksa if (raw !== null) sebelum meneruskan hasil getItem() ke JSON.parse().',
                'Always check if (raw !== null) before passing getItem() output into JSON.parse().'
              )
            ),
            qBug(
              'js_u15_l4_q3',
              t(
                'Ketuk baris yang akan melempar DataCloneError saat dijalankan.',
                'Tap the line that will throw a DataCloneError at runtime.'
              ),
              [
                'const cfg = {',
                '  created: new Date(),',
                '  run: () => 42,',
                '};',
                'const copy = structuredClone(cfg);',
              ],
              2,
              t(
                'structuredClone tidak dapat menyalin fungsi JavaScript.',
                'structuredClone cannot clone JavaScript functions.'
              ),
              t(
                'Baris 3 menyertakan fungsi run di dalam cfg sehingga structuredClone(cfg) melempar DataCloneError.',
                'Line 3 puts a function inside cfg, causing structuredClone(cfg) to throw DataCloneError.'
              ),
              t(
                'Pastikan objek yang di-clone atau dikirim via postMessage hanya berisi data murni.',
                'Keep objects passed to structuredClone or postMessage free of functions and DOM nodes.'
              )
            ),
            qType(
              'js_u15_l4_q4',
              'javascript',
              t(
                'Ketik ekspresi untuk menyimpan objek settings ke localStorage pada kunci "app".',
                'Type the expression storing object settings in localStorage under key "app".'
              ),
              [
                'localStorage.setItem("app", JSON.stringify(settings))',
                "localStorage.setItem('app', JSON.stringify(settings))",
                'localStorage.setItem("app", JSON.stringify(settings));',
                "localStorage.setItem('app', JSON.stringify(settings));",
              ],
              t(
                'Panggil localStorage.setItem("app", ...) dengan nilai hasil JSON.stringify(settings).',
                'Call localStorage.setItem("app", ...) with JSON.stringify(settings) as the value.'
              ),
              t(
                'JSON.stringify(settings) mengubah objek menjadi teks JSON valid sebelum disimpan ke localStorage.',
                'JSON.stringify(settings) converts the object to valid JSON text before saving to localStorage.'
              ),
              t(
                'Pastikan urutan argumen setItem adalah (key, stringValue).',
                'Ensure setItem arguments are ordered (key, stringValue).'
              ),
              {
                placeholder: 'localStorage.setItem("app", JSON.stringify(settings))',
                helperChips: ['localStorage.', 'setItem(', '"app", ', 'JSON.stringify(', 'settings))'],
              }
            ),
            qMulti(
              'js_u15_l4_q5',
              t(
                'Pilih SEMUA pertimbangan keamanan dan keandalan saat memakai localStorage.',
                'Select ALL security and reliability considerations when using localStorage.'
              ),
              [
                ['a', 'Bungkus JSON.parse dan setItem dalam try/catch (kuota penuh / data rusak)', 'Wrap JSON.parse and setItem in try/catch (quota exceeded / corrupt data)'],
                ['b', 'Jangan simpan token rahasia sensitif karena rentan dibaca skrip XSS', 'Do not store sensitive auth secrets since XSS scripts can read it'],
                ['c', 'Ingat kapasitas terbatas sekitar 5MB per origin dan bersifat sinkron', 'Remember its ~5MB per-origin limit and synchronous blocking API'],
                ['d', 'localStorage terenkripsi otomatis dan tidak dapat diakses JavaScript halaman', 'localStorage is auto-encrypted and inaccessible to page JavaScript'],
              ],
              ['a', 'b', 'c'],
              t(
                'Semua JavaScript pada origin yang sama dapat membaca isi localStorage secara langsung.',
                'Any JavaScript running on the same origin can read localStorage directly.'
              ),
              t(
                'try/catch untuk error kuota/parse, menghindari rahasia sensitif, dan sadar batas 5MB adalah praktik wajib.',
                'Using try/catch, keeping secrets out, and respecting the 5MB sync limit are essential practices.'
              ),
              t(
                'Untuk data biner besar atau asinkron, gunakan IndexedDB daripada localStorage.',
                'For large or async datasets, use IndexedDB instead of localStorage.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'js_u16',
      title: t('Ujian Final JavaScript', 'JavaScript Final Exam'),
      description: t(
        'Evaluasi akhir menyeluruh 16 unit JavaScript: closure, event loop, Proxy, Symbol, Generator, Streams, dan Web Workers.',
        'Comprehensive final assessment across all 16 JavaScript units: closures, event loop, Proxy, Symbol, Generators, Streams, and Web Workers.'
      ),
      cheatTitle: t(
        'Ringkasan Final JavaScript: Pola Modern',
        'JavaScript Final Cheat Sheet: Modern Patterns'
      ),
      rules: [
        {
          title: t('Proxy + Reflect Reaktif', 'Reactive Proxy + Reflect'),
          description: t(
            'Intersepsi get/set memakai Proxy dan teruskan dengan Reflect beserta receiver.',
            'Intercept get/set with Proxy and forward cleanly using Reflect with receiver.'
          ),
          syntax: 'get(t, k, r) { return Reflect.get(t, k, r); }',
        },
        {
          title: t('Aliran Data Lazy & Async', 'Lazy & Async Data Flows'),
          description: t(
            'Gunakan function* untuk lazy sync dan for await...of untuk async iterable/stream.',
            'Use function* for sync lazy sequences and for await...of for async iterables/streams.'
          ),
          syntax: 'for await (const chunk of stream) { ... }',
        },
        {
          title: t('Imutabilitas & Deep Copy', 'Immutability & Deep Copy'),
          description: t(
            'Gunakan structuredClone() untuk duplikasi mendalam aman tanpa mutasi bersama.',
            'Use structuredClone() for safe deep copies without shared nested references.'
          ),
          syntax: 'const next = structuredClone(prev);',
        },
        {
          title: t('UI Responsif & Worker', 'Responsive UI & Workers'),
          description: t(
            'Pindahkan komputasi berat ke Worker dan kendalikan event cepat dengan debounce.',
            'Move heavy compute to a Worker and tame rapid UI events with debounce.'
          ),
          syntax: 'worker.postMessage({ payload });',
        },
      ],
      exampleTitle: t('Pola Produksi JavaScript Modern', 'Modern Production JavaScript Pattern'),
      exampleCode:
        'const cache = new WeakMap();\nfunction* range(n) {\n  for (let i = 0; i < n; i++) yield i;\n}\nconst copy = structuredClone([...range(3)]);\nconsole.log(copy.join(","));',
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'js_u16_l1',
          title: t('Final Bagian 1: Closure & Event Loop', 'Final Part 1: Closures & Event Loop'),
          subtitle: t(
            'Menguji pemahaman mikrotask, closure, destrukturisasi, dan Promise.',
            'Test mastery of microtasks, closures, destructuring, and Promises.'
          ),
          questions: [
            qPredict(
              'js_u16_l1_q1',
              t(
                'Apa urutan output dari kode event loop (sync, microtask, macrotask) berikut?',
                'What output order does this event loop (sync, microtask, macrotask) snippet print?'
              ),
              'console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");',
              ['1 4 3 2', '1 2 3 4', '1 3 4 2', '1 4 2 3'],
              '1 4 3 2',
              t(
                'Kode sinkron berjalan dulu (1, 4), lalu antrean microtask Promise (3), terakhir macrotask timer (2).',
                'Sync code runs first (1, 4), then Promise microtasks (3), and finally timer macrotasks (2).'
              ),
              t(
                'Event loop selalu menguras antrean microtask sebelum mengambil macrotask setTimeout berikutnya.',
                'The event loop drains the microtask queue before running the next setTimeout macrotask.'
              ),
              t(
                'Ingat urutan prioritas JS: Call Stack sinkron -> Microtask (.then) -> Macrotask (setTimeout).',
                'Remember JS priority: Sync Call Stack -> Microtasks (.then) -> Macrotasks (setTimeout).'
              )
            ),
            qBug(
              'js_u16_l1_q2',
              t(
                'Ketuk baris yang membuat Promise.all menolak seluruh hasil hanya karena satu tugas gagal.',
                'Tap the line that rejects the entire batch if even one request fails when all outcomes are needed.'
              ),
              [
                'async function syncAll(urls) {',
                '  const jobs = urls.map((u) => fetch(u));',
                '  const results = await Promise.all(jobs);',
                '  return results;',
                '}',
              ],
              2,
              t(
                'Untuk mengumpulkan status tiap tugas baik sukses maupun gagal, gunakan Promise.allSettled().',
                'To collect every outcome regardless of individual failures, use Promise.allSettled().'
              ),
              t(
                'Baris 3 memakai Promise.all yang fail-fast; ganti dengan Promise.allSettled(jobs) agar hasil parsial aman.',
                'Line 3 uses fail-fast Promise.all; replace with Promise.allSettled(jobs) to inspect partial outcomes.'
              ),
              t(
                'Bedakan Promise.all (semua harus sukses) dengan Promise.allSettled (kumpulkan semua status).',
                'Distinguish Promise.all (all must succeed) from Promise.allSettled (collect every result).'
              )
            ),
            qArrange(
              'js_u16_l1_q3',
              t(
                'Susun ekspresi destructuring objek dengan nilai default dan alias variabel.',
                'Arrange object destructuring with both an alias and a default value.'
              ),
              ['const {', 'timeout:', 'ms = 5000', '} = config;'],
              t(
                'Sintaks alias + default adalah { namaAsli: namaBaru = nilaiDefault }.',
                'Alias plus default syntax is { origKey: newName = defaultValue }.'
              ),
              t(
                'const { timeout: ms = 5000 } = config; mengambil config.timeout ke ms, atau 5000 jika undefined.',
                'const { timeout: ms = 5000 } = config; reads config.timeout into ms, defaulting to 5000.'
              ),
              t(
                'Tanda titik dua (:) menetapkan alias baru, lalu tanda (=) menetapkan nilai defaultnya.',
                'The colon (:) renames the binding, and equals (=) provides the fallback value.'
              )
            ),
            qBool(
              'js_u16_l1_q4',
              t(
                'Evaluasi perbedaan operator ?? (nullish coalescing) dan || (logical OR).',
                'Evaluate the difference between ?? (nullish coalescing) and || (logical OR).'
              ),
              t(
                'Ekspresi 0 ?? 10 menghasilkan 0, sedangkan 0 || 10 menghasilkan 10.',
                'The expression 0 ?? 10 evaluates to 0, whereas 0 || 10 evaluates to 10.'
              ),
              true,
              t(
                'Operator ?? hanya memakai fallback untuk null atau undefined, bukan angka 0 atau string kosong.',
                'The ?? operator only falls back on null or undefined, not 0 or empty strings.'
              ),
              t(
                'Benar! 0 adalah falsy bagi || tetapi bukan nullish bagi ??, sehingga 0 ?? 10 mempertahankan 0.',
                'True! 0 is falsy for || yet non-nullish for ??, so 0 ?? 10 keeps 0.'
              ),
              t(
                'Gunakan ?? untuk nilai default angka/boolean agar nilai 0 atau false tidak tertimpa.',
                'Prefer ?? for numeric or boolean defaults so valid 0 or false values are preserved.'
              )
            ),
            qType(
              'js_u16_l1_q5',
              'javascript',
              t(
                'Ketik ekspresi optional chaining untuk membaca properti city dari user.address secara aman.',
                'Type the optional chaining expression to safely read city from user.address.'
              ),
              ['user?.address?.city', 'user.address?.city'],
              t(
                'Gunakan operator ?. sebelum mengakses properti yang mungkin null atau undefined.',
                'Place ?. before accessing properties that might be null or undefined.'
              ),
              t(
                'user?.address?.city mengembalikan undefined secara aman bila user atau address nullish.',
                'user?.address?.city safely returns undefined if user or address is nullish.'
              ),
              t(
                'Pastikan tanda tanya diikuti titik (?.) sebelum nama properti.',
                'Ensure the question mark is immediately followed by a dot (?.) before the property.'
              ),
              {
                codePrefix: 'const city = ',
                codeSuffix: ';',
                placeholder: 'user?.address?.city',
                helperChips: ['user', '?.', 'address', 'city'],
              }
            ),
          ],
        },
        {
          id: 'js_u16_l2',
          title: t('Final Bagian 2: Proxy, Reflect & Symbol', 'Final Part 2: Proxy, Reflect & Symbol'),
          subtitle: t(
            'Menggabungkan trap reaktif, kunci Symbol, dan manajemen memori WeakMap.',
            'Combine reactive traps, Symbol keys, and WeakMap memory management.'
          ),
          questions: [
            qFill(
              'js_u16_l2_q1',
              t(
                'Lengkapi struktur koleksi yang menyimpan kunci objek secara lemah tanpa mencegah garbage collection.',
                'Complete the collection type that holds object keys weakly without blocking garbage collection.'
              ),
              'const privateState = new ',
              '();',
              ['WeakMap', 'Map', 'Set', 'WeakRef'],
              'WeakMap',
              t(
                'Koleksi peta kunci-nilai berbasis referensi lemah bernama WeakMap.',
                'The key-value map holding weak object references is named WeakMap.'
              ),
              t(
                'new WeakMap() ideal untuk mengaitkan data privat atau cache ke objek DOM maupun instance kelas.',
                'new WeakMap() is ideal for attaching private metadata or caches to DOM nodes or instances.'
              ),
              t(
                'Map biasa menyimpan referensi kuat sehingga bisa menyebabkan memory leak bila lupa dihapus.',
                'A regular Map keeps strong references and can leak memory if entries are never deleted.'
              )
            ),
            qMatch(
              'js_u16_l2_q2',
              t(
                'Cocokkan mekanisme objek modern JS dengan efek utamanya.',
                'Match each modern JS object mechanism with its main effect.'
              ),
              [
                ['Proxy trap set', 'Validasi saat properti diubah', 'Validate on property assignment'],
                ['Reflect.get', 'Baca properti dengan receiver', 'Read property with receiver'],
                ['Symbol("k")', 'Kunci unik tak muncul di JSON', 'Unique key omitted from JSON'],
                ['Object.freeze', 'Mencegah mutasi dangkal objek', 'Prevents shallow object mutation'],
              ],
              t(
                'Hubungkan masing-masing mekanisme dengan jaminan perilaku yang diberikannya.',
                'Link each mechanism with the runtime guarantee it provides.'
              ),
              t(
                'Menguasai Proxy, Reflect, Symbol, dan freeze memberi kendali penuh atas desain library JS.',
                'Mastering Proxy, Reflect, Symbol, and freeze unlocks robust JS library design.'
              ),
              t(
                'Ingat bahwa Object.freeze hanya membekukan satu tingkat (shallow) pada objek.',
                'Remember Object.freeze only freezes the top level (shallow) of an object.'
              )
            ),
            qPredict(
              'js_u16_l2_q3',
              t(
                'Apa output dari objek kustom yang mengimplementasikan [Symbol.iterator] berikut?',
                'What does this custom [Symbol.iterator] object print?'
              ),
              'const pair = {\n  *[Symbol.iterator]() {\n    yield 10;\n    yield 20;\n  }\n};\nconst [a, b] = pair;\nconsole.log(a + b);',
              ['30', '1020', 'NaN', 'TypeError'],
              '30',
              t(
                'Metode generator *[Symbol.iterator]() membuat objek pair mendukung array destructuring.',
                'A generator method *[Symbol.iterator]() makes pair compatible with array destructuring.'
              ),
              t(
                'a menerima 10 dan b menerima 20, sehingga console.log(a + b) mencetak 30.',
                'a receives 10 and b receives 20, so console.log(a + b) logs 30.'
              ),
              t(
                'Menulis *[Symbol.iterator]() adalah cara paling ringkas membuat objek kustom menjadi iterable.',
                'Writing *[Symbol.iterator]() is the cleanest shorthand for making any object iterable.'
              )
            ),
            qBug(
              'js_u16_l2_q4',
              t(
                'Ketuk baris yang keliru karena memakai Object.keys() untuk mencari properti Symbol.',
                'Tap the line that fails to find a Symbol property because it uses Object.keys().'
              ),
              [
                'const meta = Symbol("meta");',
                'const item = { id: 7, [meta]: "ok" };',
                'const syms = Object.keys(item);',
                'console.log(syms.includes(meta));',
              ],
              2,
              t(
                'Object.keys() hanya mengembalikan kunci string enumerable, bukan kunci Symbol.',
                'Object.keys() only lists enumerable string keys, never Symbol keys.'
              ),
              t(
                'Baris 3 mengabaikan kunci Symbol; gunakan Object.getOwnPropertySymbols(item) atau Reflect.ownKeys(item).',
                'Line 3 ignores Symbol keys; use Object.getOwnPropertySymbols(item) or Reflect.ownKeys(item).'
              ),
              t(
                'Reflect.ownKeys(item) mengembalikan semua kunci milik sendiri termasuk string dan Symbol.',
                'Reflect.ownKeys(item) returns all own keys, both strings and Symbols.'
              )
            ),
            qMulti(
              'js_u16_l2_q5',
              t(
                'Pilih SEMUA trap yang valid pada handler objek new Proxy(target, handler).',
                'Select ALL valid traps on a new Proxy(target, handler) handler object.'
              ),
              [
                ['a', 'get dan set', 'get and set'],
                ['b', 'has dan deleteProperty', 'has and deleteProperty'],
                ['c', 'apply dan construct', 'apply and construct'],
                ['d', 'onChange dan onRead', 'onChange and onRead'],
              ],
              ['a', 'b', 'c'],
              t(
                'Nama trap Proxy mengikuti spesifikasi ECMAScript dan sejajar dengan metode Reflect.',
                'Proxy trap names follow ECMAScript specs and mirror Reflect methods.'
              ),
              t(
                'get, set, has, deleteProperty, apply, dan construct semuanya trap resmi; onChange/onRead bukan.',
                'get, set, has, deleteProperty, apply, and construct are official traps; onChange/onRead are not.'
              ),
              t(
                'Selalu cocokkan nama trap Proxy dengan daftar metode di objek Reflect.',
                'Match Proxy trap names against the Reflect object methods to be certain.'
              )
            ),
          ],
        },
        {
          id: 'js_u16_l3',
          title: t('Final Bagian 3: Streams, Workers & Performa', 'Final Part 3: Streams, Workers & Performance'),
          subtitle: t(
            'Menguji penguasaan Web Streams, Web Workers, deep cloning, dan debounce.',
            'Test command of Web Streams, Web Workers, deep cloning, and debouncing.'
          ),
          questions: [
            qType(
              'js_u16_l3_q1',
              'javascript',
              t(
                'Ketik ekspresi untuk menyalin dalam (deep clone) objek state dengan API standar.',
                'Type the expression to deep-clone object state with the standard API.'
              ),
              ['structuredClone(state)'],
              t(
                'Gunakan fungsi global structuredClone() dengan argumen state.',
                'Call the global structuredClone() function passing state.'
              ),
              t(
                'structuredClone(state) menggandakan objek bersarang, Map, Set, dan Date secara aman.',
                'structuredClone(state) safely duplicates nested objects, Map, Set, and Date values.'
              ),
              t(
                'Periksa ejaan: structuredClone(state) tanpa spasi dan C kapital.',
                'Check spelling: structuredClone(state) with a capital C.'
              ),
              {
                codePrefix: 'const snapshot = ',
                codeSuffix: ';',
                placeholder: 'structuredClone(state)',
                helperChips: ['structuredClone(', 'state', ')'],
              }
            ),
            qArrange(
              'js_u16_l3_q2',
              t(
                'Susun delegasi generator yang menggabungkan dua iterable a dan b.',
                'Arrange a generator that delegates to two iterables a and b.'
              ),
              ['function*', 'concat(a, b) {', 'yield* a;', 'yield* b; }'],
              t(
                'Gunakan function* lalu dua pernyataan yield* untuk masing-masing iterable.',
                'Use function* followed by two yield* statements for each iterable.'
              ),
              t(
                'function* concat(a, b) { yield* a; yield* b; } menggabungkan iterable secara lazy O(1) RAM.',
                'function* concat(a, b) { yield* a; yield* b; } lazily concatenates iterables in O(1) RAM.'
              ),
              t(
                'Jangan lupa tanda bintang pada function* maupun pada kedua yield*.',
                'Remember the asterisk on both function* and both yield* expressions.'
              )
            ),
            qPredict(
              'js_u16_l3_q3',
              t(
                'Berapa kali fungsi fn dipanggil jika handler debounce 200ms dipicu 5 kali dalam 50ms?',
                'How many times does fn execute if a 200ms debounced handler fires 5 times within 50ms?'
              ),
              'const save = debounce(fn, 200);\n// dipanggil di t=0, 10, 20, 30, 40ms\n// lalu diam hingga t=500ms',
              ['1', '5', '0', '2'],
              '1',
              t(
                'Setiap panggilan baru dalam rentang 200ms membatalkan timer sebelumnya.',
                'Each new call within 200ms cancels the previous pending timer.'
              ),
              t(
                'Hanya panggilan terakhir (di t=40ms) yang sempat menunggu penuh 200ms, jadi fn jalan tepat 1 kali.',
                'Only the last call (at t=40ms) completes its 200ms wait, so fn runs exactly 1 time.'
              ),
              t(
                'Debounce menggabungkan rentetan event cepat menjadi satu eksekusi setelah jeda tenang.',
                'Debounce collapses a rapid burst of events into a single trailing execution.'
              )
            ),
            qBool(
              'js_u16_l3_q4',
              t(
                'Evaluasi kemampuan Web Worker untuk mengakses DOM halaman web secara langsung.',
                'Evaluate whether a Web Worker can manipulate the web page DOM directly.'
              ),
              t(
                'Web Worker dapat memanggil document.querySelector() langsung untuk mengubah elemen HTML.',
                'A Web Worker can call document.querySelector() directly to update HTML elements.'
              ),
              false,
              t(
                'DOM tidak thread-safe sehingga hanya main thread yang diizinkan mengubahnya.',
                'The DOM is not thread-safe, so only the main thread is allowed to mutate it.'
              ),
              t(
                'Salah! Web Worker tidak memiliki akses ke document atau DOM; kirim hasil ke main thread lewat postMessage().',
                'False! Web Workers cannot access document or the DOM; send results to the main thread via postMessage().'
              ),
              t(
                'Pisahkan komputasi berat di worker dan pembaruan tampilan DOM di main thread.',
                'Keep heavy computation in the worker and DOM rendering updates on the main thread.'
              )
            ),
            qMulti(
              'js_u16_l3_q5',
              t(
                'Pilih SEMUA fitur yang tersedia di dalam Web Worker standar modern.',
                'Select ALL APIs available inside a modern standard Web Worker.'
              ),
              [
                ['a', 'fetch() untuk permintaan jaringan asinkron', 'fetch() for asynchronous network requests'],
                ['b', 'postMessage() dan onmessage untuk komunikasi', 'postMessage() and onmessage for messaging'],
                ['c', 'structuredClone() dan Web Crypto API', 'structuredClone() and the Web Crypto API'],
                ['d', 'document.getElementById() dan window.alert()', 'document.getElementById() and window.alert()'],
              ],
              ['a', 'b', 'c'],
              t(
                'API non-DOM seperti fetch, Crypto, timers, dan postMessage tersedia di worker.',
                'Non-DOM APIs such as fetch, Crypto, timers, and postMessage are available in workers.'
              ),
              t(
                'Worker mendukung fetch, postMessage, dan structuredClone, namun tidak punya document atau alert.',
                'Workers support fetch, postMessage, and structuredClone, but lack document and alert.'
              ),
              t(
                'Ingat batasan utama worker: tidak ada DOM (document) dan tidak ada dialog window.',
                'Remember the core worker boundary: no DOM (document) and no window dialogs.'
              )
            ),
          ],
        },
        {
          id: 'js_u16_l4',
          title: t('Ujian Final Boss JavaScript', 'JavaScript Final Boss Exam'),
          subtitle: t(
            'Tuntaskan 5 tantangan pamungkas untuk menamatkan seluruh jalur JavaScript!',
            'Clear 5 ultimate challenges to graduate from the complete JavaScript track!'
          ),
          questions: [
            qMatch(
              'js_u16_l4_q1',
              t(
                'Cocokkan tantangan arsitektur JS produksi dengan pola solusi terbaiknya.',
                'Match each production JS architecture challenge with its best pattern.'
              ),
              [
                ['State reaktif yang melacak baca/tulis', 'Proxy + Reflect', 'Proxy + Reflect'],
                ['Stream file ratusan MB hemat RAM', 'ReadableStream + for await...of', 'ReadableStream + for await...of'],
                ['Komputasi kriptografi tanpa freeze UI', 'Web Worker + postMessage', 'Web Worker + postMessage'],
                ['Cache metadata objek tanpa leak', 'WeakMap', 'WeakMap'],
              ],
              t(
                'Hubungkan setiap masalah sistem dengan primitif JavaScript modern yang tepat.',
                'Connect each system requirement with the right modern JavaScript primitive.'
              ),
              t(
                'Keempat pola ini adalah fondasi aplikasi web dan runtime JavaScript berskala besar.',
                'These four patterns underpin scalable web applications and modern JS runtimes.'
              ),
              t(
                'Tinjau kembali perbedaan WeakMap (cache bebas leak) dan ReadableStream (streaming bertahap).',
                'Review WeakMap (leak-free cache) versus ReadableStream (incremental streaming).'
              )
            ),
            qPredict(
              'js_u16_l4_q2',
              t(
                'Apa output gabungan Proxy, Reflect, dan generator berikut?',
                'What does this combination of Proxy, Reflect, and generator print?'
              ),
              'function* nums() { yield 2; yield 4; }\nconst bag = { list: [...nums()] };\nconst view = new Proxy(bag, {\n  get(t, k, r) {\n    const v = Reflect.get(t, k, r);\n    return Array.isArray(v) ? v.length : v;\n  }\n});\nconsole.log(view.list);',
              ['2', '[2, 4]', '6', 'undefined'],
              '2',
              t(
                '[...nums()] membentuk array [2, 4], lalu trap get memeriksa Array.isArray(v) dan mengembalikan v.length.',
                '[...nums()] creates [2, 4], then the get trap sees Array.isArray(v) and returns v.length.'
              ),
              t(
                'Karena bag.list adalah array berisi 2 elemen, view.list mengembalikan panjangnya yaitu 2.',
                'Since bag.list is a 2-element array, view.list returns its length, 2.'
              ),
              t(
                'Telusuri nilai v di dalam trap get: v = [2, 4], Array.isArray(v) = true, jadi v.length = 2.',
                'Trace v inside get: v = [2, 4], Array.isArray(v) = true, so v.length = 2.'
              )
            ),
            qBug(
              'js_u16_l4_q3',
              t(
                'Ketuk baris yang menyebabkan bug saat mem-parse nilai localStorage yang belum pernah disimpan.',
                'Tap the line that risks a runtime bug when parsing an unset localStorage key.'
              ),
              [
                'function loadUser() {',
                '  const raw = localStorage.getItem("user");',
                '  const user = JSON.parse(raw);',
                '  return user.name;',
                '}',
              ],
              3,
              t(
                'JSON.parse(null) mengembalikan null, lalu membaca user.name langsung melempar TypeError.',
                'JSON.parse(null) returns null, and reading user.name immediately throws TypeError.'
              ),
              t(
                'Baris 4 membaca user.name saat user bernilai null; cek if (!raw) return null; atau pakai user?.name.',
                'Line 4 reads user.name when user is null; guard with if (!raw) or use user?.name.'
              ),
              t(
                'Selalu tangani kasus null dari localStorage.getItem() sebelum mengakses properti objek.',
                'Always guard against null from localStorage.getItem() before accessing object properties.'
              )
            ),
            qType(
              'js_u16_l4_q4',
              'javascript',
              t(
                'Ketik ekspresi untuk memanggil metode getReader() pada stream respons res.body.',
                'Type the expression calling getReader() on response stream res.body.'
              ),
              ['res.body.getReader()'],
              t(
                'Panggil getReader() langsung pada res.body.',
                'Invoke getReader() directly on res.body.'
              ),
              t(
                'res.body.getReader() memberi akses ke reader asinkron untuk membaca chunk respons.',
                'res.body.getReader() returns an async reader for consuming response chunks.'
              ),
              t(
                'Periksa kapitalisasi R pada getReader() dan tanda kurung pemanggilan.',
                'Check the capital R in getReader() and the call parentheses.'
              ),
              {
                codePrefix: 'const r = ',
                codeSuffix: ';',
                placeholder: 'res.body.getReader()',
                helperChips: ['res.body.', 'getReader', '()'],
              }
            ),
            qMulti(
              'js_u16_l4_q5',
              t(
                'Pilih SEMUA prinsip kunci membangun aplikasi JavaScript modern yang tangguh.',
                'Select ALL key principles for building resilient modern JavaScript applications.'
              ),
              [
                ['a', 'Gunakan structuredClone untuk menghindari mutasi state tak disengaja', 'Use structuredClone to avoid accidental shared state mutation'],
                ['b', 'Manfaatkan Web Workers dan debounce agar main thread tetap responsif', 'Use Web Workers and debounce to keep the main thread responsive'],
                ['c', 'Terapkan async iterator dan Streams untuk payload data besar', 'Use async iterators and Streams for large data payloads'],
                ['d', 'Simpan password dan rahasia API di localStorage agar mudah diakses', 'Store passwords and API secrets in localStorage for easy access'],
              ],
              ['a', 'b', 'c'],
              t(
                'localStorage dapat dibaca oleh skrip apa pun di origin yang sama sehingga tidak aman untuk rahasia.',
                'localStorage is readable by any script on the same origin and must never hold secrets.'
              ),
              t(
                'Imutabilitas, offloading ke Worker, dan pemrosesan streaming adalah ciri kode JS profesional.',
                'Immutability, Worker offloading, and streaming processing define production-grade JS.'
              ),
              t(
                'Jangan pernah menyimpan rahasia sensitif di localStorage; gunakan cookie HttpOnly di sisi server.',
                'Never store sensitive secrets in localStorage; rely on server-set HttpOnly cookies.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

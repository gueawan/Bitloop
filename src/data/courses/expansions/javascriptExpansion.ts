import { CourseExpansionPack } from './composeCourse';

export const javascriptExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari variabel ES6 & loop hingga fungsi, async/await, closure, kelas, dan Ujian Final.',
    en: 'From ES6 variables & loops to functions, async/await, closures, classes, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    js_u1: {
      id: 'js_u1_l2b',
      title: { id: 'Konversi Tipe & Perbandingan Ketat', en: 'Type Coercion & Strict Equality' },
      subtitle: {
        id: 'Menghindari jebakan == dengan memakai === serta Number() dan String().',
        en: 'Avoid == coercion traps with ===, Number(), and String().',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'js_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun perbandingan ketat untuk mengecek apakah score sama dengan 100.',
            en: 'Arrange a strict equality check comparing score to 100.',
          },
          blocks: ['const', 'isMax', '=', 'score', '===', '100;'],
          correctOrder: ['const', 'isMax', '=', 'score', '===', '100;'],
          conceptHint: {
            id: 'Gunakan === agar tipe data dan nilainya sama-sama diperiksa.',
            en: 'Use === so both data type and value are compared.',
          },
          explanation: {
            id: '=== mencegah konversi implisit seperti "100" == 100 yang sering memicu bug halus.',
            en: '=== prevents implicit coercion like "100" == 100 that causes subtle bugs.',
          },
          mistake_diagnosis: {
            id: 'Pastikan susunannya const isMax = score === 100;.',
            en: 'Ensure the exact sequence const isMax = score === 100;.',
          },
        },
        {
          id: 'js_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi fungsi untuk mengubah string "48" menjadi angka secara eksplisit.',
            en: 'Fill in the function to explicitly convert "48" into a number.',
          },
          codeBefore: 'const qty = ',
          codeAfter: '("48");',
          options: ['Number', 'Int', 'Numeric', 'toNum'],
          correctAnswer: 'Number',
          conceptHint: {
            id: 'Nama fungsi bawaan JavaScript sesuai nama tipe angkanya dengan huruf kapital.',
            en: 'The built-in JavaScript converter matches the capitalized number type name.',
          },
          explanation: {
            id: 'Number("48") mengembalikan nilai numerik 48 (atau NaN bila bukan angka valid).',
            en: 'Number("48") returns numeric 48 (or NaN when the string is not a valid number).',
          },
          mistake_diagnosis: {
            id: 'JavaScript tidak punya Int() atau Numeric(); gunakan Number("48").',
            en: 'JavaScript has no Int() or Numeric(); use Number("48").',
          },
        },
        {
          id: 'js_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang gagal saat dijalankan karena mencoba mengubah variabel const.',
            en: 'Tap the line that throws a TypeError for reassigning a const binding.',
          },
          codeLines: [
            'const baseUrl = "https://bitloop.dev";',
            'let retries = 0;',
            'retries += 1;',
            'baseUrl = "https://other.dev";',
          ],
          bugLineIndex: 3,
          conceptHint: {
            id: 'Variabel const tidak dapat di-assign ulang setelah deklarasi.',
            en: 'A const variable cannot be reassigned after initialization.',
          },
          explanation: {
            id: 'Gunakan let jika nilai variabel perlu berubah; const menjaga referensi tetap konstan.',
            en: 'Use let for bindings that change; const prevents accidental reassignment.',
          },
          mistake_diagnosis: {
            id: 'Baris 4 menimpa baseUrl yang dideklarasikan memakai const di baris 1.',
            en: 'Line 4 reassigns baseUrl, which was declared with const on line 1.',
          },
        },
        {
          id: 'js_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan hasil operator typeof dengan contoh nilainya.',
            en: 'Match each typeof expression with its returned string.',
          },
          pairs: [
            { id: 'p1', left: 'typeof 42', right: { id: '"number"', en: '"number"' } },
            { id: 'p2', left: 'typeof true', right: { id: '"boolean"', en: '"boolean"' } },
            { id: 'p3', left: 'typeof undefined', right: { id: '"undefined"', en: '"undefined"' } },
            { id: 'p4', left: 'typeof "hi"', right: { id: '"string"', en: '"string"' } },
          ],
          conceptHint: {
            id: 'typeof selalu mengembalikan string huruf kecil.',
            en: 'typeof always returns a lowercase string.',
          },
          explanation: {
            id: 'typeof berguna untuk memeriksa tipe primitif saat memvalidasi masukan.',
            en: 'typeof is handy for checking primitive types during input validation.',
          },
          mistake_diagnosis: {
            id: 'Cocokkan masing-masing literal dengan nama tipe primitifnya.',
            en: 'Pair each literal with its exact primitive type name.',
          },
        },
        {
          id: 'js_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih operator yang mengembalikan nilai kanan hanya jika kiri null atau undefined.',
            en: 'Choose the operator returning the right operand only when the left is null or undefined.',
          },
          codeBefore: 'const port = customPort ',
          codeAfter: ' 3000;',
          options: ['??', '||', '&&', '?:'],
          correctAnswer: '??',
          conceptHint: {
            id: 'Operator nullish coalescing memakai dua tanda tanya.',
            en: 'Nullish coalescing uses two question marks.',
          },
          explanation: {
            id: '?? mempertahankan angka 0 atau string kosong "", berbeda dengan || yang menimpanya.',
            en: '?? preserves 0 and "", unlike || which treats all falsy values as missing.',
          },
          mistake_diagnosis: {
            id: 'Operator || menganggap 0 sebagai falsy, sedangkan ?? hanya mengecek null/undefined.',
            en: '|| treats 0 as falsy, whereas ?? checks strictly for null or undefined.',
          },
        },
      ],
    },
    js_u2: {
      id: 'js_u2_l2b',
      title: { id: 'Switch, Break & Short-Circuit', en: 'Switch, Break & Short-Circuit' },
      subtitle: {
        id: 'Mengelola banyak cabang dengan switch dan logika evaluasi cepat && / ||.',
        en: 'Handle multi-branch matching with switch and short-circuit logic.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'js_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun ekspresi ternary untuk menentukan label "Lulus" jika score >= 75.',
            en: 'Arrange a ternary returning "Lulus" when score >= 75 else "Ulang".',
          },
          blocks: ['const msg =', 'score >= 75', '? "Lulus"', ': "Ulang";'],
          correctOrder: ['const msg =', 'score >= 75', '? "Lulus"', ': "Ulang";'],
          conceptHint: {
            id: 'Pola ternary adalah: kondisi ? nilaiBenar : nilaiSalah.',
            en: 'Ternary pattern is: condition ? truthyValue : falsyValue.',
          },
          explanation: {
            id: 'Operator ternary cocok untuk pemilihan nilai ringkas dalam satu baris.',
            en: 'Ternary expressions work cleanly for concise single-line value selection.',
          },
          mistake_diagnosis: {
            id: 'Tanda ? selalu mendahului tanda : pada operator ternary.',
            en: 'The ? branch always precedes the : branch in a ternary expression.',
          },
        },
        {
          id: 'js_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi cabang cadangan di dalam blok switch jika tidak ada case yang cocok.',
            en: 'Fill in the fallback branch inside switch when no case matches.',
          },
          codeBefore: 'switch (role) {\n  case "admin": return 3;\n  ',
          codeAfter: ': return 1;\n}',
          options: ['default', 'else', 'fallback', 'otherwise'],
          correctAnswer: 'default',
          conceptHint: {
            id: 'Cabang bawaan switch memakai kata kunci default.',
            en: 'The built-in catch-all label in switch is default.',
          },
          explanation: {
            id: 'default: memastikan switch selalu memiliki perilaku terdefinisi untuk nilai tak terduga.',
            en: 'default: guarantees defined behavior for any unmatched case value.',
          },
          mistake_diagnosis: {
            id: 'Blok switch memakai default:, bukan else:.',
            en: 'Switch statements use default:, not else:.',
          },
        },
        {
          id: 'js_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan case pada switch yang lupa break sehingga jatuh (fall-through) ke case bawah.',
            en: 'Spot the switch case missing a break and falling through unexpectedly.',
          },
          codeLines: [
            'let tier = "";',
            'switch (rank) {',
            '  case 1: tier = "Gold";',
            '  case 2: tier = "Silver"; break;',
            '}',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Tanpa break atau return, JavaScript terus menjalankan case berikutnya.',
            en: 'Without break or return, JavaScript falls straight into the next case.',
          },
          explanation: {
            id: 'Tambahkan break; pada akhir case 1 agar tier tidak tertimpa menjadi "Silver".',
            en: 'Add break; at the end of case 1 so tier is not overwritten with "Silver".',
          },
          mistake_diagnosis: {
            id: 'Baris 3 tidak memiliki break; sehingga rank === 1 tetap mengeksekusi baris 4.',
            en: 'Line 3 omits break;, causing rank === 1 to fall through into line 4.',
          },
        },
        {
          id: 'js_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan jenis loop JavaScript dengan target iterasinya.',
            en: 'Match each JavaScript loop construct with what it iterates.',
          },
          pairs: [
            { id: 'p1', left: 'for...of', right: { id: 'Mengiterasi nilai elemen array/string', en: 'Iterates values of arrays or strings' } },
            { id: 'p2', left: 'for...in', right: { id: 'Mengiterasi kunci properti objek', en: 'Iterates enumerable object keys' } },
            { id: 'p3', left: 'while', right: { id: 'Mengulang selama kondisi bernilai benar', en: 'Repeats while a condition stays true' } },
            { id: 'p4', left: 'do...while', right: { id: 'Berjalan minimal 1 kali sebelum cek syarat', en: 'Runs at least once before checking condition' } },
          ],
          conceptHint: {
            id: 'Ingat: for...of untuk values, for...in untuk object keys.',
            en: 'Remember: for...of for values, for...in for object keys.',
          },
          explanation: {
            id: 'Memilih loop yang tepat menghindari bug indeks dan membuat iterasi lebih jelas.',
            en: 'Picking the right loop avoids index bugs and makes intent obvious.',
          },
          mistake_diagnosis: {
            id: 'Bedakan for...of (nilai array) dengan for...in (nama properti objek).',
            en: 'Distinguish for...of (array values) from for...in (object property keys).',
          },
        },
        {
          id: 'js_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih operator yang membalik nilai boolean (true menjadi false).',
            en: 'Choose the logical NOT operator that flips a boolean.',
          },
          codeBefore: 'const isOffline = ',
          codeAfter: 'navigator.onLine;',
          options: ['!', 'not', '~', '^'],
          correctAnswer: '!',
          conceptHint: {
            id: 'JavaScript memakai tanda seru tunggal untuk negasi logika.',
            en: 'JavaScript uses a single exclamation mark for logical negation.',
          },
          explanation: {
            id: '! mengubah nilai truthy menjadi false dan falsy menjadi true.',
            en: '! flips truthy values to false and falsy values to true.',
          },
          mistake_diagnosis: {
            id: 'Kata not dipakai di Python; JavaScript menggunakan tanda !.',
            en: 'not is Python syntax; JavaScript uses ! for negation.',
          },
        },
      ],
    },
    js_u3: {
      id: 'js_u3_l2b',
      title: { id: 'Reduce, Find & Imutabilitas Array', en: 'Reduce, Find & Immutable Arrays' },
      subtitle: {
        id: 'Mengolah daftar data memakai reduce(), find(), some(), dan every().',
        en: 'Transform lists with reduce(), find(), some(), and every().',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'js_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun method reduce untuk menjumlahkan seluruh angka di array nums.',
            en: 'Arrange reduce to sum all numbers in nums starting from 0.',
          },
          blocks: ['nums.reduce(', '(acc, n) =>', 'acc + n,', '0)'],
          correctOrder: ['nums.reduce(', '(acc, n) =>', 'acc + n,', '0)'],
          conceptHint: {
            id: 'Kirim fungsi akumulator (acc, n) => acc + n lalu nilai awal 0.',
            en: 'Pass the accumulator callback (acc, n) => acc + n followed by initial value 0.',
          },
          explanation: {
            id: 'Nilai awal 0 mencegah error ketika array kosong dan memastikan hasil bertipe angka.',
            en: 'Supplying initial value 0 avoids errors on empty arrays and guarantees a numeric result.',
          },
          mistake_diagnosis: {
            id: 'Urutan argumen reduce adalah fungsi callback terlebih dahulu, lalu nilai awal 0.',
            en: 'reduce takes the callback first and the initial value 0 second.',
          },
        },
        {
          id: 'js_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih method array yang mengembalikan elemen PERTAMA yang memenuhi syarat.',
            en: 'Choose the array method returning the FIRST element matching a predicate.',
          },
          codeBefore: 'const winner = players.',
          codeAfter: '(p => p.xp >= 100);',
          options: ['find', 'filter', 'some', 'map'],
          correctAnswer: 'find',
          conceptHint: {
            id: 'filter mengembalikan array baru, kita hanya butuh satu objek pertama.',
            en: 'filter returns an array; we want just the first matching object.',
          },
          explanation: {
            id: 'find() berhenti segera setelah elemen pertama ditemukan dan mengembalikan objeknya.',
            en: 'find() short-circuits on the first match and returns that element directly.',
          },
          mistake_diagnosis: {
            id: 'filter() selalu mengembalikan array, sedangkan find() mengembalikan satu item atau undefined.',
            en: 'filter() always returns an array; find() returns a single item or undefined.',
          },
        },
        {
          id: 'js_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan arrow function yang lupa return saat memakai kurung kurawal.',
            en: 'Spot the block-body arrow function that forgets to return a value.',
          },
          codeLines: [
            'const prices = [10, 20, 30];',
            'const doubled = prices.map((p) => {',
            '  p * 2;',
            '});',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Begitu arrow function memakai { }, nilai tidak lagi dikembalikan secara implisit.',
            en: 'Once an arrow function uses curly braces { }, implicit return is disabled.',
          },
          explanation: {
            id: 'Tulis return p * 2; atau hapus kurung kurawal menjadi prices.map(p => p * 2).',
            en: 'Write return p * 2; or drop the braces to write prices.map(p => p * 2).',
          },
          mistake_diagnosis: {
            id: 'Baris 3 tidak memiliki kata kunci return sehingga doubled berisi [undefined, undefined, undefined].',
            en: 'Line 3 lacks return, producing an array of undefined values.',
          },
        },
        {
          id: 'js_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan method array ES6 dengan nilai kembaliannya.',
            en: 'Match each ES6 array method to what it returns.',
          },
          pairs: [
            { id: 'p1', left: 'arr.some(fn)', right: { id: 'true jika minimal 1 item cocok', en: 'true if at least 1 item matches' } },
            { id: 'p2', left: 'arr.every(fn)', right: { id: 'true jika semua item cocok', en: 'true if all items match' } },
            { id: 'p3', left: 'arr.includes(v)', right: { id: 'Cek apakah nilai v ada di array', en: 'Checks whether value v is present' } },
            { id: 'p4', left: 'arr.map(fn)', right: { id: 'Array baru hasil transformasi tiap item', en: 'New array of transformed items' } },
          ],
          conceptHint: {
            id: 'some = ada satu saja, every = wajib semuanya.',
            en: 'some = at least one, every = all items.',
          },
          explanation: {
            id: 'Method deklaratif array membuat transformasi dan validasi data sangat mudah dibaca.',
            en: 'Declarative array methods keep data transformations and checks readable.',
          },
          mistake_diagnosis: {
            id: 'Periksa kembali perbedaan some() dan every().',
            en: 'Double-check the difference between some() and every().',
          },
        },
        {
          id: 'js_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi method objek untuk mengambil array pasangan [kunci, nilai].',
            en: 'Complete the Object method returning an array of [key, value] pairs.',
          },
          codeBefore: 'const pairs = Object.',
          codeAfter: '(scores);',
          options: ['entries', 'items', 'pairs', 'values'],
          correctAnswer: 'entries',
          conceptHint: {
            id: 'Nama method JavaScript bukan items (itu Python), melainkan entries.',
            en: 'JavaScript names this method entries, not items.',
          },
          explanation: {
            id: 'Object.entries(obj) memudahkan iterasi kunci dan nilai dengan for (const [k, v] of ...).',
            en: 'Object.entries(obj) pairs cleanly with destructuring in for...of loops.',
          },
          mistake_diagnosis: {
            id: 'Object.values() hanya mengambil nilainya; Object.entries() mengambil [kunci, nilai].',
            en: 'Object.values() returns values only; Object.entries() returns [key, value] tuples.',
          },
        },
      ],
    },
    js_u4: {
      id: 'js_u4_l2b',
      title: { id: 'Spread, Rest & Salinan Objek', en: 'Spread, Rest & Immutable Copies' },
      subtitle: {
        id: 'Menggabungkan objek secara aman dan menghindari mutasi tak sengaja.',
        en: 'Merge objects immutably and avoid accidental shared mutations.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'js_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun objek baru yang menyalin user lalu memperbarui properti xp menjadi 50.',
            en: 'Arrange an immutable object update copying user and setting xp to 50.',
          },
          blocks: ['const next =', '{', '...user,', 'xp: 50', '};'],
          correctOrder: ['const next =', '{', '...user,', 'xp: 50', '};'],
          conceptHint: {
            id: 'Letakkan ...user sebelum xp: 50 agar nilai baru menimpa properti lama.',
            en: 'Place ...user before xp: 50 so the new property overrides the old one.',
          },
          explanation: {
            id: 'Properti yang ditulis lebih akhir di literal objek akan menimpa properti sebelumnya.',
            en: 'Later properties in an object literal override earlier ones from the spread.',
          },
          mistake_diagnosis: {
            id: 'Jika xp: 50 ditaruh sebelum ...user, maka nilai lama di user akan menimpanya kembali.',
            en: 'Putting xp: 50 before ...user lets the old user.xp overwrite your update.',
          },
        },
        {
          id: 'js_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi fungsi modern browser/Node untuk melakukan deep clone objek bersarang.',
            en: 'Fill in the built-in global function for deep-cloning nested objects.',
          },
          codeBefore: 'const copy = ',
          codeAfter: '(nestedState);',
          options: ['structuredClone', 'deepCopy', 'Object.clone', 'cloneDeep'],
          correctAnswer: 'structuredClone',
          conceptHint: {
            id: 'Fungsi standar global ini diawali kata structured.',
            en: 'This standard global API starts with structured.',
          },
          explanation: {
            id: 'structuredClone() menyalin objek bersarang secara penuh tanpa berbagi referensi anak.',
            en: 'structuredClone() performs a true deep copy without sharing nested references.',
          },
          mistake_diagnosis: {
            id: 'Object.clone tidak ada di JavaScript; gunakan structuredClone().',
            en: 'Object.clone does not exist in JS; use structuredClone().',
          },
        },
        {
          id: 'js_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris rest parameter yang tidak valid karena bukan berada di posisi terakhir.',
            en: 'Tap the invalid rest parameter line where ...rest is not the final parameter.',
          },
          codeLines: [
            'function sumAll(...nums) {',
            '  return nums.reduce((a, b) => a + b, 0);',
            '}',
            'function tagFirst(...rest, last) {',
          ],
          bugLineIndex: 3,
          conceptHint: {
            id: 'Rest parameter (...rest) wajib berada di posisi paling akhir.',
            en: 'A rest parameter (...rest) must always be the last parameter.',
          },
          explanation: {
            id: 'JavaScript melempar SyntaxError jika ada parameter setelah rest parameter.',
            en: 'JavaScript throws a SyntaxError if any parameter follows a rest parameter.',
          },
          mistake_diagnosis: {
            id: 'Baris 4 menempatkan last setelah ...rest, yang melanggar aturan sintaks JS.',
            en: 'Line 4 places last after ...rest, violating JavaScript syntax rules.',
          },
        },
        {
          id: 'js_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan fitur koleksi modern JS dengan kegunaannya.',
            en: 'Match each modern JS collection feature with its use case.',
          },
          pairs: [
            { id: 'p1', left: 'new Set(arr)', right: { id: 'Menyimpan koleksi nilai unik', en: 'Stores unique values only' } },
            { id: 'p2', left: 'new Map()', right: { id: 'Kunci bisa bertipe objek atau angka', en: 'Allows any type as key' } },
            { id: 'p3', left: 'user?.profile?.name', right: { id: 'Akses properti bersarang tanpa crash', en: 'Safe nested property access' } },
            { id: 'p4', left: '[...a, ...b]', right: { id: 'Menggabungkan dua array tanpa mutasi', en: 'Merges two arrays immutably' } },
          ],
          conceptHint: {
            id: 'Optional chaining (?.) mencegah TypeError saat properti induk null/undefined.',
            en: 'Optional chaining (?.) prevents TypeError when a parent property is nullish.',
          },
          explanation: {
            id: 'Set, Map, optional chaining, dan spread membuat kode JS modern ringkas dan tahan error.',
            en: 'Set, Map, optional chaining, and spread keep modern JS concise and resilient.',
          },
          mistake_diagnosis: {
            id: 'Periksa kembali peran Set (unik) versus Map (pasangan kunci-nilai bebas).',
            en: 'Double-check Set (unique items) versus Map (arbitrary key-value pairs).',
          },
        },
        {
          id: 'js_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi destructuring objek untuk memberi nilai default theme="dark".',
            en: 'Complete object destructuring with a default value theme="dark".',
          },
          codeBefore: 'const { theme ',
          codeAfter: ' "dark" } = settings;',
          options: ['=', ':', '??', '->'],
          correctAnswer: '=',
          conceptHint: {
            id: 'Tanda : digunakan untuk mengganti nama variabel; nilai default memakai tanda =.',
            en: 'A colon : renames a property; a default value uses =.',
          },
          explanation: {
            id: 'const { theme = "dark" } = settings memakai "dark" hanya saat settings.theme bernilai undefined.',
            en: 'const { theme = "dark" } = settings falls back to "dark" when settings.theme is undefined.',
          },
          mistake_diagnosis: {
            id: 'Tanda : dalam destructuring berarti alias nama variabel, bukan nilai default.',
            en: 'In destructuring, : renames the binding rather than assigning a default.',
          },
        },
      ],
    },
    js_u5: {
      id: 'js_u5_l2b',
      title: { id: 'Promise.all & Timeout Aman', en: 'Promise.all & Safe Timeouts' },
      subtitle: {
        id: 'Menjalankan beberapa tugas async secara paralel dan membatalkan request dengan AbortController.',
        en: 'Run concurrent async tasks and cancel stale requests with AbortController.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'js_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun baris untuk menunggu dua promise selesai bersamaan memakai Promise.all.',
            en: 'Arrange awaiting two promises in parallel with Promise.all.',
          },
          blocks: ['const [a, b]', '=', 'await', 'Promise.all([p1, p2]);'],
          correctOrder: ['const [a, b]', '=', 'await', 'Promise.all([p1, p2]);'],
          conceptHint: {
            id: 'await diletakkan tepat sebelum Promise.all([...]) dan hasilnya di-destructure.',
            en: 'Place await directly before Promise.all([...]) and destructure the tuple.',
          },
          explanation: {
            id: 'Promise.all menjalankan promise secara paralel sehingga total waktu tunggu lebih singkat.',
            en: 'Promise.all runs promises concurrently, cutting total wait time.',
          },
          mistake_diagnosis: {
            id: 'Urutan yang benar adalah const [a, b] = await Promise.all([p1, p2]);.',
            en: 'Expected order: const [a, b] = await Promise.all([p1, p2]);.',
          },
        },
        {
          id: 'js_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih method Promise yang menunggu semua selesai termasuk yang gagal tanpa langsung reject.',
            en: 'Pick the Promise combinator that waits for every promise even if some reject.',
          },
          codeBefore: 'const results = await Promise.',
          codeAfter: '([req1, req2]);',
          options: ['allSettled', 'all', 'race', 'any'],
          correctAnswer: 'allSettled',
          conceptHint: {
            id: 'Namanya menggabungkan all dan status settled (fulfilled atau rejected).',
            en: 'Its name combines all with settled status (fulfilled or rejected).',
          },
          explanation: {
            id: 'Promise.allSettled mengembalikan status masing-masing promise sehingga kegagalan parsial mudah ditangani.',
            en: 'Promise.allSettled reports each outcome individually so partial failures are easy to handle.',
          },
          mistake_diagnosis: {
            id: 'Promise.all langsung gagal jika 1 promise reject; gunakan allSettled untuk menampung semua hasil.',
            en: 'Promise.all rejects on the first failure; allSettled collects every result.',
          },
        },
        {
          id: 'js_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris yang lupa kata kunci await saat membaca res.json().',
            en: 'Tap the line that forgets await when reading res.json().',
          },
          codeLines: [
            'async function loadCourse(url) {',
            '  const res = await fetch(url);',
            '  const data = res.json();',
            '  return data.title;',
            '}',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'res.json() mengembalikan Promise, bukan objek JSON langsung.',
            en: 'res.json() returns a Promise, not the parsed JSON object directly.',
          },
          explanation: {
            id: 'Tambahkan await sebelum res.json() agar data berisi objek yang sudah terurai.',
            en: 'Add await before res.json() so data resolves to the parsed JSON object.',
          },
          mistake_diagnosis: {
            id: 'Baris 3 tanpa await membuat data berupa Promise sehingga data.title bernilai undefined.',
            en: 'Line 3 omits await, leaving data as a Promise where data.title is undefined.',
          },
        },
        {
          id: 'js_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan konsep async JavaScript dengan perannya.',
            en: 'Match each JavaScript async API to its role.',
          },
          pairs: [
            { id: 'p1', left: 'AbortController', right: { id: 'Membatalkan fetch yang terlalu lama', en: 'Cancels a slow or stale fetch request' } },
            { id: 'p2', left: 'try / catch', right: { id: 'Menangkap error dari operasi await', en: 'Catches rejections from awaited calls' } },
            { id: 'p3', left: 'Promise.race', right: { id: 'Mengambil hasil promise yang paling cepat selesai', en: 'Resolves with the first settled promise' } },
            { id: 'p4', left: 'finally', right: { id: 'Menutup spinner loading di akhir', en: 'Runs cleanup like hiding a loader' } },
          ],
          conceptHint: {
            id: 'AbortController menyediakan signal yang dikirim ke opsi fetch(url, { signal }).',
            en: 'AbortController provides a signal passed into fetch(url, { signal }).',
          },
          explanation: {
            id: 'Kombinasi AbortController, try/catch, dan finally adalah standar pemanggilan jaringan yang tangguh.',
            en: 'Combining AbortController, try/catch, and finally makes network code resilient.',
          },
          mistake_diagnosis: {
            id: 'Cocokkan AbortController dengan pembatalan fetch dan Promise.race dengan yang tercepat.',
            en: 'Pair AbortController with fetch cancellation and Promise.race with fastest settlement.',
          },
        },
        {
          id: 'js_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi fungsi untuk membatalkan timer setTimeout yang tidak lagi diperlukan.',
            en: 'Complete the function that cancels an active setTimeout handle.',
          },
          codeBefore: 'const id = setTimeout(fn, 3500);\n',
          codeAfter: '(id);',
          options: ['clearTimeout', 'stopTimeout', 'cancelTimer', 'removeTimeout'],
          correctAnswer: 'clearTimeout',
          conceptHint: {
            id: 'Pasangan setTimeout di JavaScript selalu diawali kata clear.',
            en: 'The cleanup counterpart to setTimeout starts with clear.',
          },
          explanation: {
            id: 'clearTimeout(id) mencegah kebocoran memori dan eksekusi callback yang sudah basi.',
            en: 'clearTimeout(id) prevents memory leaks and stale timer callbacks.',
          },
          mistake_diagnosis: {
            id: 'Nama fungsi standar Web API adalah clearTimeout, bukan stopTimeout.',
            en: 'The standard Web API function is clearTimeout, not stopTimeout.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'js_u6',
      title: { id: 'Closure, Kelas ES6 & Modul', en: 'Closures, ES6 Classes & Modules' },
      description: {
        id: 'Kuasai lexical closure, kelas ES6, field privat #, modul ESM import/export, dan DOM event.',
        en: 'Master lexical closures, ES6 classes, private #fields, ESM import/export, and DOM events.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JS Unit 6: Closure, Kelas & Modul',
          en: 'JS Unit 6 Cheat Sheet: Closures, Classes & Modules',
        },
        rules: [
          {
            title: { id: 'Lexical Closure', en: 'Lexical Closures' },
            description: {
              id: 'Fungsi dalam tetap mengingat variabel dari fungsi pembungkus meski fungsi luar telah selesai.',
              en: 'An inner function retains access to outer variables even after the outer function returns.',
            },
            syntax: 'function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}',
          },
          {
            title: { id: 'Kelas ES6 & Field Privat #', en: 'ES6 Classes & Private #Fields' },
            description: {
              id: 'Awali properti kelas dengan # agar hanya dapat diakses dari dalam kelas tersebut.',
              en: 'Prefix class fields with # to enforce true runtime privacy inside the class.',
            },
            syntax: 'class Vault {\n  #gems = 0;\n  add(n) { this.#gems += n; }\n}',
          },
          {
            title: { id: 'ES Modules (import / export)', en: 'ES Modules (import / export)' },
            description: {
              id: 'Gunakan named export untuk banyak utilitas dan import() dinamis untuk lazy loading.',
              en: 'Use named exports for utilities and dynamic import() for lazy loading.',
            },
            syntax: 'export function calcXp(n) { return n * 10; }\nconst mod = await import("./math.js");',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 6', en: 'Unit 6 Complete Example' },
        exampleCode: 'export class StreakTracker {\n  #count = 0;\n  hit() { this.#count += 1; return this.#count; }\n  reset() { this.#count = 0; }\n}',
      },
      lessons: [
        {
          id: 'js_u6_l1',
          title: { id: 'Closure & Lexical Scope', en: 'Closures & Lexical Scope' },
          subtitle: {
            id: 'Menyimpan state privat tanpa variabel global memakai closure.',
            en: 'Encapsulate private state cleanly without globals using closures.',
          },
          xpReward: 35,
          gemReward: 14,
          questions: [
            {
              id: 'js_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi factory closure yang mengembalikan fungsi penambah offset.',
                en: 'Arrange a closure factory returning a function that adds base.',
              },
              blocks: ['const makeAdder =', '(base) =>', '(x) =>', 'base + x;'],
              correctOrder: ['const makeAdder =', '(base) =>', '(x) =>', 'base + x;'],
              conceptHint: {
                id: 'Fungsi luar menerima base dan langsung mengembalikan fungsi dalam yang menerima x.',
                en: 'The outer arrow takes base and returns an inner arrow taking x.',
              },
              explanation: {
                id: 'Fungsi dalam menangkap nilai base secara leksikal sehingga makeAdder(5)(3) bernilai 8.',
                en: 'The inner function closes over base so makeAdder(5)(3) evaluates to 8.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah const makeAdder = (base) => (x) => base + x;.',
                en: 'Expected order: const makeAdder = (base) => (x) => base + x;.',
              },
            },
            {
              id: 'js_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi variabel dalam loop agar tiap callback menangkap nilai i masing-masing.',
                en: 'Choose the block-scoped keyword so each loop callback captures its own i.',
              },
              codeBefore: 'for (',
              codeAfter: ' i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 10);\n}',
              options: ['let', 'var', 'const', 'static'],
              correctAnswer: 'let',
              conceptHint: {
                id: 'var berbagi satu binding yang sama; const tidak bisa di-increment dengan i++.',
                en: 'var shares a single binding; const cannot be incremented by i++.',
              },
              explanation: {
                id: 'let menciptakan binding baru per iterasi sehingga konsol mencetak 0, 1, 2.',
                en: 'let creates a fresh binding per iteration so the console logs 0, 1, 2.',
              },
              mistake_diagnosis: {
                id: 'Memakai var mencetak 3, 3, 3; const akan gagal pada i++.',
                en: 'Using var logs 3, 3, 3; const fails on i++.',
              },
            },
            {
              id: 'js_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang salah karena mengakses variabel lokal di luar closure-nya.',
                en: 'Spot the line that fails by reading a private closure variable from outside.',
              },
              codeLines: [
                'function createSecret() {',
                '  const token = 99;',
                '  return () => token;',
                '}',
                'console.log(token);',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Variabel token hanya hidup di dalam fungsi createSecret dan closure-nya.',
                en: 'token exists only inside createSecret and its returned closure.',
              },
              explanation: {
                id: 'Panggil fungsi yang dikembalikan createSecret()() alih-alih membaca token langsung.',
                en: 'Invoke the returned closure createSecret()() instead of reading token directly.',
              },
              mistake_diagnosis: {
                id: 'Baris 5 melempar ReferenceError karena token tidak ada di scope global.',
                en: 'Line 5 throws ReferenceError because token is private to createSecret.',
              },
            },
            {
              id: 'js_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan pola fungsi lanjutan JavaScript dengan kegunaannya.',
                en: 'Match each advanced JS function pattern to its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'Closure', right: { id: 'Mengingat variabel luar untuk state privat', en: 'Remembers outer scope for private state' } },
                { id: 'p2', left: 'Debounce', right: { id: 'Menunda eksekusi hingga pengguna berhenti mengetik', en: 'Delays execution until input pauses' } },
                { id: 'p3', left: 'Memoize', right: { id: 'Menyimpan cache hasil perhitungan mahal', en: 'Caches results of expensive calls' } },
                { id: 'p4', left: 'Pure Function', right: { id: 'Output selalu sama tanpa efek samping', en: 'Same output for same input, no side effects' } },
              ],
              conceptHint: {
                id: 'Debounce dan Memoize keduanya dibangun di atas closure.',
                en: 'Both Debounce and Memoize rely on closures under the hood.',
              },
              explanation: {
                id: 'Closure menjadi fondasi utilitas performa seperti debounce, throttle, dan memoization.',
                en: 'Closures power performance utilities like debounce, throttle, and memoization.',
              },
              mistake_diagnosis: {
                id: 'Ingat Debounce menunda aksi berulang, sedangkan Memoize men-cache hasil.',
                en: 'Remember Debounce delays rapid triggers while Memoize caches outputs.',
              },
            },
            {
              id: 'js_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi method fungsi untuk mengikat nilai this secara permanen.',
                en: 'Complete the Function method that permanently binds its this context.',
              },
              codeBefore: 'const boundSave = handler.save.',
              codeAfter: '(handler);',
              options: ['bind', 'call', 'apply', 'lock'],
              correctAnswer: 'bind',
              conceptHint: {
                id: 'call dan apply langsung mengeksekusi fungsi; kita ingin mengembalikan fungsi baru.',
                en: 'call and apply invoke immediately; we want a new bound function returned.',
              },
              explanation: {
                id: 'fn.bind(ctx) mengembalikan fungsi baru dengan this terkunci ke ctx.',
                en: 'fn.bind(ctx) returns a new function with this permanently bound to ctx.',
              },
              mistake_diagnosis: {
                id: 'call() langsung menjalankan fungsi, sedangkan bind() menyiapkan fungsi untuk dipanggil nanti.',
                en: 'call() invokes immediately, whereas bind() returns a reusable bound function.',
              },
            },
          ],
        },
        {
          id: 'js_u6_l2',
          title: { id: 'Kelas ES6 & Pewarisan', en: 'ES6 Classes & Inheritance' },
          subtitle: {
            id: 'Menulis constructor, field privat #, extends, dan super() di JavaScript modern.',
            en: 'Write constructors, #private fields, extends, and super() in modern JS.',
          },
          xpReward: 35,
          gemReward: 14,
          questions: [
            {
              id: 'js_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header kelas BossLesson yang mewarisi kelas Lesson.',
                en: 'Arrange the class declaration BossLesson inheriting from Lesson.',
              },
              blocks: ['class', 'BossLesson', 'extends', 'Lesson {'],
              correctOrder: ['class', 'BossLesson', 'extends', 'Lesson {'],
              conceptHint: {
                id: 'JavaScript memakai kata kunci extends untuk pewarisan kelas.',
                en: 'JavaScript uses the extends keyword for class inheritance.',
              },
              explanation: {
                id: 'class BossLesson extends Lesson mewarisi seluruh method dan prototipe Lesson.',
                en: 'class BossLesson extends Lesson inherits all methods from Lesson.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah class BossLesson extends Lesson {.',
                en: 'Expected order: class BossLesson extends Lesson {.',
              },
            },
            {
              id: 'js_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih awalan simbol untuk membuat field kelas benar-benar privat di JS modern.',
                en: 'Choose the prefix symbol that enforces true private class fields in modern JS.',
              },
              codeBefore: 'class Wallet {\n  ',
              codeAfter: 'gems = 0;\n  getGems() { return this.#gems; }\n}',
              options: ['#', '_', '$', '@'],
              correctAnswer: '#',
              conceptHint: {
                id: 'Lihat simbol yang dipakai di dalam getGems() pada baris berikutnya.',
                en: 'Check the prefix referenced inside getGems() on the next line.',
              },
              explanation: {
                id: 'Tanda # menjadikan field privat secara runtime sehingga akses luar menghasilkan SyntaxError.',
                en: 'The # prefix enforces runtime privacy so external access fails at parse time.',
              },
              mistake_diagnosis: {
                id: 'Garis bawah _ hanya konvensi; tanda # adalah field privat resmi ES2022.',
                en: 'Underscore _ is only a convention; # is an official ES2022 private field.',
              },
            },
            {
              id: 'js_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang melempar ReferenceError karena memakai this sebelum super().',
                en: 'Spot the line that throws ReferenceError by accessing this before super().',
              },
              codeLines: [
                'class ProUser extends User {',
                '  constructor(name, badge) {',
                '    this.badge = badge;',
                '    super(name);',
                '  }',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Pada subkelas, super() wajib dipanggil lebih dulu sebelum mengakses this.',
                en: 'In derived constructors, super() must run before touching this.',
              },
              explanation: {
                id: 'Pindahkan super(name); ke atas this.badge = badge; agar instance induk terbuat dulu.',
                en: 'Move super(name); above this.badge = badge; so the base instance exists first.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 mengakses this sebelum super() dipanggil pada baris 4.',
                en: 'Line 3 touches this before super() is invoked on line 4.',
              },
            },
            {
              id: 'js_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan elemen kelas ES6 dengan perannya.',
                en: 'Match each ES6 class element to its role.',
              },
              pairs: [
                { id: 'p1', left: 'constructor()', right: { id: 'Inisialisasi properti saat new dipanggil', en: 'Initializes fields when new is called' } },
                { id: 'p2', left: 'static', right: { id: 'Method milik kelas, bukan instance', en: 'Method attached to the class itself' } },
                { id: 'p3', left: 'get total()', right: { id: 'Properti terhitung saat dibaca', en: 'Computed getter property' } },
                { id: 'p4', left: 'super()', right: { id: 'Memanggil konstruktor kelas induk', en: 'Invokes the parent constructor' } },
              ],
              conceptHint: {
                id: 'Method static dipanggil lewat NamaKelas.method().',
                en: 'Static methods are called as ClassName.method().',
              },
              explanation: {
                id: 'Kelas ES6 menyediakan sintaks bersih di atas sistem prototipe JavaScript.',
                en: 'ES6 classes provide clean, structured syntax over JavaScript prototypes.',
              },
              mistake_diagnosis: {
                id: 'Bedakan static (di kelas) dengan constructor (saat membuat objek).',
                en: 'Distinguish static (class-level) from constructor (instance creation).',
              },
            },
            {
              id: 'js_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator untuk membuat instance baru dari kelas Course.',
                en: 'Complete the operator used to instantiate a Course class.',
              },
              codeBefore: 'const py = ',
              codeAfter: ' Course("Python");',
              options: ['new', 'create', 'make', 'init'],
              correctAnswer: 'new',
              conceptHint: {
                id: 'Kelas ES6 wajib dipanggil dengan kata kunci tiga huruf ini.',
                en: 'ES6 classes must be invoked with this three-letter keyword.',
              },
              explanation: {
                id: 'Operator new mengalokasikan objek, mengikat this, lalu menjalankan constructor.',
                en: 'new creates the object, binds this, and runs the class constructor.',
              },
              mistake_diagnosis: {
                id: 'Memanggil kelas tanpa new melempar TypeError di JavaScript.',
                en: 'Calling an ES6 class without new throws a TypeError.',
              },
            },
          ],
        },
        {
          id: 'js_u6_l3',
          title: { id: 'ES Modules & DOM Events', en: 'ES Modules & DOM Events' },
          subtitle: {
            id: 'Memecah kode dengan import/export, lazy import(), dan event delegation.',
            en: 'Split code via import/export, dynamic import(), and event delegation.',
          },
          xpReward: 35,
          gemReward: 15,
          questions: [
            {
              id: 'js_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris dynamic import() untuk memuat modul kursus secara lazy.',
                en: 'Arrange a dynamic import() call to lazy-load a course module.',
              },
              blocks: ['const mod', '=', 'await', 'import("./python.js");'],
              correctOrder: ['const mod', '=', 'await', 'import("./python.js");'],
              conceptHint: {
                id: 'import() dinamis mengembalikan Promise sehingga dipasangkan dengan await.',
                en: 'Dynamic import() returns a Promise, so await it before assigning.',
              },
              explanation: {
                id: 'Lazy loading menjaga bundel awal tetap ringan dan mempercepat startup di ponsel.',
                en: 'Lazy loading keeps the initial bundle small and speeds up mobile startup.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah const mod = await import("./python.js");.',
                en: 'Expected order: const mod = await import("./python.js");.',
              },
            },
            {
              id: 'js_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi method event agar submit formulir tidak me-reload halaman.',
                en: 'Complete the event method that stops a form submit from reloading the page.',
              },
              codeBefore: 'form.addEventListener("submit", (e) => {\n  e.',
              codeAfter: '();\n});',
              options: ['preventDefault', 'stopReload', 'cancel', 'halt'],
              correctAnswer: 'preventDefault',
              conceptHint: {
                id: 'Method ini mencegah perilaku bawaan (default) browser.',
                en: 'This method prevents the browser default action.',
              },
              explanation: {
                id: 'e.preventDefault() menahan navigasi bawaan formulir agar SPA memprosesnya di JS.',
                en: 'e.preventDefault() suppresses native form reload so JS handles submission cleanly.',
              },
              mistake_diagnosis: {
                id: 'Nama method DOM standar adalah preventDefault(), bukan stopReload().',
                en: 'The standard DOM method is preventDefault(), not stopReload().',
              },
            },
            {
              id: 'js_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris addEventListener yang salah karena langsung mengeksekusi fungsi.',
                en: 'Tap the addEventListener line that mistakenly invokes the handler immediately.',
              },
              codeLines: [
                'function handleClick() {',
                '  console.log("Clicked");',
                '}',
                'btn.addEventListener("click", handleClick());',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Kirim referensi fungsi tanpa tanda kurung () ke addEventListener.',
                en: 'Pass the function reference without () to addEventListener.',
              },
              explanation: {
                id: 'Tulis btn.addEventListener("click", handleClick); agar fungsi baru jalan saat tombol diklik.',
                en: 'Pass handleClick without () so it runs only when the button is clicked.',
              },
              mistake_diagnosis: {
                id: 'Tanda () di baris 4 memanggil handleClick saat pendaftaran listener, bukan saat klik.',
                en: 'The () on line 4 runs handleClick during registration instead of on click.',
              },
            },
            {
              id: 'js_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan sintaks modul dan event DOM dengan efeknya.',
                en: 'Match each module or DOM event concept to its behavior.',
              },
              pairs: [
                { id: 'p1', left: 'export const X = 1', right: { id: 'Named export yang diimpor dengan { X }', en: 'Named export imported via { X }' } },
                { id: 'p2', left: 'export default App', right: { id: 'Default export utama dari sebuah file', en: 'Primary default export of a file' } },
                { id: 'p3', left: 'e.stopPropagation()', right: { id: 'Menghentikan event merambat ke elemen induk', en: 'Stops event bubbling to parent elements' } },
                { id: 'p4', left: 'removeEventListener', right: { id: 'Membersihkan listener untuk cegah memory leak', en: 'Cleans up listeners to avoid leaks' } },
              ],
              conceptHint: {
                id: 'stopPropagation menghentikan bubbling, sedangkan preventDefault menahan aksi bawaan.',
                en: 'stopPropagation halts bubbling, while preventDefault blocks native browser behavior.',
              },
              explanation: {
                id: 'Pengelolaan modul ESM dan pembersihan listener adalah kunci aplikasi web yang halus.',
                en: 'Clean ESM imports and listener cleanup keep web apps fast and leak-free.',
              },
              mistake_diagnosis: {
                id: 'Pastikan named export memakai kurung kurawal { X } saat diimpor.',
                en: 'Remember named exports require curly braces { X } on import.',
              },
            },
            {
              id: 'js_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih method DOM untuk mencari elemen terdekat ke atas yang cocok dengan selektor.',
                en: 'Pick the DOM method that walks upward to find the nearest matching ancestor.',
              },
              codeBefore: 'const btn = event.target.',
              codeAfter: '("button[data-id]");',
              options: ['closest', 'parent', 'querySelector', 'findUp'],
              correctAnswer: 'closest',
              conceptHint: {
                id: 'Method ini sangat berguna untuk event delegation pada tombol yang berisi ikon SVG.',
                en: 'This method powers event delegation when clicking an SVG icon inside a button.',
              },
              explanation: {
                id: 'event.target.closest("button") menemukan tombol pembungkus meski yang diklik adalah ikon di dalamnya.',
                en: 'event.target.closest("button") finds the enclosing button even if an inner icon was clicked.',
              },
              mistake_diagnosis: {
                id: 'querySelector mencari ke bawah (anak), sedangkan closest mencari ke atas (induk).',
                en: 'querySelector searches downward into children; closest searches upward.',
              },
            },
          ],
        },
        {
          id: 'js_u6_l4',
          title: { id: 'Ujian Unit 6: JS Modular', en: 'Unit 6 Checkpoint: Modular JS' },
          subtitle: {
            id: 'Uji pemahaman closure, kelas privat, modul ESM, dan manajemen event.',
            en: 'Validate mastery of closures, private class fields, ESM, and events.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun named import dengan alias untuk memuat loadCourse sebagai fetchCourse.',
                en: 'Arrange a named import aliasing loadCourse as fetchCourse.',
              },
              blocks: ['import', '{ loadCourse as fetchCourse }', 'from', '"./repo.js";'],
              correctOrder: ['import', '{ loadCourse as fetchCourse }', 'from', '"./repo.js";'],
              conceptHint: {
                id: 'Gunakan kata kunci as di dalam kurung kurawal untuk mengganti nama impor.',
                en: 'Use the as keyword inside curly braces to alias a named import.',
              },
              explanation: {
                id: 'Aliasing mencegah tabrakan nama ketika dua modul mengekspor simbol yang sama.',
                en: 'Import aliasing prevents naming collisions across modules.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar: import { loadCourse as fetchCourse } from "./repo.js";.',
                en: 'Expected order: import { loadCourse as fetchCourse } from "./repo.js";.',
              },
            },
            {
              id: 'js_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi opsi addEventListener agar listener otomatis lepas setelah 1 kali jalan.',
                en: 'Complete the addEventListener option so the listener fires once and auto-removes.',
              },
              codeBefore: 'btn.addEventListener("click", init, { ',
              codeAfter: ': true });',
              options: ['once', 'single', 'autoRemove', 'first'],
              correctAnswer: 'once',
              conceptHint: {
                id: 'Opsi standar DOM ini berarti "sekali saja".',
                en: 'This standard DOM option literally means one time.',
              },
              explanation: {
                id: '{ once: true } otomatis melepas listener setelah eksekusi pertama tanpa kode tambahan.',
                en: '{ once: true } automatically unregisters the handler after its first invocation.',
              },
              mistake_diagnosis: {
                id: 'Properti opsi yang valid adalah once, bukan single.',
                en: 'The valid DOM listener option is once, not single.',
              },
            },
            {
              id: 'js_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang salah karena mengakses field privat #pin dari luar kelas.',
                en: 'Tap the line that illegally accesses a private #pin field outside its class.',
              },
              codeLines: [
                'class Locker {',
                '  #pin = 1234;',
                '  check(v) { return v === this.#pin; }',
                '}',
                'console.log(new Locker().#pin);',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Field bertanda # hanya dapat dibaca di dalam tubuh kelas tempat ia dideklarasikan.',
                en: '#private fields can only be accessed inside their declaring class body.',
              },
              explanation: {
                id: 'Gunakan method publik check(v) untuk berinteraksi dengan field privat #pin.',
                en: 'Use the public check(v) method instead of reading #pin directly.',
              },
              mistake_diagnosis: {
                id: 'Baris 5 membaca .#pin dari luar kelas Locker yang dilarang oleh spesifikasi ES.',
                en: 'Line 5 reads .#pin outside Locker, causing a SyntaxError.',
              },
            },
            {
              id: 'js_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan konsep arsitektur JS modern dengan fungsinya.',
                en: 'Match each modern JS architecture concept to its function.',
              },
              pairs: [
                { id: 'p1', left: 'import("./mod.js")', right: { id: 'Memuat chunk modul secara dinamis', en: 'Dynamically lazy-loads a module chunk' } },
                { id: 'p2', left: 'e.preventDefault()', right: { id: 'Membatalkan perilaku bawaan browser', en: 'Prevents default browser behavior' } },
                { id: 'p3', left: '#secretField', right: { id: 'Properti kelas yang terenkapsulasi penuh', en: 'Strictly encapsulated class field' } },
                { id: 'p4', left: 'fn.bind(obj)', right: { id: 'Mengunci konteks this pada fungsi baru', en: 'Locks this context on a new function' } },
              ],
              conceptHint: {
                id: 'Ingat dynamic import() dipakai untuk code splitting.',
                en: 'Remember dynamic import() powers code splitting.',
              },
              explanation: {
                id: 'Empat teknik ini menjaga aplikasi JS tetap modular, aman, dan responsif.',
                en: 'These four techniques keep JS applications modular, encapsulated, and responsive.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan #secretField dengan enkapsulasi dan import() dengan lazy loading.',
                en: 'Pair #secretField with encapsulation and import() with lazy loading.',
              },
            },
            {
              id: 'js_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk menjadwalkan pembaruan animasi halus selaras 60fps.',
                en: 'Fill in the browser API that schedules smooth 60fps visual updates.',
              },
              codeBefore: 'const frameId = ',
              codeAfter: '(renderFrame);',
              options: ['requestAnimationFrame', 'setInterval', 'nextTick', 'scheduleFrame'],
              correctAnswer: 'requestAnimationFrame',
              conceptHint: {
                id: 'API ini menyinkronkan callback dengan refresh rate layar perangkat.',
                en: 'This API syncs callbacks with the display refresh rate.',
              },
              explanation: {
                id: 'requestAnimationFrame mencegah frame terbuang dan otomatis jeda di tab latar belakang.',
                en: 'requestAnimationFrame avoids dropped frames and pauses in background tabs.',
              },
              mistake_diagnosis: {
                id: 'setInterval tidak selaras dengan vsync layar; gunakan requestAnimationFrame.',
                en: 'setInterval drifts from display vsync; use requestAnimationFrame.',
              },
            },
            {
              id: 'js_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris pendaftaran listener tombol Escape pada objek window.',
                en: 'Arrange registering a keydown listener on window.',
              },
              blocks: ['window.', 'addEventListener(', '"keydown",', 'onKeyDown);'],
              correctOrder: ['window.', 'addEventListener(', '"keydown",', 'onKeyDown);'],
              conceptHint: {
                id: 'Panggil addEventListener pada window dengan nama event "keydown" lalu callback.',
                en: 'Call addEventListener on window with event name "keydown" and the callback.',
              },
              explanation: {
                id: 'Listener global "keydown" mendukung pintasan papan ketik seperti Escape dan panah navigasi.',
                en: 'A window "keydown" listener powers keyboard shortcuts like Escape and arrow navigation.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah window.addEventListener("keydown", onKeyDown);.',
                en: 'Expected order: window.addEventListener("keydown", onKeyDown);.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u7',
      title: { id: 'Algoritma, Performa & Ujian Final', en: 'Algorithms, Performance & Final Boss' },
      description: {
        id: 'Kuasai Event Loop, pola Map/Set algoritmik, optimasi 60fps, lalu taklukkan Ujian Final (+100 XP).',
        en: 'Master the Event Loop, algorithmic Map/Set patterns, 60fps optimization, and the Final Boss (+100 XP).',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JS Unit 7: Event Loop & Algoritma Final',
          en: 'JS Unit 7 Cheat Sheet: Event Loop & Final Algorithms',
        },
        rules: [
          {
            title: { id: 'Event Loop: Microtask vs Macrotask', en: 'Event Loop: Microtask vs Macrotask' },
            description: {
              id: 'Promise.then() (microtask) selalu dijalankan sebelum setTimeout(..., 0) (macrotask).',
              en: 'Promise.then() microtasks always flush before setTimeout(..., 0) macrotasks.',
            },
            syntax: 'Promise.resolve().then(() => log("first"));\nsetTimeout(() => log("second"), 0);',
          },
          {
            title: { id: 'Pola Map untuk Frekuensi & Two Sum', en: 'Map Pattern for Frequencies & Two Sum' },
            description: {
              id: 'Map menyediakan lookup O(1) yang lebih aman dari objek polos untuk kunci dinamis.',
              en: 'Map offers O(1) lookup without prototype collisions on dynamic keys.',
            },
            syntax: 'const seen = new Map();\nseen.set(val, idx);',
          },
          {
            title: { id: 'Sort Angka yang Benar', en: 'Numeric Sorting Comparator' },
            description: {
              id: 'arr.sort() tanpa comparator mengurutkan sebagai string; selalu kirim (a, b) => a - b.',
              en: 'arr.sort() sorts lexicographically by default; always pass (a, b) => a - b.',
            },
            syntax: 'const asc = [...nums].sort((a, b) => a - b);',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 7', en: 'Unit 7 Complete Example' },
        exampleCode: 'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i += 1) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}',
      },
      lessons: [
        {
          id: 'js_u7_l1',
          title: { id: 'Event Loop & Microtasks', en: 'Event Loop & Microtasks' },
          subtitle: {
            id: 'Memahami urutan eksekusi call stack, Promise microtask, dan timer macrotask.',
            en: 'Trace execution order across call stack, Promise microtasks, and timers.',
          },
          xpReward: 40,
          gemReward: 16,
          questions: [
            {
              id: 'js_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan queueMicrotask untuk menjadwalkan microtask ringan.',
                en: 'Arrange a queueMicrotask call scheduling a microtask callback.',
              },
              blocks: ['queueMicrotask(', '() =>', 'flushState()', ');'],
              correctOrder: ['queueMicrotask(', '() =>', 'flushState()', ');'],
              conceptHint: {
                id: 'Kirim arrow function ke dalam queueMicrotask(...).',
                en: 'Pass an arrow callback inside queueMicrotask(...).',
              },
              explanation: {
                id: 'queueMicrotask mengeksekusi tugas tepat setelah call stack kosong sebelum render browser.',
                en: 'queueMicrotask runs right after the current call stack clears, before paint.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah queueMicrotask(() => flushState());.',
                en: 'Expected order: queueMicrotask(() => flushState());.',
              },
            },
            {
              id: 'js_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Manakah yang tercetak PERTAMA antara kode sinkron, Promise.then, dan setTimeout(0)?',
                en: 'Which logs FIRST among sync code, Promise.then, and setTimeout(0)?',
              },
              codeBefore: '// Order: sync -> ',
              codeAfter: ' -> setTimeout',
              options: ['Promise.then', 'setInterval', 'requestIdle', 'fetch'],
              correctAnswer: 'Promise.then',
              conceptHint: {
                id: 'Antrean microtask selalu dikosongkan sebelum macrotask seperti setTimeout.',
                en: 'The microtask queue always drains before macrotasks like setTimeout.',
              },
              explanation: {
                id: 'Callback Promise.then adalah microtask sehingga berjalan lebih dulu daripada setTimeout(0).',
                en: 'Promise.then callbacks are microtasks, running ahead of setTimeout(0).',
              },
              mistake_diagnosis: {
                id: 'Promise.then masuk antrean microtask dan selalu mendahului timer macrotask.',
                en: 'Promise.then enters the microtask queue and always runs before timers.',
              },
            },
            {
              id: 'js_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mengurutkan angka secara keliru sebagai teks ("10" sebelum "2").',
                en: 'Spot the line sorting numbers lexicographically ("10" before "2").',
              },
              codeLines: [
                'const scores = [10, 2, 35, 4];',
                'const asc = [...scores].sort((a, b) => a - b);',
                'const broken = [...scores].sort();',
                'console.log(asc);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Array.prototype.sort() tanpa comparator membandingkan urutan UTF-16 string.',
                en: 'Array.prototype.sort() without a comparator compares UTF-16 strings.',
              },
              explanation: {
                id: 'Selalu kirim (a, b) => a - b saat mengurutkan angka di JavaScript.',
                en: 'Always supply (a, b) => a - b when sorting numbers in JavaScript.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil .sort() kosong sehingga menghasilkan [10, 2, 35, 4].',
                en: 'Line 3 calls bare .sort(), ordering 10 before 2 lexicographically.',
              },
            },
            {
              id: 'js_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan antrean runtime JavaScript dengan contoh tugasnya.',
                en: 'Match each JavaScript runtime queue to an example task.',
              },
              pairs: [
                { id: 'p1', left: 'Call Stack', right: { id: 'Eksekusi fungsi sinkron saat ini', en: 'Currently executing synchronous frames' } },
                { id: 'p2', left: 'Microtask Queue', right: { id: 'Callback Promise.then dan await', en: 'Promise.then and await continuations' } },
                { id: 'p3', left: 'Macrotask Queue', right: { id: 'Callback setTimeout dan event klik', en: 'setTimeout and click event callbacks' } },
                { id: 'p4', left: 'Heap', right: { id: 'Alokasi memori objek dan array', en: 'Memory allocation for objects and arrays' } },
              ],
              conceptHint: {
                id: 'await di balik layar melanjutkan eksekusi lewat Microtask Queue.',
                en: 'await resumes execution via the Microtask Queue under the hood.',
              },
              explanation: {
                id: 'Memahami Event Loop membantu men-debug bug urutan state dan menjaga UI tetap 60fps.',
                en: 'Knowing the Event Loop makes async ordering bugs easy to reason about.',
              },
              mistake_diagnosis: {
                id: 'Ingat Microtask = Promise/await, Macrotask = setTimeout/events.',
                en: 'Remember Microtask = Promise/await, Macrotask = setTimeout/events.',
              },
            },
            {
              id: 'js_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih method modern ES2023 yang mengurutkan array TANPA mengubah array aslinya.',
                en: 'Choose the ES2023 method that returns a sorted copy WITHOUT mutating the original.',
              },
              codeBefore: 'const sorted = nums.',
              codeAfter: '((a, b) => a - b);',
              options: ['toSorted', 'sort', 'sorted', 'copySort'],
              correctAnswer: 'toSorted',
              conceptHint: {
                id: 'Versi non-mutasi dari .sort() diawali kata "to".',
                en: 'The non-mutating twin of .sort() starts with "to".',
              },
              explanation: {
                id: 'toSorted() aman dipakai pada state React karena selalu mengembalikan array baru.',
                en: 'toSorted() is safe for React state because it never mutates the original array.',
              },
              mistake_diagnosis: {
                id: '.sort() mengubah array asli di tempat; gunakan .toSorted() atau [...nums].sort().',
                en: '.sort() mutates in place; use .toSorted() or [...nums].sort().',
              },
            },
          ],
        },
        {
          id: 'js_u7_l2',
          title: { id: 'Pola Algoritma Map & Two Pointer', en: 'Map & Two-Pointer Algorithms' },
          subtitle: {
            id: 'Menyelesaikan pencarian duplikat, palindrome, dan Two Sum dalam waktu O(n).',
            en: 'Solve deduplication, palindromes, and Two Sum in linear O(n) time.',
          },
          xpReward: 40,
          gemReward: 16,
          questions: [
            {
              id: 'js_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi satu baris untuk menghapus duplikat dari array tags.',
                en: 'Arrange a one-liner that removes duplicate values from tags.',
              },
              blocks: ['const unique =', '[...new', 'Set(tags)', '];'],
              correctOrder: ['const unique =', '[...new', 'Set(tags)', '];'],
              conceptHint: {
                id: 'Bungkus tags dengan new Set(...) lalu sebarkan kembali ke array dengan [...].',
                en: 'Wrap tags in new Set(...) and spread it back into an array literal.',
              },
              explanation: {
                id: '[...new Set(tags)] menghapus duplikat dalam O(n) sambil mempertahankan urutan kemunculan.',
                en: '[...new Set(tags)] deduplicates in O(n) while preserving insertion order.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah const unique = [...new Set(tags)];.',
                en: 'Expected order: const unique = [...new Set(tags)];.',
              },
            },
            {
              id: 'js_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi method Map untuk mengecek apakah kunci pelengkap sudah tersimpan.',
                en: 'Fill in the Map method that checks if a complement key already exists.',
              },
              codeBefore: 'if (seen.',
              codeAfter: '(need)) return [seen.get(need), i];',
              options: ['has', 'includes', 'contains', 'exists'],
              correctAnswer: 'has',
              conceptHint: {
                id: 'Baik Map maupun Set memakai method tiga huruf ini untuk mengecek keberadaan.',
                en: 'Both Map and Set use this three-letter method for existence checks.',
              },
              explanation: {
                id: 'seen.has(need) berjalan dalam O(1) sehingga Two Sum tidak butuh nested loop O(n^2).',
                en: 'seen.has(need) runs in O(1), avoiding an O(n^2) nested loop in Two Sum.',
              },
              mistake_diagnosis: {
                id: 'includes dipakai oleh Array/String; Map dan Set memakai .has().',
                en: 'includes belongs to Array/String; Map and Set use .has().',
              },
            },
            {
              id: 'js_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris pada two-pointer palindrome yang menggeser pointer kanan ke arah salah.',
                en: 'Tap the two-pointer palindrome line moving the right pointer in the wrong direction.',
              },
              codeLines: [
                'let l = 0, r = text.length - 1;',
                'while (l < r) {',
                '  if (text[l] !== text[r]) return false;',
                '  l += 1; r += 1;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Pointer kiri maju (+1), sedangkan pointer kanan harus mundur (-1) mendekati tengah.',
                en: 'The left pointer advances (+1), while the right pointer must step inward (-1).',
              },
              explanation: {
                id: 'Ubah r += 1 menjadi r -= 1 agar kedua pointer bertemu di tengah string.',
                en: 'Change r += 1 to r -= 1 so both pointers converge at the center.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 menambah r alih-alih menguranginya, menyebabkan akses keluar batas.',
                en: 'Line 4 increments r instead of decrementing it, walking past the end of the string.',
              },
            },
            {
              id: 'js_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan pola algoritma JS dengan masalah yang tepat.',
                en: 'Match each algorithmic pattern to its ideal problem.',
              },
              pairs: [
                { id: 'p1', left: 'Two Pointers', right: { id: 'Cek palindrome atau pasangan array terurut', en: 'Palindrome check or sorted pair sum' } },
                { id: 'p2', left: 'Sliding Window', right: { id: 'Subarray terpanjang dengan syarat tertentu', en: 'Longest subarray meeting a condition' } },
                { id: 'p3', left: 'Hash Map (Map)', right: { id: 'Hitung frekuensi & Two Sum O(n)', en: 'Frequency counts & O(n) Two Sum' } },
                { id: 'p4', left: 'Stack (push/pop)', right: { id: 'Validasi tanda kurung seimbang ()[]{}', en: 'Balanced brackets ()[]{} validation' } },
              ],
              conceptHint: {
                id: 'Stack LIFO (Last-In First-Out) sangat pas untuk mencocokkan kurung buka dan tutup.',
                en: 'A LIFO Stack naturally matches opening and closing brackets.',
              },
              explanation: {
                id: 'Empat pola ini menyelesaikan sebagian besar soal wawancara dan logika aplikasi nyata.',
                en: 'These four patterns solve the vast majority of coding interview and app logic problems.',
              },
              mistake_diagnosis: {
                id: 'Ingat Stack untuk kurung seimbang dan Sliding Window untuk subarray berurutan.',
                en: 'Remember Stack for bracket matching and Sliding Window for contiguous subarrays.',
              },
            },
            {
              id: 'js_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi method array untuk mengambil dan menghapus elemen teratas Stack.',
                en: 'Complete the array method that removes and returns the top item of a Stack.',
              },
              codeBefore: 'const topBracket = stack.',
              codeAfter: '();',
              options: ['pop', 'shift', 'peek', 'pull'],
              correctAnswer: 'pop',
              conceptHint: {
                id: 'Pasangan push() pada Stack berjalan di ujung akhir array dalam O(1).',
                en: 'The O(1) counterpart to push() operates on the end of the array.',
              },
              explanation: {
                id: 'stack.pop() menghapus dan mengembalikan elemen terakhir dalam waktu konstan O(1).',
                en: 'stack.pop() removes and returns the last element in O(1) time.',
              },
              mistake_diagnosis: {
                id: 'shift() menghapus dari depan (O(n)); Stack memakai pop() dari belakang (O(1)).',
                en: 'shift() removes from the front (O(n)); a Stack pops from the back (O(1)).',
              },
            },
          ],
        },
        {
          id: 'js_u7_l3',
          title: { id: 'Optimasi Memori & JSON Aman', en: 'Memory Safety & Safe JSON' },
          subtitle: {
            id: 'Menjaga performa 60fps, validasi payload lokal, dan menghindari kebocoran timer.',
            en: 'Maintain 60fps performance, validate local payloads, and avoid timer leaks.',
          },
          xpReward: 40,
          gemReward: 18,
          questions: [
            {
              id: 'js_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan aman JSON.parse di dalam blok try.',
                en: 'Arrange safe JSON.parse inside a try statement.',
              },
              blocks: ['try {', 'const obj =', 'JSON.parse(raw);', '}'],
              correctOrder: ['try {', 'const obj =', 'JSON.parse(raw);', '}'],
              conceptHint: {
                id: 'JSON.parse bisa melempar SyntaxError jika teks rusak sehingga wajib dibungkus try.',
                en: 'JSON.parse throws SyntaxError on corrupt text, so wrap it inside try.',
              },
              explanation: {
                id: 'Membungkus JSON.parse mencegah crash saat membaca data localStorage atau file impor.',
                en: 'Guarding JSON.parse prevents crashes on corrupted localStorage or user backup files.',
              },
              mistake_diagnosis: {
                id: 'Susun: try { const obj = JSON.parse(raw); }.',
                en: 'Arrange: try { const obj = JSON.parse(raw); }.',
              },
            },
            {
              id: 'js_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi method untuk mengonversi objek state menjadi string JSON sebelum disimpan.',
                en: 'Fill in the JSON method that serializes an object into a string for storage.',
              },
              codeBefore: 'localStorage.setItem("progress", JSON.',
              codeAfter: '(state));',
              options: ['stringify', 'serialize', 'toText', 'parse'],
              correctAnswer: 'stringify',
              conceptHint: {
                id: 'Kebalikan dari JSON.parse adalah JSON.stringify.',
                en: 'The opposite of JSON.parse is JSON.stringify.',
              },
              explanation: {
                id: 'localStorage hanya menyimpan string, sehingga JSON.stringify(state) wajib digunakan.',
                en: 'localStorage stores strings only, so JSON.stringify(state) is required.',
              },
              mistake_diagnosis: {
                id: 'JSON.parse membaca string ke objek; JSON.stringify mengubah objek ke string.',
                en: 'JSON.parse reads text into objects; JSON.stringify writes objects to text.',
              },
            },
            {
              id: 'js_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyebabkan layout thrashing di dalam loop animasi.',
                en: 'Spot the line causing layout thrashing by reading layout inside a write loop.',
              },
              codeLines: [
                'cards.forEach((el, i) => {',
                '  el.style.transform = `translate3d(0, ${i * 4}px, 0)`;',
                '  const h = el.offsetHeight;',
                '});',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Membaca offsetHeight segera setelah mengubah style memaksa browser menghitung ulang layout.',
                en: 'Reading offsetHeight right after mutating styles forces synchronous reflow.',
              },
              explanation: {
                id: 'Pisahkan fase baca (measure) dan fase tulis (mutate) agar animasi tetap 60fps di ponsel.',
                en: 'Batch DOM reads separately from writes to preserve 60fps on mobile devices.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 membaca el.offsetHeight setelah mutasi style di tiap iterasi.',
                en: 'Line 3 triggers forced reflow by reading el.offsetHeight inside the write loop.',
              },
            },
            {
              id: 'js_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan praktik performa JS dengan dampaknya.',
                en: 'Match each JS performance practice with its impact.',
              },
              pairs: [
                { id: 'p1', left: 'Dynamic import()', right: { id: 'Memperkecil ukuran bundel awal', en: 'Shrinks initial startup bundle' } },
                { id: 'p2', left: 'Map cache', right: { id: 'Menghindari pemuatan ulang data berulang', en: 'Avoids redundant repeated loads' } },
                { id: 'p3', left: 'WeakMap', right: { id: 'Kunci objek otomatis dibersihkan GC', en: 'Object keys are garbage-collected automatically' } },
                { id: 'p4', left: 'AbortController', right: { id: 'Mencegah race condition request lama', en: 'Prevents stale network race conditions' } },
              ],
              conceptHint: {
                id: 'WeakMap tidak mencegah garbage collector menghapus objek yang sudah tak dipakai.',
                en: 'WeakMap holds weak references so unused objects can be garbage collected.',
              },
              explanation: {
                id: 'Disiplin memori dan caching membuat web app terasa secepat aplikasi native.',
                en: 'Disciplined caching and memory hygiene make web apps feel native-fast.',
              },
              mistake_diagnosis: {
                id: 'Ingat WeakMap untuk kunci objek yang aman bagi garbage collection.',
                en: 'Remember WeakMap holds garbage-collectible object keys.',
              },
            },
            {
              id: 'js_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih method Array statis untuk memverifikasi secara akurat bahwa sebuah nilai adalah Array.',
                en: 'Choose the static Array method that reliably checks whether a value is an Array.',
              },
              codeBefore: 'if (Array.',
              codeAfter: '(payload.completedLessonIds)) { /* valid */ }',
              options: ['isArray', 'isList', 'check', 'typeof'],
              correctAnswer: 'isArray',
              conceptHint: {
                id: 'typeof [] mengembalikan "object", sehingga JS menyediakan Array.isArray().',
                en: 'typeof [] returns "object", so JS provides Array.isArray().',
              },
              explanation: {
                id: 'Array.isArray() bekerja konsisten bahkan melintasi batas iframe.',
                en: 'Array.isArray() works reliably even across iframe realms.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Array.isArray(x), bukan isList atau typeof.',
                en: 'Use Array.isArray(x), not isList or typeof.',
              },
            },
          ],
        },
        {
          id: 'js_u7_l4',
          title: { id: 'Ujian Final: Master JavaScript', en: 'Final Boss: JavaScript Mastery' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 7 unit JavaScript untuk hadiah +100 XP & +40 Permata.',
            en: 'Ultimate challenge across all 7 JavaScript units for +100 XP & +40 Gems.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'js_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi async yang mengambil data lalu memakai fallback [] jika error.',
                en: 'Arrange an async catch fallback returning [] safely.',
              },
              blocks: ['const items =', 'await fetchItems()', '.catch(() =>', '[]);'],
              correctOrder: ['const items =', 'await fetchItems()', '.catch(() =>', '[]);'],
              conceptHint: {
                id: 'Rangkai .catch(() => []) langsung pada promise yang di-await.',
                en: 'Chain .catch(() => []) directly onto the awaited promise.',
              },
              explanation: {
                id: 'Menambahkan .catch fallback menjaga alur tetap berjalan rapi tanpa unhandled rejection.',
                en: 'Chaining a .catch fallback prevents unhandled rejections and keeps flow clean.',
              },
              mistake_diagnosis: {
                id: 'Susun const items = await fetchItems().catch(() => []);.',
                en: 'Arrange const items = await fetchItems().catch(() => []);.',
              },
            },
            {
              id: 'js_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi debounce agar selalu membatalkan timer lama sebelum menjadwalkan baru.',
                en: 'Complete debounce to cancel the prior timer before scheduling a fresh one.',
              },
              codeBefore: 'function debounce(fn, ms) {\n  let t;\n  return (...args) => {\n    ',
              codeAfter: '(t);\n    t = setTimeout(() => fn(...args), ms);\n  };\n}',
              options: ['clearTimeout', 'clearInterval', 'cancelFrame', 'delete'],
              correctAnswer: 'clearTimeout',
              conceptHint: {
                id: 'Timer dibuat dengan setTimeout, maka dibatalkan dengan pasangannya.',
                en: 'The timer is created with setTimeout, so cancel it with its exact pair.',
              },
              explanation: {
                id: 'clearTimeout(t) memastikan fn hanya dipanggil sekali setelah jeda ms tanpa input baru.',
                en: 'clearTimeout(t) ensures fn fires once after ms milliseconds of quiet.',
              },
              mistake_diagnosis: {
                id: 'Pasangan setTimeout adalah clearTimeout, bukan clearInterval.',
                en: 'Pair setTimeout with clearTimeout, not clearInterval.',
              },
            },
            {
              id: 'js_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa menyalin array sebelum memanggil .reverse() (memutasi props).',
                en: 'Spot the line that mutates the input array in place via .reverse().',
              },
              codeLines: [
                'function recentFirst(list) {',
                '  const safe = list.slice();',
                '  const mutated = list.reverse();',
                '  return safe;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Array.prototype.reverse() mengubah array aslinya secara langsung.',
                en: 'Array.prototype.reverse() reverses the array in place.',
              },
              explanation: {
                id: 'Gunakan list.toReversed() atau [...list].reverse() agar array pemanggil tidak ikut berubah.',
                en: 'Use list.toReversed() or [...list].reverse() to keep the caller array intact.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil list.reverse() langsung pada parameter list tanpa menyalinnya dulu.',
                en: 'Line 3 mutates parameter list directly with .reverse().',
              },
            },
            {
              id: 'js_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan fitur ES6+ penting dengan perilakunya.',
                en: 'Match each essential ES6+ feature with its exact behavior.',
              },
              pairs: [
                { id: 'p1', left: 'a ?? b', right: { id: 'Fallback hanya jika a null atau undefined', en: 'Falls back only if a is nullish' } },
                { id: 'p2', left: 'Promise.allSettled', right: { id: 'Menunggu semua promise tanpa fail-fast', en: 'Waits for all promises without fail-fast' } },
                { id: 'p3', left: 'structuredClone(x)', right: { id: 'Salinan dalam untuk objek bersarang', en: 'Deep clone for nested objects' } },
                { id: 'p4', left: 'toSorted()', right: { id: 'Mengurutkan tanpa memutasi array asal', en: 'Sorts without mutating original array' } },
              ],
              conceptHint: {
                id: 'Perhatikan jaminan imutabilitas dan keamanan nullish pada JS modern.',
                en: 'Focus on immutability and nullish safety in modern JS.',
              },
              explanation: {
                id: 'Menguasai fitur ES modern menghindarkan bug klasik dan mempercepat pengembangan.',
                en: 'Mastering modern ES features eliminates classic bugs and speeds up development.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan ?? dengan nullish fallback dan toSorted() dengan pengurutan non-mutasi.',
                en: 'Pair ?? with nullish fallback and toSorted() with non-mutating sort.',
              },
            },
            {
              id: 'js_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi method array untuk meratakan array bersarang satu tingkat ([1, [2, 3]] -> [1, 2, 3]).',
                en: 'Fill in the array method that flattens nested arrays by one level.',
              },
              codeBefore: 'const flatList = nested.',
              codeAfter: '();',
              options: ['flat', 'flatten', 'merge', 'unwrap'],
              correctAnswer: 'flat',
              conceptHint: {
                id: 'Nama method ES2019 ini hanya empat huruf.',
                en: 'This ES2019 method name is only four letters long.',
              },
              explanation: {
                id: 'nested.flat() meratakan satu level secara default, atau gunakan flatMap() untuk map + flat.',
                en: 'nested.flat() flattens one level by default, or combine with map via flatMap().',
              },
              mistake_diagnosis: {
                id: 'Nama resminya di JS adalah .flat(), bukan .flatten().',
                en: 'The standard JS method is .flat(), not .flatten().',
              },
            },
            {
              id: 'js_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris untuk mengonversi array pasangan [kunci, nilai] kembali menjadi objek.',
                en: 'Arrange converting [key, value] entries back into a plain object.',
              },
              blocks: ['const obj =', 'Object.', 'fromEntries(', 'entries);'],
              correctOrder: ['const obj =', 'Object.', 'fromEntries(', 'entries);'],
              conceptHint: {
                id: 'Kebalikan dari Object.entries() adalah Object.fromEntries().',
                en: 'The inverse of Object.entries() is Object.fromEntries().',
              },
              explanation: {
                id: 'Object.fromEntries() sangat berguna setelah menyaring properti objek dengan filter().',
                en: 'Object.fromEntries() pairs cleanly with Object.entries().filter() to rebuild objects.',
              },
              mistake_diagnosis: {
                id: 'Susun: const obj = Object.fromEntries(entries);.',
                en: 'Arrange: const obj = Object.fromEntries(entries);.',
              },
            },
          ],
        },
      ],
    },
  ],
};

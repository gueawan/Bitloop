import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { javascriptExpansion } from './expansions/javascriptExpansion';
import { javascriptAdvanced } from './expansions/javascriptAdvanced';
import { javascriptMastery } from './expansions/javascriptMastery';
import { javascriptCapstone } from './expansions/javascriptCapstone';

const baseJavascriptCourse: Course = {
  id: 'javascript_basics',
  languageKey: 'javascript',
  title: { id: 'JavaScript', en: 'JavaScript' },
  subtitle: {
    id: 'Variabel modern const/let, logika ES6, arrow function, dan manipulasi array.',
    en: 'Modern const/let variables, ES6 control flow, arrow functions, and array methods.',
  },
  units: [
    {
      id: 'js_u1',
      title: { id: 'Dasar Sintaks & Variabel', en: 'Basics & Variables' },
      description: {
        id: 'Pelajari console.log, perbedaan const dan let, template literal, serta tipe data JS.',
        en: 'Learn console.log, const vs let, template literals, and core JavaScript types.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 1: Dasar ES6',
          en: 'JavaScript Unit 1 Cheat Sheet: ES6 Basics',
        },
        rules: [
          {
            title: { id: 'Deklarasi const & let', en: 'const & let Declarations' },
            description: {
              id: 'Gunakan const untuk referensi tetap dan let jika nilainya akan diubah ulang.',
              en: 'Use const for fixed bindings and let when a variable must be reassigned.',
            },
            syntax: 'const app = "Bitloop";\nlet score = 0;\nscore = 10;',
          },
          {
            title: { id: 'Template Literal', en: 'Template Literals' },
            description: {
              id: 'Gunakan tanda backtick (`) dan ${} untuk menyisipkan nilai ke dalam string.',
              en: 'Use backticks (`) with ${} to interpolate expressions inside strings.',
            },
            syntax: 'console.log(`XP: ${score}`);',
          },
          {
            title: { id: 'Tipe Data & typeof', en: 'Types & typeof' },
            description: {
              id: 'Operator typeof mengembalikan nama tipe data dalam bentuk string.',
              en: 'The typeof operator returns a string naming the operand type.',
            },
            syntax: 'typeof 42 // "number"',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode: 'const user = "Tama";\nlet xp = 25;\nxp += 15;\nconsole.log(`${user} memiliki ${xp} XP`);',
      },
      lessons: [
        {
          id: 'js_u1_l1',
          title: { id: 'console.log, const & let', en: 'console.log, const & let' },
          subtitle: {
            id: 'Mencetak output ke konsol dan memilih deklarasi variabel modern.',
            en: 'Print to the console and pick modern variable declarations.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'js_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun blok untuk mencetak "Halo JS" ke konsol.',
                en: 'Arrange the blocks to log "Halo JS" to the console.',
              },
              blocks: ['("Halo JS");', 'console', '.log'],
              correctOrder: ['console', '.log', '("Halo JS");'],
              conceptHint: {
                id: 'Metode log dipanggil pada objek bawaan console.',
                en: 'The log method is invoked on the built-in console object.',
              },
              explanation: {
                id: 'console.log() adalah fungsi standar JavaScript untuk mencetak output ke konsol debug.',
                en: 'console.log() is the standard JavaScript method for printing debug output.',
              },
            },
            {
              id: 'js_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih kata kunci deklarasi untuk nilai pi yang tidak pernah berubah.',
                en: 'Choose the declaration keyword for pi, which never changes.',
              },
              codeBefore: '',
              codeAfter: ' pi = 3.14159;',
              options: ['const', 'let', 'val', 'final'],
              correctAnswer: 'const',
              conceptHint: {
                id: 'JavaScript modern memakai singkatan constant lima huruf.',
                en: 'Modern JavaScript uses a five-letter constant keyword.',
              },
              explanation: {
                id: 'const mencegah variabel di-assign ulang secara tidak sengaja dan menjadi pilihan utama di ES6.',
                en: 'const prevents accidental reassignment and is the preferred default in modern ES6.',
              },
            },
            {
              id: 'js_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan TypeError saat dijalankan.',
                en: 'Tap the line that throws a TypeError at runtime.',
              },
              codeLines: [
                'const maxHearts = 5;',
                'let hearts = 5;',
                'maxHearts = 6;',
                'console.log(hearts);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel yang dideklarasikan dengan const tidak dapat diisi ulang nilainya.',
                en: 'Variables declared with const cannot be reassigned.',
              },
              explanation: {
                id: 'Baris 3 mencoba mengubah nilai maxHearts yang dideklarasikan memakai const.',
                en: 'Line 3 tries to reassign maxHearts, which was declared with const.',
              },
            },
            {
              id: 'js_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kata kunci atau nilai JavaScript dengan fungsinya.',
                en: 'Match each JavaScript keyword or literal to its purpose.',
              },
              pairs: [
                { id: 'm1', left: 'const', right: { id: 'Referensi variabel tetap', en: 'Non-reassignable binding' } },
                { id: 'm2', left: 'let', right: { id: 'Variabel blok yang bisa diubah', en: 'Block-scoped mutable variable' } },
                { id: 'm3', left: 'null', right: { id: 'Nilai kosong yang disengaja', en: 'Intentional empty value' } },
                { id: 'm4', left: 'undefined', right: { id: 'Variabel belum diberi nilai', en: 'Declared with no assigned value' } },
              ],
              conceptHint: {
                id: 'null diisi secara eksplisit oleh developer, sedangkan undefined muncul otomatis jika belum diisi.',
                en: 'null is set explicitly by code, whereas undefined is the default uninitialized value.',
              },
              explanation: {
                id: 'const mengunci referensi, let mengizinkan ubah nilai, null adalah kosong sengaja, dan undefined berarti belum diinisialisasi.',
                en: 'const locks bindings, let allows reassignment, null is intentional emptiness, and undefined means uninitialized.',
              },
            },
            {
              id: 'js_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi agar variabel streak bisa dinaikkan nanti.',
                en: 'Complete the declaration so streak can be incremented later.',
              },
              codeBefore: '',
              codeAfter: ' streak = 1;\nstreak = streak + 1;',
              options: ['let', 'const', 'static', 'int'],
              correctAnswer: 'let',
              conceptHint: {
                id: 'Gunakan kata kunci tiga huruf yang mengizinkan reassignment di ES6.',
                en: 'Use the three-letter ES6 keyword that permits reassignment.',
              },
              explanation: {
                id: 'let menciptakan variabel berlingkup blok yang nilainya dapat diperbarui kapan saja.',
                en: 'let creates a block-scoped variable whose value can be updated later.',
              },
            },
          ],
        },
        {
          id: 'js_u1_l2',
          title: { id: 'Template Literal & Operator', en: 'Template Literals & Operators' },
          subtitle: {
            id: 'Interpolasi string `${}`, perbandingan ketat ===, dan aritmetika.',
            en: 'String interpolation `${}`, strict equality ===, and arithmetic.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'js_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun template literal untuk membuat pesan "Level 3".',
                en: 'Arrange a template literal to build the message "Level 3".',
              },
              blocks: ['${level}', '`Level ', 'const msg =', '`;'],
              correctOrder: ['const msg =', '`Level ', '${level}', '`;'],
              conceptHint: {
                id: 'Template literal diapit oleh tanda backtick (`) dan menyisipkan variabel dengan ${}.',
                en: 'Template literals use backticks (`) and inject expressions via ${}.',
              },
              explanation: {
                id: 'Backtick memungkinkan interpolasi variabel langsung menggunakan sintaks ${level}.',
                en: 'Backticks enable direct variable interpolation via the ${level} syntax.',
              },
            },
            {
              id: 'js_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator kesamaan ketat yang memeriksa nilai sekaligus tipe data.',
                en: 'Choose the strict equality operator that checks both value and type.',
              },
              codeBefore: 'const isSame = 5 ',
              codeAfter: ' "5"; // false',
              options: ['===', '==', '=', '!='],
              correctAnswer: '===',
              conceptHint: {
                id: 'Dua sama dengan (==) melakukan konversi tipe otomatis sehingga 5 == "5" bernilai true.',
                en: 'Double equals (==) coerces types so 5 == "5" evaluates to true.',
              },
              explanation: {
                id: 'Operator === membandingkan nilai dan tipe tanpa konversi otomatis sehingga mencegah bug tersembunyi.',
                en: '=== compares both value and type without implicit coercion, preventing subtle bugs.',
              },
            },
            {
              id: 'js_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang gagal menyisipkan variabel karena salah memakai tanda kutip.',
                en: 'Find the line that fails to interpolate the variable because of the wrong quotes.',
              },
              codeLines: [
                'const xp = 40;',
                'const ok = `Total: ${xp}`;',
                'const broken = "Total: ${xp}";',
                'console.log(ok);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Sintaks ${xp} hanya aktif di dalam backtick (`), bukan kutip ganda.',
                en: 'The ${xp} syntax only interpolates inside backticks (`), not double quotes.',
              },
              explanation: {
                id: 'Baris 3 memakai tanda kutip ganda sehingga "${xp}" dicetak mentah sebagai teks biasa.',
                en: 'Line 3 uses double quotes, printing "${xp}" literally instead of the variable value.',
              },
            },
            {
              id: 'js_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi JavaScript dengan hasil evaluasinya.',
                en: 'Match each JavaScript expression to its evaluated output.',
              },
              pairs: [
                { id: 'm1', left: 'typeof "hi"', right: { id: '"string"', en: '"string"' } },
                { id: 'm2', left: 'typeof true', right: { id: '"boolean"', en: '"boolean"' } },
                { id: 'm3', left: 'Number("12")', right: { id: 'Angka 12', en: 'Number 12' } },
                { id: 'm4', left: '10 % 4', right: { id: 'Sisa bagi 2', en: 'Remainder 2' } },
              ],
              conceptHint: {
                id: 'typeof selalu mengembalikan nama tipe huruf kecil dalam tanda kutip.',
                en: 'typeof always returns a lowercase type name string.',
              },
              explanation: {
                id: 'typeof memeriksa tipe runtime, Number() memparsing angka, dan % menghitung sisa pembagian.',
                en: 'typeof inspects runtime types, Number() parses numbers, and % computes remainders.',
              },
            },
            {
              id: 'js_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan operator shorthand untuk menambahkan 10 ke variabel score.',
                en: 'Use the shorthand operator to add 10 to score.',
              },
              codeBefore: 'let score = 20;\nscore ',
              codeAfter: ' 10;',
              options: ['+=', '=+', '++', '+'],
              correctAnswer: '+=',
              conceptHint: {
                id: 'Operator gabungan ini menggabungkan + lalu =.',
                en: 'This compound operator combines + followed by =.',
              },
              explanation: {
                id: 'score += 10 adalah bentuk ringkas dari score = score + 10.',
                en: 'score += 10 is shorthand for score = score + 10.',
              },
            },
          ],
        },
        {
          id: 'js_u1_l3',
          title: { id: 'Ujian Unit 1: Dasar JavaScript', en: 'Unit 1 Checkpoint: JS Basics' },
          subtitle: {
            id: 'Uji fondasi ES6 kamu untuk membuka Unit 2.',
            en: 'Pass the ES6 basics checkpoint to unlock Unit 2.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi konstanta appName bernilai "Bitloop".',
                en: 'Arrange the blocks to declare constant appName set to "Bitloop".',
              },
              blocks: ['=', 'const', '"Bitloop";', 'appName'],
              correctOrder: ['const', 'appName', '=', '"Bitloop";'],
              conceptHint: {
                id: 'Urutannya: kata kunci, nama variabel, tanda sama dengan, lalu nilai.',
                en: 'Order: keyword, variable name, equals sign, then value.',
              },
              explanation: {
                id: 'const appName = "Bitloop"; menyimpan teks tetap yang tidak dapat di-assign ulang.',
                en: 'const appName = "Bitloop"; stores an immutable binding to the string.',
              },
            },
            {
              id: 'js_u1_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang berpotensi salah karena menggunakan == longgar.',
                en: 'Find the line that uses loose == comparison instead of strict ===.',
              },
              codeLines: [
                'const input = "0";',
                'const expected = 0;',
                'const match = input == expected;',
                'console.log(match);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Bandingkan jumlah tanda sama dengan pada baris pengecekan match.',
                en: 'Check the number of equals signs on the match comparison line.',
              },
              explanation: {
                id: 'Baris 3 memakai == sehingga "0" == 0 dianggap true. Gunakan === agar tipe data juga diperiksa.',
                en: 'Line 3 uses == so "0" == 0 becomes true. Use === to enforce matching types.',
              },
            },
            {
              id: 'js_u1_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan operator nullish coalescing untuk memberi nilai cadangan "Tamu".',
                en: 'Use the nullish coalescing operator to provide fallback "Guest".',
              },
              codeBefore: 'const label = username ',
              codeAfter: ' "Guest";',
              options: ['??', '&&', '?:', '::'],
              correctAnswer: '??',
              conceptHint: {
                id: 'Operator ES2020 ini memakai dua tanda tanya.',
                en: 'This ES2020 operator uses two question marks.',
              },
              explanation: {
                id: 'Operator ?? hanya menggunakan nilai kanan jika sisi kiri bernilai null atau undefined.',
                en: 'The ?? operator falls back to the right side only when the left is null or undefined.',
              },
            },
            {
              id: 'js_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti atau operator JS dengan hasilnya.',
                en: 'Match each JavaScript property or operator with its result.',
              },
              pairs: [
                { id: 'm1', left: '"code".length', right: { id: 'Menghasilkan angka 4', en: 'Returns 4' } },
                { id: 'm2', left: '5 !== "5"', right: { id: 'true (ketidaksamaan ketat)', en: 'true (strict inequality)' } },
                { id: 'm3', left: '// catatan', right: { id: 'Komentar satu baris', en: 'Single-line comment' } },
                { id: 'm4', left: 'Boolean(0)', right: { id: 'false (nilai falsy)', en: 'false (falsy value)' } },
              ],
              conceptHint: {
                id: 'String di JS memiliki properti .length, dan angka 0 termasuk falsy.',
                en: 'JS strings have a .length property, and 0 is falsy.',
              },
              explanation: {
                id: '.length membaca panjang string, !== membandingkan ketidaksamaan ketat, // komentar, dan 0 bersifat falsy.',
                en: '.length gives string length, !== checks strict inequality, // comments, and 0 is falsy.',
              },
            },
            {
              id: 'js_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pemanggilan metode string untuk mengubah "bitloop" menjadi huruf kapital.',
                en: 'Complete the string method to turn "bitloop" into uppercase.',
              },
              codeBefore: 'const upper = "bitloop".',
              codeAfter: '();',
              options: ['toUpperCase', 'upper', 'toUpper', 'capitalize'],
              correctAnswer: 'toUpperCase',
              conceptHint: {
                id: 'Metode JavaScript menggunakan penamaan camelCase tiga kata.',
                en: 'The JavaScript method uses a three-word camelCase name.',
              },
              explanation: {
                id: 'toUpperCase() mengembalikan string baru dengan semua huruf menjadi kapital.',
                en: 'toUpperCase() returns a new string with every character converted to uppercase.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u2',
      title: { id: 'Logika, Percabangan & Perulangan', en: 'Control Flow & Loops' },
      description: {
        id: 'Kuasai if/else, operator ternary, switch, for, dan for...of di JavaScript.',
        en: 'Master if/else, ternary expressions, switch, for, and for...of loops in JavaScript.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 2: Logika & Loop',
          en: 'JavaScript Unit 2 Cheat Sheet: Logic & Loops',
        },
        rules: [
          {
            title: { id: 'Percabangan & Operator Logika', en: 'Branches & Logical Operators' },
            description: {
              id: 'Kondisi if diapit tanda kurung (), dan operator logika memakai &&, ||, !.',
              en: 'Wrap if conditions in (), and use &&, ||, ! for logical operations.',
            },
            syntax: 'if (xp >= 50 && hearts > 0) {\n  console.log("Lulus");\n}',
          },
          {
            title: { id: 'Operator Ternary', en: 'Ternary Operator' },
            description: {
              id: 'Pilih satu dari dua nilai dalam satu baris dengan kondisi ? ya : tidak.',
              en: 'Pick one of two values inline with condition ? yes : no.',
            },
            syntax: 'const status = score >= 70 ? "Pass" : "Retry";',
          },
          {
            title: { id: 'Loop for...of', en: 'for...of Loops' },
            description: {
              id: 'Iterasi langsung setiap nilai elemen array dengan for (const item of arr).',
              en: 'Iterate directly over each array element with for (const item of arr).',
            },
            syntax: 'for (const lang of ["JS", "TS"]) {\n  console.log(lang);\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Loop & Kondisi JS', en: 'JS Loop & Condition Example' },
        exampleCode: 'const scores = [40, 85, 92];\nfor (const s of scores) {\n  if (s >= 80) console.log("Tinggi:", s);\n}',
      },
      lessons: [
        {
          id: 'js_u2_l1',
          title: { id: 'if/else & Operator Ternary', en: 'if/else & Ternary' },
          subtitle: {
            id: 'Logika &&, ||, ! dan ekspresi kondisi singkat satu baris.',
            en: 'Logical &&, ||, ! operators and inline conditional expressions.',
          },
          xpReward: 30,
          gemReward: 12,
          questions: [
            {
              id: 'js_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun operator ternary untuk memilih "Lulus" jika score >= 70, atau "Ulang".',
                en: 'Arrange a ternary expression returning "Lulus" if score >= 70, else "Ulang".',
              },
              blocks: [': "Ulang";', 'score >= 70', '? "Lulus"', 'const res ='],
              correctOrder: ['const res =', 'score >= 70', '? "Lulus"', ': "Ulang";'],
              conceptHint: {
                id: 'Format ternary adalah kondisi ? nilaiBenar : nilaiSalah.',
                en: 'Ternary format is condition ? truthyValue : falsyValue.',
              },
              explanation: {
                id: 'Operator ternary mengevaluasi kondisi sebelum ?, lalu memilih nilai kiri atau kanan titik dua.',
                en: 'The ternary operator evaluates the condition before ? and picks the matching branch.',
              },
            },
            {
              id: 'js_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator logika DAN agar kedua syarat harus terpenuhi.',
                en: 'Fill in the logical AND operator so both conditions must hold.',
              },
              codeBefore: 'if (isOnline ',
              codeAfter: ' hasToken) {\n  syncData();\n}',
              options: ['&&', '||', 'and', '&'],
              correctAnswer: '&&',
              conceptHint: {
                id: 'JavaScript menggunakan dua tanda ampersand untuk logika DAN.',
                en: 'JavaScript uses double ampersands for logical AND.',
              },
              explanation: {
                id: '&& menghasilkan true hanya apabila sisi kiri dan sisi kanan sama-sama bernilai truthy.',
                en: '&& evaluates to true only when both operands are truthy.',
              },
            },
            {
              id: 'js_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa tanda kurung wajib pada kondisi if JavaScript.',
                en: 'Tap the line missing required parentheses around the JS if condition.',
              },
              codeLines: [
                'const level = 4;',
                'if level > 2 {',
                '  console.log("Terbuka");',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Berbeda dengan Python, kondisi if di JavaScript wajib berada di dalam ().',
                en: 'Unlike Python, JavaScript requires () parentheses around if conditions.',
              },
              explanation: {
                id: 'Baris 2 seharusnya ditulis if (level > 2) { sesuai aturan sintaks JavaScript.',
                en: 'Line 2 must be written as if (level > 2) { in JavaScript.',
              },
            },
            {
              id: 'js_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator atau kata kunci kontrol alur JS dengan maknanya.',
                en: 'Match each JS control flow operator or keyword to its meaning.',
              },
              pairs: [
                { id: 'm1', left: '||', right: { id: 'Logika ATAU', en: 'Logical OR' } },
                { id: 'm2', left: '!', right: { id: 'Negasi boolean', en: 'Boolean negation' } },
                { id: 'm3', left: 'switch', right: { id: 'Memilih di antara banyak case', en: 'Matches one of many cases' } },
                { id: 'm4', left: 'default:', right: { id: 'Cabang cadangan di switch', en: 'Fallback branch in switch' } },
              ],
              conceptHint: {
                id: 'default: di dalam switch berjalan jika tidak ada case yang cocok.',
                en: 'default: inside switch runs when no case matches.',
              },
              explanation: {
                id: '|| adalah ATAU, ! adalah negasi, switch mencocokkan nilai ke case, dan default menjadi cadangan.',
                en: '|| is OR, ! negates, switch checks cases, and default handles unmatched values.',
              },
            },
            {
              id: 'js_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan kata kunci agar eksekusi switch tidak jatuh ke case berikutnya.',
                en: 'Add the keyword to prevent switch execution from falling into the next case.',
              },
              codeBefore: 'case "py":\n  console.log("Python");\n  ',
              codeAfter: ';',
              options: ['break', 'stop', 'end', 'exit'],
              correctAnswer: 'break',
              conceptHint: {
                id: 'Tanpa kata kunci ini, switch akan terus menjalankan case di bawahnya.',
                en: 'Without this keyword, switch falls through to the next case.',
              },
              explanation: {
                id: 'break menghentikan eksekusi blok switch setelah case yang cocok selesai dijalankan.',
                en: 'break exits the switch block once the matching case finishes.',
              },
            },
          ],
        },
        {
          id: 'js_u2_l2',
          title: { id: 'Perulangan for, while & for...of', en: 'for, while & for...of Loops' },
          subtitle: {
            id: 'Iterasi indeks klasik dan pembacaan nilai array dengan for...of.',
            en: 'Classic indexed iteration and reading array values with for...of.',
          },
          xpReward: 30,
          gemReward: 12,
          questions: [
            {
              id: 'js_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun loop for...of untuk membaca setiap item dari array tasks.',
                en: 'Arrange a for...of loop to read each item from array tasks.',
              },
              blocks: ['of tasks)', 'for', '(const item', '{'],
              correctOrder: ['for', '(const item', 'of tasks)', '{'],
              conceptHint: {
                id: 'for...of memakai kata kunci of di antara variabel elemen dan nama array.',
                en: 'for...of places the keyword of between the element variable and the array.',
              },
              explanation: {
                id: 'for (const item of tasks) mengunjungi nilai tiap elemen array secara langsung tanpa indeks.',
                en: 'for (const item of tasks) directly visits each value in an iterable.',
              },
            },
            {
              id: 'js_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi bagian kenaikan indeks pada perulangan for klasik.',
                en: 'Complete the increment step of a classic for loop.',
              },
              codeBefore: 'for (let i = 0; i < 5; ',
              codeAfter: ') {\n  console.log(i);\n}',
              options: ['i++', 'i--', 'i == 5', 'const i'],
              correctAnswer: 'i++',
              conceptHint: {
                id: 'Indeks mulai dari 0 menuju batas < 5 sehingga harus bertambah setiap putaran.',
                en: 'The counter starts at 0 heading toward < 5, so it must increase each turn.',
              },
              explanation: {
                id: 'i++ menaikkan nilai i sebesar 1 setelah setiap iterasi selesai.',
                en: 'i++ increments i by 1 after every loop iteration.',
              },
            },
            {
              id: 'js_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang gagal karena variabel penghitung loop dideklarasikan const.',
                en: 'Tap the line that fails because the loop counter is declared with const.',
              },
              codeLines: [
                'let total = 0;',
                'for (const i = 0; i < 3; i++) {',
                '  total += i;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'i++ mengubah nilai i, sehingga i tidak boleh memakai const.',
                en: 'i++ mutates i, so i cannot be declared with const.',
              },
              explanation: {
                id: 'Baris 2 memakai const i = 0 yang memicu TypeError saat i++ dijalankan. Gunakan let i = 0.',
                en: 'Line 2 uses const i = 0, throwing TypeError on i++. Use let i = 0 instead.',
              },
            },
            {
              id: 'js_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jenis loop JavaScript dengan keunggulannya.',
                en: 'Match each JavaScript loop form to its best use case.',
              },
              pairs: [
                { id: 'm1', left: 'for...of', right: { id: 'Iterasi nilai elemen array', en: 'Iterates array element values' } },
                { id: 'm2', left: 'for...in', right: { id: 'Iterasi kunci properti objek', en: 'Iterates object property keys' } },
                { id: 'm3', left: 'do...while', right: { id: 'Selalu berjalan minimal 1 kali', en: 'Always runs at least once' } },
                { id: 'm4', left: 'continue', right: { id: 'Lanjut ke putaran berikutnya', en: 'Skips to next iteration' } },
              ],
              conceptHint: {
                id: 'do...while memeriksa kondisi di bagian akhir blok.',
                en: 'do...while checks its condition at the end of the body.',
              },
              explanation: {
                id: 'for...of untuk nilai array, for...in untuk kunci objek, do...while minimal 1 kali, dan continue melewati iterasi.',
                en: 'for...of reads values, for...in reads keys, do...while executes at least once, and continue skips a turn.',
              },
            },
            {
              id: 'js_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kondisi while agar berjalan selama retries belum habis (> 0).',
                en: 'Complete the while loop to run while retries remain (> 0).',
              },
              codeBefore: 'while (retries ',
              codeAfter: ' 0) {\n  retries--;\n}',
              options: ['>', '<', '===', '<='],
              correctAnswer: '>',
              conceptHint: {
                id: 'Loop berhenti begitu retries menyentuh angka 0.',
                en: 'The loop should stop as soon as retries reaches 0.',
              },
              explanation: {
                id: 'retries > 0 memastikan loop berhenti tepat saat retries bernilai 0.',
                en: 'retries > 0 ensures the loop stops cleanly when retries hits 0.',
              },
            },
          ],
        },
        {
          id: 'js_u2_l3',
          title: { id: 'Ujian Unit 2: Kontrol Alur JS', en: 'Unit 2 Checkpoint: JS Control Flow' },
          subtitle: {
            id: 'Uji logika dan perulangan JS untuk membuka Unit 3.',
            en: 'Pass the JS control flow checkpoint to unlock Unit 3.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kondisi if untuk mengecek x tidak sama ketat dengan 0.',
                en: 'Arrange an if header checking that x is strictly not equal to 0.',
              },
              blocks: ['!== 0)', 'if', '(x', '{'],
              correctOrder: ['if', '(x', '!== 0)', '{'],
              conceptHint: {
                id: 'Operator ketidaksamaan ketat di JavaScript adalah !==.',
                en: 'Strict inequality in JavaScript uses !==.',
              },
              explanation: {
                id: 'if (x !== 0) { memastikan nilai dan tipe x benar-benar bukan angka 0.',
                en: 'if (x !== 0) { checks that x is not strictly equal to the number 0.',
              },
            },
            {
              id: 'js_u2_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris dengan operator logika yang salah di JavaScript.',
                en: 'Find the line using an invalid logical operator in JavaScript.',
              },
              codeLines: [
                'const ready = true;',
                'const saved = true;',
                'if (ready and saved) {',
                '  console.log("Mulai");',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'JavaScript memakai simbol && bukan kata and.',
                en: 'JavaScript uses && rather than the word and.',
              },
              explanation: {
                id: 'Baris 3 memakai kata and dari Python; JavaScript mewajibkan &&.',
                en: 'Line 3 uses Python keyword and; JavaScript requires &&.',
              },
            },
            {
              id: 'js_u2_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi loop untuk mengunjungi setiap angka di array nums.',
                en: 'Complete the loop to visit each number in nums.',
              },
              codeBefore: 'for (const n ',
              codeAfter: ' nums) {\n  sum += n;\n}',
              options: ['of', 'in', 'from', 'as'],
              correctAnswer: 'of',
              conceptHint: {
                id: 'Gunakan of untuk membaca nilai elemen array, bukan indeks string-nya.',
                en: 'Use of to read array element values rather than string keys.',
              },
              explanation: {
                id: 'for (const n of nums) mengambil setiap angka di dalam array nums secara langsung.',
                en: 'for (const n of nums) directly iterates each numeric element in nums.',
              },
            },
            {
              id: 'js_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi kontrol alur JS dengan hasilnya.',
                en: 'Match each JS expression to its outcome.',
              },
              pairs: [
                { id: 'm1', left: '!true', right: { id: 'false', en: 'false' } },
                { id: 'm2', left: '10 > 5 ? "A" : "B"', right: { id: '"A"', en: '"A"' } },
                { id: 'm3', left: 'false || "OK"', right: { id: '"OK"', en: '"OK"' } },
                { id: 'm4', left: 'true && 99', right: { id: '99', en: '99' } },
              ],
              conceptHint: {
                id: 'Operator || mengembalikan operand kanan saat sisi kiri falsy.',
                en: '|| returns the right operand when the left is falsy.',
              },
              explanation: {
                id: 'JS melakukan short-circuit pada || dan && serta memilih cabang benar pada ternary.',
                en: 'JS short-circuits || and && and evaluates the matching ternary branch.',
              },
            },
            {
              id: 'js_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pernyataan untuk keluar dari loop saat item === "stop".',
                en: 'Complete the statement to exit the loop when item === "stop".',
              },
              codeBefore: 'if (item === "stop") ',
              codeAfter: ';',
              options: ['break', 'continue', 'return 0', 'halt'],
              correctAnswer: 'break',
              conceptHint: {
                id: 'Gunakan kata kunci pemutus loop standar.',
                en: 'Use the standard loop termination keyword.',
              },
              explanation: {
                id: 'break langsung menghentikan eksekusi loop terdekat.',
                en: 'break immediately terminates the enclosing loop.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u3',
      title: { id: 'Fungsi, Struktur Data & Studi Kasus', en: 'Functions & Data Structures' },
      description: {
        id: 'Tulis arrow function, destructuring objek, serta metode array map dan filter.',
        en: 'Write arrow functions, object destructuring, and array map/filter transformations.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 3: Fungsi & Array',
          en: 'JavaScript Unit 3 Cheat Sheet: Functions & Arrays',
        },
        rules: [
          {
            title: { id: 'Arrow Function', en: 'Arrow Functions' },
            description: {
              id: 'Sintaks ringkas memakai =>; jika satu ekspresi, return bersifat implisit.',
              en: 'Concise syntax using =>; single expressions return implicitly.',
            },
            syntax: 'const double = (n) => n * 2;',
          },
          {
            title: { id: 'Metode Array map & filter', en: 'Array map & filter' },
            description: {
              id: 'map mengubah tiap item menjadi array baru; filter menyaring item yang memenuhi syarat.',
              en: 'map transforms each item into a new array; filter keeps matching items.',
            },
            syntax: 'const big = nums.filter((n) => n > 10);',
          },
          {
            title: { id: 'Object Destructuring', en: 'Object Destructuring' },
            description: {
              id: 'Ambil properti objek langsung ke variabel dengan kurung kurawal {}.',
              en: 'Extract object properties directly into variables with {}.',
            },
            syntax: 'const { name, xp } = user;',
          },
        ],
        exampleTitle: { id: 'Contoh Transformasi Array', en: 'Array Pipeline Example' },
        exampleCode: 'const scores = [60, 85, 95];\nconst bonus = scores.filter((s) => s >= 80).map((s) => s + 5);',
      },
      lessons: [
        {
          id: 'js_u3_l1',
          title: { id: 'Fungsi & Arrow Function', en: 'Functions & Arrow Functions' },
          subtitle: {
            id: 'Deklarasi function, arrow =>, dan parameter default.',
            en: 'Function declarations, => arrows, and default parameters.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'js_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun arrow function bernama add yang menjumlahkan a dan b.',
                en: 'Arrange an arrow function named add that sums a and b.',
              },
              blocks: ['=>', '(a, b)', 'a + b;', 'const add ='],
              correctOrder: ['const add =', '(a, b)', '=>', 'a + b;'],
              conceptHint: {
                id: 'Tanda panah => berada di antara daftar parameter dan ekspresi hasil.',
                en: 'The => arrow sits between the parameter list and the returned expression.',
              },
              explanation: {
                id: 'const add = (a, b) => a + b; mengembalikan hasil penjumlahan secara implisit.',
                en: 'const add = (a, b) => a + b; implicitly returns the sum without braces.',
              },
            },
            {
              id: 'js_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi simbol panah untuk membuat arrow function.',
                en: 'Complete the arrow token to define an arrow function.',
              },
              codeBefore: 'const greet = (name) ',
              codeAfter: ' `Halo ${name}`;',
              options: ['=>', '->', ':', '=='],
              correctAnswer: '=>',
              conceptHint: {
                id: 'JavaScript menggunakan tanda sama dengan diikuti lebih dari.',
                en: 'JavaScript uses an equals sign followed by a greater-than sign.',
              },
              explanation: {
                id: 'Simbol => adalah penanda resmi arrow function di JavaScript ES6.',
                en: '=> is the ES6 arrow function token in JavaScript.',
              },
            },
            {
              id: 'js_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa kata kunci return saat memakai kurung kurawal {}.',
                en: 'Find the line missing an explicit return inside curly braces {}.',
              },
              codeLines: [
                'const square = (n) => {',
                '  n * n;',
                '};',
                'console.log(square(4));',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Jika arrow function memakai {}, nilai balik tidak lagi otomatis.',
                en: 'When an arrow function uses a {} block body, return is no longer implicit.',
              },
              explanation: {
                id: 'Baris 2 hanya menghitung n * n tanpa mengembalikannya sehingga square(4) menghasilkan undefined. Tulis return n * n;.',
                en: 'Line 2 computes n * n without returning it, so square(4) returns undefined. Add return.',
              },
            },
            {
              id: 'js_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan sintaks fungsi JavaScript dengan perannya.',
                en: 'Match each JavaScript function syntax with its behavior.',
              },
              pairs: [
                { id: 'm1', left: '(x = 1) => x', right: { id: 'Parameter default bernilai 1', en: 'Default parameter value of 1' } },
                { id: 'm2', left: '...args', right: { id: 'Rest parameter mengumpulkan argumen', en: 'Rest parameter collects arguments' } },
                { id: 'm3', left: 'return', right: { id: 'Mengirim hasil fungsi', en: 'Returns a value from function' } },
                { id: 'm4', left: '() => {}', right: { id: 'Arrow function tanpa parameter', en: 'Zero-parameter arrow function' } },
              ],
              conceptHint: {
                id: 'Tiga titik (...args) mengumpulkan sisa argumen ke dalam sebuah array.',
                en: 'Three dots (...args) gather remaining arguments into an array.',
              },
              explanation: {
                id: 'x = 1 memberi default, ...args mengumpulkan argumen, return mengirim nilai, dan () => {} tanpa parameter.',
                en: 'x = 1 sets a default, ...args collects arguments, return sends values, and () => {} takes no params.',
              },
            },
            {
              id: 'js_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Beri nilai default 10 untuk parameter bonus.',
                en: 'Assign a default value of 10 to the bonus parameter.',
              },
              codeBefore: 'function calc(xp, bonus ',
              codeAfter: ' 10) {\n  return xp + bonus;\n}',
              options: ['=', ':', '??', '=='],
              correctAnswer: '=',
              conceptHint: {
                id: 'Parameter default menggunakan tanda sama dengan tunggal.',
                en: 'Default parameters use a single equals sign.',
              },
              explanation: {
                id: 'bonus = 10 otomatis dipakai jika pemanggil tidak mengirim argumen kedua.',
                en: 'bonus = 10 is automatically used whenever the caller omits the second argument.',
              },
            },
          ],
        },
        {
          id: 'js_u3_l2',
          title: { id: 'Array map, filter & Objek', en: 'Array map, filter & Objects' },
          subtitle: {
            id: 'Mengolah data array secara imutabel dan membongkar properti objek.',
            en: 'Transform arrays immutably and destructure object properties.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'js_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun destructuring untuk mengambil properti name dan xp dari objek user.',
                en: 'Arrange object destructuring to extract name and xp from user.',
              },
              blocks: ['= user;', 'const', '{ name, xp }'],
              correctOrder: ['const', '{ name, xp }', '= user;'],
              conceptHint: {
                id: 'Destructuring objek memakai kurung kurawal di sisi kiri tanda sama dengan.',
                en: 'Object destructuring places curly braces on the left of the equals sign.',
              },
              explanation: {
                id: 'const { name, xp } = user; membuat dua variabel lokal sesuai nama properti objek.',
                en: 'const { name, xp } = user; extracts matching properties into local constants.',
              },
            },
            {
              id: 'js_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan metode array untuk menyaring angka yang lebih besar dari 50.',
                en: 'Use the array method to keep only numbers greater than 50.',
              },
              codeBefore: 'const high = scores.',
              codeAfter: '((n) => n > 50);',
              options: ['filter', 'map', 'push', 'join'],
              correctAnswer: 'filter',
              conceptHint: {
                id: 'map selalu mempertahankan jumlah elemen, sedangkan kita ingin menyaring sebagian.',
                en: 'map keeps every element, while we want to select a subset matching a predicate.',
              },
              explanation: {
                id: 'filter() mengembalikan array baru berisi elemen yang membuat fungsi callback bernilai true.',
                en: 'filter() returns a new array containing only items where the callback returns true.',
              },
            },
            {
              id: 'js_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa tanda koma di antara properti objek.',
                en: 'Find the line missing a comma between object properties.',
              },
              codeLines: [
                'const course = {',
                '  id: "js"',
                '  lessons: 9,',
                '};',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Setiap pasangan properti objek harus dipisahkan koma.',
                en: 'Each object property entry must be separated by a comma.',
              },
              explanation: {
                id: 'Baris 2 kekurangan tanda koma setelah id: "js" sebelum properti lessons.',
                en: 'Line 2 is missing a trailing comma after id: "js" before lessons.',
              },
            },
            {
              id: 'js_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode array JavaScript dengan fungsinya.',
                en: 'Match each JavaScript array method to its function.',
              },
              pairs: [
                { id: 'm1', left: '.map()', right: { id: 'Mengubah tiap item jadi array baru', en: 'Transforms each item into a new array' } },
                { id: 'm2', left: '.find()', right: { id: 'Mengambil item pertama yang cocok', en: 'Returns the first matching item' } },
                { id: 'm3', left: '.includes()', right: { id: 'Mengecek keberadaan nilai (boolean)', en: 'Checks whether a value exists' } },
                { id: 'm4', left: '[...arr, 9]', right: { id: 'Menyalin array lalu menambah 9', en: 'Spreads array copy and adds 9' } },
              ],
              conceptHint: {
                id: 'Operator spread ... menyalin elemen tanpa mengubah array asli.',
                en: 'The spread operator ... copies elements without mutating the original array.',
              },
              explanation: {
                id: 'map mentransformasi, find mengambil satu item, includes mengembalikan boolean, dan spread menyalin array.',
                en: 'map transforms, find returns the first match, includes checks membership, and spread copies arrays.',
              },
            },
            {
              id: 'js_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ubah setiap angka di array prices menjadi dua kali lipat.',
                en: 'Transform every number in prices into double its value.',
              },
              codeBefore: 'const doubled = prices.',
              codeAfter: '((p) => p * 2);',
              options: ['map', 'filter', 'some', 'slice'],
              correctAnswer: 'map',
              conceptHint: {
                id: 'Metode ini memetakan 1-ke-1 setiap elemen menjadi nilai baru.',
                en: 'This method maps every element 1-to-1 into a new transformed value.',
              },
              explanation: {
                id: 'map() menjalankan fungsi pada setiap elemen dan mengembalikan array hasil transformasi.',
                en: 'map() applies a callback to each element and returns a new transformed array.',
              },
            },
          ],
        },
        {
          id: 'js_u3_l3',
          title: { id: 'Ujian Unit 3: Studi Kasus JS', en: 'Unit 3 Checkpoint: JS Applied' },
          subtitle: {
            id: 'Selesaikan ujian akhir JavaScript untuk menguasai ES6 modern.',
            en: 'Complete the final JavaScript checkpoint to master modern ES6.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun objek baru dengan menyalin user dan memperbarui xp menjadi 100.',
                en: 'Arrange a new object spreading user and updating xp to 100.',
              },
              blocks: ['xp: 100 };', '{ ...user,', 'const next ='],
              correctOrder: ['const next =', '{ ...user,', 'xp: 100 };'],
              conceptHint: {
                id: 'Letakkan ...user sebelum xp: 100 agar nilai xp baru menimpa yang lama.',
                en: 'Place ...user before xp: 100 so the new xp overrides the previous value.',
              },
              explanation: {
                id: '{ ...user, xp: 100 } membuat salinan objek imutabel dengan nilai xp terbaru.',
                en: '{ ...user, xp: 100 } creates an immutable copy with the updated xp property.',
              },
            },
            {
              id: 'js_u3_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan error saat mengakses properti dari nilai null.',
                en: 'Tap the line that throws when reading a property from null without optional chaining.',
              },
              codeLines: [
                'const user = null;',
                'const safe = user?.name;',
                'const unsafe = user.name;',
                'console.log(safe);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Bandingkan baris yang memakai ?. dengan baris yang memakai titik biasa.',
                en: 'Compare the line using ?. against the line using a plain dot.',
              },
              explanation: {
                id: 'Baris 3 mengakses user.name pada null sehingga memicu TypeError; gunakan optional chaining user?.name.',
                en: 'Line 3 reads user.name on null, throwing TypeError; use optional chaining user?.name.',
              },
            },
            {
              id: 'js_u3_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Ubah objek JavaScript menjadi teks JSON untuk disimpan ke penyimpanan lokal.',
                en: 'Convert a JavaScript object into a JSON string for local storage.',
              },
              codeBefore: 'const text = JSON.',
              codeAfter: '(progress);',
              options: ['stringify', 'parse', 'encode', 'toText'],
              correctAnswer: 'stringify',
              conceptHint: {
                id: 'JSON.parse mengubah teks jadi objek; lawannya mengubah objek jadi string.',
                en: 'JSON.parse turns text into an object; its counterpart turns an object into a string.',
              },
              explanation: {
                id: 'JSON.stringify() menserialisasi objek JavaScript menjadi string JSON yang valid.',
                en: 'JSON.stringify() serializes a JavaScript object into a valid JSON string.',
              },
            },
            {
              id: 'js_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas ES6 dengan fungsinya.',
                en: 'Match each ES6 utility with its purpose.',
              },
              pairs: [
                { id: 'm1', left: 'JSON.parse()', right: { id: 'Membaca string JSON jadi objek', en: 'Parses JSON string into an object' } },
                { id: 'm2', left: 'Object.keys()', right: { id: 'Mengambil array nama properti', en: 'Returns array of property names' } },
                { id: 'm3', left: '.reduce()', right: { id: 'Menggabungkan array jadi satu nilai', en: 'Reduces array to a single value' } },
                { id: 'm4', left: 'user?.name', right: { id: 'Akses properti aman (optional)', en: 'Safe optional property access' } },
              ],
              conceptHint: {
                id: 'reduce() sering dipakai untuk menghitung total penjumlahan array.',
                en: 'reduce() is commonly used to accumulate a single total from an array.',
              },
              explanation: {
                id: 'JSON.parse memparsing JSON, Object.keys mengambil kunci, reduce mengakumulasi nilai, dan ?. mencegah crash null.',
                en: 'JSON.parse decodes JSON, Object.keys lists keys, reduce accumulates, and ?. guards null access.',
              },
            },
            {
              id: 'js_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi ekspresi untuk mengecek apakah semua nilai di array lulus (>= 70).',
                en: 'Complete the expression to check whether every score passes (>= 70).',
              },
              codeBefore: 'const allPassed = scores.',
              codeAfter: '((s) => s >= 70);',
              options: ['every', 'some', 'all', 'each'],
              correctAnswer: 'every',
              conceptHint: {
                id: 'some cukup satu cocok, sedangkan metode lima huruf ini menuntut semua elemen cocok.',
                en: 'some needs one match, whereas this five-letter method requires all elements to match.',
              },
              explanation: {
                id: 'every() mengembalikan true hanya jika seluruh elemen array memenuhi syarat callback.',
                en: 'every() returns true only when every item in the array satisfies the callback.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u4',
      title: { id: 'Destructuring, Spread & Koleksi Modern', en: 'Destructuring, Spread & Modern Collections' },
      description: {
        id: 'Kuasai destructuring array/objek, rest/spread, Set & Map, serta teknik pengolahan array imutabel.',
        en: 'Master array/object destructuring, rest/spread, Set & Map, and immutable array pipelines.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 4: Spread, Set & Map',
          en: 'JavaScript Unit 4 Cheat Sheet: Spread, Set & Map',
        },
        rules: [
          {
            title: { id: 'Array Destructuring & Rest', en: 'Array Destructuring & Rest' },
            description: {
              id: 'Pisahkan elemen pertama dan sisanya dalam satu baris dengan pola [first, ...rest].',
              en: 'Split the head element and remaining items cleanly with [first, ...rest].',
            },
            syntax: 'const [head, ...tail] = [10, 20, 30];',
          },
          {
            title: { id: 'Set & Map ES6', en: 'ES6 Set & Map' },
            description: {
              id: 'new Set(arr) menyaring duplikat otomatis; new Map() menyimpan pasangan kunci fleksibel dengan .set() dan .get().',
              en: 'new Set(arr) removes duplicates automatically; new Map() stores flexible key-value entries via .set() and .get().',
            },
            syntax: 'const unique = [...new Set([1, 1, 2])];',
          },
          {
            title: { id: 'Optional Chaining & Nullish', en: 'Optional Chaining & Nullish Coalescing' },
            description: {
              id: 'Gabungkan ?. dengan ?? untuk membaca properti bersarang dengan nilai cadangan aman.',
              en: 'Combine ?. with ?? to read nested properties with safe fallback defaults.',
            },
            syntax: 'const city = user?.address?.city ?? "Jakarta";',
          },
        ],
        exampleTitle: { id: 'Contoh Koleksi Imutabel', en: 'Immutable Collection Example' },
        exampleCode: 'const tags = ["js", "sql", "js"];\nconst clean = [...new Set(tags)];\nconsole.log(clean);',
      },
      lessons: [
        {
          id: 'js_u4_l1',
          title: { id: 'Destructuring & Rest/Spread', en: 'Destructuring & Rest/Spread' },
          subtitle: {
            id: 'Membongkar array, menukar nilai variabel, dan menggabungkan objek secara imutabel.',
            en: 'Unpack arrays, rename properties, and merge objects immutably.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'js_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun destructuring array untuk mengambil elemen pertama ke first dan sisanya ke rest.',
                en: 'Arrange array destructuring capturing the first item in first and the rest in rest.',
              },
              blocks: ['= scores;', 'const', '[first, ...rest]'],
              correctOrder: ['const', '[first, ...rest]', '= scores;'],
              conceptHint: {
                id: 'Pola rest (...rest) selalu diletakkan paling akhir di dalam tanda kurung siku [].',
                en: 'The rest element (...rest) must always appear last inside [].',
              },
              explanation: {
                id: 'const [first, ...rest] = scores; memisahkan item indeks 0 dari array sisa secara imutabel.',
                en: 'const [first, ...rest] = scores; separates index 0 from the remaining array immutably.',
              },
              mistake_diagnosis: {
                id: 'Urutan deklarasi wajib: const, lalu pola [first, ...rest], lalu = scores;.',
                en: 'The required order is const, followed by [first, ...rest], then = scores;.',
              },
            },
            {
              id: 'js_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gabungkan array a dan b menjadi array baru tanpa mengubah keduanya.',
                en: 'Merge arrays a and b into a new array without mutating either.',
              },
              codeBefore: 'const merged = [',
              codeAfter: 'a, ...b];',
              options: ['...', '*', '&', '++'],
              correctAnswer: '...',
              conceptHint: {
                id: 'Operator tiga titik membentangkan seluruh elemen array ke dalam array baru.',
                en: 'The three-dot spread syntax expands array elements into the new literal.',
              },
              explanation: {
                id: '[...a, ...b] membuat array gabungan baru yang tidak memutasi a maupun b.',
                en: '[...a, ...b] builds a fresh combined array without mutating a or b.',
              },
              mistake_diagnosis: {
                id: 'JavaScript memakai tepat tiga titik (...) untuk spread elemen array.',
                en: 'JavaScript requires three dots (...) to spread array elements.',
              },
            },
            {
              id: 'js_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menempatkan rest element bukan di posisi terakhir (SyntaxError).',
                en: 'Tap the line placing a rest element before the final position (SyntaxError).',
              },
              codeLines: [
                'const nums = [1, 2, 3, 4];',
                'const [...head, last] = nums;',
                'const [first, ...tail] = nums;',
                'console.log(first, tail);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Operator rest harus selalu menjadi elemen terakhir dalam pola destructuring.',
                en: 'A rest pattern must always be the final element in destructuring.',
              },
              explanation: {
                id: 'Baris 2 meletakkan ...head sebelum last, yang dilarang spesifikasi JS dan memicu SyntaxError.',
                en: 'Line 2 puts ...head before last, which JavaScript forbids with a SyntaxError.',
              },
              mistake_diagnosis: {
                id: 'Rest element (...nama) hanya boleh berada di posisi paling akhir pola destructuring array.',
                en: 'A rest element (...name) is only valid as the last element in an array destructuring pattern.',
              },
            },
            {
              id: 'js_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan sintaks ES6 modern dengan maknanya.',
                en: 'Match each modern ES6 syntax with its meaning.',
              },
              pairs: [
                { id: 'm1', left: 'const { id: userId } = u', right: { id: 'Destructuring sambil mengganti nama variabel', en: 'Destructuring with variable rename' } },
                { id: 'm2', left: 'const { xp = 0 } = u', right: { id: 'Nilai default jika properti undefined', en: 'Default value when property is undefined' } },
                { id: 'm3', left: '[a, b] = [b, a]', right: { id: 'Menukar nilai dua variabel', en: 'Swaps two variable values' } },
                { id: 'm4', left: '{ ...base, active: true }', right: { id: 'Salin objek lalu timpa satu field', en: 'Shallow-copies object and overrides field' } },
              ],
              conceptHint: {
                id: 'Tanda titik dua dalam destructuring objek mengganti nama variabel, sedangkan = memberi nilai default.',
                en: 'A colon inside object destructuring renames the local variable; = sets a fallback default.',
              },
              explanation: {
                id: 'Rename, default value, swap, dan spread objek membuat manipulasi state jauh lebih ringkas.',
                en: 'Renaming, defaults, swapping, and object spread make immutable state updates concise.',
              },
              mistake_diagnosis: {
                id: 'Ingat perbedaan: { id: userId } mengganti nama variabel lokal, sedangkan { xp = 0 } menetapkan nilai cadangan.',
                en: 'Remember the difference: { id: userId } renames the variable, while { xp = 0 } sets a default.',
              },
            },
            {
              id: 'js_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi destructuring agar properti theme memiliki nilai default "sakura".',
                en: 'Complete destructuring so theme defaults to "sakura" when omitted.',
              },
              codeBefore: 'const { theme ',
              codeAfter: ' "sakura" } = settings;',
              options: ['=', ':', '??', '||'],
              correctAnswer: '=',
              conceptHint: {
                id: 'Nilai default dalam destructuring memakai tanda sama dengan.',
                en: 'Destructuring default values use the equals sign.',
              },
              explanation: {
                id: 'const { theme = "sakura" } = settings; memakai "sakura" bila settings.theme bernilai undefined.',
                en: 'const { theme = "sakura" } = settings; falls back to "sakura" if settings.theme is undefined.',
              },
              mistake_diagnosis: {
                id: 'Tanda titik dua (:) di destructuring dipakai untuk rename, bukan default; nilai default selalu memakai =.',
                en: 'A colon (:) renames the binding in destructuring; default values always use =.',
              },
            },
          ],
        },
        {
          id: 'js_u4_l2',
          title: { id: 'Set, Map & Metode Array Lanjutan', en: 'Set, Map & Advanced Array Methods' },
          subtitle: {
            id: 'Menyaring duplikat dengan Set, menyimpan kamus dengan Map, serta reduce dan flatMap.',
            en: 'Deduplicate with Set, store entries in Map, and aggregate with reduce.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'js_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi untuk menghapus duplikat dari array items memakai Set.',
                en: 'Arrange an expression that deduplicates items using Set.',
              },
              blocks: ['new Set(items)', '[...', ']'],
              correctOrder: ['[...', 'new Set(items)', ']'],
              conceptHint: {
                id: 'Bungkus new Set(items) dengan spread di dalam array literal [... ...].',
                en: 'Spread new Set(items) inside an array literal [... ...].',
              },
              explanation: {
                id: '[...new Set(items)] mengubah array menjadi Set unik lalu membentangkannya kembali menjadi array.',
                en: '[...new Set(items)] deduplicates via Set and spreads unique elements back into an array.',
              },
              mistake_diagnosis: {
                id: 'Letakkan [... di awal, new Set(items) di tengah, dan ] di akhir agar hasilnya berupa array.',
                en: 'Place [... first, new Set(items) in the middle, and ] at the end to return an array.',
              },
            },
            {
              id: 'js_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Hitung jumlah total seluruh angka di array xp memakai reduce dengan nilai awal 0.',
                en: 'Total all numbers in xp using reduce starting from 0.',
              },
              codeBefore: 'const total = xp.',
              codeAfter: '((acc, n) => acc + n, 0);',
              options: ['reduce', 'map', 'filter', 'forEach'],
              correctAnswer: 'reduce',
              conceptHint: {
                id: 'Metode ini menggabungkan semua elemen array menjadi satu nilai akumulator.',
                en: 'This method folds every array element into a single accumulated value.',
              },
              explanation: {
                id: 'reduce((acc, n) => acc + n, 0) memulai akumulator dari 0 dan menjumlahkan setiap elemen.',
                en: 'reduce((acc, n) => acc + n, 0) starts acc at 0 and sums each item.',
              },
              mistake_diagnosis: {
                id: 'map dan filter selalu mengembalikan array; hanya reduce yang melipat array menjadi satu nilai total.',
                en: 'map and filter always return arrays; reduce folds an array into a single total.',
              },
            },
            {
              id: 'js_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru membaca ukuran Map memakai .length (hasilnya undefined).',
                en: 'Tap the line wrongly reading a Map size with .length instead of .size.',
              },
              codeLines: [
                'const cache = new Map();',
                'cache.set("py", 15);',
                'const count = cache.length;',
                'console.log(count);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Array memakai .length, tetapi Map dan Set memakai properti lain berjumlah empat huruf.',
                en: 'Arrays use .length, while Map and Set use a different four-letter property.',
              },
              explanation: {
                id: 'Baris 3 seharusnya cache.size karena Map dan Set tidak memiliki properti .length.',
                en: 'Line 3 should be cache.size because Map and Set track entries with .size.',
              },
              mistake_diagnosis: {
                id: 'Objek Map dan Set di JavaScript menyimpan jumlah entri pada properti .size, bukan .length.',
                en: 'JavaScript Map and Set expose their entry count on .size, not .length.',
              },
            },
            {
              id: 'js_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode Set, Map, dan Array dengan kegunaannya.',
                en: 'Match each Set, Map, or Array method to its role.',
              },
              pairs: [
                { id: 'm1', left: 'set.has(x)', right: { id: 'Cek keberadaan elemen dalam O(1)', en: 'O(1) membership check' } },
                { id: 'm2', left: 'map.set(k, v)', right: { id: 'Simpan pasangan kunci dan nilai', en: 'Stores a key-value pair' } },
                { id: 'm3', left: 'arr.some(fn)', right: { id: 'True jika minimal satu item cocok', en: 'True if at least one item matches' } },
                { id: 'm4', left: 'arr.flat()', right: { id: 'Meratakan array bersarang satu tingkat', en: 'Flattens nested arrays one level' } },
              ],
              conceptHint: {
                id: 'Set.has() jauh lebih cepat daripada Array.includes() untuk koleksi besar.',
                en: 'Set.has() performs constant-time lookup, faster than scanning large arrays.',
              },
              explanation: {
                id: 'Memilih Set, Map, some, dan flat membuat algoritma JavaScript lebih cepat dan bersih.',
                en: 'Using Set, Map, some, and flat keeps JavaScript algorithms fast and readable.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan .has() dengan pengecekan cepat Set, .set() dengan Map, dan .flat() untuk meratakan array.',
                en: 'Match .has() to fast Set lookups, .set() to Map entries, and .flat() to flattening arrays.',
              },
            },
            {
              id: 'js_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Urutkan salinan angka dari kecil ke besar tanpa memutasi array asli memakai metode modern ES2023.',
                en: 'Return a sorted copy of numbers ascending without mutating the original using ES2023.',
              },
              codeBefore: 'const sorted = nums.',
              codeAfter: '((a, b) => a - b);',
              options: ['toSorted', 'sort', 'orderBy', 'arrange'],
              correctAnswer: 'toSorted',
              conceptHint: {
                id: 'sort() mengubah array asli di tempat; versi imutabelnya diawali kata to...',
                en: 'sort() mutates in place; its non-mutating twin starts with to...',
              },
              explanation: {
                id: 'toSorted((a, b) => a - b) mengembalikan array baru terurut tanpa mengubah nums asli.',
                en: 'toSorted((a, b) => a - b) returns a new sorted array while leaving nums untouched.',
              },
              mistake_diagnosis: {
                id: 'Array.prototype.sort() memutasi array sumber secara langsung; gunakan .toSorted() agar imutabel.',
                en: 'Array.prototype.sort() mutates the source array in place; use .toSorted() for an immutable copy.',
              },
            },
          ],
        },
        {
          id: 'js_u4_l3',
          title: { id: 'Ujian Unit 4: Koleksi Modern ES6', en: 'Unit 4 Checkpoint: Modern ES6 Collections' },
          subtitle: {
            id: 'Uji keterampilan destructuring, Set/Map, reduce, dan pengolahan data imutabel.',
            en: 'Test your skills with destructuring, Set/Map, reduce, and immutable data.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun akses aman untuk membaca nama bahasa dari objek course dengan fallback "Umum".',
                en: 'Arrange safe access to course.meta.lang with fallback "Umum".',
              },
              blocks: ['?? "Umum";', 'course?.meta?.lang', 'const lang ='],
              correctOrder: ['const lang =', 'course?.meta?.lang', '?? "Umum";'],
              conceptHint: {
                id: 'Optional chaining (?.) dibaca dulu sebelum operator nullish coalescing (??).',
                en: 'Optional chaining (?.) evaluates before the ?? fallback.',
              },
              explanation: {
                id: 'course?.meta?.lang ?? "Umum" aman terhadap null/undefined di setiap level.',
                en: 'course?.meta?.lang ?? "Umum" safely handles null or undefined at any depth.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah deklarasi const lang =, ekspresi optional chaining, lalu ?? "Umum"; di akhir.',
                en: 'Order is const lang =, then the optional chaining expression, ending with ?? "Umum";.',
              },
            },
            {
              id: 'js_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Ubah objek config menjadi array pasangan [kunci, nilai] untuk diiterasi.',
                en: 'Convert the config object into an array of [key, value] pairs.',
              },
              codeBefore: 'for (const [k, v] of Object.',
              codeAfter: '(config)) {\n  console.log(k, v);\n}',
              options: ['entries', 'keys', 'values', 'pairs'],
              correctAnswer: 'entries',
              conceptHint: {
                id: 'Object.keys() hanya mengambil kunci; metode ini mengambil pasangan [k, v].',
                en: 'Object.keys() returns keys only; this method returns [k, v] pairs.',
              },
              explanation: {
                id: 'Object.entries(config) mengembalikan array [kunci, nilai] yang mudah di-destructure.',
                en: 'Object.entries(config) returns [key, value] pairs ideal for destructuring in loops.',
              },
              mistake_diagnosis: {
                id: 'Object.entries() menghasilkan pasangan [k, v]; Object.keys() dan Object.values() hanya menghasilkan satu sisi.',
                en: 'Object.entries() yields [k, v] tuples; keys() and values() only return one side.',
              },
            },
            {
              id: 'js_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengurutkan angka sebagai string (10 muncul sebelum 2) karena tanpa komparator.',
                en: 'Tap the line sorting numbers lexicographically (10 before 2) due to a missing comparator.',
              },
              codeLines: [
                'const nums = [10, 2, 30];',
                'const wrong = [...nums].sort();',
                'const right = [...nums].sort((a, b) => a - b);',
                'console.log(right);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Tanpa fungsi pembanding (a, b) => a - b, .sort() membandingkan angka berdasarkan urutan alfabet teks.',
                en: 'Without a comparator (a, b) => a - b, .sort() sorts numbers alphabetically as strings.',
              },
              explanation: {
                id: 'Baris 2 menghasilkan [10, 2, 30] karena "10" lebih dulu daripada "2" secara alfabetis.',
                en: 'Line 2 produces [10, 2, 30] because string "10" precedes "2" alphabetically.',
              },
              mistake_diagnosis: {
                id: 'Selalu berikan komparator numerik (a, b) => a - b saat mengurutkan angka dengan .sort().',
                en: 'Always supply a numeric comparator (a, b) => a - b when sorting numbers.',
              },
            },
            {
              id: 'js_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas objek dan array JS dengan outputnya.',
                en: 'Match each JS object or array utility with its output.',
              },
              pairs: [
                { id: 'm1', left: 'Object.values(obj)', right: { id: 'Array seluruh nilai properti', en: 'Array of all property values' } },
                { id: 'm2', left: 'Array.from(set)', right: { id: 'Mengubah iterable menjadi array', en: 'Converts an iterable into an array' } },
                { id: 'm3', left: 'arr.at(-1)', right: { id: 'Mengambil elemen terakhir array', en: 'Reads the final array element' } },
                { id: 'm4', left: '0 ?? 50', right: { id: '0 (karena 0 bukan null/undefined)', en: '0 (0 is not null or undefined)' } },
              ],
              conceptHint: {
                id: 'Operator ?? hanya mengganti null dan undefined, sehingga angka 0 tetap dipertahankan.',
                en: '?? only replaces null and undefined, preserving 0 as a valid value.',
              },
              explanation: {
                id: 'arr.at(-1), Array.from, Object.values, dan ?? menghindari bug klasik di JavaScript modern.',
                en: 'arr.at(-1), Array.from, Object.values, and ?? eliminate classic JavaScript pitfalls.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa 0 ?? 50 menghasilkan 0 (berbeda dengan 0 || 50 yang menghasilkan 50).',
                en: 'Remember 0 ?? 50 evaluates to 0, unlike 0 || 50 which returns 50.',
              },
            },
            {
              id: 'js_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil elemen terakhir dari array steps menggunakan metode modern yang mendukung indeks negatif.',
                en: 'Read the last element of steps using the modern method accepting negative indices.',
              },
              codeBefore: 'const lastStep = steps.',
              codeAfter: '(-1);',
              options: ['at', 'get', 'slice', 'pop'],
              correctAnswer: 'at',
              conceptHint: {
                id: 'Metode dua huruf ini membaca elemen tanpa mengubah array seperti pop().',
                en: 'This two-letter method reads an index without mutating the array like pop().',
              },
              explanation: {
                id: 'steps.at(-1) membaca elemen terakhir secara bersih tanpa memodifikasi array.',
                en: 'steps.at(-1) reads the final item cleanly without mutating the array.',
              },
              mistake_diagnosis: {
                id: 'pop() menghapus elemen dari array asli, sedangkan .at(-1) hanya membaca elemen terakhir dengan aman.',
                en: 'pop() mutates the array by removing the item, while .at(-1) safely reads it.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u5',
      title: { id: 'Async/Await, Promise & Penanganan Error', en: 'Async/Await, Promises & Error Handling' },
      description: {
        id: 'Pahami Promise, tulis fungsi async/await yang bersih, jalankan tugas paralel, dan tangkap error dengan try/catch.',
        en: 'Understand Promises, write clean async/await flows, run parallel tasks, and handle errors with try/catch.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 5: Async/Await & Error',
          en: 'JavaScript Unit 5 Cheat Sheet: Async/Await & Errors',
        },
        rules: [
          {
            title: { id: 'Fungsi async & await', en: 'async & await Functions' },
            description: {
              id: 'await hanya dapat dipakai di dalam fungsi async (atau modul level atas) untuk menunggu Promise selesai.',
              en: 'await pauses inside an async function until the awaited Promise settles.',
            },
            syntax: 'async function loadCourse() {\n  const mod = await import("./python.ts");\n  return mod;\n}',
          },
          {
            title: { id: 'try / catch / finally', en: 'try / catch / finally' },
            description: {
              id: 'Tangkap penolakan Promise di blok try/catch dan akhiri status loading di blok finally.',
              en: 'Catch rejected Promises in try/catch and reset loading states inside finally.',
            },
            syntax: 'try {\n  await saveBackup();\n} catch (err) {\n  console.error(err);\n} finally {\n  setLoading(false);\n}',
          },
          {
            title: { id: 'Paralel dengan Promise.all', en: 'Parallel Work with Promise.all' },
            description: {
              id: 'Jalankan beberapa Promise independen secara bersamaan agar waktu tunggu jauh lebih singkat.',
              en: 'Run independent Promises concurrently with Promise.all to cut waiting time.',
            },
            syntax: 'const [a, b] = await Promise.all([loadA(), loadB()]);',
          },
        ],
        exampleTitle: { id: 'Contoh Async Aman', en: 'Safe Async Loader Example' },
        exampleCode: 'async function readJson(text) {\n  try {\n    return JSON.parse(text);\n  } catch {\n    return null;\n  }\n}',
      },
      lessons: [
        {
          id: 'js_u5_l1',
          title: { id: 'Promise & Dasar Async/Await', en: 'Promises & Async/Await Basics' },
          subtitle: {
            id: 'Mengubah alur asinkron menjadi kode linear yang mudah dibaca.',
            en: 'Turn asynchronous flows into clean, linear async/await code.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'js_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi async bernama loadData yang menunggu hasil getCourse().',
                en: 'Arrange an async function named loadData awaiting getCourse().',
              },
              blocks: ['loadData()', 'async', 'function', '{ return await getCourse(); }'],
              correctOrder: ['async', 'function', 'loadData()', '{ return await getCourse(); }'],
              conceptHint: {
                id: 'Kata kunci async diletakkan paling depan sebelum function.',
                en: 'The async modifier goes first right before function.',
              },
              explanation: {
                id: 'async function loadData() selalu mengembalikan Promise dan mengizinkan penggunaan await di dalamnya.',
                en: 'async function loadData() always returns a Promise and enables await inside its body.',
              },
              mistake_diagnosis: {
                id: 'Tulis async tepat sebelum kata kunci function, diikuti nama fungsi dan blok isinya.',
                en: 'Place async immediately before function, followed by the function name and body.',
              },
            },
            {
              id: 'js_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk menunggu Promise selesai di dalam fungsi async.',
                en: 'Complete the keyword that pauses for a Promise inside an async function.',
              },
              codeBefore: 'async function openLesson() {\n  const course = ',
              codeAfter: ' loadCourse("python");\n  return course;\n}',
              options: ['await', 'wait', 'yield', 'hold'],
              correctAnswer: 'await',
              conceptHint: {
                id: 'Kata kunci lima huruf pasangan resmi dari async.',
                en: 'The five-letter keyword that pairs with async.',
              },
              explanation: {
                id: 'await membuka nilai hasil Promise setelah Promise tersebut terpenuhi (fulfilled).',
                en: 'await unwraps the resolved value once the Promise fulfills.',
              },
              mistake_diagnosis: {
                id: 'JavaScript memakai await (bukan wait atau hold) untuk menunggu Promise.',
                en: 'JavaScript uses await (not wait or hold) to settle a Promise.',
              },
            },
            {
              id: 'js_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menggunakan await di dalam fungsi biasa tanpa penanda async.',
                en: 'Tap the line defining a non-async function that attempts to use await.',
              },
              codeLines: [
                'function fetchCourse(id) {',
                '  const data = await loadModule(id);',
                '  return data;',
                '}',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Perhatikan header fungsi di baris pertama: apakah sudah ditandai async?',
                en: 'Inspect the function header on line 1: is it marked async?',
              },
              explanation: {
                id: 'Baris 1 harus ditulis async function fetchCourse(id) agar await di baris 2 sah secara sintaks.',
                en: 'Line 1 must declare async function fetchCourse(id) so await on line 2 is valid.',
              },
              mistake_diagnosis: {
                id: 'Menggunakan await di dalam fungsi tanpa kata kunci async memicu SyntaxError saat kompilasi.',
                en: 'Using await inside a plain function without the async keyword throws a SyntaxError.',
              },
            },
            {
              id: 'js_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan status dan metode Promise dengan artinya.',
                en: 'Match each Promise state or method with its meaning.',
              },
              pairs: [
                { id: 'm1', left: 'pending', right: { id: 'Operasi asinkron masih berjalan', en: 'Async operation is still in progress' } },
                { id: 'm2', left: 'fulfilled', right: { id: 'Promise berhasil menghasilkan nilai', en: 'Promise resolved with a value' } },
                { id: 'm3', left: 'rejected', right: { id: 'Promise gagal dengan error', en: 'Promise failed with a reason' } },
                { id: 'm4', left: 'Promise.resolve(5)', right: { id: 'Membuat Promise yang langsung selesai', en: 'Creates an already-resolved Promise' } },
              ],
              conceptHint: {
                id: 'Setiap Promise dimulai dari pending lalu berakhir di fulfilled atau rejected.',
                en: 'Every Promise starts pending and transitions once to either fulfilled or rejected.',
              },
              explanation: {
                id: 'Memahami tiga status Promise membantu melacak alur pemuatan data dan error.',
                en: 'Knowing the three Promise states makes async debugging straightforward.',
              },
              mistake_diagnosis: {
                id: 'Pastikan membedakan pending (sedang berjalan), fulfilled (berhasil), dan rejected (gagal).',
                en: 'Keep distinct: pending (in flight), fulfilled (succeeded), and rejected (failed).',
              },
            },
            {
              id: 'js_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Jalankan dua pemuatan kursus secara paralel dan tunggu keduanya selesai.',
                en: 'Run two course loads in parallel and wait for both to finish.',
              },
              codeBefore: 'const [py, sql] = await Promise.',
              codeAfter: '([load("py"), load("sql")]);',
              options: ['all', 'each', 'both', 'sync'],
              correctAnswer: 'all',
              conceptHint: {
                id: 'Metode statis Promise tiga huruf untuk menjalankan array Promise secara bersamaan.',
                en: 'The three-letter static Promise helper running an array of Promises concurrently.',
              },
              explanation: {
                id: 'Promise.all([...]) menjalankan semua Promise serentak dan mengembalikan array hasilnya sesuai urutan.',
                en: 'Promise.all([...]) runs all Promises concurrently and returns results in matching order.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Promise.all([...]) untuk paralelisme; Promise tidak memiliki metode .both() atau .each().',
                en: 'Use Promise.all([...]) for parallel execution; Promise has no .both() or .each().',
              },
            },
          ],
        },
        {
          id: 'js_u5_l2',
          title: { id: 'Try/Catch & Custom Error', en: 'Try/Catch & Custom Errors' },
          subtitle: {
            id: 'Menangkap kesalahan runtime, melempar Error jelas, dan membersihkan state di finally.',
            en: 'Catch runtime failures, throw descriptive Errors, and clean up in finally.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'js_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pernyataan untuk melempar Error baru dengan pesan "Invalid JSON".',
                en: 'Arrange a statement throwing a new Error with message "Invalid JSON".',
              },
              blocks: ['new', 'Error("Invalid JSON");', 'throw'],
              correctOrder: ['throw', 'new', 'Error("Invalid JSON");'],
              conceptHint: {
                id: 'Mulai dengan kata kunci throw diikuti pembuatan objek new Error(...).',
                en: 'Start with throw followed by instantiating new Error(...).',
              },
              explanation: {
                id: 'throw new Error("Invalid JSON"); menyertakan pesan jelas dan stack trace lengkap.',
                en: 'throw new Error("Invalid JSON"); carries both a clear message and stack trace.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah throw new Error("Invalid JSON"); bukan melempar string mentah.',
                en: 'The proper syntax is throw new Error("Invalid JSON"); rather than throwing a bare string.',
              },
            },
            {
              id: 'js_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi blok untuk selalu mematikan indikator loading setelah async selesai.',
                en: 'Complete the block that always turns off loading after an async request.',
              },
              codeBefore: 'try {\n  await load();\n} catch (e) {\n  showError(e);\n} ',
              codeAfter: ' {\n  setLoading(false);\n}',
              options: ['finally', 'always', 'end', 'done'],
              correctAnswer: 'finally',
              conceptHint: {
                id: 'Blok ini tetap berjalan baik try sukses maupun catch menangkap error.',
                en: 'This block runs whether try succeeded or catch handled an error.',
              },
              explanation: {
                id: 'finally memastikan indikator loading tidak pernah macet meski terjadi kegagalan.',
                en: 'finally guarantees the loading state never gets stuck even on errors.',
              },
              mistake_diagnosis: {
                id: 'JavaScript menggunakan kata kunci finally untuk kode pembersihan setelah try/catch.',
                en: 'JavaScript uses finally for guaranteed cleanup after try/catch.',
              },
            },
            {
              id: 'js_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa menulis await sehingga penolakan Promise lolos dari try/catch.',
                en: 'Tap the line missing await, allowing a Promise rejection to escape try/catch.',
              },
              codeLines: [
                'async function syncData() {',
                '  try {',
                '    return fetchBackup();',
                '  } catch (err) {',
                '    return null;',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'return Promise tanpa await langsung keluar dari try sebelum Promise sempat ditolak.',
                en: 'Returning a Promise without await exits try before the Promise settles or rejects.',
              },
              explanation: {
                id: 'Baris 3 seharusnya return await fetchBackup(); agar jika fetchBackup() gagal, blok catch di baris 4 menangkapnya.',
                en: 'Line 3 needs return await fetchBackup(); so rejections are caught by line 4.',
              },
              mistake_diagnosis: {
                id: 'Di dalam blok try pada fungsi async, gunakan return await agar Promise yang gagal benar-benar tertangkap oleh catch.',
                en: 'Inside an async try block, use return await so a rejected Promise is actually caught by catch.',
              },
            },
            {
              id: 'js_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola penanganan error JavaScript dengan fungsinya.',
                en: 'Match each JavaScript error handling tool with its role.',
              },
              pairs: [
                { id: 'm1', left: 'err instanceof Error', right: { id: 'Cek apakah error adalah instance Error', en: 'Checks whether value is an Error instance' } },
                { id: 'm2', left: 'err.message', right: { id: 'Membaca pesan teks kesalahan', en: 'Reads the human-readable error message' } },
                { id: 'm3', left: 'Promise.allSettled()', right: { id: 'Tunggu semua tanpa batal saat satu gagal', en: 'Waits for all without failing fast' } },
                { id: 'm4', left: 'JSON.parse()', right: { id: 'Melempar SyntaxError jika JSON rusak', en: 'Throws SyntaxError on malformed JSON' } },
              ],
              conceptHint: {
                id: 'Promise.allSettled() melaporkan status setiap Promise walau sebagian gagal.',
                en: 'Promise.allSettled() reports every outcome even when some Promises reject.',
              },
              explanation: {
                id: 'Memeriksa instanceof Error dan memakai Promise.allSettled() menjaga aplikasi tangguh.',
                en: 'Checking instanceof Error and using Promise.allSettled() keeps apps resilient.',
              },
              mistake_diagnosis: {
                id: 'Perhatikan bahwa Promise.allSettled() tidak langsung berhenti ketika satu Promise gagal, berbeda dengan Promise.all().',
                en: 'Note that Promise.allSettled() waits for all Promises even if one rejects, unlike Promise.all().',
              },
            },
            {
              id: 'js_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Muat modul kursus secara malas (lazy-loading) saat dibutuhkan memakai ES module dinamis.',
                en: 'Lazy-load a course module on demand using dynamic ES module loading.',
              },
              codeBefore: 'const mod = await ',
              codeAfter: '("./courses/python.ts");',
              options: ['import', 'require', 'load', 'fetchModule'],
              correctAnswer: 'import',
              conceptHint: {
                id: 'Ekspresi standar ES2020 berbentuk pemanggilan fungsi yang mengembalikan Promise.',
                en: 'The standard ES2020 function-like expression returning a module Promise.',
              },
              explanation: {
                id: 'import("./courses/python.ts") memecah bundle dan hanya memuat kode kursus saat pengguna membukanya.',
                en: 'import("./courses/python.ts") code-splits the bundle and loads modules on demand.',
              },
              mistake_diagnosis: {
                id: 'Browser dan Vite modern memakai dynamic import("...") untuk lazy-loading, bukan require().',
                en: 'Modern browsers and Vite use dynamic import("...") for lazy loading, not require().',
              },
            },
          ],
        },
        {
          id: 'js_u5_l3',
          title: { id: 'Ujian Akhir JS: Async & Modul Modern', en: 'JS Final Checkpoint: Async & Modules' },
          subtitle: {
            id: 'Selesaikan ujian puncak Unit 5 untuk menuntaskan seluruh kursus JavaScript.',
            en: 'Complete the Unit 5 final checkpoint to finish the full JavaScript course.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemuatan dua modul sekaligus memakai Promise.all dan destructuring.',
                en: 'Arrange concurrent loading of two modules using Promise.all and destructuring.',
              },
              blocks: ['await Promise.all([loadA(), loadB()]);', 'const [a, b]', '='],
              correctOrder: ['const [a, b]', '=', 'await Promise.all([loadA(), loadB()]);'],
              conceptHint: {
                id: 'Destructuring array [a, b] menerima hasil array yang dikembalikan Promise.all.',
                en: 'Array destructuring [a, b] unpacks the array returned by Promise.all.',
              },
              explanation: {
                id: 'const [a, b] = await Promise.all([loadA(), loadB()]); menjalankan keduanya paralel.',
                en: 'const [a, b] = await Promise.all([loadA(), loadB()]); runs both tasks concurrently.',
              },
              mistake_diagnosis: {
                id: 'Tempatkan target destructuring const [a, b] di kiri = dan ekspresi await Promise.all(...) di kanan.',
                en: 'Place const [a, b] on the left of = and await Promise.all(...) on the right.',
              },
            },
            {
              id: 'js_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Ekspor fungsi helper agar bisa diimpor oleh berkas JavaScript lain dengan nama yang sama.',
                en: 'Export a helper function so other JavaScript files can import it by name.',
              },
              codeBefore: '',
              codeAfter: ' function formatXp(n) { return `${n} XP`; }',
              options: ['export', 'public', 'share', 'module'],
              correctAnswer: 'export',
              conceptHint: {
                id: 'Kata kunci standar ES Modules enam huruf untuk named export.',
                en: 'The standard six-letter ES Module keyword for a named export.',
              },
              explanation: {
                id: 'export function formatXp(n) membuat fungsi tersebut tersedia bagi modul lain lewat import { formatXp }.',
                en: 'export function formatXp(n) exposes the function for import { formatXp } elsewhere.',
              },
              mistake_diagnosis: {
                id: 'ES Modules menggunakan export sebelum function/const, bukan public atau share.',
                en: 'ES Modules use export before function or const, not public or share.',
              },
            },
            {
              id: 'js_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menjalankan dua tugas independen secara berurutan lambat padahal bisa paralel.',
                en: 'Tap the line that unnecessarily blocks a second independent Promise with sequential await.',
              },
              codeLines: [
                'async function loadPair() {',
                '  const first = await loadCourse("py");',
                '  const second = await loadCourse("sql");',
                '  return [first, second];',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Baris 3 menunggu loadCourse("py") selesai dulu sebelum mulai memuat "sql", padahal keduanya tidak saling bergantung.',
                en: 'Line 3 waits for "py" to finish before even starting "sql", even though they are independent.',
              },
              explanation: {
                id: 'Menulis dua await berurutan untuk tugas independen menggandakan latensi; gunakan Promise.all([loadCourse("py"), loadCourse("sql")]).',
                en: 'Sequential awaits double latency for independent tasks; start both together with Promise.all.',
              },
              mistake_diagnosis: {
                id: 'Ketika dua pemanggilan async tidak saling bergantung, jalankan keduanya sekaligus memakai Promise.all().',
                en: 'When two async calls do not depend on each other, run them concurrently with Promise.all().',
              },
            },
            {
              id: 'js_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep ES Modules & Async dengan kegunaannya.',
                en: 'Match each ES Module or Async concept with its purpose.',
              },
              pairs: [
                { id: 'm1', left: 'import { x } from "./a"', right: { id: 'Impor simbol bernama (named import)', en: 'Imports a named export' } },
                { id: 'm2', left: 'export default App', right: { id: 'Ekspor utama modul', en: 'Default module export' } },
                { id: 'm3', left: 'import("./chunk.js")', right: { id: 'Muat modul saat dibutuhkan (lazy)', en: 'Lazy-loads a module on demand' } },
                { id: 'm4', left: 'AbortController', right: { id: 'Membatalkan tugas async yang tak perlu', en: 'Cancels in-flight async operations' } },
              ],
              conceptHint: {
                id: 'Dynamic import("./chunk.js") mengembalikan Promise modul untuk code-splitting.',
                en: 'Dynamic import("./chunk.js") returns a module Promise for code splitting.',
              },
              explanation: {
                id: 'ES Modules, lazy loading, dan pembatalan async adalah fondasi aplikasi web berkinerja tinggi.',
                en: 'ES Modules, lazy loading, and cancellation are pillars of fast web apps.',
              },
              mistake_diagnosis: {
                id: 'Bedakan import statis (top-level) dengan import("...") dinamis yang memuat chunk secara malas.',
                en: 'Distinguish top-level static imports from dynamic import("...") for lazy chunk loading.',
              },
            },
            {
              id: 'js_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih metode Promise yang mengembalikan hasil semua Promise termasuk yang gagal tanpa langsung throw.',
                en: 'Choose the Promise helper returning all results including rejections without failing fast.',
              },
              codeBefore: 'const outcomes = await Promise.',
              codeAfter: '(tasks);',
              options: ['allSettled', 'all', 'race', 'any'],
              correctAnswer: 'allSettled',
              conceptHint: {
                id: 'Metode ini menunggu seluruh Promise berstatus fulfilled atau rejected.',
                en: 'This method waits until every Promise has settled as either fulfilled or rejected.',
              },
              explanation: {
                id: 'Promise.allSettled(tasks) selalu menyelesaikan array objek { status, value | reason }.',
                en: 'Promise.allSettled(tasks) always resolves with { status, value | reason } objects.',
              },
              mistake_diagnosis: {
                id: 'Promise.all() langsung gagal bila satu tugas ditolak; gunakan Promise.allSettled() untuk mengumpulkan seluruh hasil.',
                en: 'Promise.all() rejects as soon as one task fails; Promise.allSettled() collects every outcome.',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const javascriptCourse: Course = composeExpandedCourse(
  baseJavascriptCourse,
  javascriptExpansion,
  javascriptAdvanced,
  javascriptMastery,
  javascriptCapstone
);

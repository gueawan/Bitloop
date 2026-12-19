import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { cppExpansion } from './expansions/cppExpansion';
import { cppAdvanced } from './expansions/cppAdvanced';
import { cppMastery } from './expansions/cppMastery';
import { cppCapstone } from './expansions/cppCapstone';

const baseCppCourse: Course = {
  id: 'cpp_basics',
  languageKey: 'cpp',
  title: { id: 'C++', en: 'C++' },
  subtitle: {
    id: 'Dasar iostream, tipe statis, kontrol alur, fungsi, vektor, dan referensi memori.',
    en: 'iostream basics, static types, control flow, functions, vectors, and references.',
  },
  units: [
    {
      id: 'cpp_u1',
      title: { id: 'Dasar Sintaks & Variabel', en: 'Basics & Variables' },
      description: {
        id: 'Kuasai header #include <iostream>, std::cout, deklarasi tipe statis, dan konstanta.',
        en: 'Master #include <iostream>, std::cout, static type declarations, and constants.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 1: Dasar & Output',
          en: 'C++ Unit 1 Cheat Sheet: Basics & Output',
        },
        rules: [
          {
            title: { id: 'Output std::cout', en: 'std::cout Output' },
            description: {
              id: 'Sertakan <iostream> lalu kirim nilai ke std::cout memakai operator << dan akhiri titik koma.',
              en: 'Include <iostream>, stream values into std::cout with <<, and end with a semicolon.',
            },
            syntax: '#include <iostream>\nstd::cout << "Halo C++" << "\\n";',
          },
          {
            title: { id: 'Tipe Data Statis', en: 'Static Data Types' },
            description: {
              id: 'Sebutkan tipe sebelum nama variabel: int, double, char, bool, atau std::string.',
              en: 'Declare the type before the variable name: int, double, char, bool, or std::string.',
            },
            syntax: 'int score = 100;\ndouble rate = 4.5;\nbool active = true;',
          },
          {
            title: { id: 'Fungsi Utama main()', en: 'Entry Point main()' },
            description: {
              id: 'Program C++ selalu dimulai dari int main() dan mengembalikan 0 bila sukses.',
              en: 'Every C++ program starts at int main() and returns 0 on success.',
            },
            syntax: 'int main() {\n  return 0;\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode:
          '#include <iostream>\nint main() {\n  int level = 3;\n  std::cout << "Level: " << level << "\\n";\n  return 0;\n}',
      },
      lessons: [
        {
          id: 'cpp_u1_l1',
          title: { id: 'Header & std::cout', en: 'Headers & std::cout' },
          subtitle: {
            id: 'Menampilkan teks dan angka memakai pustaka standar iostream.',
            en: 'Print text and numbers using the standard iostream library.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'cpp_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris C++ untuk menampilkan teks "Siap!" menggunakan std::cout.',
                en: 'Arrange the C++ statement to print "Siap!" using std::cout.',
              },
              blocks: ['"Siap!";', 'std::cout', '<<'],
              correctOrder: ['std::cout', '<<', '"Siap!";'],
              conceptHint: {
                id: 'Operator << mengalirkan data dari kanan menuju std::cout di kiri.',
                en: 'The << insertion operator sends data from the right into std::cout on the left.',
              },
              explanation: {
                id: 'std::cout << "Siap!"; mencetak teks dan diakhiri titik koma wajib.',
                en: 'std::cout << "Siap!"; streams the string to output and ends with a semicolon.',
              },
            },
            {
              id: 'cpp_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi direktif untuk memuat pustaka input/output standar.',
                en: 'Complete the directive to load the standard input/output library.',
              },
              codeBefore: '#include <',
              codeAfter: '>',
              options: ['iostream', 'stdio', 'console', 'print'],
              correctAnswer: 'iostream',
              conceptHint: {
                id: 'Nama header C++ untuk std::cout dan std::cin.',
                en: 'The C++ standard header that provides std::cout and std::cin.',
              },
              explanation: {
                id: '#include <iostream> menyediakan objek aliran standar seperti std::cout dan std::cin.',
                en: '#include <iostream> provides standard streams such as std::cout and std::cin.',
              },
            },
            {
              id: 'cpp_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan error kompilasi karena kehilangan titik koma.',
                en: 'Tap the line that fails to compile due to a missing semicolon.',
              },
              codeLines: [
                '#include <iostream>',
                'int main() {',
                '  int xp = 40',
                '  std::cout << xp;',
                '  return 0;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Setiap pernyataan deklarasi variabel di C++ wajib diakhiri tanda ;.',
                en: 'Every variable declaration statement in C++ must end with a semicolon.',
              },
              explanation: {
                id: 'Baris 3 (int xp = 40) tidak memiliki titik koma di ujung baris.',
                en: 'Line 3 (int xp = 40) is missing its terminating semicolon.',
              },
            },
            {
              id: 'cpp_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan simbol C++ dengan fungsinya.',
                en: 'Match each C++ symbol with its role.',
              },
              pairs: [
                { id: 'p1', left: '<<', right: { id: 'Operator output ke std::cout', en: 'Stream insertion to std::cout' } },
                { id: 'p2', left: '>>', right: { id: 'Operator input dari std::cin', en: 'Stream extraction from std::cin' } },
                { id: 'p3', left: '//', right: { id: 'Komentar satu baris', en: 'Single-line comment' } },
                { id: 'p4', left: 'return 0;', right: { id: 'Menandakan program selesai normal', en: 'Signals normal program exit' } },
              ],
              conceptHint: {
                id: 'Panah << menunjuk ke cout (keluar), sedangkan >> menunjuk ke variabel dari cin.',
                en: '<< points into cout for output, while >> points into a variable from cin.',
              },
              explanation: {
                id: 'Memahami arah << dan >> serta return 0 adalah pondasi setiap program C++.',
                en: 'Knowing the direction of << and >> plus return 0 is foundational in C++.',
              },
            },
            {
              id: 'cpp_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe kembalian standar untuk fungsi main() di C++.',
                en: 'Select the standard return type for main() in C++.',
              },
              codeBefore: '',
              codeAfter: ' main() { return 0; }',
              options: ['int', 'void', 'string', 'bool'],
              correctAnswer: 'int',
              conceptHint: {
                id: 'Fungsi main mengembalikan bilangan bulat kode status 0.',
                en: 'main returns an integer exit status code such as 0.',
              },
              explanation: {
                id: 'Standar ISO C++ menetapkan fungsi utama harus bertipe int main().',
                en: 'ISO C++ requires the entry point signature to return int.',
              },
            },
          ],
        },
        {
          id: 'cpp_u1_l2',
          title: { id: 'Tipe Data & Konstanta', en: 'Data Types & Constants' },
          subtitle: {
            id: 'Memilih int, double, char, bool, dan const sesuai kebutuhan data.',
            en: 'Choose int, double, char, bool, and const accurately.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'cpp_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi konstanta bulat MAX_HP bernilai 100.',
                en: 'Arrange a constant integer declaration MAX_HP set to 100.',
              },
              blocks: ['int', '100;', 'const', '=', 'MAX_HP'],
              correctOrder: ['const', 'int', 'MAX_HP', '=', '100;'],
              conceptHint: {
                id: 'Kata kunci const diletakkan sebelum tipe int.',
                en: 'Place const before the int type keyword.',
              },
              explanation: {
                id: 'const int MAX_HP = 100; mencegah nilai diubah sepanjang eksekusi.',
                en: 'const int MAX_HP = 100; prevents accidental modification.',
              },
            },
            {
              id: 'cpp_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe yang tepat untuk menyimpan nilai desimal 3.14.',
                en: 'Choose the proper type for storing the decimal number 3.14.',
              },
              codeBefore: '',
              codeAfter: ' pi = 3.14;',
              options: ['double', 'int', 'char', 'bool'],
              correctAnswer: 'double',
              conceptHint: {
                id: 'Bilangan pecahan presisi ganda di C++ memakai tipe double.',
                en: 'Double-precision floating-point values use double in C++.',
              },
              explanation: {
                id: 'double menyimpan angka desimal dengan presisi tinggi, sedangkan int memotong pecahan.',
                en: 'double preserves decimal precision, whereas int truncates fractions.',
              },
            },
            {
              id: 'cpp_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang salah karena mencoba mengubah variabel const.',
                en: 'Tap the line that fails because it reassigns a const variable.',
              },
              codeLines: [
                'const int limit = 5;',
                'int used = 2;',
                'used = 3;',
                'limit = 10;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Variabel yang dideklarasikan dengan const bersifat baca-saja.',
                en: 'Variables marked const are read-only after initialization.',
              },
              explanation: {
                id: 'Baris 4 mengubah limit yang sudah ditetapkan sebagai const int.',
                en: 'Line 4 attempts to modify limit, which was declared const int.',
              },
            },
            {
              id: 'cpp_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan literal C++ dengan tipe datanya.',
                en: 'Match each C++ literal with its data type.',
              },
              pairs: [
                { id: 'p1', left: "'A'", right: { id: 'char (satu karakter)', en: 'char (single character)' } },
                { id: 'p2', left: '42', right: { id: 'int (bilangan bulat)', en: 'int (integer)' } },
                { id: 'p3', left: '9.81', right: { id: 'double (desimal)', en: 'double (decimal)' } },
                { id: 'p4', left: 'false', right: { id: 'bool (logika)', en: 'bool (boolean)' } },
              ],
              conceptHint: {
                id: 'Tanda kutip tunggal dipakai untuk satu karakter char.',
                en: 'Single quotes represent a single char literal in C++.',
              },
              explanation: {
                id: 'C++ membedakan kutip tunggal untuk char dan kutip ganda untuk string literal.',
                en: 'C++ distinguishes single quotes for char from double quotes for string literals.',
              },
            },
            {
              id: 'cpp_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Berapa hasil pembagian integer 7 / 2 di C++?',
                en: 'What is the result of integer division 7 / 2 in C++?',
              },
              codeBefore: 'int result = 7 / 2; // result == ',
              codeAfter: '',
              options: ['3', '3.5', '4', '2'],
              correctAnswer: '3',
              conceptHint: {
                id: 'Pembagian dua int di C++ membuang angka di belakang koma.',
                en: 'Dividing two int values in C++ truncates the fractional part.',
              },
              explanation: {
                id: 'Karena 7 dan 2 sama-sama int, 7 / 2 menghasilkan 3 (bagian desimal dibuang).',
                en: 'Because both 7 and 2 are int, 7 / 2 evaluates to 3 with truncation.',
              },
            },
          ],
        },
        {
          id: 'cpp_u1_l3',
          title: { id: 'Ujian Unit 1: Dasar C++', en: 'Unit 1 Checkpoint: C++ Basics' },
          subtitle: {
            id: 'Uji pemahaman iostream, tipe statis, konstanta, dan aritmetika.',
            en: 'Verify your mastery of iostream, static types, constants, and arithmetic.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk mencetak nilai variabel score lalu baris baru.',
                en: 'Arrange the statement to print variable score followed by a newline.',
              },
              blocks: ['<<', 'std::cout', '"\\n";', 'score', '<<'],
              correctOrder: ['std::cout', '<<', 'score', '<<', '"\\n";'],
              conceptHint: {
                id: 'Rangkai operator << secara berurutan untuk mencetak lebih dari satu nilai.',
                en: 'Chain << operators to stream multiple items in one statement.',
              },
              explanation: {
                id: 'std::cout << score << "\\n"; mencetak score diikuti karakter baris baru.',
                en: 'std::cout << score << "\\n"; prints score followed by a newline character.',
              },
            },
            {
              id: 'cpp_u1_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi agar teks disimpan memakai tipe string standar C++.',
                en: 'Complete the declaration to store text with the standard C++ string type.',
              },
              codeBefore: 'std::',
              codeAfter: ' city = "Bandung";',
              options: ['string', 'text', 'str', 'char'],
              correctAnswer: 'string',
              conceptHint: {
                id: 'Tipe teks dari header <string> berada di namespace std.',
                en: 'The text class from <string> lives in the std namespace.',
              },
              explanation: {
                id: 'std::string adalah tipe string dinamis standar pada pustaka C++.',
                en: 'std::string is the standard dynamic string type in C++.',
              },
            },
            {
              id: 'cpp_u1_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memakai tanda kutip keliru untuk tipe char.',
                en: 'Tap the line using the wrong quote style for a char literal.',
              },
              codeLines: [
                'int count = 4;',
                'double avg = 8.5;',
                'char grade = "A";',
                'bool ok = true;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'char hanya menerima satu karakter dalam tanda kutip tunggal.',
                en: 'A char variable expects a single character inside single quotes.',
              },
              explanation: {
                id: 'Baris 3 memakai "A" (const char[2]), seharusnya \'A\' untuk tipe char.',
                en: 'Line 3 uses "A" (a string literal) instead of single-quoted \'A\'.',
              },
            },
            {
              id: 'cpp_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan header standar C++ dengan fasilitasnya.',
                en: 'Match each C++ standard header with what it provides.',
              },
              pairs: [
                { id: 'p1', left: '<iostream>', right: { id: 'std::cout dan std::cin', en: 'std::cout and std::cin' } },
                { id: 'p2', left: '<string>', right: { id: 'Tipe std::string', en: 'std::string type' } },
                { id: 'p3', left: '<vector>', right: { id: 'Array dinamis std::vector', en: 'Dynamic std::vector array' } },
                { id: 'p4', left: '<cmath>', right: { id: 'Fungsi matematika seperti sqrt', en: 'Math helpers like sqrt' } },
              ],
              conceptHint: {
                id: 'Nama header C++ mencerminkan komponen yang disediakan.',
                en: 'Standard C++ header names directly reflect the components they supply.',
              },
              explanation: {
                id: 'Menyertakan header yang tepat menjaga kompilasi cepat dan portabel.',
                en: 'Including the exact headers keeps compilation fast and portable.',
              },
            },
            {
              id: 'cpp_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan operator modulo untuk memperoleh sisa pembagian 10 dibagi 3.',
                en: 'Use the modulo operator to get the remainder of 10 divided by 3.',
              },
              codeBefore: 'int rem = 10 ',
              codeAfter: ' 3;',
              options: ['%', '/', '//', 'mod'],
              correctAnswer: '%',
              conceptHint: {
                id: 'Simbol persen menghitung sisa bagi bilangan bulat.',
                en: 'The percent sign computes integer remainder.',
              },
              explanation: {
                id: '10 % 3 menghasilkan 1, yaitu sisa pembagian bulat 10 oleh 3.',
                en: '10 % 3 evaluates to 1, the remainder when dividing 10 by 3.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u2',
      title: { id: 'Percabangan & Perulangan', en: 'Control Flow & Loops' },
      description: {
        id: 'Bangun logika keputusan dengan if/else, switch, operator logika, for, dan while.',
        en: 'Build branching logic with if/else, switch, logical operators, for, and while.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 2: Alur Kontrol',
          en: 'C++ Unit 2 Cheat Sheet: Control Flow',
        },
        rules: [
          {
            title: { id: 'Percabangan if / else if', en: 'if / else if Branching' },
            description: {
              id: 'Kondisi if harus berada di dalam kurung () dan gunakan == untuk membandingkan nilai.',
              en: 'Wrap conditions in parentheses () and compare equality with ==.',
            },
            syntax: 'if (score >= 80) {\n  std::cout << "Lulus";\n} else {\n  std::cout << "Ulang";\n}',
          },
          {
            title: { id: 'Perulangan for Klasik', en: 'Classic for Loop' },
            description: {
              id: 'for memiliki tiga bagian dipisah titik koma: inisialisasi, kondisi, dan pembaruan.',
              en: 'A for loop has three semicolon-separated parts: init, condition, and update.',
            },
            syntax: 'for (int i = 0; i < 5; ++i) {\n  std::cout << i << "\\n";\n}',
          },
          {
            title: { id: 'switch dengan break', en: 'switch with break' },
            description: {
              id: 'Sertakan break di tiap case agar eksekusi tidak jatuh ke case berikutnya.',
              en: 'End each case with break so execution does not fall through.',
            },
            syntax: 'switch (code) {\n  case 1: std::cout << "A"; break;\n  default: std::cout << "B";\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 2', en: 'Unit 2 Complete Example' },
        exampleCode:
          'int sum = 0;\nfor (int i = 1; i <= 5; ++i) {\n  if (i % 2 == 1) {\n    sum += i;\n  }\n}\nstd::cout << sum;',
      },
      lessons: [
        {
          id: 'cpp_u2_l1',
          title: { id: 'If, Else & Operator Logika', en: 'If, Else & Logical Operators' },
          subtitle: {
            id: 'Membandingkan nilai dan menggabungkan syarat dengan && serta ||.',
            en: 'Compare values and combine conditions with && and ||.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'cpp_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kondisi if untuk memeriksa apakah age minimal 18.',
                en: 'Arrange the if header checking whether age is at least 18.',
              },
              blocks: ['18)', 'if', '(age', '>='],
              correctOrder: ['if', '(age', '>=', '18)'],
              conceptHint: {
                id: 'Minimal berarti lebih besar atau sama dengan (>=).',
                en: 'At least means greater than or equal to (>=).',
              },
              explanation: {
                id: 'if (age >= 18) bernilai true saat age sama dengan 18 atau lebih besar.',
                en: 'if (age >= 18) evaluates to true for 18 and above.',
              },
            },
            {
              id: 'cpp_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Isi operator logika DAN agar kedua syarat wajib benar.',
                en: 'Fill the logical AND operator so both conditions must be true.',
              },
              codeBefore: 'if (hasKey ',
              codeAfter: ' isOpen) { enter(); }',
              options: ['&&', '||', 'and_if', '&='],
              correctAnswer: '&&',
              conceptHint: {
                id: 'Gunakan dua tanda ampersand untuk DAN logika.',
                en: 'Use two ampersands for short-circuit logical AND.',
              },
              explanation: {
                id: 'Operator && hanya menghasilkan true jika sisi kiri dan kanan sama-sama true.',
                en: '&& evaluates to true only when both left and right conditions are true.',
              },
            },
            {
              id: 'cpp_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru memakai = (penugasan) alih-alih == (perbandingan).',
                en: 'Tap the line accidentally using = (assignment) instead of == (comparison).',
              },
              codeLines: [
                'int status = 0;',
                'if (status = 1) {',
                '  std::cout << "Aktif";',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Perbandingan kesamaan memakai dua tanda sama dengan.',
                en: 'Equality comparison requires two equals signs.',
              },
              explanation: {
                id: 'Baris 2 menulis status = 1 yang menugaskan nilai 1 ke status, bukan membandingkannya.',
                en: 'Line 2 assigns 1 to status instead of comparing status == 1.',
              },
            },
            {
              id: 'cpp_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator perbandingan dan logika C++ dengan artinya.',
                en: 'Match each C++ comparison or logical operator with its meaning.',
              },
              pairs: [
                { id: 'p1', left: '==', right: { id: 'Sama dengan', en: 'Equal to' } },
                { id: 'p2', left: '!=', right: { id: 'Tidak sama dengan', en: 'Not equal to' } },
                { id: 'p3', left: '||', right: { id: 'ATAU logika', en: 'Logical OR' } },
                { id: 'p4', left: '!', right: { id: 'Negasi logika (BUKAN)', en: 'Logical NOT' } },
              ],
              conceptHint: {
                id: 'Tanda seru (!) membalikkan nilai boolean true dan false.',
                en: 'An exclamation mark (!) negates a boolean value.',
              },
              explanation: {
                id: 'Operator ==, !=, ||, dan ! mengendalikan percabangan di seluruh program C++.',
                en: '==, !=, ||, and ! drive branching logic across C++ programs.',
              },
            },
            {
              id: 'cpp_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih kata kunci untuk menghentikan fall-through di akhir case switch.',
                en: 'Choose the keyword that stops fall-through at the end of a switch case.',
              },
              codeBefore: 'case 1: std::cout << "Satu"; ',
              codeAfter: ';',
              options: ['break', 'stop', 'exit', 'end'],
              correctAnswer: 'break',
              conceptHint: {
                id: 'Kata kunci ini langsung keluar dari blok switch.',
                en: 'This keyword exits the enclosing switch statement immediately.',
              },
              explanation: {
                id: 'Tanpa break, C++ akan terus menjalankan kode pada case berikutnya.',
                en: 'Without break, C++ falls through and executes subsequent cases.',
              },
            },
          ],
        },
        {
          id: 'cpp_u2_l2',
          title: { id: 'Perulangan for & while', en: 'for & while Loops' },
          subtitle: {
            id: 'Mengulang aksi dengan for, while, break, dan continue.',
            en: 'Repeat work cleanly with for, while, break, and continue.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'cpp_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header loop for dari i = 0 hingga i < 5.',
                en: 'Arrange a for loop header running from i = 0 while i < 5.',
              },
              blocks: ['i < 5;', 'for', '++i)', '(int i = 0;'],
              correctOrder: ['for', '(int i = 0;', 'i < 5;', '++i)'],
              conceptHint: {
                id: 'Urutan bagian for: inisialisasi; kondisi; kenaikan.',
                en: 'for header order: initialization; condition; increment.',
              },
              explanation: {
                id: 'for (int i = 0; i < 5; ++i) mengulang sebanyak 5 kali untuk i = 0 sampai 4.',
                en: 'for (int i = 0; i < 5; ++i) runs 5 iterations for i = 0 through 4.',
              },
            },
            {
              id: 'cpp_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih kata kunci untuk melompati sisa iterasi saat ini dan lanjut ke iterasi berikutnya.',
                en: 'Select the keyword that skips the rest of the current iteration.',
              },
              codeBefore: 'if (i == 2) ',
              codeAfter: ';',
              options: ['continue', 'break', 'skip', 'next'],
              correctAnswer: 'continue',
              conceptHint: {
                id: 'Berbeda dengan break yang keluar loop, kata kunci ini melanjutkan iterasi berikut.',
                en: 'Unlike break which exits the loop, this jumps to the next iteration.',
              },
              explanation: {
                id: 'continue melompati sisa blok loop saat ini dan langsung mengevaluasi iterasi berikutnya.',
                en: 'continue skips the remaining loop body and starts the next iteration.',
              },
            },
            {
              id: 'cpp_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat loop while berjalan tanpa henti (infinite loop).',
                en: 'Tap the line that causes an infinite while loop.',
              },
              codeLines: [
                'int n = 3;',
                'while (n > 0) {',
                '  std::cout << n;',
                '  n++;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Jika n selalu bertambah, kondisi n > 0 tidak pernah menjadi salah.',
                en: 'If n keeps increasing, n > 0 stays true forever.',
              },
              explanation: {
                id: 'Baris 4 menambah n dengan n++, padahal seharusnya n-- agar n turun menuju 0.',
                en: 'Line 4 increments n with n++ instead of decrementing with n-- toward 0.',
              },
            },
            {
              id: 'cpp_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jenis loop dengan perilakunya.',
                en: 'Match each loop construct with its behavior.',
              },
              pairs: [
                { id: 'p1', left: 'for', right: { id: 'Cocok saat jumlah iterasi diketahui', en: 'Best when iteration count is known' } },
                { id: 'p2', left: 'while', right: { id: 'Cek kondisi sebelum menjalankan blok', en: 'Checks condition before running body' } },
                { id: 'p3', left: 'do...while', right: { id: 'Menjalankan blok minimal satu kali', en: 'Runs body at least once' } },
                { id: 'p4', left: 'break', right: { id: 'Keluar segera dari loop', en: 'Exits the loop immediately' } },
              ],
              conceptHint: {
                id: 'do...while mengevaluasi kondisi di akhir blok.',
                en: 'do...while checks its condition after the first execution.',
              },
              explanation: {
                id: 'Memilih jenis loop yang tepat membuat logika pengulangan lebih ringkas dan aman.',
                en: 'Picking the right loop keeps iteration concise and bug-free.',
              },
            },
            {
              id: 'cpp_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi range-based for loop agar iterasi membaca elemen array nums.',
                en: 'Complete the range-based for loop to read each element of nums.',
              },
              codeBefore: 'for (int x ',
              codeAfter: ' nums) { std::cout << x; }',
              options: [':', 'in', 'of', '->'],
              correctAnswer: ':',
              conceptHint: {
                id: 'C++11 memakai tanda titik dua tunggal pada range-based for.',
                en: 'C++11 range-based for loops use a single colon.',
              },
              explanation: {
                id: 'for (int x : nums) menelusuri seluruh elemen koleksi nums tanpa indeks manual.',
                en: 'for (int x : nums) iterates every element of nums cleanly without manual indexing.',
              },
            },
          ],
        },
        {
          id: 'cpp_u2_l3',
          title: { id: 'Ujian Unit 2: Alur Kontrol', en: 'Unit 2 Checkpoint: Control Flow' },
          subtitle: {
            id: 'Selesaikan ujian percabangan if, switch, dan perulangan C++.',
            en: 'Complete the checkpoint on C++ branching, switch, and loops.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun loop while yang berjalan selama lives > 0.',
                en: 'Arrange a while loop that runs as long as lives > 0.',
              },
              blocks: ['{ --lives; }', 'while', '> 0)', '(lives'],
              correctOrder: ['while', '(lives', '> 0)', '{ --lives; }'],
              conceptHint: {
                id: 'Mulai dari while, kondisi dalam kurung, lalu blok aksi.',
                en: 'Start with while, the parenthesized condition, then the block.',
              },
              explanation: {
                id: 'while (lives > 0) { --lives; } menurunkan lives hingga mencapai 0 lalu berhenti.',
                en: 'while (lives > 0) { --lives; } decrements lives down to 0 and terminates cleanly.',
              },
            },
            {
              id: 'cpp_u2_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cabang cadangan pada switch ketika tidak ada case yang cocok.',
                en: 'Complete the fallback branch inside a switch when no case matches.',
              },
              codeBefore: 'switch (n) { case 1: break; ',
              codeAfter: ': std::cout << "Lainnya"; }',
              options: ['default', 'else', 'other', 'fallback'],
              correctAnswer: 'default',
              conceptHint: {
                id: 'Kata kunci standar untuk kasus bawaan pada switch.',
                en: 'The standard label for unmatched values in a switch block.',
              },
              explanation: {
                id: 'Label default: dijalankan apabila tidak ada label case yang cocok dengan nilai switch.',
                en: 'default: runs whenever none of the explicit case labels match.',
              },
            },
            {
              id: 'cpp_u2_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat titik koma kosong memutus badan for.',
                en: 'Tap the line with a stray semicolon that detaches the for loop body.',
              },
              codeLines: [
                'int total = 0;',
                'for (int i = 0; i < 4; ++i);',
                '{',
                '  total += i;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Perhatikan karakter terakhir pada header loop for.',
                en: 'Check the very last character on the for loop header line.',
              },
              explanation: {
                id: 'Titik koma di ujung baris 2 mengakhiri loop kosong sehingga i di baris 4 keluar dari cakupan.',
                en: 'The trailing semicolon on line 2 ends an empty loop body and leaves i out of scope.',
              },
            },
            {
              id: 'cpp_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi kondisi dengan hasil boolean jika x = 5.',
                en: 'Match each expression with its boolean result when x = 5.',
              },
              pairs: [
                { id: 'p1', left: 'x > 3 && x < 10', right: { id: 'true (keduanya benar)', en: 'true (both hold)' } },
                { id: 'p2', left: 'x == 4 || x == 5', right: { id: 'true (salah satu benar)', en: 'true (one holds)' } },
                { id: 'p3', left: '!(x == 5)', right: { id: 'false (negasi true)', en: 'false (negation of true)' } },
                { id: 'p4', left: 'x % 2 == 0', right: { id: 'false (5 adalah ganjil)', en: 'false (5 is odd)' } },
              ],
              conceptHint: {
                id: 'Substitusikan nilai x = 5 ke setiap ekspresi.',
                en: 'Substitute x = 5 into each expression.',
              },
              explanation: {
                id: 'Mengevaluasi ekspresi logika dengan teliti membantu menghindari bug percabangan.',
                en: 'Carefully evaluating boolean expressions prevents subtle branch bugs.',
              },
            },
            {
              id: 'cpp_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator ternary untuk memilih "Genap" atau "Ganjil".',
                en: 'Complete the ternary operator to choose "Genap" or "Ganjil".',
              },
              codeBefore: 'std::string tag = (n % 2 == 0) ? "Genap" ',
              codeAfter: ' "Ganjil";',
              options: [':', ';', '|', ','],
              correctAnswer: ':',
              conceptHint: {
                id: 'Operator ternary memakai pasangan ? dan titik dua.',
                en: 'The ternary operator pairs ? with a colon.',
              },
              explanation: {
                id: 'kondisi ? nilaiBenar : nilaiSalah adalah bentuk ringkas percabangan ekspresi.',
                en: 'condition ? whenTrue : whenFalse is a concise conditional expression.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u3',
      title: { id: 'Fungsi, Referensi & Vector', en: 'Functions, References & Vectors' },
      description: {
        id: 'Tulis fungsi modular, kirim parameter dengan referensi &, dan kelola koleksi std::vector.',
        en: 'Write modular functions, pass parameters by reference &, and manage std::vector collections.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 3: Fungsi & Vector',
          en: 'C++ Unit 3 Cheat Sheet: Functions & Vectors',
        },
        rules: [
          {
            title: { id: 'Definisi Fungsi', en: 'Function Definition' },
            description: {
              id: 'Tentukan tipe kembalian, nama fungsi, serta tipe setiap parameter.',
              en: 'Specify the return type, function name, and typed parameters.',
            },
            syntax: 'int square(int n) {\n  return n * n;\n}',
          },
          {
            title: { id: 'Pass by Reference (&)', en: 'Pass by Reference (&)' },
            description: {
              id: 'Tambahkan & untuk merujuk variabel asli tanpa menyalin, dan const & untuk baca-saja cepat.',
              en: 'Use & to refer to the original variable without copying, and const & for fast read-only access.',
            },
            syntax: 'void addOne(int& x) { x += 1; }',
          },
          {
            title: { id: 'Koleksi std::vector', en: 'std::vector Collections' },
            description: {
              id: 'Gunakan push_back() untuk menambah elemen dan size() untuk membaca panjangnya.',
              en: 'Use push_back() to append items and size() to read element count.',
            },
            syntax: 'std::vector<int> nums = {1, 2};\nnums.push_back(3);',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 3', en: 'Unit 3 Complete Example' },
        exampleCode:
          '#include <vector>\nint sumAll(const std::vector<int>& v) {\n  int total = 0;\n  for (int x : v) total += x;\n  return total;\n}',
      },
      lessons: [
        {
          id: 'cpp_u3_l1',
          title: { id: 'Fungsi & Referensi', en: 'Functions & References' },
          subtitle: {
            id: 'Membuat fungsi bertipe dan memahami pass-by-value vs pass-by-reference.',
            en: 'Build typed functions and understand pass-by-value vs pass-by-reference.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'cpp_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi add yang menerima dua int dan mengembalikan jumlahnya.',
                en: 'Arrange function add taking two ints and returning their sum.',
              },
              blocks: ['(int a, int b)', 'add', 'int', '{ return a + b; }'],
              correctOrder: ['int', 'add', '(int a, int b)', '{ return a + b; }'],
              conceptHint: {
                id: 'Tipe kembalian ditulis sebelum nama fungsi di C++.',
                en: 'In C++, the return type comes before the function name.',
              },
              explanation: {
                id: 'int add(int a, int b) mendeklarasikan fungsi yang mengembalikan int.',
                en: 'int add(int a, int b) declares a function returning an int.',
              },
            },
            {
              id: 'cpp_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan simbol referensi agar perubahan x memengaruhi variabel pemanggil.',
                en: 'Add the reference symbol so modifying x updates the caller variable.',
              },
              codeBefore: 'void reset(int',
              codeAfter: ' x) { x = 0; }',
              options: ['&', '*', '%', '@'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Tipe referensi C++ memakai ampersand setelah tipe.',
                en: 'A C++ reference parameter places an ampersand after the type.',
              },
              explanation: {
                id: 'int& x mengikat x langsung ke variabel asal tanpa membuat salinan.',
                en: 'int& x binds directly to the caller variable with no copy.',
              },
            },
            {
              id: 'cpp_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar janji const reference pada parameter.',
                en: 'Tap the line that violates the const reference parameter contract.',
              },
              codeLines: [
                'void show(const std::string& name) {',
                '  name = "Baru";',
                '  std::cout << name;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Parameter const std::string& hanya boleh dibaca, tidak boleh diubah.',
                en: 'A const std::string& parameter cannot be modified inside the function.',
              },
              explanation: {
                id: 'Baris 2 mencoba menugaskan nilai baru ke referensi const name.',
                en: 'Line 2 attempts to mutate the const reference name.',
              },
            },
            {
              id: 'cpp_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan cara pengiriman parameter C++ dengan kegunaannya.',
                en: 'Match each C++ parameter style with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'int x', right: { id: 'Salin nilai (pass by value)', en: 'Copies value (pass by value)' } },
                { id: 'p2', left: 'int& x', right: { id: 'Referensi bisa diubah', en: 'Mutable reference to original' } },
                { id: 'p3', left: 'const std::string& s', right: { id: 'Baca cepat tanpa salin', en: 'Fast read-only without copying' } },
                { id: 'p4', left: 'void', right: { id: 'Fungsi tanpa nilai kembali', en: 'Function returns no value' } },
              ],
              conceptHint: {
                id: 'const T& menghindari salinan mahal pada objek besar seperti string atau vector.',
                en: 'const T& avoids expensive copies of large objects like strings or vectors.',
              },
              explanation: {
                id: 'Memilih value, reference, atau const reference adalah kunci efisiensi C++ modern.',
                en: 'Choosing value, reference, or const reference is central to idiomatic C++.',
              },
            },
            {
              id: 'cpp_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe kembalian untuk fungsi cetak yang tidak mengembalikan nilai.',
                en: 'Choose the return type for a print helper returning nothing.',
              },
              codeBefore: '',
              codeAfter: ' greet() { std::cout << "Halo"; }',
              options: ['void', 'null', 'none', 'int'],
              correctAnswer: 'void',
              conceptHint: {
                id: 'Fungsi tanpa return memakai kata kunci empat huruf.',
                en: 'A four-letter keyword denotes no return value in C++.',
              },
              explanation: {
                id: 'void menandakan fungsi hanya menjalankan aksi tanpa mengembalikan data.',
                en: 'void indicates the function performs an action without returning a value.',
              },
            },
          ],
        },
        {
          id: 'cpp_u3_l2',
          title: { id: 'std::vector & Struct', en: 'std::vector & Structs' },
          subtitle: {
            id: 'Menyimpan daftar dinamis dengan std::vector dan mengelompokkan data di struct.',
            en: 'Store dynamic lists in std::vector and group fields in structs.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'cpp_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi vektor bilangan bulat bernama scores berisi {10, 20}.',
                en: 'Arrange an integer vector declaration named scores initialized to {10, 20}.',
              },
              blocks: ['=', 'scores', '{10, 20};', 'std::vector<int>'],
              correctOrder: ['std::vector<int>', 'scores', '=', '{10, 20};'],
              conceptHint: {
                id: 'Tipe elemen vektor ditulis di dalam kurung sudut <int>.',
                en: 'The vector element type goes inside angle brackets <int>.',
              },
              explanation: {
                id: 'std::vector<int> scores = {10, 20}; membuat array dinamis yang ukurannya dapat bertumbuh.',
                en: 'std::vector<int> scores = {10, 20}; creates a dynamically sized array.',
              },
            },
            {
              id: 'cpp_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode untuk menambahkan angka 30 ke akhir std::vector.',
                en: 'Complete the method that appends 30 to the end of a std::vector.',
              },
              codeBefore: 'scores.',
              codeAfter: '(30);',
              options: ['push_back', 'append', 'add', 'insertEnd'],
              correctAnswer: 'push_back',
              conceptHint: {
                id: 'Metode standar std::vector untuk mendorong elemen ke belakang.',
                en: 'The standard std::vector method that pushes an element to the back.',
              },
              explanation: {
                id: 'push_back() menambahkan elemen baru di akhir vektor dan otomatis mengatur kapasitas memori.',
                en: 'push_back() appends an element to the end and grows capacity automatically.',
              },
            },
            {
              id: 'cpp_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa menutup definisi struct dengan titik koma.',
                en: 'Tap the line missing the required semicolon after a struct definition.',
              },
              codeLines: [
                'struct Point {',
                '  int x;',
                '  int y;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Di C++, kurung kurawal penutup struct dan class wajib diikuti titik koma.',
                en: 'In C++, the closing brace of a struct or class must be followed by a semicolon.',
              },
              explanation: {
                id: 'Baris 4 harus ditulis }; agar definisi struct Point valid.',
                en: 'Line 4 must be }; to terminate the Point struct definition.',
              },
            },
            {
              id: 'cpp_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode std::vector dengan hasilnya.',
                en: 'Match each std::vector method with what it does.',
              },
              pairs: [
                { id: 'p1', left: 'v.size()', right: { id: 'Jumlah elemen saat ini', en: 'Current number of elements' } },
                { id: 'p2', left: 'v.empty()', right: { id: 'True jika vektor kosong', en: 'True when vector has no elements' } },
                { id: 'p3', left: 'v.pop_back()', right: { id: 'Menghapus elemen terakhir', en: 'Removes the last element' } },
                { id: 'p4', left: 'v.at(0)', right: { id: 'Akses indeks 0 dengan cek batas', en: 'Bounds-checked access at index 0' } },
              ],
              conceptHint: {
                id: 'v.at(i) lebih aman daripada v[i] karena melempar exception jika indeks melampaui batas.',
                en: 'v.at(i) checks bounds and throws if the index is out of range.',
              },
              explanation: {
                id: 'Metode size, empty, pop_back, dan at memudahkan pengelolaan koleksi dinamis secara aman.',
                en: 'size, empty, pop_back, and at make dynamic collections safe and expressive.',
              },
            },
            {
              id: 'cpp_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Akses properti x dari objek struct p.',
                en: 'Access field x on struct value p.',
              },
              codeBefore: 'Point p{4, 7}; std::cout << p',
              codeAfter: 'x;',
              options: ['.', '->', '::', '&'],
              correctAnswer: '.',
              conceptHint: {
                id: 'Objek nilai langsung memakai operator titik untuk mengakses field.',
                en: 'Direct struct values use the dot operator to access fields.',
              },
              explanation: {
                id: 'Operator titik (p.x) membaca anggota struct pada variabel nilai atau referensi.',
                en: 'The dot operator (p.x) reads a member on a struct value or reference.',
              },
            },
          ],
        },
        {
          id: 'cpp_u3_l3',
          title: { id: 'Ujian Unit 3: Fungsi & Vector', en: 'Unit 3 Checkpoint: Functions & Vectors' },
          subtitle: {
            id: 'Selesaikan ujian akhir C++ tentang fungsi, referensi, struct, dan std::vector.',
            en: 'Complete the final C++ checkpoint on functions, references, structs, and std::vector.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun parameter const reference untuk membaca vector angka tanpa menyalin.',
                en: 'Arrange a const reference parameter to read an int vector without copying.',
              },
              blocks: ['std::vector<int>&', 'nums', 'const'],
              correctOrder: ['const', 'std::vector<int>&', 'nums'],
              conceptHint: {
                id: 'const ditulis di paling depan sebelum tipe referensi.',
                en: 'Place const first, followed by the reference type and parameter name.',
              },
              explanation: {
                id: 'const std::vector<int>& nums mencegah penyalinan data vektor sekaligus melindunginya dari mutasi.',
                en: 'const std::vector<int>& nums avoids copying the vector while preventing mutation.',
              },
            },
            {
              id: 'cpp_u3_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih indeks elemen terakhir dari vektor v yang tidak kosong.',
                en: 'Choose the index of the last element in a non-empty vector v.',
              },
              codeBefore: 'int last = v[v.size() ',
              codeAfter: '];',
              options: ['- 1', '+ 1', '- 0', '/ 2'],
              correctAnswer: '- 1',
              conceptHint: {
                id: 'Pengindeksan C++ dimulai dari 0, bukan 1.',
                en: 'C++ indexing is zero-based.',
              },
              explanation: {
                id: 'Karena indeks mulai dari 0, elemen terakhir selalu berada di v.size() - 1.',
                en: 'Because indices start at 0, the final element is always at v.size() - 1.',
              },
            },
            {
              id: 'cpp_u3_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengakses indeks di luar batas vektor (out of bounds).',
                en: 'Tap the line accessing an out-of-bounds vector index.',
              },
              codeLines: [
                'std::vector<int> a = {5, 10, 15};',
                'std::cout << a.at(0);',
                'std::cout << a.at(2);',
                'std::cout << a.at(3);',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Vektor dengan 3 elemen hanya memiliki indeks 0, 1, dan 2.',
                en: 'A 3-element vector only has valid indices 0, 1, and 2.',
              },
              explanation: {
                id: 'Baris 4 mengakses indeks 3 yang melewati batas vektor berukuran 3.',
                en: 'Line 4 accesses index 3, which is outside the valid range 0..2.',
              },
            },
            {
              id: 'cpp_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep C++ Unit 3 dengan deskripsinya.',
                en: 'Match each C++ Unit 3 concept with its description.',
              },
              pairs: [
                { id: 'p1', left: 'struct', right: { id: 'Tipe gabungan dengan field publik default', en: 'Composite type with public fields by default' } },
                { id: 'p2', left: 'std::vector<T>', right: { id: 'Array dinamis yang aman dikelola', en: 'Managed dynamic array' } },
                { id: 'p3', left: 'T&', right: { id: 'Alias langsung ke variabel asal', en: 'Direct alias to an existing variable' } },
                { id: 'p4', left: 'nullptr', right: { id: 'Literal pointer kosong modern', en: 'Modern null pointer literal' } },
              ],
              conceptHint: {
                id: 'Anggota struct di C++ bersifat public secara default.',
                en: 'Members of a C++ struct default to public access.',
              },
              explanation: {
                id: 'Menggabungkan struct, std::vector, dan referensi adalah dasar pemrograman C++ modern.',
                en: 'Combining structs, std::vector, and references is the core of modern C++.',
              },
            },
            {
              id: 'cpp_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk mengembalikan elemen belakang vektor secara langsung.',
                en: 'Complete the method that directly returns the last element of a vector.',
              },
              codeBefore: 'int lastItem = items.',
              codeAfter: '();',
              options: ['back', 'end', 'last', 'tail'],
              correctAnswer: 'back',
              conceptHint: {
                id: 'Pasangan dari front() adalah metode bernama back().',
                en: 'The counterpart to front() is named back().',
              },
              explanation: {
                id: 'items.back() mengembalikan referensi langsung ke elemen terakhir vektor.',
                en: 'items.back() returns a direct reference to the final element.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u4',
      title: { id: 'Pointer, Smart Pointer & Memori', en: 'Pointers, Smart Pointers & Memory' },
      description: {
        id: 'Pahami alamat memori (&), dereferensi (*), nullptr, serta kepemilikan aman dengan std::unique_ptr.',
        en: 'Understand memory addresses (&), dereferencing (*), nullptr, and safe ownership with std::unique_ptr.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 4: Pointer & Smart Pointer',
          en: 'C++ Unit 4 Cheat Sheet: Pointers & Smart Pointers',
        },
        rules: [
          {
            title: { id: 'Alamat (&) & Dereferensi (*)', en: 'Address (&) & Dereference (*)' },
            description: {
              id: '& mengambil alamat variabel di memori; * membaca atau menulis nilai di alamat tersebut.',
              en: '& takes a variable address; * reads or writes the value stored at that address.',
            },
            syntax: 'int x = 10;\nint* ptr = &x;\n*ptr = 25;',
          },
          {
            title: { id: 'Cek nullptr Sebelum Akses', en: 'Check nullptr Before Dereferencing' },
            description: {
              id: 'Selalu inisialisasi pointer kosong dengan nullptr dan cek if (ptr != nullptr) sebelum dereferensi.',
              en: 'Always initialize empty pointers to nullptr and guard with if (ptr != nullptr).',
            },
            syntax: 'int* p = nullptr;\nif (p != nullptr) { std::cout << *p; }',
          },
          {
            title: { id: 'RAII & std::unique_ptr', en: 'RAII & std::unique_ptr' },
            description: {
              id: 'Gunakan std::make_unique agar memori heap otomatis dibebaskan tanpa manual delete.',
              en: 'Use std::make_unique so heap memory frees automatically without manual delete.',
            },
            syntax: 'auto node = std::make_unique<int>(42);',
          },
        ],
        exampleTitle: { id: 'Contoh Smart Pointer Aman', en: 'Safe Smart Pointer Example' },
        exampleCode: '#include <memory>\nauto score = std::make_unique<int>(100);\nstd::cout << *score;',
      },
      lessons: [
        {
          id: 'cpp_u4_l1',
          title: { id: 'Alamat Memori & Pointer', en: 'Memory Addresses & Pointers' },
          subtitle: {
            id: 'Mengambil alamat dengan &, mengakses nilai dengan *, dan menjaga nullptr.',
            en: 'Take addresses with &, read values with *, and guard nullptr safely.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi pointer int bernama ptr yang menunjuk ke alamat variabel score.',
                en: 'Arrange an int pointer named ptr pointing to the address of score.',
              },
              blocks: ['&score;', 'int*', '=', 'ptr'],
              correctOrder: ['int*', 'ptr', '=', '&score;'],
              conceptHint: {
                id: 'Tipe pointer int* ditulis di depan, lalu nama ptr, =, dan operator alamat &score;.',
                en: 'Start with pointer type int*, then name ptr, =, and address-of &score;.',
              },
              explanation: {
                id: 'int* ptr = &score; menyimpan lokasi memori variabel score ke dalam ptr.',
                en: 'int* ptr = &score; stores the memory address of score inside ptr.',
              },
              mistake_diagnosis: {
                id: 'Pointer bertipe int* harus menerima alamat variabel dengan operator & (&score;), bukan nilainya langsung.',
                en: 'An int* pointer must receive an address via & (&score;), not a raw integer value.',
              },
            },
            {
              id: 'cpp_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Inisialisasi pointer kosong memakai literal pointer null modern C++11.',
                en: 'Initialize an empty pointer with the modern C++11 null pointer literal.',
              },
              codeBefore: 'int* next = ',
              codeAfter: ';',
              options: ['nullptr', 'NULL_PTR', 'none', 'nil'],
              correctAnswer: 'nullptr',
              conceptHint: {
                id: 'Kata kunci tujuh huruf pengganti makro NULL di C++ modern.',
                en: 'The seven-letter keyword replacing the old NULL macro in modern C++.',
              },
              explanation: {
                id: 'nullptr bersifat type-safe dan tidak pernah rancu dengan bilangan bulat 0.',
                en: 'nullptr is type-safe and never ambiguous with integer 0.',
              },
              mistake_diagnosis: {
                id: 'C++ modern memakai kata kunci nullptr (huruf kecil semua), bukan nil atau none.',
                en: 'Modern C++ uses the lowercase keyword nullptr, not nil or none.',
              },
            },
            {
              id: 'cpp_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mendereferensikan nullptr (menyebabkan crash / undefined behavior).',
                en: 'Tap the line dereferencing nullptr (causing a crash / undefined behavior).',
              },
              codeLines: [
                'int* ptr = nullptr;',
                'int safe = 5;',
                'std::cout << *ptr;',
                'std::cout << safe;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Membaca *ptr ketika ptr bernilai nullptr tidak pernah aman.',
                en: 'Evaluating *ptr when ptr is nullptr is always undefined behavior.',
              },
              explanation: {
                id: 'Baris 3 mendereferensikan *ptr yang masih nullptr; selalu cek if (ptr != nullptr) dulu.',
                en: 'Line 3 dereferences nullptr; always check if (ptr != nullptr) before reading *ptr.',
              },
              mistake_diagnosis: {
                id: 'Operator * pada pointer yang bernilai nullptr langsung memicu segmentation fault saat runtime.',
                en: 'Applying * to a nullptr triggers a runtime crash (segmentation fault).',
              },
            },
            {
              id: 'cpp_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator pointer C++ dengan fungsinya.',
                en: 'Match each C++ pointer operator with its function.',
              },
              pairs: [
                { id: 'm1', left: '&x', right: { id: 'Mengambil alamat memori variabel x', en: 'Gets the memory address of x' } },
                { id: 'm2', left: '*ptr', right: { id: 'Mengakses nilai di alamat ptr', en: 'Dereferences the value at ptr' } },
                { id: 'm3', left: 'ptr->x', right: { id: 'Akses field struct melalui pointer', en: 'Accesses struct member via pointer' } },
                { id: 'm4', left: 'nullptr', right: { id: 'Pointer kosong yang type-safe', en: 'Type-safe empty pointer literal' } },
              ],
              conceptHint: {
                id: 'Untuk objek struct langsung gunakan titik (.); melalui pointer gunakan panah (->).',
                en: 'Direct struct values use dot (.); pointers to structs use arrow (->).',
              },
              explanation: {
                id: 'Operator &, *, ->, dan nullptr adalah empat alat dasar saat bekerja dengan pointer di C++.',
                en: '&, *, ->, and nullptr are the four core primitives of C++ pointer manipulation.',
              },
              mistake_diagnosis: {
                id: 'Bedakan &x (ambil alamat) dari *ptr (baca isi alamat) serta -> untuk membaca field struct lewat pointer.',
                en: 'Distinguish &x (address-of) from *ptr (dereference) and -> for pointer member access.',
              },
            },
            {
              id: 'cpp_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Akses anggota x dari struct Point melalui pointer p.',
                en: 'Access field x of a Point struct through pointer p.',
              },
              codeBefore: 'Point* p = &origin;\nstd::cout << p',
              codeAfter: 'x;',
              options: ['->', '.', '::', '&'],
              correctAnswer: '->',
              conceptHint: {
                id: 'Pointer ke struct menggunakan operator panah dua karakter.',
                en: 'Pointers to structs use the two-character arrow operator.',
              },
              explanation: {
                id: 'p->x setara dengan (*p).x untuk membaca field x melalui pointer p.',
                en: 'p->x is clean shorthand for (*p).x when accessing members through a pointer.',
              },
              mistake_diagnosis: {
                id: 'Operator titik (.) hanya berlaku pada objek nilai/referensi, bukan pointer; gunakan p->x.',
                en: 'Dot (.) works on values and references, not pointers; use p->x.',
              },
            },
          ],
        },
        {
          id: 'cpp_u4_l2',
          title: { id: 'Smart Pointer & RAII Modern', en: 'Smart Pointers & Modern RAII' },
          subtitle: {
            id: 'Menghindari memory leak memakai std::unique_ptr, std::shared_ptr, dan std::move.',
            en: 'Prevent memory leaks with std::unique_ptr, std::shared_ptr, and std::move.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun alokasi aman heap untuk satu int bernilai 42 memakai std::make_unique.',
                en: 'Arrange safe heap allocation of an int(42) using std::make_unique.',
              },
              blocks: ['=', 'auto ptr', 'std::make_unique<int>(42);'],
              correctOrder: ['auto ptr', '=', 'std::make_unique<int>(42);'],
              conceptHint: {
                id: 'auto otomatis menyimpulkan tipe std::unique_ptr<int> dari sisi kanan.',
                en: 'auto deduces std::unique_ptr<int> cleanly from the right-hand call.',
              },
              explanation: {
                id: 'std::make_unique<int>(42) mengalokasikan memori dan otomatis membebaskannya saat ptr keluar cakupan.',
                en: 'std::make_unique<int>(42) allocates memory and frees it automatically when ptr leaves scope.',
              },
              mistake_diagnosis: {
                id: 'Urutan deklarasinya adalah auto ptr = std::make_unique<int>(42);.',
                en: 'Arrange as auto ptr = std::make_unique<int>(42);.',
              },
            },
            {
              id: 'cpp_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pindahkan kepemilikan std::unique_ptr a ke b tanpa menyalinnya.',
                en: 'Transfer ownership of std::unique_ptr a to b without copying.',
              },
              codeBefore: 'auto b = std::',
              codeAfter: '(a);',
              options: ['move', 'copy', 'clone', 'share'],
              correctAnswer: 'move',
              conceptHint: {
                id: 'unique_ptr tidak boleh disalin; kepemilikannya hanya dapat dipindahkan.',
                en: 'unique_ptr cannot be copied; ownership can only be moved.',
              },
              explanation: {
                id: 'std::move(a) memindahkan kepemilikan ke b dan mengubah a menjadi nullptr.',
                en: 'std::move(a) transfers ownership to b and leaves a cleanly as nullptr.',
              },
              mistake_diagnosis: {
                id: 'std::unique_ptr melarang copy; gunakan std::move(a) untuk memindahkan kepemilikan tunggalnya.',
                en: 'std::unique_ptr forbids copying; call std::move(a) to transfer sole ownership.',
              },
            },
            {
              id: 'cpp_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan memory leak karena new tidak diikuti delete.',
                en: 'Tap the line creating a raw heap allocation without matching cleanup.',
              },
              codeLines: [
                'void run() {',
                '  int* leak = new int(99);',
                '  std::cout << *leak;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Fungsi berakhir tanpa delete leak; maupun smart pointer.',
                en: 'The function returns without deleting leak or using a smart pointer.',
              },
              explanation: {
                id: 'Baris 2 memakai raw new tanpa delete. Di C++ modern, ganti dengan std::make_unique<int>(99).',
                en: 'Line 2 allocates with raw new without delete. Modern C++ prefers std::make_unique<int>(99).',
              },
              mistake_diagnosis: {
                id: 'Setiap raw new tanpa delete menyebabkan memory leak; pakai std::make_unique agar RAII membersihkannya otomatis.',
                en: 'Raw new without delete leaks memory; use std::make_unique for automatic RAII cleanup.',
              },
            },
            {
              id: 'cpp_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep manajemen memori C++ modern dengan artinya.',
                en: 'Match each modern C++ memory concept with its meaning.',
              },
              pairs: [
                { id: 'm1', left: 'std::unique_ptr<T>', right: { id: 'Kepemilikan tunggal otomatis', en: 'Sole automatic ownership' } },
                { id: 'm2', left: 'std::shared_ptr<T>', right: { id: 'Kepemilikan bersama dengan reference count', en: 'Shared ownership via reference count' } },
                { id: 'm3', left: 'RAII', right: { id: 'Resource dibebaskan saat objek keluar scope', en: 'Resource freed when object leaves scope' } },
                { id: 'm4', left: '#include <memory>', right: { id: 'Header standar untuk smart pointer', en: 'Standard header for smart pointers' } },
              ],
              conceptHint: {
                id: 'RAII (Resource Acquisition Is Initialization) adalah prinsip inti keamanan memori C++.',
                en: 'RAII ties resource lifetime directly to stack object scope.',
              },
              explanation: {
                id: 'unique_ptr, shared_ptr, dan prinsip RAII meniadakan mayoritas bug memori di C++.',
                en: 'unique_ptr, shared_ptr, and RAII eliminate most manual memory bugs in C++.',
              },
              mistake_diagnosis: {
                id: 'Bedakan unique_ptr (1 pemilik) dari shared_ptr (pemilik bersama dengan penghitung referensi).',
                en: 'Distinguish unique_ptr (single owner) from shared_ptr (reference-counted shared ownership).',
              },
            },
            {
              id: 'cpp_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Sertakan header standar C++ yang menyediakan std::unique_ptr dan std::make_unique.',
                en: 'Include the standard C++ header providing std::unique_ptr and std::make_unique.',
              },
              codeBefore: '#include <',
              codeAfter: '>',
              options: ['memory', 'pointer', 'heap', 'alloc'],
              correctAnswer: 'memory',
              conceptHint: {
                id: 'Nama header enam huruf dalam bahasa Inggris untuk memori.',
                en: 'The six-letter standard header name for memory utilities.',
              },
              explanation: {
                id: '#include <memory> menyediakan unique_ptr, shared_ptr, weak_ptr, dan make_unique.',
                en: '#include <memory> provides unique_ptr, shared_ptr, weak_ptr, and make_unique.',
              },
              mistake_diagnosis: {
                id: 'Smart pointer C++ didefinisikan di header standar <memory>, bukan <pointer> atau <heap>.',
                en: 'C++ smart pointers live in <memory>, not <pointer> or <heap>.',
              },
            },
          ],
        },
        {
          id: 'cpp_u4_l3',
          title: { id: 'Ujian Unit 4: Pointer & Memori', en: 'Unit 4 Checkpoint: Pointers & Memory' },
          subtitle: {
            id: 'Uji pemahaman pointer, const pointer, nullptr, dan std::unique_ptr.',
            en: 'Verify mastery of pointers, const pointers, nullptr, and std::unique_ptr.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun penjagaan nullptr sebelum mencetak *ptr.',
                en: 'Arrange a nullptr guard before printing *ptr.',
              },
              blocks: ['if', '(ptr != nullptr)', '{ std::cout << *ptr; }'],
              correctOrder: ['if', '(ptr != nullptr)', '{ std::cout << *ptr; }'],
              conceptHint: {
                id: 'Mulai dengan if, kondisi dalam kurung, lalu blok dereferensi aman.',
                en: 'Start with if, the parenthesized check, then the guarded block.',
              },
              explanation: {
                id: 'Memeriksa ptr != nullptr memastikan *ptr hanya dijalankan saat pointer valid.',
                en: 'Guarding with ptr != nullptr ensures *ptr only runs on a valid address.',
              },
              mistake_diagnosis: {
                id: 'Urutan blok kondisi C++ adalah if (ptr != nullptr) { std::cout << *ptr; }.',
                en: 'The C++ guard syntax is if (ptr != nullptr) { std::cout << *ptr; }.',
              },
            },
            {
              id: 'cpp_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Deklarasikan pointer yang hanya boleh membaca nilai int target tanpa mengubahnya.',
                en: 'Declare a pointer that can only read the target int without modifying it.',
              },
              codeBefore: '',
              codeAfter: ' int* view = &score;',
              options: ['const', 'readonly', 'static', 'final'],
              correctAnswer: 'const',
              conceptHint: {
                id: 'Kata kunci lima huruf C++ untuk data yang tidak boleh dimutasi.',
                en: 'The five-letter C++ keyword preventing modification through the pointer.',
              },
              explanation: {
                id: 'const int* view melarang *view = 99; sehingga data asli terlindungi.',
                en: 'const int* view forbids *view = 99;, protecting the pointed-to value.',
              },
              mistake_diagnosis: {
                id: 'C++ menggunakan const (bukan readonly atau final) untuk pointer baca-saja.',
                en: 'C++ uses const (not readonly or final) for read-only pointers.',
              },
            },
            {
              id: 'cpp_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mencoba menyalin std::unique_ptr (dilarang oleh kompiler).',
                en: 'Tap the line attempting to copy a std::unique_ptr (compile error).',
              },
              codeLines: [
                'auto a = std::make_unique<int>(7);',
                'auto b = a;',
                'std::cout << *a;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'std::unique_ptr memiliki copy constructor yang dihapus (deleted).',
                en: 'std::unique_ptr deletes its copy constructor.',
              },
              explanation: {
                id: 'Baris 2 menyalin a ke b; gunakan auto b = std::move(a); atau std::shared_ptr bila butuh kepemilikan bersama.',
                en: 'Line 2 tries to copy a to b; use std::move(a) or std::shared_ptr instead.',
              },
              mistake_diagnosis: {
                id: 'Menyalin unique_ptr (auto b = a;) gagal dikompilasi karena hanya satu unique_ptr boleh memiliki objek tersebut.',
                en: 'Copying a unique_ptr (auto b = a;) fails to compile because ownership must remain exclusive.',
              },
            },
            {
              id: 'cpp_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jenis memori atau pointer C++ dengan karakteristiknya.',
                en: 'Match each C++ memory or pointer concept with its trait.',
              },
              pairs: [
                { id: 'm1', left: 'Stack', right: { id: 'Alokasi otomatis sangat cepat per scope', en: 'Fast automatic scope-bound allocation' } },
                { id: 'm2', left: 'Heap', right: { id: 'Memori dinamis dikelola smart pointer', en: 'Dynamic memory managed via smart pointers' } },
                { id: 'm3', left: 'const T*', right: { id: 'Pointer ke nilai baca-saja', en: 'Pointer to read-only data' } },
                { id: 'm4', left: 'std::move(p)', right: { id: 'Memindahkan kepemilikan tanpa salin', en: 'Transfers ownership without copying' } },
              ],
              conceptHint: {
                id: 'Variabel lokal biasa hidup di Stack dan langsung dibersihkan saat fungsi selesai.',
                en: 'Regular local variables live on the Stack and clean up automatically on return.',
              },
              explanation: {
                id: 'Memilih Stack secara default dan unique_ptr untuk Heap membuat program C++ cepat sekaligus aman.',
                en: 'Defaulting to Stack variables and using unique_ptr for Heap keeps C++ fast and safe.',
              },
              mistake_diagnosis: {
                id: 'Bedakan Stack (otomatis cepat) dan Heap (dinamis, kelola dengan smart pointer).',
                en: 'Distinguish Stack (fast automatic lifetime) from Heap (dynamic, managed with smart pointers).',
              },
            },
            {
              id: 'cpp_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Buat smart pointer dengan kepemilikan bersama untuk objek Course.',
                en: 'Create a reference-counted shared smart pointer for a Course.',
              },
              codeBefore: 'auto shared = std::',
              codeAfter: '<Course>();',
              options: ['make_shared', 'make_unique', 'new_shared', 'share_ptr'],
              correctAnswer: 'make_shared',
              conceptHint: {
                id: 'Pasangan dari std::make_unique untuk kepemilikan bersama.',
                en: 'The shared-ownership counterpart to std::make_unique.',
              },
              explanation: {
                id: 'std::make_shared<Course>() mengalokasikan objek dan control block secara efisien dalam satu alokasi.',
                en: 'std::make_shared<Course>() allocates the object and control block in a single allocation.',
              },
              mistake_diagnosis: {
                id: 'Gunakan std::make_shared<T>() untuk shared_ptr, bukan make_unique atau new_shared.',
                en: 'Use std::make_shared<T>() for shared ownership, not make_unique or new_shared.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u5',
      title: { id: 'Kelas OOP & Algoritma STL', en: 'OOP Classes & STL Algorithms' },
      description: {
        id: 'Rancang kelas C++ dengan konstruktor, member initializer list, metode const, std::map, dan algoritma <algorithm>.',
        en: 'Design C++ classes with constructors, initializer lists, const methods, std::map, and <algorithm> utilities.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 5: OOP & Algoritma STL',
          en: 'C++ Unit 5 Cheat Sheet: OOP & STL Algorithms',
        },
        rules: [
          {
            title: { id: 'Kelas & Initializer List', en: 'Classes & Initializer Lists' },
            description: {
              id: 'Anggota class bersifat private secara default; inisialisasi field di initializer list konstruktor.',
              en: 'Class members default to private; initialize fields via the constructor initializer list.',
            },
            syntax: 'class Hero {\n  int xp;\npublic:\n  Hero(int start) : xp(start) {}\n  int getXp() const { return xp; }\n};',
          },
          {
            title: { id: 'Algoritma STL std::sort', en: 'STL Algorithm std::sort' },
            description: {
              id: 'Gunakan iterator begin() dan end() dari <algorithm> untuk mengurutkan atau mencari data di vector.',
              en: 'Pass begin() and end() iterators to <algorithm> functions like std::sort and std::find.',
            },
            syntax: 'std::sort(nums.begin(), nums.end());',
          },
          {
            title: { id: 'Peta std::unordered_map', en: 'std::unordered_map' },
            description: {
              id: 'Simpan pasangan kunci-nilai dengan pencarian rata-rata O(1) dan cek keberadaan lewat contains() atau count().',
              en: 'Store key-value entries with O(1) average lookup and check presence with contains() or count().',
            },
            syntax: 'std::unordered_map<std::string, int> xp;\nxp["cpp"] = 150;',
          },
        ],
        exampleTitle: { id: 'Contoh Sortir & Lambda C++', en: 'C++ Sort & Lambda Example' },
        exampleCode: '#include <algorithm>\nstd::sort(nums.begin(), nums.end(), [](int a, int b) { return a > b; });',
      },
      lessons: [
        {
          id: 'cpp_u5_l1',
          title: { id: 'Kelas, Konstruktor & Metode Const', en: 'Classes, Constructors & Const Methods' },
          subtitle: {
            id: 'Enkapsulasi private/public, member initializer list, dan metode baca-saja const.',
            en: 'Apply private/public encapsulation, initializer lists, and const member functions.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun metode const bernama getXp yang mengembalikan int xp tanpa mengubah objek.',
                en: 'Arrange a const getter method getXp returning int xp without mutating the object.',
              },
              blocks: ['const', 'int', 'getXp()', '{ return xp; }'],
              correctOrder: ['int', 'getXp()', 'const', '{ return xp; }'],
              conceptHint: {
                id: 'Penanda const untuk metode anggota diletakkan setelah () sebelum kurung kurawal {.',
                en: 'The const qualifier on a member function sits after () and before {.',
              },
              explanation: {
                id: 'int getXp() const berjanji tidak mengubah field objek sehingga aman dipanggil pada const reference.',
                en: 'int getXp() const promises not to mutate members, allowing calls on const references.',
              },
              mistake_diagnosis: {
                id: 'Di C++, const untuk metode baca-saja ditulis setelah getXp(), bukan sebelum int.',
                en: 'In C++, const for a read-only method goes after getXp(), not before int.',
              },
            },
            {
              id: 'cpp_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Buka bagian akses publik di dalam definisi class C++.',
                en: 'Begin the public member section inside a C++ class definition.',
              },
              codeBefore: 'class Learner {\n  int xp;\n',
              codeAfter: ':\n  int getXp() const { return xp; }\n};',
              options: ['public', 'export', 'open', 'visible'],
              correctAnswer: 'public',
              conceptHint: {
                id: 'Label akses C++ diikuti titik dua (:) untuk membuka metode bagi pemanggil luar.',
                en: 'The C++ access specifier followed by a colon (:) exposing methods publicly.',
              },
              explanation: {
                id: 'Di C++, anggota class otomatis private hingga label public: ditulis.',
                en: 'In C++, class members default to private until the public: label appears.',
              },
              mistake_diagnosis: {
                id: 'Gunakan label public: di dalam class C++ agar konstruktor dan metode bisa dipanggil dari luar.',
                en: 'Use the public: label inside a C++ class so callers can invoke its methods.',
              },
            },
            {
              id: 'cpp_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengubah field di dalam metode bertanda const.',
                en: 'Tap the line mutating a member field inside a const member function.',
              },
              codeLines: [
                'class Counter {',
                '  int count = 0;',
                'public:',
                '  int peek() const { count += 1; return count; }',
                '};',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Metode peek() bertanda const sehingga tidak boleh memodifikasi count.',
                en: 'peek() is marked const, so it must not modify count.',
              },
              explanation: {
                id: 'Baris 4 menjalankan count += 1 di dalam metode const yang ditolak kompiler.',
                en: 'Line 4 executes count += 1 inside a const method, causing a compile error.',
              },
              mistake_diagnosis: {
                id: 'Metode bertanda const melarang perubahan field anggota; hapus count += 1 atau hilangkan const.',
                en: 'const member functions forbid modifying fields; remove count += 1 or drop const.',
              },
            },
            {
              id: 'cpp_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep kelas C++ dengan penjelasannya.',
                en: 'Match each C++ class concept with its explanation.',
              },
              pairs: [
                { id: 'm1', left: 'class vs struct', right: { id: 'class default private, struct default public', en: 'class defaults private, struct defaults public' } },
                { id: 'm2', left: ': xp(v)', right: { id: 'Member initializer list konstruktor', en: 'Constructor member initializer list' } },
                { id: 'm3', left: '~Course()', right: { id: 'Destruktor saat objek dihapus', en: 'Destructor run on object destruction' } },
                { id: 'm4', left: 'override', right: { id: 'Cek penimpaan metode virtual induk', en: 'Verifies overriding a virtual base method' } },
              ],
              conceptHint: {
                id: 'Tanda tilde (~) sebelum nama kelas menandai destruktor.',
                en: 'A tilde (~) before the class name marks the destructor.',
              },
              explanation: {
                id: 'Initializer list, destruktor ~, dan override membuat OOP C++ efisien dan aman.',
                en: 'Initializer lists, ~ destructors, and override make C++ OOP efficient and safe.',
              },
              mistake_diagnosis: {
                id: 'Ingat ~Class() adalah destruktor, sedangkan : field(val) adalah member initializer list.',
                en: 'Remember ~Class() is the destructor while : field(val) is the initializer list.',
              },
            },
            {
              id: 'cpp_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tandai metode kelas induk agar bisa ditimpa secara polimorfik oleh subkelas.',
                en: 'Mark a base class method so subclasses can override it polymorphically.',
              },
              codeBefore: 'class Node {\npublic:\n  ',
              codeAfter: ' void run() const {}\n};',
              options: ['virtual', 'abstract', 'override', 'dynamic'],
              correctAnswer: 'virtual',
              conceptHint: {
                id: 'Kata kunci tujuh huruf C++ untuk dynamic dispatch pada metode kelas induk.',
                en: 'The seven-letter C++ keyword enabling dynamic dispatch on base methods.',
              },
              explanation: {
                id: 'virtual memungkinkan pemanggilan lewat pointer/referensi induk menuju implementasi subkelas.',
                en: 'virtual enables dynamic dispatch to subclass implementations through base references.',
              },
              mistake_diagnosis: {
                id: 'Di C++, kelas induk memakai virtual sedangkan subkelas memakai override.',
                en: 'In C++, the base method uses virtual while the subclass marks its method override.',
              },
            },
          ],
        },
        {
          id: 'cpp_u5_l2',
          title: { id: 'Algoritma STL & Lambda', en: 'STL Algorithms & Lambdas' },
          subtitle: {
            id: 'Mengurutkan, mencari, dan memetakan std::vector memakai <algorithm> dan lambda [].',
            en: 'Sort, search, and count in std::vector with <algorithm> and [] lambdas.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan std::sort untuk mengurutkan seluruh vektor scores secara naik.',
                en: 'Arrange std::sort to sort the entire scores vector in ascending order.',
              },
              blocks: ['scores.end());', 'std::sort(', 'scores.begin(),'],
              correctOrder: ['std::sort(', 'scores.begin(),', 'scores.end());'],
              conceptHint: {
                id: 'Algoritma STL menerima rentang iterator [begin(), end()).',
                en: 'STL algorithms take an iterator range from begin() to end().',
              },
              explanation: {
                id: 'std::sort(scores.begin(), scores.end()); mengurutkan vektor di tempat dalam O(n log n).',
                en: 'std::sort(scores.begin(), scores.end()); sorts the vector in-place in O(n log n).',
              },
              mistake_diagnosis: {
                id: 'Argumen pertama std::sort harus scores.begin() lalu diikuti scores.end().',
                en: 'Pass scores.begin() first and scores.end() second to std::sort.',
              },
            },
            {
              id: 'cpp_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Sertakan header STL yang menyediakan std::sort, std::find, dan std::count_if.',
                en: 'Include the STL header providing std::sort, std::find, and std::count_if.',
              },
              codeBefore: '#include <',
              codeAfter: '>',
              options: ['algorithm', 'sort', 'stl', 'iterator'],
              correctAnswer: 'algorithm',
              conceptHint: {
                id: 'Header standar C++ yang memuat puluhan algoritma koleksi.',
                en: 'The standard C++ header housing collection algorithms.',
              },
              explanation: {
                id: '#include <algorithm> adalah rumah bagi sort, find, transform, dan count_if.',
                en: '#include <algorithm> defines sort, find, transform, and count_if.',
              },
              mistake_diagnosis: {
                id: 'Fungsi std::sort berada di header standar <algorithm>, bukan <sort> atau <stl>.',
                en: 'std::sort is declared in <algorithm>, not <sort> or <stl>.',
              },
            },
            {
              id: 'cpp_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris lambda C++ yang gagal menangkap variabel lokal threshold di dalam [].',
                en: 'Tap the C++ lambda line failing to capture local variable threshold inside [].',
              },
              codeLines: [
                'int threshold = 80;',
                'auto passed = [](int s) {',
                '  return s >= threshold;',
                '};',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Capture list [] yang kosong melarang lambda membaca variabel lokal threshold dari luar.',
                en: 'An empty capture list [] forbids reading the outer local variable threshold.',
              },
              explanation: {
                id: 'Baris 2 seharusnya [threshold](int s) agar variabel lokal threshold tersedia di dalam badan lambda.',
                en: 'Line 2 should capture [threshold](int s) so threshold is accessible inside the lambda.',
              },
              mistake_diagnosis: {
                id: 'Lambda C++ hanya dapat membaca variabel luar jika ditangkap di dalam kurung siku, seperti [threshold].',
                en: 'C++ lambdas can only read outer locals explicitly captured in brackets, such as [threshold].',
              },
            },
            {
              id: 'cpp_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas STL C++ dengan fungsinya.',
                en: 'Match each C++ STL utility with its job.',
              },
              pairs: [
                { id: 'm1', left: 'std::sort(b, e)', right: { id: 'Mengurutkan rentang elemen', en: 'Sorts an iterator range' } },
                { id: 'm2', left: 'std::find(b, e, val)', right: { id: 'Mencari iterator elemen val', en: 'Finds iterator to matching val' } },
                { id: 'm3', left: 'std::unordered_map', right: { id: 'Tabel hash kunci-nilai cepat', en: 'Fast hash-based key-value map' } },
                { id: 'm4', left: '[x](int n) { return n + x; }', right: { id: 'Lambda menangkap x by-value', en: 'Lambda capturing x by value' } },
              ],
              conceptHint: {
                id: 'std::find mengembalikan iterator end() jika nilai yang dicari tidak ditemukan.',
                en: 'std::find returns the end() iterator when the target value is not found.',
              },
              explanation: {
                id: 'Menguasai algoritma STL, unordered_map, dan lambda memangkas loop manual yang rawan bug.',
                en: 'Using STL algorithms, unordered_map, and lambdas eliminates error-prone manual loops.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan std::find untuk pencarian nilai dan [x](...) untuk lambda yang menangkap x.',
                en: 'Match std::find to searching and [x](...) to a by-value lambda capture.',
              },
            },
            {
              id: 'cpp_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Cek apakah std::find berhasil menemukan nilai 50 di dalam vektor nums.',
                en: 'Check whether std::find located 50 inside nums.',
              },
              codeBefore: 'auto it = std::find(nums.begin(), nums.end(), 50);\nbool found = (it != nums.',
              codeAfter: '());',
              options: ['end', 'back', 'last', 'null'],
              correctAnswer: 'end',
              conceptHint: {
                id: 'Jika pencarian gagal, iterator yang dikembalikan sama dengan batas akhir rentang.',
                en: 'When not found, the returned iterator equals the past-the-end sentinel.',
              },
              explanation: {
                id: 'it != nums.end() bernilai true jika elemen 50 ditemukan di dalam vektor.',
                en: 'it != nums.end() is true whenever 50 was found in the vector.',
              },
              mistake_diagnosis: {
                id: 'Iterator penanda "tidak ditemukan" di STL selalu container.end(), bukan back() atau null.',
                en: 'The STL not-found sentinel is always container.end(), never back() or null.',
              },
            },
          ],
        },
        {
          id: 'cpp_u5_l3',
          title: { id: 'Ujian Akhir C++: OOP & STL Modern', en: 'C++ Final Checkpoint: OOP & Modern STL' },
          subtitle: {
            id: 'Selesaikan ujian puncak Unit 5 untuk menuntaskan seluruh jalur kursus C++.',
            en: 'Complete the Unit 5 final checkpoint to master the full C++ track.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun konstruktor Score dengan initializer list yang mengisi field value dari parameter v.',
                en: 'Arrange a Score constructor using an initializer list setting value from v.',
              },
              blocks: [': value(v)', 'Score(int v)', '{}'],
              correctOrder: ['Score(int v)', ': value(v)', '{}'],
              conceptHint: {
                id: 'Member initializer list diawali titik dua setelah parameter konstruktor sebelum {}.',
                en: 'The initializer list starts with a colon after the parameter list and before {}.',
              },
              explanation: {
                id: 'Score(int v) : value(v) {} menginisialisasi field langsung tanpa konstruksi default tambahan.',
                en: 'Score(int v) : value(v) {} initializes value directly with zero wasted default construction.',
              },
              mistake_diagnosis: {
                id: 'Urutan konstruktor C++ adalah Score(int v) lalu : value(v) lalu badan {}.',
                en: 'C++ constructor order is Score(int v), then : value(v), then body {}.',
              },
            },
            {
              id: 'cpp_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan std::string_view atau const reference agar iterasi range-for pada vector string tidak menyalin tiap teks.',
                en: 'Complete the range-for loop so reading strings from names avoids copying each string.',
              },
              codeBefore: 'for (const std::string',
              codeAfter: ' name : names) { std::cout << name; }',
              options: ['&', '*', '&&', '[]'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Referensi const (const T&) menghindari penyalinan pada setiap iterasi.',
                en: 'A const reference (const T&) avoids copying on every iteration.',
              },
              explanation: {
                id: 'for (const std::string& name : names) membaca setiap string langsung dari memorinya tanpa salinan.',
                en: 'for (const std::string& name : names) reads each string in place with zero copies.',
              },
              mistake_diagnosis: {
                id: 'Tanpa tanda &, loop menyalin seluruh std::string tiap iterasi; tambahkan & menjadi const std::string&.',
                en: 'Without &, every iteration copies the std::string; add & to make it const std::string&.',
              },
            },
            {
              id: 'cpp_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru melempar atau menangkap exception tanpa referensi const.',
                en: 'Tap the catch line slicing std::exception by value instead of catching by const reference.',
              },
              codeLines: [
                'try {',
                '  riskyWork();',
                '} catch (std::exception e) {',
                '  std::cerr << e.what();',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Menangkap exception by-value menyebabkan object slicing dan menyalin objek error.',
                en: 'Catching exceptions by value causes object slicing and unnecessary copies.',
              },
              explanation: {
                id: 'Baris 3 seharusnya catch (const std::exception& e) agar informasi kelas turunan tetap utuh.',
                en: 'Line 3 should be catch (const std::exception& e) to avoid slicing derived exceptions.',
              },
              mistake_diagnosis: {
                id: 'Praktik baku C++ selalu menangkap exception lewat const reference: catch (const std::exception& e).',
                en: 'Idiomatic C++ always catches exceptions by const reference: catch (const std::exception& e).',
              },
            },
            {
              id: 'cpp_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan praktik C++ modern dengan manfaat utamanya.',
                en: 'Match each modern C++ practice with its core benefit.',
              },
              pairs: [
                { id: 'm1', left: 'const T&', right: { id: 'Baca objek besar tanpa salinan', en: 'Reads large objects with zero copies' } },
                { id: 'm2', left: 'std::unique_ptr', right: { id: 'Bebaskan memori heap otomatis', en: 'Frees heap memory automatically' } },
                { id: 'm3', left: 'constexpr', right: { id: 'Hitung konstanta saat kompilasi', en: 'Evaluates constants at compile time' } },
                { id: 'm4', left: 'std::optional<T>', right: { id: 'Nilai yang boleh kosong tanpa pointer', en: 'Nullable value without raw pointers' } },
              ],
              conceptHint: {
                id: 'std::optional<T> mewakili hasil yang mungkin ada atau kosong (std::nullopt) secara aman.',
                en: 'std::optional<T> safely represents a value that may or may not be present.',
              },
              explanation: {
                id: 'const T&, unique_ptr, constexpr, dan std::optional menjadikan kode C++ modern aman dan sangat cepat.',
                en: 'const T&, unique_ptr, constexpr, and std::optional make modern C++ both safe and fast.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan constexpr (evaluasi compile-time) dan std::optional<T> (nilai opsional aman tanpa pointer).',
                en: 'Match constexpr to compile-time evaluation and std::optional<T> to safe optional values.',
              },
            },
            {
              id: 'cpp_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Deklarasikan konstanta kompilasi MAX_STARS yang dievaluasi saat compile time.',
                en: 'Declare compile-time constant MAX_STARS evaluated during compilation.',
              },
              codeBefore: '',
              codeAfter: ' int MAX_STARS = 3;',
              options: ['constexpr', 'final', 'volatile', 'extern'],
              correctAnswer: 'constexpr',
              conceptHint: {
                id: 'Kata kunci C++11 gabungan dari const dan expression.',
                en: 'The C++11 keyword combining const and expression.',
              },
              explanation: {
                id: 'constexpr int MAX_STARS = 3; menjamin nilainya diketahui dan dioptimalkan saat kompilasi.',
                en: 'constexpr int MAX_STARS = 3; guarantees compile-time evaluation and optimization.',
              },
              mistake_diagnosis: {
                id: 'Gunakan constexpr untuk konstanta compile-time di C++ modern.',
                en: 'Use constexpr for compile-time constants in modern C++.',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const cppCourse: Course = composeExpandedCourse(
  baseCppCourse,
  cppExpansion,
  cppAdvanced,
  cppMastery,
  cppCapstone
);

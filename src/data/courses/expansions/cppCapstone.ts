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

export const cppCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'C++20 Ranges, Memori Aman & Produksi',
    'C++20 Ranges, Safe Memory & Production'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari iostream & RAII hingga C++20 Concepts, Konkurensi, std::span, constexpr, dan Ujian Final.',
    '16 complete units (80 levels): from iostream & RAII to C++20 Concepts, Concurrency, std::span, constexpr, and the Final Boss.'
  ),
  capstoneUnits: [
    buildUnit({
      id: 'cpp_u13',
      title: t('C++20 Concepts & Constraints', 'C++20 Concepts & Constraints'),
      description: t(
        'Batasi template secara jelas dengan concept, klausa requires, std::integral, dan parameter constrained auto.',
        'Constrain templates cleanly using concept, requires clauses, std::integral, and constrained auto parameters.'
      ),
      cheatTitle: t(
        'Ringkasan C++ Unit 13: C++20 Concepts',
        'C++ Unit 13 Cheat Sheet: C++20 Concepts'
      ),
      rules: [
        {
          title: t('Template dengan std::integral', 'Templates with std::integral'),
          description: t(
            'Ganti typename dengan konsep seperti std::integral agar error template singkat dan jelas.',
            'Replace typename with a concept like std::integral for clear, short template errors.'
          ),
          syntax: 'template<std::integral T>\nT twice(T x) { return x * 2; }',
        },
        {
          title: t('Definisi Custom concept', 'Custom concept Definitions'),
          description: t(
            'Gunakan concept dan requires-expression untuk memeriksa operasi valid pada tipe T.',
            'Use concept with a requires-expression to assert valid operations on type T.'
          ),
          syntax: 'template<typename T>\nconcept Addable = requires(T a, T b) { a + b; };',
        },
        {
          title: t('Klausa requires pada Fungsi', 'Trailing requires Clauses'),
          description: t(
            'Klausa requires dapat membatasi fungsi dengan ekspresi boolean compile-time atau konsep.',
            'A requires clause constrains a function using compile-time booleans or concepts.'
          ),
          syntax: 'template<typename T>\nrequires std::floating_point<T>\nT half(T x);',
        },
        {
          title: t('Constrained auto (Ringkas)', 'Constrained auto Parameters'),
          description: t(
            'C++20 mengizinkan penulisan abbreviated function template memakai konsep di depan auto.',
            'C++20 enables abbreviated function templates by placing a concept before auto.'
          ),
          syntax: 'auto inc(std::integral auto n) { return n + 1; }',
        },
      ],
      exampleTitle: t('Contoh Custom Concept & Constrained auto', 'Custom Concept & Constrained auto Example'),
      exampleCode:
        '#include <concepts>\n#include <iostream>\n\ntemplate<typename T>\nconcept Numeric = std::integral<T> ||\n  std::floating_point<T>;\n\nauto double_it(Numeric auto x) { return x * 2; }\n\nint main() { std::cout << double_it(21); }',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'cpp_u13_l1',
          title: t('Header <concepts> & std::integral', '<concepts> Header & std::integral'),
          subtitle: t(
            'Mengganti SFINAE rumit dengan batasan konsep C++20 yang mudah dibaca.',
            'Replace cryptic SFINAE with readable C++20 concept constraints.'
          ),
          questions: [
            qArrange(
              'cpp_u13_l1_q1',
              t(
                'Susun header template fungsi yang hanya menerima tipe bilangan bulat C++20.',
                'Arrange a function template header accepting only C++20 integral types.'
              ),
              ['template<', 'std::integral T>', 'T triple(T n)', '{ return n * 3; }'],
              t(
                'Konsep std::integral menggantikan kata kunci typename di dalam template<...>.',
                'The std::integral concept directly replaces typename inside template<...>.'
              ),
              t(
                'template<std::integral T> membatasi T agar hanya menerima int, long, char, bool, dan tipe integral lain.',
                'template<std::integral T> restricts T to integral types like int, long, and short.'
              ),
              t(
                'Pastikan template<std::integral T> berada di depan tanda tangan fungsi T triple(T n).',
                'Ensure template<std::integral T> precedes the function signature T triple(T n).'
              )
            ),
            qFill(
              'cpp_u13_l1_q2',
              t(
                'Lengkapi header standar C++20 yang menyediakan std::integral dan std::same_as.',
                'Complete the C++20 standard header providing std::integral and std::same_as.'
              ),
              '#include <',
              '>',
              ['concepts', 'type_traits', 'constraints', 'requires'],
              'concepts',
              t(
                'Nama headernya berbentuk jamak bahasa Inggris dari konsep.',
                'The header name is the English plural of concept.'
              ),
              t(
                '#include <concepts> menyediakan konsep inti seperti std::integral, std::floating_point, dan std::derived_from.',
                '#include <concepts> provides core concepts like std::integral, std::floating_point, and std::derived_from.'
              ),
              t(
                'Header <type_traits> menyediakan traits lama (std::is_integral_v), sedangkan konsep ada di <concepts>.',
                '<type_traits> holds older traits like std::is_integral_v; C++20 concepts live in <concepts>.'
              )
            ),
            qPredict(
              'cpp_u13_l1_q3',
              t(
                'Apa yang terjadi saat fungsi template berikut dipanggil dengan argumen 3.14?',
                'What happens when this constrained template function is called with 3.14?'
              ),
              '#include <concepts>\ntemplate<std::integral T>\nT mask(T x) { return x & 1; }\nint main() { return mask(3.14); }',
              ['Error kompilasi: constraint std::integral tidak terpenuhi', '3.14 dikonversi otomatis ke int 3', 'Mengembalikan 1 di runtime', 'Undefined behavior'],
              'Error kompilasi: constraint std::integral tidak terpenuhi',
              t(
                '3.14 bertipe double sehingga tidak memenuhi konsep std::integral<double>.',
                '3.14 has type double, which fails to satisfy std::integral<double>.'
              ),
              t(
                'Kompiler langsung menolak panggilan mask(3.14) dengan pesan pendek bahwa constraint tidak terpenuhi.',
                'The compiler rejects mask(3.14) immediately with a concise unsatisfied-constraint error.'
              ),
              t(
                'Konsep C++20 memeriksa kelayakan argumen di batas panggilan tanpa mengonversi tipe template secara implisit.',
                'C++20 concepts check template arguments at the call site without implicit template deduction conversions.'
              )
            ),
            qBool(
              'cpp_u13_l1_q4',
              t(
                'Evaluasi biaya performa runtime dari penggunaan C++20 Concepts.',
                'Evaluate the runtime performance cost of using C++20 Concepts.'
              ),
              t(
                'Evaluasi C++20 concept dan klausa requires terjadi 100% saat kompilasi tanpa menambah overhead runtime.',
                'C++20 concepts and requires clauses are evaluated 100% at compile time with zero runtime overhead.'
              ),
              true,
              t(
                'Konsep hanya memandu overload resolution dan validasi template di tahap kompilasi.',
                'Concepts only guide overload resolution and template validation during compilation.'
              ),
              t(
                'Benar! Tidak ada instruksi mesin tambahan yang dihasilkan oleh concept di biner akhir.',
                'True! Concepts emit zero extra machine instructions in the compiled binary.'
              ),
              t(
                'Inilah filosofi zero-cost abstraction C++: keamanan tipe lebih baik dengan kecepatan identik.',
                'This follows C++ zero-cost abstraction: stronger compile-time checks at identical runtime speed.'
              )
            ),
            qType(
              'cpp_u13_l1_q5',
              'cpp',
              t(
                'Ketik klausa C++20 yang membatasi template T harus memenuhi std::floating_point<T>.',
                'Type the C++20 clause constraining template T to satisfy std::floating_point<T>.'
              ),
              ['requires std::floating_point<T>'],
              t(
                'Gunakan kata kunci requires diikuti std::floating_point<T>.',
                'Use the requires keyword followed by std::floating_point<T>.'
              ),
              t(
                'requires std::floating_point<T> memastikan fungsi hanya diinstansiasi untuk float, double, atau long double.',
                'requires std::floating_point<T> ensures the function instantiates only for float, double, or long double.'
              ),
              t(
                'Periksa ejaan requires (dengan s) dan tanda <T> pada std::floating_point<T>.',
                'Check spelling of requires (with s) and <T> on std::floating_point<T>.'
              ),
              {
                codePrefix: 'template<typename T>\n',
                codeSuffix: '\nT half(T x) { return x / 2; }',
                placeholder: 'requires std::floating_point<T>',
                helperChips: ['requires', 'std::floating_point', '<T>'],
              }
            ),
          ],
        },
        {
          id: 'cpp_u13_l2',
          title: t('Custom concept & requires-Expression', 'Custom concepts & requires-Expressions'),
          subtitle: t(
            'Mendefinisikan syarat operasi dan tipe kembalian khusus untuk API generik.',
            'Define custom operation and return-type constraints for generic APIs.'
          ),
          questions: [
            qBug(
              'cpp_u13_l2_q1',
              t(
                'Ketuk baris yang keliru karena lupa tanda titik koma (;) di akhir definisi concept.',
                'Tap the line with a syntax error missing the semicolon at the end of a concept definition.'
              ),
              [
                'template<typename T>',
                'concept HasSize = requires(T c) {',
                '  c.size();',
                '}',
                'int main() { return 0; }',
              ],
              3,
              t(
                'Definisi concept adalah deklarasi C++ yang wajib diakhiri titik koma setelah kurung kurawal tutup.',
                'A concept definition is a C++ declaration that must end with a semicolon after its closing brace.'
              ),
              t(
                'Baris 4 membutuhkan titik koma: }; seperti halnya definisi struct atau alias.',
                'Line 4 needs a trailing semicolon: }; just like a struct or alias declaration.'
              ),
              t(
                'Selalu akhiri blok requires { ... }; pada definisi concept dengan tanda titik koma.',
                'Always end a requires { ... }; block in a concept definition with a semicolon.'
              )
            ),
            qMatch(
              'cpp_u13_l2_q2',
              t(
                'Cocokkan sintaks di dalam requires-expression dengan jenis pemeriksaannya.',
                'Match each requires-expression item with what it checks.'
              ),
              [
                ['a + b;', 'Cek ekspresi a + b valid', 'Checks expression a + b compiles'],
                ['{ c.size() } -> std::integral;', 'Cek hasil memenuhi konsep', 'Checks return type satisfies concept'],
                ['typename T::value_type;', 'Cek tipe bersarang ada', 'Checks nested member type exists'],
                ['requires sizeof(T) <= 8;', 'Cek syarat boolean compile-time', 'Checks compile-time boolean predicate'],
              ],
              t(
                'Bedakan simple requirement, compound requirement ({...} ->), type requirement, dan nested requires.',
                'Distinguish simple, compound ({...} ->), type, and nested requires items.'
              ),
              t(
                'Empat bentuk requirement ini memungkinkan pemeriksaan kontrak tipe yang sangat ekspresif.',
                'These four requirement forms express rich compile-time type contracts cleanly.'
              ),
              t(
                'Perhatikan bentuk compound requirement: ekspresi dibungkus { ... } lalu diikuti -> Concept.',
                'Notice compound requirements wrap the expression in { ... } followed by -> Concept.'
              )
            ),
            qMulti(
              'cpp_u13_l2_q3',
              t(
                'Pilih SEMUA operator logika yang valid untuk menggabungkan konsep di dalam definisi concept.',
                'Select ALL logical operators valid for composing concepts inside a concept definition.'
              ),
              [
                ['a', '&& (konjungsi: kedua konsep harus terpenuhi)', '&& (conjunction: both concepts must hold)'],
                ['b', '|| (disjungsi: salah satu konsep terpenuhi)', '|| (disjunction: either concept holds)'],
                ['c', '! (negasi pada ekspresi boolean constraint)', '! (negation on boolean constraint expressions)'],
                ['d', '== untuk membandingkan dua nama konsep langsung', '== to compare two concept names directly'],
              ],
              ['a', 'b', 'c'],
              t(
                'Konsep C++20 dikomposisikan dengan konjungsi && dan disjungsi || (serta negasi boolean).',
                'C++20 concepts compose using conjunction &&, disjunction ||, and boolean negation.'
              ),
              t(
                'Kombinasi && dan || juga mendukung concept subsumption saat overload resolution.',
                'Composing with && and || also enables concept subsumption during overload resolution.'
              ),
              t(
                'Gunakan std::same_as<T, U> untuk memeriksa kesamaan dua tipe, bukan operator == pada konsep.',
                'Use std::same_as<T, U> to test type equality rather than applying == to concepts.'
              )
            ),
            qFill(
              'cpp_u13_l2_q4',
              t(
                'Lengkapi kata kunci C++20 untuk mendefinisikan nama batasan template Printable.',
                'Complete the C++20 keyword defining the template constraint Printable.'
              ),
              'template<typename T>\n',
              ' Printable = requires(T x) { std::cout << x; };',
              ['concept', 'constraint', 'interface', 'protocol'],
              'concept',
              t(
                'Kata kunci baru C++20 tujuh huruf untuk mendeklarasikan predikat tipe bernama.',
                'The seven-letter C++20 keyword declaring a named type predicate.'
              ),
              t(
                'concept Printable = requires(T x) { ... }; menciptakan konsep bernama yang dapat dipakai ulang.',
                'concept Printable = requires(T x) { ... }; creates a reusable named concept.'
              ),
              t(
                'C++20 memakai kata kunci concept (bukan interface atau protocol).',
                'C++20 uses the keyword concept (not interface or protocol).'
              )
            ),
            qPredict(
              'cpp_u13_l2_q5',
              t(
                'Apa output dari pengecekan konsep Hashable/Addable pada tipe int dan struct kosong berikut?',
                'What does evaluating Addable on int and an empty struct print?'
              ),
              '#include <iostream>\ntemplate<typename T>\nconcept Addable = requires(T a, T b) { a + b; };\nstruct Empty {};\nint main() {\n  std::cout << Addable<int> << " " << Addable<Empty>;\n}',
              ['1 0', 'true false', '0 1', 'Error kompilasi'],
              '1 0',
              t(
                'Konsep dievaluasi menjadi bool compile-time (true/false), dan std::cout default mencetak bool sebagai 1 atau 0.',
                'Concepts evaluate to compile-time bools, and default std::cout prints bools as 1 and 0.'
              ),
              t(
                'int mendukung operator + (true -> 1), sedangkan struct Empty tidak (false -> 0), sehingga tercetak "1 0".',
                'int supports operator + (true -> 1), while Empty does not (false -> 0), printing "1 0".'
              ),
              t(
                'Tanpa std::boolalpha, std::cout selalu menampilkan true sebagai 1 dan false sebagai 0.',
                'Without std::boolalpha, std::cout prints true as 1 and false as 0.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u13_l3',
          title: t('Constrained auto & Overload', 'Constrained auto & Overloading'),
          subtitle: t(
            'Menulis fungsi generik super ringkas dengan constrained auto dan overload lebih spesifik.',
            'Write ultra-concise generic functions with constrained auto and refined overloads.'
          ),
          questions: [
            qType(
              'cpp_u13_l3_q1',
              'cpp',
              t(
                'Ketik tipe parameter C++20 constrained auto untuk menerima sembarang tipe integral bernama x.',
                'Type the C++20 constrained auto parameter accepting any integral type named x.'
              ),
              ['std::integral auto x'],
              t(
                'Letakkan konsep std::integral tepat sebelum auto dan nama parameter x.',
                'Place the concept std::integral right before auto and parameter name x.'
              ),
              t(
                'auto square(std::integral auto x) adalah abbreviated function template yang setara template<std::integral T>.',
                'auto square(std::integral auto x) is an abbreviated template equivalent to template<std::integral T>.'
              ),
              t(
                'Urutan yang benar adalah: <Concept> auto <namaParameter>.',
                'The right order is always: <Concept> auto <paramName>.'
              ),
              {
                codePrefix: 'auto square(',
                codeSuffix: ') { return x * x; }',
                placeholder: 'std::integral auto x',
                helperChips: ['std::integral', 'auto', 'x'],
              }
            ),
            qArrange(
              'cpp_u13_l3_q2',
              t(
                'Susun fungsi ringkas C++20 yang menerima dua nilai floating_point dan mengembalikan rata-ratanya.',
                'Arrange an abbreviated C++20 function accepting two floating_point values and returning their average.'
              ),
              ['auto avg(', 'std::floating_point auto a,', 'std::floating_point auto b)', '{ return (a + b) / 2; }'],
              t(
                'Gunakan auto sebagai return type diikuti dua parameter std::floating_point auto.',
                'Use auto return type followed by two std::floating_point auto parameters.'
              ),
              t(
                'Masing-masing parameter constrained auto dapat menyimpulkan tipe floating_point berbeda (mis. float dan double).',
                'Each constrained auto parameter can deduce independently (for example float and double).'
              ),
              t(
                'Ingat bahwa setiap parameter auto terpisah membuat parameter template independen.',
                'Note that each auto parameter introduces its own independent template parameter.'
              )
            ),
            qBug(
              'cpp_u13_l3_q3',
              t(
                'Ketuk baris yang keliru karena kata kunci auto diletakkan sebelum nama konsep.',
                'Tap the line with invalid C++20 syntax placing auto before the concept name.'
              ),
              [
                '#include <concepts>',
                'auto add(auto std::integral a, int b) {',
                '  return a + b;',
                '}',
              ],
              1,
              t(
                'Dalam constrained auto, nama konsep selalu datang sebelum auto.',
                'In constrained auto syntax, the concept name must precede auto.'
              ),
              t(
                'Baris 2 terbalik (auto std::integral a); yang benar adalah std::integral auto a.',
                'Line 2 reverses the order (auto std::integral a); it must be std::integral auto a.'
              ),
              t(
                'Ingat polanya seperti deklarasi variabel: std::integral auto val = compute();.',
                'Remember the pattern mirrors variable declarations: std::integral auto val = compute();.'
              )
            ),
            qBool(
              'cpp_u13_l3_q4',
              t(
                'Evaluasi apakah constrained auto juga dapat dipakai untuk mendeklarasikan variabel lokal.',
                'Evaluate whether constrained auto can also constrain local variable declarations.'
              ),
              t(
                'Di C++20, menulis std::integral auto count = get_count(); sah dan otomatis gagal kompilasi bila get_count() mengembalikan double.',
                'In C++20, writing std::integral auto count = get_count(); is valid and fails compilation if get_count() returns double.'
              ),
              true,
              t(
                'Constrained placeholder types bekerja pada parameter fungsi, return type, dan variabel lokal.',
                'Constrained placeholder types work on parameters, return types, and local variables.'
              ),
              t(
                'Benar! std::integral auto count = ... mendokumentasikan dan memverifikasi tipe deduksi secara statis.',
                'True! std::integral auto count = ... documents and enforces the deduced type statically.'
              ),
              t(
                'Manfaatkan constrained auto pada variabel lokal bila ingin tetap ringkas namun menjaga kontrak tipe.',
                'Use constrained auto on local variables for concise code that still enforces type contracts.'
              )
            ),
            qMulti(
              'cpp_u13_l3_q5',
              t(
                'Pilih SEMUA keuntungan utama C++20 Concepts dibanding std::enable_if (SFINAE lama).',
                'Select ALL major advantages of C++20 Concepts over legacy std::enable_if (SFINAE).'
              ),
              [
                ['a', 'Pesan error kompilasi jauh lebih singkat dan menunjuk constraint yang gagal', 'Much shorter compiler errors pointing directly to the failed constraint'],
                ['b', 'Sintaks mudah dibaca serta mendukung overload lebih spesifik lewat subsumption', 'Readable syntax with cleaner overload priority via concept subsumption'],
                ['c', 'Dapat dipakai langsung pada constrained auto untuk parameter dan variabel', 'Works directly with constrained auto on parameters and local variables'],
                ['d', 'Menggantikan pemeriksaan tipe compile-time menjadi pemeriksaan dinamis saat runtime', 'Replaces compile-time checks with dynamic runtime type checks'],
              ],
              ['a', 'b', 'c'],
              t(
                'Concepts tetap 100% compile-time tanpa menyentuh performa runtime.',
                'Concepts remain 100% compile-time with no dynamic runtime overhead.'
              ),
              t(
                'Error jelas, subsumption overload, dan constrained auto membuat template C++20 jauh lebih ramah.',
                'Clear errors, overload subsumption, and constrained auto make C++20 templates far friendlier.'
              ),
              t(
                'Bila target proyek adalah C++20 atau lebih baru, selalu pilih concept daripada std::enable_if.',
                'When targeting C++20 or newer, prefer concepts over std::enable_if.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u13_l4',
          title: t('Ujian Unit: C++20 Concepts', 'Unit Checkpoint: C++20 Concepts'),
          subtitle: t(
            'Verifikasi kemampuan menulis concept, requires, dan constrained auto yang bersih.',
            'Verify your skill with concept, requires clauses, and constrained auto.'
          ),
          questions: [
            qMatch(
              'cpp_u13_l4_q1',
              t(
                'Cocokkan sintaks C++20 Concepts dengan perannya.',
                'Match each C++20 Concepts syntax with its role.'
              ),
              [
                ['template<std::integral T>', 'Batasi parameter template T', 'Constrain template parameter T'],
                ['concept C = requires(...){};', 'Definisikan konsep kustom baru', 'Define a custom named concept'],
                ['std::integral auto x', 'Abbreviated template parameter', 'Abbreviated template parameter'],
                ['{ x.size() } -> std::integral;', 'Compound return constraint', 'Compound return-type constraint'],
              ],
              t(
                'Hubungkan masing-masing pola kode dengan kategori fitur C++20 Concepts.',
                'Match each code pattern to its C++20 Concepts category.'
              ),
              t(
                'Keempat sintaks ini membentuk toolkit lengkap pemrograman generik C++20 modern.',
                'These four forms complete the modern C++20 generic programming toolkit.'
              ),
              t(
                'Ingat bahwa compound requirement memakai { expr } -> Concept; di dalam blok requires.',
                'Remember compound requirements use { expr } -> Concept; inside a requires block.'
              )
            ),
            qPredict(
              'cpp_u13_l4_q2',
              t(
                'Overload mana yang dipilih kompiler saat memanggil describe(42) berikut?',
                'Which overload does the compiler choose when calling describe(42)?'
              ),
              '#include <concepts>\n#include <iostream>\nvoid describe(auto x) { std::cout << "any"; }\nvoid describe(std::integral auto x) { std::cout << "int"; }\nint main() { describe(42); }',
              ['int', 'any', 'Error ambigu', 'Tidak mencetak apa pun'],
              'int',
              t(
                'Overload dengan std::integral auto lebih terbatasi (more constrained) daripada auto polos.',
                'The std::integral auto overload is more constrained than unconstrained auto.'
              ),
              t(
                'Aturan subsumption C++20 otomatis memilih overload yang lebih spesifik sehingga mencetak "int".',
                'C++20 constraint ordering automatically picks the more specific overload and prints "int".'
              ),
              t(
                'Tidak perlu lagi tag-dispatch rumit; overload lebih constrained otomatis diprioritaskan.',
                'No manual tag dispatch needed; the more constrained overload wins automatically.'
              )
            ),
            qBug(
              'cpp_u13_l4_q3',
              t(
                'Ketuk baris yang keliru karena memakai requires tanpa mengulang requires saat memakai requires-expression langsung di klausa fungsi.',
                'Tap the line with the famous C++20 mistake: a single requires before a requires-expression instead of requires requires.'
              ),
              [
                'template<typename T>',
                'requires (T a, T b) { a + b; }',
                'T sum(T a, T b) {',
                '  return a + b;',
                '}',
              ],
              1,
              t(
                'requires pertama adalah klausa; untuk menulis requires-expression langsung, harus requires requires(...) { ... } (atau pakai named concept).',
                'The first requires starts the clause; an inline requires-expression needs requires requires(...) or a named concept.'
              ),
              t(
                'Baris 2 gagal kompilasi; definisikan named concept Addable terlebih dahulu lalu tulis requires Addable<T>.',
                'Line 2 fails to compile; define a named concept Addable first and write requires Addable<T>.'
              ),
              t(
                'Hindari requires requires ad-hoc di produksi; selalu beri nama bermakna dengan concept.',
                'Avoid ad-hoc requires requires in production; always extract a named concept.'
              )
            ),
            qType(
              'cpp_u13_l4_q4',
              'cpp',
              t(
                'Ketik konsep standar C++20 yang memeriksa apakah tipe T sama persis dengan int.',
                'Type the standard C++20 concept checking that T is the exact same type as int.'
              ),
              ['std::same_as<T, int>', 'std::same_as<int, T>'],
              t(
                'Konsep di header <concepts> bernama std::same_as dengan dua argumen tipe.',
                'The <concepts> concept is named std::same_as taking two type arguments.'
              ),
              t(
                'std::same_as<T, int> bersifat simetris dan bernilai true hanya bila T persis int.',
                'std::same_as<T, int> is symmetric and true only when T is identically int.'
              ),
              t(
                'Periksa garis bawah pada same_as dan namespace std::.',
                'Check the underscore in same_as and the std:: namespace.'
              ),
              {
                codePrefix: 'static_assert(',
                codeSuffix: ');',
                placeholder: 'std::same_as<T, int>',
                helperChips: ['std::same_as', '<', 'T, int', '>'],
              }
            ),
            qMulti(
              'cpp_u13_l4_q5',
              t(
                'Pilih SEMUA tipe C++ yang memenuhi konsep std::integral<T>.',
                'Select ALL C++ types that satisfy the std::integral<T> concept.'
              ),
              [
                ['a', 'int dan unsigned long', 'int and unsigned long'],
                ['b', 'bool dan char', 'bool and char'],
                ['c', 'double dan float', 'double and float'],
                ['d', 'std::int64_t', 'std::int64_t'],
              ],
              ['a', 'b', 'd'],
              t(
                'Di C++, bool, char, dan semua tipe integer bertanda/tak-bertanda termasuk integral; float/double adalah floating_point.',
                'In C++, bool, char, and signed/unsigned integers are integral; float/double are floating_point.'
              ),
              t(
                'int, unsigned long, bool, char, dan std::int64_t memenuhi std::integral; float/double tidak.',
                'int, unsigned long, bool, char, and std::int64_t satisfy std::integral; float/double do not.'
              ),
              t(
                'Jika ingin mengecualikan bool, gabungkan: std::integral<T> && !std::same_as<T, bool>.',
                'To exclude bool, write: std::integral<T> && !std::same_as<T, bool>.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'cpp_u14',
      title: t('Konkurensi C++', 'C++ Concurrency'),
      description: t(
        'Jalankan thread aman dengan std::jthread, lindungi data bersama via std::mutex dan std::lock_guard, serta hitung bebas-kunci memakai std::atomic.',
        'Run threads safely with std::jthread, protect shared state via std::mutex and std::lock_guard, and count lock-free with std::atomic.'
      ),
      cheatTitle: t(
        'Ringkasan C++ Unit 14: Konkurensi Modern',
        'C++ Unit 14 Cheat Sheet: Modern Concurrency'
      ),
      rules: [
        {
          title: t('RAII Thread dengan std::jthread', 'RAII Threads with std::jthread'),
          description: t(
            'std::jthread (C++20) otomatis memanggil join() di destruktor sehingga tidak memicu std::terminate.',
            'std::jthread (C++20) automatically calls join() in its destructor, avoiding std::terminate.'
          ),
          syntax: 'std::jthread worker([&] { work(); });',
        },
        {
          title: t('Kunci RAII std::lock_guard', 'RAII Locking with std::lock_guard'),
          description: t(
            'std::lock_guard mengunci std::mutex saat dibuat dan otomatis membuka kunci saat keluar scope.',
            'std::lock_guard locks a std::mutex on construction and unlocks it automatically on scope exit.'
          ),
          syntax: 'std::lock_guard<std::mutex> lk(mtx);',
        },
        {
          title: t('Anti-Deadlock std::scoped_lock', 'Deadlock-Free std::scoped_lock'),
          description: t(
            'std::scoped_lock mengunci beberapa mutex sekaligus dengan algoritma bebas deadlock.',
            'std::scoped_lock acquires multiple mutexes simultaneously using a deadlock-avoidance algorithm.'
          ),
          syntax: 'std::scoped_lock lock(mtxA, mtxB);',
        },
        {
          title: t('Penghitung Aman std::atomic', 'Safe Counters with std::atomic'),
          description: t(
            'std::atomic<int> menyediakan operasi increment dan load/store bebas data race tanpa mutex.',
            'std::atomic<int> provides data-race-free increments and loads/stores without a mutex.'
          ),
          syntax: 'std::atomic<int> hits{0};\nhits.fetch_add(1);',
        },
      ],
      exampleTitle: t('Contoh std::jthread & std::atomic', 'std::jthread & std::atomic Example'),
      exampleCode:
        '#include <atomic>\n#include <iostream>\n#include <thread>\n\nint main() {\n  std::atomic<int> total{0};\n  { std::jthread t([&] { total.fetch_add(5); }); }\n  std::cout << total.load() << "\\n";\n}',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'cpp_u14_l1',
          title: t('std::thread vs std::jthread', 'std::thread vs std::jthread'),
          subtitle: t(
            'Menghindari crash std::terminate dengan prinsip RAII C++20 std::jthread.',
            'Avoid std::terminate crashes using C++20 RAII std::jthread.'
          ),
          questions: [
            qArrange(
              'cpp_u14_l1_q1',
              t(
                'Susun kode C++ untuk membuat std::thread dan menunggunya selesai dengan aman.',
                'Arrange C++ code creating a std::thread and joining it safely.'
              ),
              ['std::thread t(', '[] { work(); });', 't.join();'],
              t(
                'Buat std::thread dengan callable lalu wajib panggil t.join() sebelum t keluar scope.',
                'Construct std::thread with a callable and call t.join() before t leaves scope.'
              ),
              t(
                't.join() memblokir thread pemanggil sampai thread worker selesai mengeksekusi work().',
                't.join() blocks the caller until the worker thread finishes executing work().'
              ),
              t(
                'Jika t tidak di-join atau di-detach sebelum destruksi, std::thread memanggil std::terminate().',
                'Destroying a joinable std::thread without join() or detach() calls std::terminate().'
              )
            ),
            qFill(
              'cpp_u14_l1_q2',
              t(
                'Lengkapi tipe thread C++20 yang otomatis melakukan join() di destruktornya.',
                'Complete the C++20 thread class that automatically joins on destruction.'
              ),
              'std::',
              ' worker([] { process(); });',
              ['jthread', 'thread', 'athread', 'rthread'],
              'jthread',
              t(
                'Huruf j di depan thread merupakan singkatan dari joining thread.',
                'The leading j in front of thread stands for joining thread.'
              ),
              t(
                'std::jthread menerapkan RAII penuh dan juga mendukung pembatalan kooperatif lewat std::stop_token.',
                'std::jthread enforces RAII auto-joining and adds cooperative cancellation via std::stop_token.'
              ),
              t(
                'Di C++20 ke atas, selalu utamakan std::jthread dibanding std::thread mentah.',
                'In C++20 and newer, always prefer std::jthread over raw std::thread.'
              )
            ),
            qPredict(
              'cpp_u14_l1_q3',
              t(
                'Apa yang terjadi ketika objek std::thread (bukan jthread) keluar scope tanpa join() atau detach()?',
                'What happens when a joinable std::thread (not jthread) leaves scope without join() or detach()?'
              ),
              '#include <thread>\nvoid run() {\n  std::thread t([] {});\n}\nint main() { run(); }',
              ['std::terminate() dipanggil (program abort)', 'Thread otomatis di-join diam-diam', 'Thread otomatis di-detach', 'Error kompilasi'],
              'std::terminate() dipanggil (program abort)',
              t(
                'Destruktor std::thread sengaja menghentikan seluruh program jika t.joinable() masih true.',
                '~thread() intentionally calls std::terminate() if t.joinable() is still true.'
              ),
              t(
                'Karena run() tidak memanggil t.join() ataupun t.detach(), destruktor ~thread() langsung memicu std::terminate().',
                'Because run() neither joins nor detaches t, ~thread() immediately invokes std::terminate().'
              ),
              t(
                'Gunakan std::jthread (C++20) agar destruktor selalu aman memanggil join() bahkan saat terjadi exception.',
                'Use std::jthread (C++20) so destruction always safely joins even when exceptions unwind.'
              )
            ),
            qBool(
              'cpp_u14_l1_q4',
              t(
                'Evaluasi cara meneruskan variabel berdasarkan referensi ke konstruktor std::thread / std::jthread.',
                'Evaluate how to pass a variable by reference to std::thread or std::jthread.'
              ),
              t(
                'Untuk meneruskan argumen lewat referensi ke fungsi target std::thread, argumen tersebut perlu dibungkus dengan std::ref(x).',
                'To pass an argument by reference to a std::thread target function, wrap it with std::ref(x).'
              ),
              true,
              t(
                'Konstruktor std::thread secara default menyalin seluruh argumennya ke penyimpanan internal thread.',
                'The std::thread constructor copies all arguments into internal thread storage by default.'
              ),
              t(
                'Benar! std::ref(x) meneruskan reference_wrapper sehingga fungsi worker menerima referensi asli.',
                'True! std::ref(x) forwards a reference_wrapper so the worker receives the real reference.'
              ),
              t(
                'Pastikan objek x hidup lebih lama daripada thread agar tidak terjadi dangling reference.',
                'Ensure x outlives the thread so the worker never touches a dangling reference.'
              )
            ),
            qType(
              'cpp_u14_l1_q5',
              'cpp',
              t(
                'Ketik pemanggilan metode pada std::thread worker untuk menunggu thread selesai.',
                'Type the method call on std::thread worker to wait until it finishes.'
              ),
              ['worker.join();', 'worker.join()'],
              t(
                'Panggil metode join() pada objek worker.',
                'Invoke the join() member function on worker.'
              ),
              t(
                'worker.join() menunggu eksekusi worker selesai dan membebaskan handle thread dengan aman.',
                'worker.join() waits for worker to finish and releases its thread handle safely.'
              ),
              t(
                'Periksa ejaan: worker.join(); (bukan wait() atau await()).',
                'Check spelling: worker.join(); (not wait() or await()).'
              ),
              {
                codePrefix: 'std::thread worker(task);\n',
                placeholder: 'worker.join();',
                helperChips: ['worker.', 'join', '();'],
              }
            ),
          ],
        },
        {
          id: 'cpp_u14_l2',
          title: t('std::mutex, lock_guard & scoped_lock', 'std::mutex, lock_guard & scoped_lock'),
          subtitle: t(
            'Mencegah data race dan deadlock dengan penguncian berbasis RAII.',
            'Eliminate data races and deadlocks with RAII lock wrappers.'
          ),
          questions: [
            qBug(
              'cpp_u14_l2_q1',
              t(
                'Ketuk baris yang berisiko meninggalkan mutex terkunci selamanya jika baris berikutnya melempar exception.',
                'Tap the line that risks leaving the mutex locked forever if an exception is thrown afterward.'
              ),
              [
                'void push_safe(std::vector<int>& v, std::mutex& m, int x) {',
                '  m.lock();',
                '  v.push_back(x);',
                '  m.unlock();',
                '}',
              ],
              1,
              t(
                'Memanggil m.lock() manual tidak aman terhadap exception (jika push_back throw, m.unlock() terlewati).',
                'Manual m.lock() is not exception-safe (if push_back throws, m.unlock() is skipped).'
              ),
              t(
                'Baris 2 seharusnya diganti std::lock_guard<std::mutex> lk(m); agar mutex pasti terbuka saat keluar scope.',
                'Line 2 should be replaced by std::lock_guard<std::mutex> lk(m); for guaranteed RAII unlock.'
              ),
              t(
                'Aturan emas C++: jangan pernah panggil mutex.lock()/unlock() manual; selalu pakai lock_guard atau scoped_lock.',
                'Golden C++ rule: never call mutex.lock()/unlock() manually; always use lock_guard or scoped_lock.'
              )
            ),
            qMatch(
              'cpp_u14_l2_q2',
              t(
                'Cocokkan tipe kunci <mutex> C++ dengan kelebihan spesifiknya.',
                'Match each C++ <mutex> lock type with its specific strength.'
              ),
              [
                ['std::lock_guard', 'Kunci RAII ringan satu mutex', 'Lightweight RAII single-mutex lock'],
                ['std::scoped_lock', 'Kunci multi-mutex bebas deadlock', 'Deadlock-free multi-mutex lock'],
                ['std::unique_lock', 'Bisa unlock manual & condition_variable', 'Supports unlock & condition_variable'],
                ['std::shared_mutex', 'Banyak pembaca, satu penulis', 'Multiple readers, single writer'],
              ],
              t(
                'Cocokkan fleksibilitas tiap pembungkus kunci dengan skenario sinkronisasinya.',
                'Pair each lock wrapper capability with its synchronization scenario.'
              ),
              t(
                'std::scoped_lock menjadi pilihan utama untuk 1 atau lebih mutex, dan unique_lock untuk condition_variable.',
                'std::scoped_lock handles one or more mutexes safely, while unique_lock pairs with condition_variable.'
              ),
              t(
                'Ingat: std::condition_variable::wait() mewajibkan std::unique_lock, bukan lock_guard.',
                'Remember: std::condition_variable::wait() requires std::unique_lock, not lock_guard.'
              )
            ),
            qMulti(
              'cpp_u14_l2_q3',
              t(
                'Pilih SEMUA kondisi yang mendefinisikan data race (undefined behavior) di C++.',
                'Select ALL conditions that together constitute a data race (undefined behavior) in C++.'
              ),
              [
                ['a', 'Dua atau lebih thread mengakses lokasi memori yang sama secara bersamaan', 'Two or more threads access the same memory location concurrently'],
                ['b', 'Setidaknya salah satu akses tersebut berupa operasi tulis (write)', 'At least one of those accesses is a write'],
                ['c', 'Akses dilakukan tanpa sinkronisasi (bukan atomic dan tidak dilindungi mutex)', 'Accesses are unsynchronized (non-atomic and unguarded by a mutex)'],
                ['d', 'Dua thread hanya membaca (read-only) sebuah const std::vector bersama', 'Two threads concurrently read a shared const std::vector'],
              ],
              ['a', 'b', 'c'],
              t(
                'Pembacaan bersamaan (concurrent reads) terhadap data const tanpa modifikasi sepenuhnya aman dari data race.',
                'Concurrent reads of immutable data with no writers are completely free of data races.'
              ),
              t(
                'Data race terjadi saat akses memori sama + minimal satu tulis + tanpa mutex/atomic.',
                'A data race occurs when concurrent accesses to the same memory include a write without synchronization.'
              ),
              t(
                'Lindungi setiap state bersama yang dapat dimutasi dengan mutex atau gunakan std::atomic.',
                'Protect every mutable shared variable with a mutex or make it std::atomic.'
              )
            ),
            qFill(
              'cpp_u14_l2_q4',
              t(
                'Lengkapi pengunci RAII C++17 untuk mengunci dua mutex (m1, m2) sekaligus tanpa deadlock.',
                'Complete the C++17 RAII lock that safely locks two mutexes (m1, m2) without deadlock.'
              ),
              'std::',
              ' lk(m1, m2);',
              ['scoped_lock', 'lock_guard', 'unique_lock', 'multi_lock'],
              'scoped_lock',
              t(
                'Pembungkus kunci C++17 yang menerima banyak mutex secara variadik dengan CTAD.',
                'The C++17 variadic lock wrapper supporting CTAD across multiple mutexes.'
              ),
              t(
                'std::scoped_lock lk(m1, m2); mengunci keduanya dengan urutan aman deadlock dan melepasnya saat keluar scope.',
                'std::scoped_lock lk(m1, m2); acquires both deadlock-free and unlocks them on scope exit.'
              ),
              t(
                'lock_guard hanya menerima satu mutex; untuk dua atau lebih mutex gunakan std::scoped_lock.',
                'lock_guard only accepts one mutex; use std::scoped_lock for two or more mutexes.'
              )
            ),
            qPredict(
              'cpp_u14_l2_q5',
              t(
                'Kapan mutex mtx dilepaskan pada potongan kode dengan blok scope { ... } berikut?',
                'When is mutex mtx unlocked in this code using an inner { ... } scope block?'
              ),
              'void log_item(std::mutex& mtx) {\n  {\n    std::lock_guard lk(mtx);\n    write_shared();\n  }\n  heavy_local_work();\n}',
              ['Tepat sebelum heavy_local_work() dimulai', 'Setelah heavy_local_work() selesai', 'Tidak pernah dilepaskan', 'Sebelum write_shared()'],
              'Tepat sebelum heavy_local_work() dimulai',
              t(
                'Destruktor lk berjalan tepat pada kurung kurawal tutup } dari blok dalam.',
                'The destructor of lk runs right at the closing brace } of the inner scope.'
              ),
              t(
                'Memperkecil scope lock_guard dengan { ... } melepas mutex sebelum heavy_local_work() agar thread lain tidak menunggu.',
                'Limiting lock_guard to { ... } releases mtx before heavy_local_work(), minimizing lock contention.'
              ),
              t(
                'Selalu jaga critical section sesingkat mungkin agar paralelisme thread tetap tinggi.',
                'Always keep critical sections as narrow as possible to maximize thread parallelism.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u14_l3',
          title: t('std::atomic<T> & Bebas Data Race', 'std::atomic<T> & Lock-Free Safety'),
          subtitle: t(
            'Mengelola flag dan penghitung antar-thread secara cepat tanpa kunci mutex.',
            'Manage cross-thread flags and counters quickly without mutex locks.'
          ),
          questions: [
            qType(
              'cpp_u14_l3_q1',
              'cpp',
              t(
                'Ketik deklarasi variabel atomic bertipe int bernama count bernilai awal 0.',
                'Type the declaration for an atomic int variable named count initialized to 0.'
              ),
              ['std::atomic<int> count{0};', 'std::atomic<int> count = 0;', 'std::atomic<int> count(0);'],
              t(
                'Gunakan template std::atomic<int> dari header <atomic>.',
                'Use the std::atomic<int> template from <atomic>.'
              ),
              t(
                'std::atomic<int> count{0}; menjamin operasi baca, tulis, dan increment aman lintas thread.',
                'std::atomic<int> count{0}; guarantees thread-safe reads, writes, and increments.'
              ),
              t(
                'Periksa tanda sudut <int> pada std::atomic<int> dan titik koma penutup.',
                'Check angle brackets <int> on std::atomic<int> and the trailing semicolon.'
              ),
              {
                placeholder: 'std::atomic<int> count{0};',
                helperChips: ['std::atomic<int>', 'count', '{0}', ';'],
              }
            ),
            qArrange(
              'cpp_u14_l3_q2',
              t(
                'Susun loop dua jthread yang masing-masing menambah penghitung atomic hits secara aman.',
                'Arrange code launching a jthread that safely increments atomic counter hits.'
              ),
              ['std::atomic<int> hits{0};', 'std::jthread t(', '[&] {', 'hits.fetch_add(1); });'],
              t(
                'Deklarasikan std::atomic<int> hits{0}; lalu jalankan std::jthread yang memanggil hits.fetch_add(1).',
                'Declare std::atomic<int> hits{0}; then spawn a std::jthread calling hits.fetch_add(1).'
              ),
              t(
                'fetch_add(1) menambah nilai secara atomik dan mengembalikan nilai sebelumnya.',
                'fetch_add(1) atomically increments the value and returns the previous value.'
              ),
              t(
                'Pastikan deklarasi hits berada sebelum lambda [&] menangkapnya.',
                'Ensure hits is declared before the [&] lambda captures it.'
              )
            ),
            qBug(
              'cpp_u14_l3_q3',
              t(
                'Ketuk baris yang tetap memiliki data race karena baca dan tulis dipisah menjadi dua operasi atomic terpisah.',
                'Tap the line that still has a race condition because load and store are split instead of one atomic fetch_add.'
              ),
              [
                'std::atomic<int> n{0};',
                'void bump() {',
                '  int cur = n.load();',
                '  n.store(cur + 1);',
                '}',
              ],
              3,
              t(
                'Antara n.load() dan n.store(cur + 1), thread lain bisa ikut mengubah n sehingga satu kenaikan hilang (lost update).',
                'Between n.load() and n.store(cur + 1), another thread can modify n, causing a lost update.'
              ),
              t(
                'Baris 4 menimpa perubahan thread lain; ganti baris 3-4 dengan satu operasi atomik n.fetch_add(1) atau ++n.',
                'Line 4 can overwrite another thread update; replace lines 3-4 with atomic n.fetch_add(1) or ++n.'
              ),
              t(
                'Selalu gunakan operasi read-modify-write tunggal seperti ++n atau fetch_add(1) untuk increment atomic.',
                'Always use a single read-modify-write operation like ++n or fetch_add(1) for atomic increments.'
              )
            ),
            qBool(
              'cpp_u14_l3_q4',
              t(
                'Evaluasi apakah std::atomic<T> boleh disalin (copy-constructed) secara langsung.',
                'Evaluate whether std::atomic<T> objects can be copied directly.'
              ),
              t(
                'Objek std::atomic<int> tidak dapat di-copy (copy constructor dihapus); gunakan .load() untuk membaca nilainya.',
                'std::atomic<int> is non-copyable (copy constructor is deleted); call .load() to read its value.'
              ),
              true,
              t(
                'Menyalin dua lokasi atomic sekaligus bukan operasi atomik tunggal, sehingga C++ menghapus copy constructor-nya.',
                'Copying between two atomic locations is not a single atomic operation, so C++ deletes copy construction.'
              ),
              t(
                'Benar! Untuk menyalin nilai ke int biasa, baca dengan int snap = counter.load();.',
                'True! To read the value into a plain int, call int snap = counter.load();.'
              ),
              t(
                'Gunakan referensi (std::atomic<int>&) bila ingin meneruskan objek atomic ke fungsi atau thread.',
                'Pass std::atomic<int>& by reference when sharing an atomic object across functions or threads.'
              )
            ),
            qMulti(
              'cpp_u14_l3_q5',
              t(
                'Pilih SEMUA skenario di mana std::atomic lebih cocok daripada std::mutex.',
                'Select ALL scenarios where std::atomic is preferred over std::mutex.'
              ),
              [
                ['a', 'Flag berhenti sederhana seperti std::atomic<bool> running{true}', 'A simple stop flag like std::atomic<bool> running{true}'],
                ['b', 'Penghitung metrik tunggal seperti std::atomic<int> requests{0}', 'A single metrics counter like std::atomic<int> requests{0}'],
                ['c', 'Menjaga konsistensi dua std::vector dan satu std::map secara bersamaan', 'Keeping two std::vectors and a std::map mutually consistent'],
                ['d', 'Menghindari biaya tidur/bangun OS saat hanya menaikkan satu integer', 'Avoiding OS lock/sleep overhead when merely incrementing one integer'],
              ],
              ['a', 'b', 'd'],
              t(
                'Invarian multi-struktur seperti dua vector dan satu map membutuhkan std::mutex untuk transaksi atomik.',
                'Multi-container invariants like two vectors and a map require a std::mutex for atomic consistency.'
              ),
              t(
                'std::atomic unggul untuk flag boolean dan penghitung tunggal; mutex untuk struktur data kompleks.',
                'std::atomic excels for boolean flags and single counters; mutex protects complex data structures.'
              ),
              t(
                'Jangan memaksakan atomic untuk menjaga beberapa variabel yang saling terkait; gunakan std::mutex.',
                'Never stretch atomics to guard multi-variable invariants; reach for std::mutex instead.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u14_l4',
          title: t('Ujian Unit: Konkurensi C++', 'Unit Checkpoint: C++ Concurrency'),
          subtitle: t(
            'Uji penguasaan jthread, mutex, scoped_lock, dan atomic bebas data race.',
            'Prove mastery of jthread, mutex, scoped_lock, and data-race-free atomics.'
          ),
          questions: [
            qMatch(
              'cpp_u14_l4_q1',
              t(
                'Cocokkan primitif konkurensi C++ dengan perannya.',
                'Match each C++ concurrency primitive with its role.'
              ),
              [
                ['std::jthread', 'Thread RAII otomatis join', 'RAII auto-joining thread'],
                ['std::mutex', 'Kunci eksklusif data bersama', 'Exclusive lock for shared data'],
                ['std::scoped_lock', 'Kunci RAII bebas deadlock', 'Deadlock-free RAII lock'],
                ['std::atomic<int>', 'Counter bebas race tanpa kunci', 'Lock-free race-free counter'],
              ],
              t(
                'Kaitkan tiap komponen standar <thread>, <mutex>, dan <atomic> dengan fungsinya.',
                'Pair each <thread>, <mutex>, and <atomic> primitive with its responsibility.'
              ),
              t(
                'Keempat primitif ini merupakan tulang punggung pemrograman multi-thread C++ modern yang aman.',
                'These four primitives form the backbone of safe modern C++ multithreading.'
              ),
              t(
                'Periksa kembali perbedaan std::jthread (manajemen thread) dan std::scoped_lock (manajemen kunci).',
                'Review std::jthread (thread lifecycle) versus std::scoped_lock (mutex lifecycle).'
              )
            ),
            qPredict(
              'cpp_u14_l4_q2',
              t(
                'Apa output yang dijamin tercetak oleh program std::atomic berikut?',
                'What output is guaranteed by this std::atomic program?'
              ),
              '#include <atomic>\n#include <iostream>\n#include <thread>\nint main() {\n  std::atomic<int> x{10};\n  { std::jthread a([&]{ x += 5; });\n    std::jthread b([&]{ x += 7; }); }\n  std::cout << x.load();\n}',
              ['22', '15', '17', 'Undefined behavior'],
              '22',
              t(
                'Kedua jthread di-join otomatis saat keluar blok { ... }, dan += pada atomic bebas data race.',
                'Both jthreads join automatically at }, and atomic += is free of data races.'
              ),
              t(
                '10 + 5 + 7 menghasilkan 22 secara deterministik sebelum std::cout << x.load() dijalankan.',
                '10 + 5 + 7 deterministically produces 22 before std::cout << x.load() executes.'
              ),
              t(
                'Karena blok { ... } berakhir sebelum cout, kedua thread pasti sudah selesai 100%.',
                'Because the inner { ... } block exits before cout, both threads are guaranteed finished.'
              )
            ),
            qBug(
              'cpp_u14_l4_q3',
              t(
                'Ketuk baris yang menciptakan objek lock_guard sementara (tanpa nama variabel) sehingga mutex langsung terbuka di baris yang sama!',
                'Tap the line creating an unnamed temporary lock_guard that immediately unlocks on the same line!'
              ),
              [
                'void update(std::mutex& m, int& shared) {',
                '  std::lock_guard<std::mutex>(m);',
                '  shared += 1;',
                '}',
              ],
              1,
              t(
                'Tanpa nama variabel seperti lk, objek lock_guard sementara langsung dihancurkan di titik koma akhir baris 2.',
                'Without a variable name like lk, the temporary lock_guard is destroyed at the semicolon on line 2.'
              ),
              t(
                'Baris 2 mengunci lalu langsung membuka m sebelum shared += 1; beri nama variabel: std::lock_guard lk(m);.',
                'Line 2 locks and immediately unlocks m before shared += 1; name it: std::lock_guard lk(m);.'
              ),
              t(
                'Selalu beri nama variabel (mis. lk atau guard) pada lock_guard dan scoped_lock agar bertahan hingga akhir scope.',
                'Always give lock_guard and scoped_lock a variable name so they live until scope exit.'
              )
            ),
            qType(
              'cpp_u14_l4_q4',
              'cpp',
              t(
                'Ketik metode atomic pada objek counter untuk menaikkan nilainya sebesar 1 secara atomik.',
                'Type the atomic method call on counter to add 1 atomically.'
              ),
              ['counter.fetch_add(1);', 'counter.fetch_add(1)', '++counter;', '++counter'],
              t(
                'Gunakan metode fetch_add(1) atau operator ++ pada counter.',
                'Use fetch_add(1) or the ++ operator on counter.'
              ),
              t(
                'counter.fetch_add(1) melakukan read-modify-write atomik yang aman di seluruh thread.',
                'counter.fetch_add(1) performs a thread-safe atomic read-modify-write increment.'
              ),
              t(
                'Periksa garis bawah pada fetch_add(1).',
                'Check the underscore in fetch_add(1).'
              ),
              {
                placeholder: 'counter.fetch_add(1);',
                helperChips: ['counter.', 'fetch_add(', '1', ');'],
              }
            ),
            qMulti(
              'cpp_u14_l4_q5',
              t(
                'Pilih SEMUA kebiasaan emas untuk menulis kode multi-thread C++ yang aman.',
                'Select ALL golden habits for writing safe multithreaded C++ code.'
              ),
              [
                ['a', 'Gunakan std::jthread (C++20) agar thread tidak lupa di-join saat exception', 'Use std::jthread (C++20) so threads always join even on exceptions'],
                ['b', 'Gunakan std::scoped_lock / std::lock_guard alih-alih lock()/unlock() manual', 'Use std::scoped_lock / std::lock_guard instead of manual lock()/unlock()'],
                ['c', 'Gunakan std::atomic untuk flag dan penghitung tunggal lintas thread', 'Use std::atomic for single cross-thread flags and counters'],
                ['d', 'Akses int biasa secara paralel tanpa kunci agar program lebih cepat', 'Mutate a plain int across threads without synchronization for speed'],
              ],
              ['a', 'b', 'c'],
              t(
                'Mutasi int non-atomic dari banyak thread adalah undefined behavior, bukan optimasi.',
                'Mutating a non-atomic int across threads is undefined behavior, never an optimization.'
              ),
              t(
                'RAII thread, RAII lock, dan std::atomic menjaga program C++ cepat sekaligus deterministik.',
                'RAII threads, RAII locks, and std::atomic keep C++ programs both fast and deterministic.'
              ),
              t(
                'Selalu jalankan ThreadSanitizer (-fsanitize=thread) di CI untuk mendeteksi data race.',
                'Run ThreadSanitizer (-fsanitize=thread) in CI to catch subtle data races early.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'cpp_u15',
      title: t('std::span, constexpr & Zero-Cost', 'std::span, constexpr & Zero-Cost'),
      description: t(
        'Hindari alokasi heap tak perlu dengan std::span<const int> dan std::string_view, hitung di kompilasi lewat constexpr/consteval, serta tangani error dengan std::expected.',
        'Avoid needless heap allocations using std::span<const int> and std::string_view, compute at compile time via constexpr/consteval, and handle errors with std::expected.'
      ),
      cheatTitle: t(
        'Ringkasan C++ Unit 15: span, constexpr & expected',
        'C++ Unit 15 Cheat Sheet: span, constexpr & expected'
      ),
      rules: [
        {
          title: t('Non-Owning View std::span', 'Non-Owning View std::span'),
          description: t(
            'std::span<const int> meminjam array C, std::array, atau std::vector tanpa menyalin data.',
            'std::span<const int> borrows C arrays, std::array, or std::vector with zero copies.'
          ),
          syntax: 'int sum(std::span<const int> nums);',
        },
        {
          title: t('Teks Tanpa Alokasi string_view', 'Zero-Copy std::string_view'),
          description: t(
            'std::string_view menyimpan pointer dan panjang teks saja tanpa menyalin ke heap.',
            'std::string_view stores only a pointer and length with zero heap allocations.'
          ),
          syntax: 'bool has_tag(std::string_view s);',
        },
        {
          title: t('Evaluasi Compile-Time constexpr / consteval', 'Compile-Time constexpr / consteval'),
          description: t(
            'constexpr boleh jalan di compile-time atau runtime, sedangkan consteval wajib compile-time.',
            'constexpr may run at compile time or runtime, whereas consteval must run at compile time.'
          ),
          syntax: 'consteval int sq(int n) { return n * n; }',
        },
        {
          title: t('Error Eksplisit std::expected', 'Explicit Errors with std::expected'),
          description: t(
            'std::expected<T, E> (C++23) mengembalikan nilai sukses T atau objek error E tanpa exception.',
            'std::expected<T, E> (C++23) returns either a success value T or an error E without exceptions.'
          ),
          syntax: 'std::expected<int, std::string> parse(\n  std::string_view s\n);',
        },
      ],
      exampleTitle: t('Contoh std::span & consteval', 'std::span & consteval Example'),
      exampleCode:
        '#include <iostream>\n#include <span>\n#include <vector>\n\nconsteval int scale() { return 10; }\nint total(std::span<const int> xs) {\n  int s = 0;\n  for (int x : xs) s += x;\n  return s;\n}\nint main() {\n  std::vector<int> v{1, 2, 3};\n  std::cout << total(v) * scale();\n}',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'cpp_u15_l1',
          title: t('std::span & std::string_view', 'std::span & std::string_view'),
          subtitle: t(
            'Menerima irisan memori kontinu tanpa alokasi heap dan tanpa menyalin kontainer.',
            'Accept contiguous memory slices with zero heap allocations and zero copies.'
          ),
          questions: [
            qArrange(
              'cpp_u15_l1_q1',
              t(
                'Susun signature fungsi read-only yang menerima irisan integer dari vector maupun array.',
                'Arrange a read-only function signature accepting an integer slice from vectors or arrays.'
              ),
              ['int sum(', 'std::span<const int>', 'values)', '{ return 0; }'],
              t(
                'Gunakan std::span<const int> yang diteruskan langsung berdasarkan nilai (by value).',
                'Pass std::span<const int> directly by value (it is only a pointer plus size).'
              ),
              t(
                'std::span<const int> hanya berukuran 2 word (pointer + length) sehingga sangat murah diteruskan by value.',
                'std::span<const int> is just two words (pointer + length), making pass-by-value optimal.'
              ),
              t(
                'Tambahkan const di dalam <const int> bila fungsi tidak memodifikasi isi elemen.',
                'Use <const int> whenever the function only reads elements.'
              )
            ),
            qFill(
              'cpp_u15_l1_q2',
              t(
                'Lengkapi tipe parameter C++17 untuk membaca string literal maupun std::string tanpa alokasi heap.',
                'Complete the C++17 parameter type that reads string literals or std::string with zero heap copies.'
              ),
              'bool starts_ok(std::',
              ' text) {\n  return text.starts_with("OK");\n}',
              ['string_view', 'string', 'span', 'str_ref'],
              'string_view',
              t(
                'Tipe view teks non-owning standar C++17 bernama string_view.',
                'The C++17 standard non-owning text view is named string_view.'
              ),
              t(
                'std::string_view menerima "OK-1" maupun std::string tanpa menyalin karakter ke heap.',
                'std::string_view accepts "OK-1" or std::string with zero character copies.'
              ),
              t(
                'Gunakan std::string_view untuk parameter teks read-only yang tidak perlu disimpan melampaui panggilan fungsi.',
                'Prefer std::string_view for read-only text parameters that do not outlive the call.'
              )
            ),
            qPredict(
              'cpp_u15_l1_q3',
              t(
                'Apa output dari potongan kode std::span::subspan() berikut?',
                'What does this std::span::subspan() snippet print?'
              ),
              '#include <array>\n#include <iostream>\n#include <span>\nint main() {\n  std::array a{10, 20, 30, 40};\n  auto mid = std::span(a).subspan(1, 2);\n  std::cout << mid[0] << " " << mid.size();\n}',
              ['20 2', '10 2', '20 3', '30 2'],
              '20 2',
              t(
                'subspan(offset=1, count=2) mengambil 2 elemen mulai indeks 1, yaitu {20, 30}.',
                'subspan(offset=1, count=2) views 2 elements starting at index 1, namely {20, 30}.'
              ),
              t(
                'mid[0] adalah 20 dan mid.size() adalah 2, semuanya tanpa menyalin satu pun byte memori.',
                'mid[0] is 20 and mid.size() is 2, with zero bytes copied.'
              ),
              t(
                'Ingat argumen subspan(offset, count): argumen kedua adalah jumlah elemen, bukan indeks akhir.',
                'Remember subspan(offset, count): the second argument is element count, not an end index.'
              )
            ),
            qBool(
              'cpp_u15_l1_q4',
              t(
                'Evaluasi keamanan lifetime saat mengembalikan std::string_view dari std::string lokal.',
                'Evaluate lifetime safety when returning a std::string_view backed by a local std::string.'
              ),
              t(
                'Mengembalikan std::string_view yang merujuk ke std::string lokal di dalam fungsi menghasilkan dangling view (undefined behavior).',
                'Returning a std::string_view pointing to a local std::string inside a function produces a dangling view (undefined behavior).'
              ),
              true,
              t(
                'std::string_view dan std::span tidak memiliki memori; saat pemilik aslinya hancur, view menjadi tidak valid.',
                'std::string_view and std::span do not own memory; once the owner dies, the view dangles.'
              ),
              t(
                'Benar! Kembalikan std::string (owning) jika teks dibuat lokal di dalam fungsi.',
                'True! Return an owning std::string whenever the string data is created locally.'
              ),
              t(
                'Gunakan view (span/string_view) terutama untuk parameter input atau tampilan ke data yang jelas hidup lebih lama.',
                'Use views (span/string_view) primarily as function parameters or views into longer-lived data.'
              )
            ),
            qType(
              'cpp_u15_l1_q5',
              'cpp',
              t(
                'Ketik tipe parameter C++20 untuk meminjam urutan elemen double secara read-only menggunakan span.',
                'Type the C++20 parameter type borrowing a read-only sequence of doubles with span.'
              ),
              ['std::span<const double>'],
              t(
                'Tulis std::span dengan argumen template <const double>.',
                'Write std::span parameterized with <const double>.'
              ),
              t(
                'std::span<const double> menerima std::vector<double>, std::array<double, N>, dan array C biasa.',
                'std::span<const double> accepts std::vector<double>, std::array<double, N>, and raw arrays.'
              ),
              t(
                'Pastikan menyertakan const agar pemanggil juga dapat meneruskan kontainer const.',
                'Include const so callers can pass const containers as well.'
              ),
              {
                codePrefix: 'double mean(',
                codeSuffix: ' xs);',
                placeholder: 'std::span<const double>',
                helperChips: ['std::span', '<const ', 'double', '>'],
              }
            ),
          ],
        },
        {
          id: 'cpp_u15_l2',
          title: t('constexpr & consteval', 'constexpr & consteval'),
          subtitle: t(
            'Memindahkan komputasi ke waktu kompilasi untuk biner super cepat tanpa biaya runtime.',
            'Shift computation to compile time for blazing-fast binaries with zero runtime work.'
          ),
          questions: [
            qBug(
              'cpp_u15_l2_q1',
              t(
                'Ketuk baris yang gagal dikompilasi karena memanggil fungsi consteval dengan variabel runtime.',
                'Tap the line that fails compilation because it calls a consteval function with a runtime variable.'
              ),
              [
                'consteval int cube(int n) { return n * n * n; }',
                'int main() {',
                '  constexpr int a = cube(3);',
                '  int x = 4;',
                '  int b = cube(x);',
                '}',
              ],
              4,
              t(
                'consteval (immediate function) hanya boleh dipanggil dengan ekspresi konstan compile-time.',
                'A consteval immediate function can only be invoked with compile-time constant expressions.'
              ),
              t(
                'Baris 5 meneruskan variabel runtime x ke cube(x); gunakan constexpr int x = 4; atau ubah cube menjadi constexpr.',
                'Line 5 passes runtime variable x to cube(x); make x constexpr or change cube to constexpr.'
              ),
              t(
                'Gunakan consteval saat Anda ingin menjamin komputasi 100% terjadi saat kompilasi.',
                'Use consteval whenever you want a hard guarantee of compile-time-only evaluation.'
              )
            ),
            qMatch(
              'cpp_u15_l2_q2',
              t(
                'Cocokkan specifier C++ modern dengan waktu evaluasinya.',
                'Match each modern C++ specifier with its evaluation guarantee.'
              ),
              [
                ['constexpr', 'Compile-time atau runtime', 'Compile time or runtime'],
                ['consteval', 'Wajib compile-time (C++20)', 'Must run at compile time (C++20)'],
                ['constinit', 'Inisialisasi statis compile-time', 'Compile-time static initialization'],
                ['if constexpr', 'Buang cabang salah saat kompilasi', 'Discards false branch at compile time'],
              ],
              t(
                'Bedakan fungsi fleksibel (constexpr), fungsi ketat (consteval), variabel statis (constinit), dan cabang template.',
                'Distinguish flexible (constexpr), strict (consteval), static init (constinit), and template branching.'
              ),
              t(
                'Keempat fitur ini menghilangkan biaya inisialisasi runtime dan menggantikan banyak makro #define lama.',
                'These four features eliminate runtime init overhead and replace fragile legacy #define macros.'
              ),
              t(
                'Ingat: variabel constinit tetap boleh dimutasi saat runtime, hanya inisialisasinya yang wajib compile-time.',
                'Remember: constinit variables can still mutate at runtime; only initialization must be constant.'
              )
            ),
            qMulti(
              'cpp_u15_l2_q3',
              t(
                'Pilih SEMUA hal yang dapat dilakukan oleh fungsi constexpr di C++20 modern.',
                'Select ALL capabilities supported inside a constexpr function in modern C++20.'
              ),
              [
                ['a', 'Dipanggil dengan argumen konstan saat kompilasi maupun variabel saat runtime', 'Called with constant args at compile time or variables at runtime'],
                ['b', 'Menggunakan loop for, variabel lokal, dan percabangan if', 'Using for loops, local variables, and if branches'],
                ['c', 'Memverifikasi hasilnya dengan static_assert saat kompilasi', 'Verifying results at compile time with static_assert'],
                ['d', 'Membaca berkas disk secara langsung saat kompilasi', 'Reading arbitrary disk files directly at compile time'],
              ],
              ['a', 'b', 'c'],
              t(
                'Evaluasi compile-time C++ murni deterministik dan tidak diizinkan melakukan I/O berkas atau jaringan.',
                'C++ compile-time evaluation is deterministic and cannot perform file or network I/O.'
              ),
              t(
                'Fungsi constexpr C++20 mendukung loop, cabang, bahkan std::vector/std::string sementara selama tidak bocor ke runtime.',
                'C++20 constexpr functions support loops, branches, and transient containers, verifiable via static_assert.'
              ),
              t(
                'Manfaatkan static_assert(fn(5) == 25) sebagai unit test compile-time gratis untuk fungsi constexpr.',
                'Use static_assert(fn(5) == 25) as free compile-time unit tests for constexpr functions.'
              )
            ),
            qFill(
              'cpp_u15_l2_q4',
              t(
                'Lengkapi kata kunci C++20 agar fungsi hash_id DIJAMIN hanya pernah dievaluasi saat kompilasi.',
                'Complete the C++20 keyword guaranteeing hash_id is ONLY ever evaluated at compile time.'
              ),
              '',
              ' unsigned hash_id(std::string_view s) { return s.size(); }',
              ['consteval', 'constexpr', 'constinit', 'inline'],
              'consteval',
              t(
                'Gabungan const + eval untuk immediate function yang melarang eksekusi runtime.',
                'const + eval creates an immediate function that forbids runtime execution.'
              ),
              t(
                'consteval memastikan hash_id("user") selalu terlipat menjadi konstanta integer langsung di kode mesin.',
                'consteval guarantees hash_id("user") folds directly into an integer constant in machine code.'
              ),
              t(
                'Bila masih ingin mengizinkan pemanggilan runtime juga, gunakan constexpr, bukan consteval.',
                'Use constexpr instead of consteval if runtime calls should also remain allowed.'
              )
            ),
            qPredict(
              'cpp_u15_l2_q5',
              t(
                'Apakah kode dengan if constexpr berikut berhasil dikompilasi saat dipanggil dengan show(42)?',
                'Does this if constexpr function compile and what does show(42) print?'
              ),
              '#include <concepts>\n#include <iostream>\ntemplate<typename T>\nvoid show(T v) {\n  if constexpr (std::integral<T>) std::cout << v + 1;\n  else std::cout << v.size();\n}\nint main() { show(42); }',
              ['43', 'Error kompilasi: int tidak punya .size()', '42', '0'],
              '43',
              t(
                'if constexpr membuang cabang else saat kompilasi untuk T = int sehingga v.size() tidak diinstansiasi.',
                'if constexpr discards the else branch for T = int so v.size() is never instantiated.'
              ),
              t(
                'Karena 42 adalah int (std::integral), hanya cabang pertama yang dikompilasi dan mencetak 43.',
                'Since 42 is integral, only the first branch compiles and prints 43.'
              ),
              t(
                'Dengan if biasa (tanpa constexpr), kode ini gagal kompilasi karena int tidak memiliki metode .size().',
                'With a regular if (without constexpr), this fails to compile because int has no .size() method.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u15_l3',
          title: t('std::expected & Zero-Cost Error', 'std::expected & Zero-Cost Errors'),
          subtitle: t(
            'Mengembalikan nilai atau informasi error eksplisit tanpa biaya stack unwinding exception.',
            'Return values or rich errors explicitly without exception stack-unwinding overhead.'
          ),
          questions: [
            qType(
              'cpp_u15_l3_q1',
              'cpp',
              t(
                'Ketik pembungkus error C++23 untuk mengembalikan alasan kesalahan dari fungsi bertipe std::expected.',
                'Type the C++23 wrapper used to return an error value from a std::expected function.'
              ),
              ['std::unexpected("empty")'],
              t(
                'Pasangan tipe error dari std::expected adalah std::unexpected(...).',
                'The error-path wrapper paired with std::expected is std::unexpected(...).'
              ),
              t(
                'return std::unexpected("empty"); membangun jalur error E pada std::expected<int, std::string>.',
                'return std::unexpected("empty"); constructs the error state E in std::expected<int, std::string>.'
              ),
              t(
                'Periksa ejaan: std::unexpected (dengan awalan un-).',
                'Check spelling: std::unexpected (with the un- prefix).'
              ),
              {
                codePrefix: 'if (s.empty()) return ',
                codeSuffix: ';',
                placeholder: 'std::unexpected("empty")',
                helperChips: ['std::unexpected', '("empty")'],
              }
            ),
            qArrange(
              'cpp_u15_l3_q2',
              t(
                'Susun tanda tangan fungsi parse_port yang mengembalikan int atau pesan error std::string lewat std::expected.',
                'Arrange the parse_port signature returning int or std::string error via std::expected.'
              ),
              ['std::expected<', 'int, std::string>', 'parse_port(', 'std::string_view raw);'],
              t(
                'Argumen template pertama adalah tipe nilai sukses (int), dan kedua adalah tipe error (std::string).',
                'The first template argument is the success type (int), and the second is the error type (std::string).'
              ),
              t(
                'std::expected<int, std::string> mendokumentasikan langsung di signature bahwa fungsi dapat gagal dengan alasan jelas.',
                'std::expected<int, std::string> makes failure modes explicit right in the function signature.'
              ),
              t(
                'Ingat urutannya selalu std::expected<ValueType, ErrorType>.',
                'Always order template arguments as std::expected<ValueType, ErrorType>.'
              )
            ),
            qBug(
              'cpp_u15_l3_q3',
              t(
                'Ketuk baris yang berisiko melempar std::bad_expected_access karena memanggil .value() tanpa mengecek hasil.',
                'Tap the line that risks throwing std::bad_expected_access by calling .value() without checking res.'
              ),
              [
                'std::expected<int, int> divide(int a, int b);',
                'int run() {',
                '  auto res = divide(10, 0);',
                '  return res.value();',
                '}',
              ],
              3,
              t(
                'Memanggil res.value() saat res berisi error (unexpected) akan melempar std::bad_expected_access.',
                'Calling res.value() when res holds an error throws std::bad_expected_access.'
              ),
              t(
                'Baris 4 langsung memanggil res.value() untuk pembagian 0; cek if (res) atau pakai res.value_or(0).',
                'Line 4 calls res.value() on division by zero; check if (res) first or use res.value_or(0).'
              ),
              t(
                'Selalu periksa if (res.has_value()) / if (res) atau gunakan .value_or(...) / .and_then(...).',
                'Always check if (res) or use safe combinators like .value_or(...) and .and_then(...).'
              )
            ),
            qBool(
              'cpp_u15_l3_q4',
              t(
                'Evaluasi perbedaan utama antara std::optional<T> dan std::expected<T, E>.',
                'Evaluate the key difference between std::optional<T> and std::expected<T, E>.'
              ),
              t(
                'std::optional<T> hanya menandakan ada atau tidaknya nilai, sedangkan std::expected<T, E> turut membawa informasi penyebab kegagalan bertipe E.',
                'std::optional<T> only represents presence or absence of a value, whereas std::expected<T, E> also carries an error payload of type E.'
              ),
              true,
              t(
                'std::expected mirip Result<T, E> di Rust: sukses (T) atau alasan gagal (E).',
                'std::expected mirrors Rust Result<T, E>: either success (T) or an error explanation (E).'
              ),
              t(
                'Benar! Pilih std::optional saat nilai kosong hal biasa (mis. pencarian), dan std::expected saat pemanggil butuh alasan error.',
                'True! Choose std::optional for absent values (like lookups) and std::expected when callers need why it failed.'
              ),
              t(
                'Keduanya menyimpan nilai secara inline di stack tanpa alokasi heap tambahan.',
                'Both store their payload inline on the stack with zero extra heap allocation.'
              )
            ),
            qMulti(
              'cpp_u15_l3_q5',
              t(
                'Pilih SEMUA metode atau operasi valid pada objek std::expected<int, Err> bernama res.',
                'Select ALL valid methods or operations on a std::expected<int, Err> object named res.'
              ),
              [
                ['a', 'res.has_value() atau if (res) untuk mengecek sukses', 'res.has_value() or if (res) to check success'],
                ['b', 'res.value_or(0) untuk mengambil nilai atau fallback default', 'res.value_or(0) to extract value or fallback default'],
                ['c', 'res.error() untuk membaca objek error saat !res.has_value()', 'res.error() to inspect the error when !res.has_value()'],
                ['d', 'res.catch_all() untuk menangkap segfault perangkat keras', 'res.catch_all() to catch hardware segfaults'],
              ],
              ['a', 'b', 'c'],
              t(
                'std::expected menyediakan has_value(), value(), value_or(), error(), serta monadic and_then()/transform().',
                'std::expected provides has_value(), value(), value_or(), error(), plus monadic and_then()/transform().'
              ),
              t(
                'has_value(), value_or(), dan error() adalah API standar C++23 <expected>; tidak ada catch_all().',
                'has_value(), value_or(), and error() are standard C++23 <expected> APIs; catch_all() does not exist.'
              ),
              t(
                'Pastikan hanya memanggil res.error() setelah memverifikasi !res.has_value().',
                'Only call res.error() after checking !res.has_value().'
              )
            ),
          ],
        },
        {
          id: 'cpp_u15_l4',
          title: t('Ujian Unit: span, constexpr & Zero-Cost', 'Unit Checkpoint: span, constexpr & Zero-Cost'),
          subtitle: t(
            'Uji ketajaman memilih view tanpa salin, evaluasi compile-time, dan std::expected.',
            'Test mastery of zero-copy views, compile-time evaluation, and std::expected.'
          ),
          questions: [
            qMatch(
              'cpp_u15_l4_q1',
              t(
                'Cocokkan fitur zero-cost C++ modern dengan kegunaan utamanya.',
                'Match each modern zero-cost C++ feature with its primary role.'
              ),
              [
                ['std::span<const T>', 'Pinjam kontainer kontinu tanpa salin', 'Borrow contiguous data with zero copy'],
                ['std::string_view', 'Pinjam teks tanpa alokasi heap', 'Borrow text with zero heap alloc'],
                ['consteval', 'Paksa evaluasi di waktu kompilasi', 'Enforce compile-time evaluation'],
                ['std::expected<T, E>', 'Kembalikan nilai atau error eksplisit', 'Return value or explicit error'],
              ],
              t(
                'Cocokkan setiap tipe dengan biaya runtime yang dihilangkannya (salinan, heap, runtime compute, exception).',
                'Match each tool to the runtime overhead it avoids (copies, heap, runtime compute, exceptions).'
              ),
              t(
                'Keempat fitur ini mewujudkan prinsip zero-cost abstraction pada C++20/23 modern.',
                'These four features embody zero-cost abstractions in modern C++20/23.'
              ),
              t(
                'Ingat: span dan string_view adalah non-owning view sehingga tidak boleh hidup lebih lama dari pemiliknya.',
                'Remember: span and string_view are non-owning views and must never outlive their owners.'
              )
            ),
            qPredict(
              'cpp_u15_l4_q2',
              t(
                'Apa output dari potongan kode std::expected dengan value_or() berikut?',
                'What does this std::expected snippet using value_or() print?'
              ),
              '#include <expected>\n#include <iostream>\nstd::expected<int, int> parse(bool ok) {\n  if (ok) return 7;\n  return std::unexpected(-1);\n}\nint main() {\n  std::cout << parse(true).value_or(0) << " " << parse(false).value_or(9);\n}',
              ['7 9', '7 -1', '0 9', 'std::bad_expected_access'],
              '7 9',
              t(
                'value_or(def) mengembalikan nilai sukses jika ada, atau fallback def jika statusnya unexpected.',
                'value_or(def) returns the contained value when present, or def when holding an error.'
              ),
              t(
                'parse(true) sukses bernilai 7, sedangkan parse(false) error sehingga jatuh ke fallback 9.',
                'parse(true) succeeds with 7, while parse(false) holds an error and falls back to 9.'
              ),
              t(
                'value_or() sangat aman karena tidak pernah melempar exception meski hasil berstatus error.',
                'value_or() is always safe and never throws even when the expected holds an error.'
              )
            ),
            qBug(
              'cpp_u15_l4_q3',
              t(
                'Ketuk baris yang menciptakan dangling std::string_view karena merujuk ke objek std::string sementara.',
                'Tap the line creating a dangling std::string_view pointing into a temporary std::string.'
              ),
              [
                '#include <string>',
                '#include <string_view>',
                'std::string make_name() { return "Bitloop"; }',
                'int main() {',
                '  std::string_view sv = make_name();',
                '  return sv.size();',
                '}',
              ],
              4,
              t(
                'Nilai kembalian std::string dari make_name() adalah objek temporary yang langsung hancur di akhir baris 5.',
                'The temporary std::string returned by make_name() is destroyed at the semicolon on line 5.'
              ),
              t(
                'Baris 5 menyimpan view ke temporary yang langsung mati; simpan dulu ke std::string name = make_name();.',
                'Line 5 binds a view to a destroyed temporary; store it in std::string name = make_name(); first.'
              ),
              t(
                'Jangan pernah menginisialisasi variabel std::string_view dari fungsi yang mengembalikan std::string by value.',
                'Never bind a local std::string_view directly to a temporary std::string returned by value.'
              )
            ),
            qType(
              'cpp_u15_l4_q4',
              'cpp',
              t(
                'Ketik tipe return C++23 untuk fungsi yang mengembalikan double saat sukses atau std::string saat error.',
                'Type the C++23 return type yielding double on success or std::string on error.'
              ),
              ['std::expected<double, std::string>'],
              t(
                'Gunakan std::expected dengan tipe sukses double di kiri dan error std::string di kanan.',
                'Use std::expected with success type double first and error type std::string second.'
              ),
              t(
                'std::expected<double, std::string> menyampaikan kemungkinan error secara eksplisit di sistem tipe.',
                'std::expected<double, std::string> communicates failure modes explicitly in the type system.'
              ),
              t(
                'Periksa urutan argumen template: <double, std::string>.',
                'Check template argument order: <double, std::string>.'
              ),
              {
                codeSuffix: ' safe_div(double a, double b);',
                placeholder: 'std::expected<double, std::string>',
                helperChips: ['std::expected<', 'double, ', 'std::string', '>'],
              }
            ),
            qMulti(
              'cpp_u15_l4_q5',
              t(
                'Pilih SEMUA kontainer yang dapat otomatis dikonversi menjadi std::span<const int>.',
                'Select ALL containers that convert seamlessly to std::span<const int>.'
              ),
              [
                ['a', 'std::vector<int>', 'std::vector<int>'],
                ['b', 'std::array<int, 5>', 'std::array<int, 5>'],
                ['c', 'Array C int arr[4]', 'C-style array int arr[4]'],
                ['d', 'std::list<int> (linked list tidak kontinu)', 'std::list<int> (non-contiguous linked list)'],
              ],
              ['a', 'b', 'c'],
              t(
                'std::span mensyaratkan elemen tersimpan bersebelahan secara kontinu di memori.',
                'std::span requires elements to reside contiguously in memory.'
              ),
              t(
                'std::vector, std::array, dan array C bersifat kontinu; std::list memakai node terpencar sehingga ditolak.',
                'std::vector, std::array, and C arrays are contiguous; std::list scatters nodes and is rejected.'
              ),
              t(
                'Memori kontinu juga jauh lebih ramah terhadap CPU cache dibanding linked list.',
                'Contiguous memory is also far more CPU cache-friendly than linked lists.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'cpp_u16',
      title: t('Ujian Final C++', 'C++ Final Exam'),
      description: t(
        'Tantangan akhir menyeluruh 16 unit C++: RAII, smart pointers, move semantics, C++20 Concepts, konkurensi, span, constexpr, dan expected.',
        'Comprehensive final exam across all 16 C++ units: RAII, smart pointers, move semantics, C++20 Concepts, concurrency, span, constexpr, and expected.'
      ),
      cheatTitle: t(
        'Ringkasan Final C++: Panduan C++20/23 Modern',
        'C++ Final Cheat Sheet: Modern C++20/23 Guide'
      ),
      rules: [
        {
          title: t('Kepemilikan Memori RAII', 'RAII Memory Ownership'),
          description: t(
            'Gunakan std::unique_ptr + std::make_unique, hindari new/delete mentah.',
            'Use std::unique_ptr + std::make_unique and avoid raw new/delete.'
          ),
          syntax: 'auto ptr = std::make_unique<Node>(42);',
        },
        {
          title: t('Template Aman dengan Concepts', 'Safe Templates with Concepts'),
          description: t(
            'Batasi fungsi generik memakai std::integral atau custom concept.',
            'Constrain generic functions with std::integral or custom concepts.'
          ),
          syntax: 'auto add(std::integral auto a, std::integral auto b);',
        },
        {
          title: t('Konkurensi Bebas Bocor', 'Leak-Free Concurrency'),
          description: t(
            'Pasangkan std::jthread dengan std::scoped_lock atau std::atomic.',
            'Pair std::jthread with std::scoped_lock or std::atomic.'
          ),
          syntax: 'std::scoped_lock lk(mtx);\nstd::atomic<int> n{0};',
        },
        {
          title: t('Zero-Cost View & Error', 'Zero-Cost Views & Errors'),
          description: t(
            'Teruskan std::span/std::string_view, evaluasi consteval, dan kembalikan std::expected.',
            'Pass std::span/std::string_view, compute with consteval, and return std::expected.'
          ),
          syntax: 'std::expected<int, Err> read(std::span<const int> xs);',
        },
      ],
      exampleTitle: t('Pola Produksi C++20/23 Modern', 'Modern C++20/23 Production Pattern'),
      exampleCode:
        '#include <concepts>\n#include <iostream>\n#include <span>\n#include <vector>\n\nauto sum_span(std::span<const int> xs) {\n  int s = 0;\n  for (int v : xs) s += v;\n  return s;\n}\nint main() {\n  std::vector<int> v{4, 6};\n  std::cout << sum_span(v);\n}',
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'cpp_u16_l1',
          title: t('Final Bagian 1: RAII & Smart Pointers', 'Final Part 1: RAII & Smart Pointers'),
          subtitle: t(
            'Menguji kepemilikan memori aman, move semantics, dan container STL modern.',
            'Test safe memory ownership, move semantics, and modern STL containers.'
          ),
          questions: [
            qPredict(
              'cpp_u16_l1_q1',
              t(
                'Apa output setelah kepemilikan std::unique_ptr dipindahkan dengan std::move() berikut?',
                'What does this snippet print after transferring std::unique_ptr ownership with std::move()?'
              ),
              '#include <iostream>\n#include <memory>\nint main() {\n  auto a = std::make_unique<int>(99);\n  auto b = std::move(a);\n  std::cout << (a == nullptr) << " " << *b;\n}',
              ['1 99', '0 99', '1 0', 'Error kompilasi'],
              '1 99',
              t(
                'std::move memindahkan kepemilikan pointer dari a ke b sehingga a menjadi nullptr dan b menunjuk ke 99.',
                'std::move transfers ownership from a to b, leaving a as nullptr while b owns 99.'
              ),
              t(
                '(a == nullptr) bernilai true (dicetak 1) dan *b bernilai 99, sehingga tercetak "1 99".',
                '(a == nullptr) is true (printed as 1) and *b is 99, outputting "1 99".'
              ),
              t(
                'std::unique_ptr menjamin tepat satu pemilik pada satu waktu dengan nol biaya dibanding raw pointer.',
                'std::unique_ptr enforces single ownership at zero overhead over a raw pointer.'
              )
            ),
            qBug(
              'cpp_u16_l1_q2',
              t(
                'Ketuk baris yang gagal dikompilasi karena mencoba menyalin std::unique_ptr.',
                'Tap the line that fails to compile because std::unique_ptr cannot be copied.'
              ),
              [
                '#include <memory>',
                'int main() {',
                '  auto p1 = std::make_unique<int>(5);',
                '  auto p2 = p1;',
                '  return *p2;',
                '}',
              ],
              3,
              t(
                'std::unique_ptr melarang copy untuk mencegah double-free; kepemilikan hanya bisa dipindahkan.',
                'std::unique_ptr deletes copy operations to prevent double-free; ownership must be moved.'
              ),
              t(
                'Baris 4 gagal kompilasi; gunakan auto p2 = std::move(p1); untuk memindahkan kepemilikan.',
                'Line 4 fails to compile; write auto p2 = std::move(p1); to transfer ownership.'
              ),
              t(
                'Gunakan std::shared_ptr hanya jika objek benar-benar memiliki banyak pemilik bersamaan.',
                'Only reach for std::shared_ptr when shared ownership is genuinely required.'
              )
            ),
            qArrange(
              'cpp_u16_l1_q3',
              t(
                'Susun deklarasi fungsi yang menerima std::vector<int> secara read-only tanpa menyalin datanya.',
                'Arrange a function signature accepting a std::vector<int> read-only without copying.'
              ),
              ['int count_pos(', 'const', 'std::vector<int>&', 'nums);'],
              t(
                'Gunakan const reference (const T&) atau std::span<const int> agar kontainer tidak disalin.',
                'Use a const reference (const T&) or std::span<const int> to avoid copying the container.'
              ),
              t(
                'const std::vector<int>& nums meminjam vector tanpa alokasi salinan sekaligus mencegah mutasi.',
                'const std::vector<int>& nums borrows the vector with zero copies and forbids mutation.'
              ),
              t(
                'Pastikan tanda & berada setelah std::vector<int> dan const di depan.',
                'Ensure & follows std::vector<int> and const precedes it.'
              )
            ),
            qBool(
              'cpp_u16_l1_q4',
              t(
                'Evaluasi prinsip Rule of Zero di C++ modern.',
                'Evaluate the Rule of Zero principle in modern C++.'
              ),
              t(
                'Dengan mengelola resource melalui std::unique_ptr, std::vector, dan std::string, sebagian besar kelas tidak perlu menulis destruktor, copy, atau move constructor kustom.',
                'By managing resources with std::unique_ptr, std::vector, and std::string, most classes need no custom destructor, copy, or move constructors.'
              ),
              true,
              t(
                'Kompiler otomatis menghasilkan operasi destruksi dan move yang aman dari anggota RAII.',
                'The compiler auto-generates safe destruction and move operations from RAII members.'
              ),
              t(
                'Benar! Rule of Zero mengurangi bug kebocoran memori dan menghilangkan boilerplate raw pointer.',
                'True! The Rule of Zero eliminates memory leak bugs and raw-pointer boilerplate.'
              ),
              t(
                'Hanya kelas pembungkus resource tingkat rendah yang perlu menerapkan Rule of Five.',
                'Only low-level resource-owning wrapper classes should need to write the Rule of Five.'
              )
            ),
            qType(
              'cpp_u16_l1_q5',
              'cpp',
              t(
                'Ketik ekspresi C++14+ paling aman untuk mengalokasikan objek Config di heap lewat unique_ptr.',
                'Type the safest C++14+ expression to allocate a Config object on the heap inside a unique_ptr.'
              ),
              ['std::make_unique<Config>()'],
              t(
                'Gunakan factory helper std::make_unique dengan tipe template <Config> dan tanda kurung ().',
                'Use the std::make_unique factory helper with template <Config> and ().'
              ),
              t(
                'std::make_unique<Config>() menghindari new mentah dan aman terhadap exception.',
                'std::make_unique<Config>() eliminates raw new and guarantees exception safety.'
              ),
              t(
                'Periksa garis bawah pada make_unique dan namespace std::.',
                'Check the underscore in make_unique and the std:: namespace.'
              ),
              {
                codePrefix: 'auto cfg = ',
                codeSuffix: ';',
                placeholder: 'std::make_unique<Config>()',
                helperChips: ['std::make_unique', '<Config>', '()'],
              }
            ),
          ],
        },
        {
          id: 'cpp_u16_l2',
          title: t('Final Bagian 2: Concepts, Ranges & constexpr', 'Final Part 2: Concepts, Ranges & constexpr'),
          subtitle: t(
            'Menggabungkan pipeline Ranges, C++20 Concepts, dan komputasi compile-time.',
            'Combine Ranges pipelines, C++20 Concepts, and compile-time evaluation.'
          ),
          questions: [
            qFill(
              'cpp_u16_l2_q1',
              t(
                'Lengkapi adaptor pipeline C++20 Ranges yang menyaring elemen sesuai predikat tanpa alokasi vector sementara.',
                'Complete the C++20 Ranges adaptor that filters elements lazily with no temporary vector.'
              ),
              'auto evens = nums | std::views::',
              '([](int x) { return x % 2 == 0; });',
              ['filter', 'where', 'select', 'keep'],
              'filter',
              t(
                'Nama adaptor penyaring standar di namespace std::views adalah filter.',
                'The standard filtering adaptor in std::views is named filter.'
              ),
              t(
                'std::views::filter mengevaluasi elemen secara malas (lazy) saat diiterasi.',
                'std::views::filter evaluates matching elements lazily during iteration.'
              ),
              t(
                'Gabungkan views::filter | views::transform untuk pipeline C++20 yang bersih dan zero-allocation.',
                'Chain views::filter | views::transform for clean, zero-allocation C++20 pipelines.'
              )
            ),
            qMatch(
              'cpp_u16_l2_q2',
              t(
                'Cocokkan fitur C++20 dengan keunggulan utamanya.',
                'Match each C++20 feature with its core advantage.'
              ),
              [
                ['concept + requires', 'Error template jelas saat kompilasi', 'Clear compile-time template errors'],
                ['std::views::transform', 'Pipeline lazy tanpa vector sementara', 'Lazy pipeline without temp vectors'],
                ['consteval', 'Jaminan 100% dihitung saat kompilasi', '100% compile-time evaluation guarantee'],
                ['std::integral auto', 'Fungsi generik ringkas terbatasi', 'Concise constrained generic function'],
              ],
              t(
                'Kaitkan masing-masing fitur C++20 dengan manfaat desain yang dibawanya.',
                'Link each C++20 feature to the design benefit it delivers.'
              ),
              t(
                'C++20 membuat kode generik lebih ekspresif, lebih aman, dan sering kali lebih cepat.',
                'C++20 makes generic C++ more expressive, safer, and often faster.'
              ),
              t(
                'Ingat perbedaan constexpr (boleh runtime) dan consteval (wajib compile-time).',
                'Remember constexpr (runtime allowed) versus consteval (compile-time mandatory).'
              )
            ),
            qPredict(
              'cpp_u16_l2_q3',
              t(
                'Apa output dari pipeline C++20 views::filter dan views::transform berikut?',
                'What does this C++20 views::filter and views::transform pipeline print?'
              ),
              '#include <iostream>\n#include <ranges>\n#include <vector>\nint main() {\n  std::vector v{1, 2, 3, 4};\n  auto out = v | std::views::filter([](int x){ return x > 2; })\n               | std::views::transform([](int x){ return x * 10; });\n  for (int n : out) std::cout << n << " ";\n}',
              ['30 40 ', '10 20 ', '20 30 40 ', '3 4 '],
              '30 40 ',
              t(
                'filter(x > 2) menyisakan 3 dan 4, lalu transform(x * 10) mengubahnya menjadi 30 dan 40.',
                'filter(x > 2) keeps 3 and 4, and transform(x * 10) maps them to 30 and 40.'
              ),
              t(
                'Loop mencetak "30 40 " secara lazy tanpa pernah mengalokasikan vector baru.',
                'The loop prints "30 40 " lazily without allocating any intermediate vector.'
              ),
              t(
                'Operator pipe | mengalirkan elemen dari kiri ke kanan: sumber -> filter -> transform.',
                'The pipe | flows elements left to right: source -> filter -> transform.'
              )
            ),
            qBug(
              'cpp_u16_l2_q4',
              t(
                'Ketuk baris yang gagal kompilasi karena static_assert memanggil fungsi runtime biasa (bukan constexpr).',
                'Tap the line that fails to compile because static_assert invokes a non-constexpr function.'
              ),
              [
                'int add_one(int x) { return x + 1; }',
                'int main() {',
                '  static_assert(add_one(4) == 5);',
                '  return 0;',
                '}',
              ],
              2,
              t(
                'static_assert dievaluasi saat kompilasi sehingga hanya bisa memanggil fungsi constexpr atau consteval.',
                'static_assert runs at compile time and can only call constexpr or consteval functions.'
              ),
              t(
                'Baris 3 gagal karena add_one bukan constexpr; tambahkan constexpr di depan baris 1.',
                'Line 3 fails because add_one is not constexpr; mark add_one constexpr on line 1.'
              ),
              t(
                'Menandai fungsi murni dengan constexpr memungkinkan verifikasi langsung via static_assert.',
                'Marking pure helpers constexpr unlocks direct compile-time tests via static_assert.'
              )
            ),
            qMulti(
              'cpp_u16_l2_q5',
              t(
                'Pilih SEMUA hal yang benar mengenai C++20 Concepts dan if constexpr.',
                'Select ALL true statements about C++20 Concepts and if constexpr.'
              ),
              [
                ['a', 'Cabang salah pada if constexpr tidak diinstansiasi untuk tipe template saat itu', 'The false branch of if constexpr is not instantiated for that template type'],
                ['b', 'Custom concept dapat digabung memakai && dan ||', 'Custom concepts can be composed with && and ||'],
                ['c', 'Keduanya dievaluasi saat kompilasi dengan nol biaya runtime', 'Both evaluate at compile time with zero runtime overhead'],
                ['d', 'Concepts hanya berfungsi jika RTTI dan exceptions diaktifkan', 'Concepts only work when RTTI and exceptions are enabled'],
              ],
              ['a', 'b', 'c'],
              t(
                'Concepts dan if constexpr bekerja sepenuhnya pada tahap kompilasi tanpa bergantung pada RTTI atau exceptions.',
                'Concepts and if constexpr work purely at compile time and do not require RTTI or exceptions.'
              ),
              t(
                'Keduanya sangat populer di sistem embedded dan game engine yang mematikan RTTI/exceptions.',
                'Both are heavily used in embedded systems and game engines where RTTI and exceptions are disabled.'
              ),
              t(
                'Gunakan Concepts untuk batas API dan if constexpr untuk percabangan implementasi internal template.',
                'Use Concepts on API boundaries and if constexpr for internal template branching.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u16_l3',
          title: t('Final Bagian 3: Konkurensi, span & expected', 'Final Part 3: Concurrency, span & expected'),
          subtitle: t(
            'Menyatukan multithreading aman, non-owning views, dan error handling modern.',
            'Unify safe multithreading, non-owning views, and modern error handling.'
          ),
          questions: [
            qType(
              'cpp_u16_l3_q1',
              'cpp',
              t(
                'Ketik deklarasi kunci RAII C++17 untuk mengunci dua mutex m1 dan m2 sekaligus tanpa deadlock.',
                'Type the C++17 RAII lock declaration acquiring mutexes m1 and m2 deadlock-free.'
              ),
              ['std::scoped_lock lk(m1, m2);', 'std::scoped_lock lock(m1, m2);'],
              t(
                'Gunakan std::scoped_lock diikuti nama variabel (lk atau lock) dan (m1, m2);.',
                'Use std::scoped_lock followed by a variable name (lk or lock) and (m1, m2);.'
              ),
              t(
                'std::scoped_lock lk(m1, m2); mengunci kedua mutex aman dari deadlock dan otomatis melepasnya di akhir scope.',
                'std::scoped_lock lk(m1, m2); locks both mutexes deadlock-free and unlocks automatically on exit.'
              ),
              t(
                'Jangan lupa memberi nama variabel seperti lk agar objek kunci tidak langsung hancur.',
                'Always name the lock variable (such as lk) so it is not destroyed immediately.'
              ),
              {
                placeholder: 'std::scoped_lock lk(m1, m2);',
                helperChips: ['std::scoped_lock', 'lk', '(m1, m2);'],
              }
            ),
            qArrange(
              'cpp_u16_l3_q2',
              t(
                'Susun pemeriksaan aman hasil std::expected bernama res sebelum mencetak nilai atau error.',
                'Arrange a safe check on std::expected res printing either its value or error.'
              ),
              ['if (res)', '{ std::cout << *res; }', 'else', '{ std::cerr << res.error(); }'],
              t(
                'Cek if (res) untuk jalur sukses (*res atau res.value()), lalu else untuk res.error().',
                'Check if (res) for the success branch (*res or res.value()), then else for res.error().'
              ),
              t(
                'Menguji if (res) terlebih dahulu menjamin akses *res dan res.error() tidak pernah salah jalur.',
                'Testing if (res) first guarantees *res and res.error() are only accessed on the right branch.'
              ),
              t(
                'Pastikan cabang if (res) membaca nilai dan cabang else membaca res.error().',
                'Ensure the if (res) branch reads the value and the else branch reads res.error().'
              )
            ),
            qPredict(
              'cpp_u16_l3_q3',
              t(
                'Apa output dari fungsi yang menerima std::span<const int> lalu dipanggil dengan C-array berikut?',
                'What does this std::span<const int> function print when called with a C-style array?'
              ),
              '#include <iostream>\n#include <span>\nint first_plus_last(std::span<const int> s) {\n  return s.front() + s.back();\n}\nint main() {\n  int raw[] = {5, 10, 15};\n  std::cout << first_plus_last(raw);\n}',
              ['20', '15', '30', 'Error kompilasi'],
              '20',
              t(
                'Array C raw[] otomatis terkonversi ke std::span<const int> lengkap dengan ukurannya (3).',
                'C-array raw[] converts implicitly to std::span<const int> with its size (3) preserved.'
              ),
              t(
                's.front() adalah 5 dan s.back() adalah 15, sehingga 5 + 15 mencetak 20.',
                's.front() is 5 and s.back() is 15, so 5 + 15 prints 20.'
              ),
              t(
                'std::span menghilangkan bug klasik pointer decay (lupa mengirim parameter size_t len terpisah).',
                'std::span eliminates classic pointer-decay bugs where a separate size_t len could mismatch.'
              )
            ),
            qBool(
              'cpp_u16_l3_q4',
              t(
                'Evaluasi keamanan std::jthread ketika exception dilempar sebelum akhir fungsi.',
                'Evaluate how std::jthread behaves if an exception is thrown before the function ends.'
              ),
              t(
                'Saat exception memicu stack unwinding, destruktor std::jthread otomatis meminta stop dan memanggil join() sehingga program tidak abort.',
                'During exception stack unwinding, ~jthread automatically requests stop and joins so the program does not abort.'
              ),
              true,
              t(
                'Berbeda dari std::thread yang memanggil std::terminate() saat unwind, std::jthread menerapkan RAII sejati.',
                'Unlike std::thread which calls std::terminate() on unwind, std::jthread provides true RAII.'
              ),
              t(
                'Benar! std::jthread menutup salah satu jebakan konkurensi terbesar di C++11.',
                'True! std::jthread eliminates one of the biggest multithreading traps from C++11.'
              ),
              t(
                'Gunakan std::jthread bersama std::stop_token untuk worker latar yang dapat dihentikan secara halus.',
                'Pair std::jthread with std::stop_token for gracefully cancellable background workers.'
              )
            ),
            qMulti(
              'cpp_u16_l3_q5',
              t(
                'Pilih SEMUA alasan memilih std::span dan std::string_view untuk parameter fungsi C++.',
                'Select ALL reasons to use std::span and std::string_view as C++ function parameters.'
              ),
              [
                ['a', 'Menerima berbagai sumber kontinu (vector, array, literal) lewat satu signature', 'Accept multiple contiguous sources (vector, array, literals) with one signature'],
                ['b', 'Menghindari salinan data dan alokasi heap yang tidak diperlukan', 'Eliminate unnecessary data copies and heap allocations'],
                ['c', 'Menyertakan panjang data secara aman untuk mencegah buffer overrun', 'Bundle length safely alongside the pointer to prevent buffer overruns'],
                ['d', 'Mengambil alih kepemilikan memori dan memanggil delete[] secara otomatis', 'Take memory ownership and call delete[] automatically'],
              ],
              ['a', 'b', 'c'],
              t(
                'std::span dan std::string_view adalah non-owning view, bukan smart pointer pemilik memori.',
                'std::span and std::string_view are non-owning views, not owning smart pointers.'
              ),
              t(
                'API agnostik kontainer, zero-copy, dan membawa panjang aman menjadikan keduanya standar parameter C++ modern.',
                'Container-agnostic APIs, zero-copy borrowing, and bundled bounds make both modern C++ defaults.'
              ),
              t(
                'Untuk kepemilikan memori di heap, gunakan std::unique_ptr atau std::vector.',
                'For heap memory ownership, use std::unique_ptr or std::vector instead.'
              )
            ),
          ],
        },
        {
          id: 'cpp_u16_l4',
          title: t('Ujian Final Boss C++', 'C++ Final Boss Exam'),
          subtitle: t(
            'Selesaikan 5 tantangan pamungkas untuk menamatkan seluruh jalur C++!',
            'Conquer 5 ultimate challenges to graduate from the complete C++ track!'
          ),
          questions: [
            qMatch(
              'cpp_u16_l4_q1',
              t(
                'Cocokkan kebutuhan sistem C++ produksi dengan abstraksi modern paling tepat.',
                'Match each production C++ system need with the best modern abstraction.'
              ),
              [
                ['Kepemilikan heap tunggal aman', 'std::unique_ptr + make_unique', 'std::unique_ptr + make_unique'],
                ['Fungsi generik khusus bilangan bulat', 'template<std::integral T>', 'template<std::integral T>'],
                ['Thread latar aman terhadap exception', 'std::jthread + std::atomic', 'std::jthread + std::atomic'],
                ['Pinjam slice data tanpa alokasi', 'std::span<const T>', 'std::span<const T>'],
              ],
              t(
                'Hubungkan setiap tantangan produksi dengan primitif C++20/23 yang dirancang untuknya.',
                'Connect each production need to the C++20/23 primitive built for it.'
              ),
              t(
                'C++ modern memadukan performa dekat logam dengan keamanan memori dan tipe kelas atas.',
                'Modern C++ combines bare-metal performance with high-level memory and type safety.'
              ),
              t(
                'Periksa kembali: unique_ptr untuk kepemilikan, sedangkan span untuk peminjaman tanpa salin.',
                'Review: unique_ptr owns memory, whereas span borrows contiguous memory without copying.'
              )
            ),
            qPredict(
              'cpp_u16_l4_q2',
              t(
                'Apa output gabungan custom concept, consteval, dan std::span berikut?',
                'What does this combination of custom concept, consteval, and std::span print?'
              ),
              '#include <concepts>\n#include <iostream>\n#include <span>\nconsteval int bonus() { return 5; }\nauto sum_int(std::span<const int> xs) {\n  int s = 0;\n  for (int x : xs) s += x;\n  return s;\n}\nint main() {\n  int arr[] = {3, 7};\n  std::cout << sum_int(arr) + bonus();\n}',
              ['15', '10', '12', 'Error kompilasi'],
              '15',
              t(
                'sum_int(arr) menjumlahkan 3 + 7 = 10 lewat std::span, lalu ditambah consteval bonus() = 5.',
                'sum_int(arr) sums 3 + 7 = 10 through std::span, then adds consteval bonus() = 5.'
              ),
              t(
                '10 + 5 menghasilkan 15, dengan bonus() sudah terlipat menjadi konstanta 5 sejak kompilasi.',
                '10 + 5 prints 15, with bonus() already folded into constant 5 at compile time.'
              ),
              t(
                'Tidak ada alokasi heap dan tidak ada panggilan fungsi bonus() di biner akhir.',
                'Zero heap allocations occur and bonus() compiles down to the literal constant 5.'
              )
            ),
            qBug(
              'cpp_u16_l4_q3',
              t(
                'Ketuk baris yang menyebabkan data race karena dua thread mengubah counter biasa tanpa atomic atau mutex.',
                'Tap the line introducing a data race by mutating a plain int counter across threads.'
              ),
              [
                '#include <thread>',
                'int main() {',
                '  int shared = 0;',
                '  std::jthread t1([&] { shared += 1; });',
                '  std::jthread t2([&] { shared += 1; });',
                '}',
              ],
              2,
              t(
                'Variabel shared bertipe int biasa yang dimutasi bersamaan oleh t1 dan t2 tanpa sinkronisasi.',
                'shared is a plain unsynchronized int mutated concurrently by both t1 and t2.'
              ),
              t(
                'Baris 3 mendeklarasikan int shared = 0; yang bukan atomic; ubah menjadi std::atomic<int> shared{0};.',
                'Line 3 declares a non-atomic int shared = 0;; change it to std::atomic<int> shared{0};.'
              ),
              t(
                'Setiap variabel yang ditulis oleh lebih dari satu thread harus berupa std::atomic atau dilindungi std::mutex.',
                'Every variable written by multiple threads must be std::atomic or guarded by a std::mutex.'
              )
            ),
            qType(
              'cpp_u16_l4_q4',
              'cpp',
              t(
                'Ketik tipe thread C++20 yang secara otomatis melakukan join saat objek dihancurkan.',
                'Type the C++20 thread type that automatically joins on destruction.'
              ),
              ['std::jthread'],
              t(
                'Gunakan namespace std:: diikuti nama kelas jthread.',
                'Use namespace std:: followed by jthread.'
              ),
              t(
                'std::jthread menjaga keamanan RAII untuk thread dan mendukung std::stop_token.',
                'std::jthread enforces RAII safety for threads and supports std::stop_token.'
              ),
              t(
                'Periksa ejaan: std::jthread (dengan huruf j sebelum thread).',
                'Check spelling: std::jthread (with j before thread).'
              ),
              {
                codeSuffix: ' worker(run_job);',
                placeholder: 'std::jthread',
                helperChips: ['std::', 'jthread', 'thread'],
              }
            ),
            qMulti(
              'cpp_u16_l4_q5',
              t(
                'Pilih SEMUA pilar kode C++20/23 profesional yang aman, cepat, dan mudah dirawat.',
                'Select ALL pillars of safe, fast, maintainable modern C++20/23 code.'
              ),
              [
                ['a', 'RAII menyeluruh: unique_ptr, jthread, dan scoped_lock (Rule of Zero)', 'Pervasive RAII: unique_ptr, jthread, and scoped_lock (Rule of Zero)'],
                ['b', 'Zero-copy views (std::span, std::string_view) dan komputasi constexpr/consteval', 'Zero-copy views (std::span, std::string_view) and constexpr/consteval compute'],
                ['c', 'Template terbatasi C++20 Concepts dan error eksplisit std::expected', 'Constrained C++20 Concepts and explicit std::expected errors'],
                ['d', 'Mengelola memori manual dengan new/delete dan raw pointer di semua fungsi', 'Managing memory manually with raw new/delete pointers everywhere'],
              ],
              ['a', 'b', 'c'],
              t(
                'new/delete manual rawan kebocoran memori, dangling pointer, dan tidak aman terhadap exception.',
                'Manual new/delete is prone to leaks, dangling pointers, and exception-safety bugs.'
              ),
              t(
                'RAII, zero-copy views, Concepts, dan std::expected membentuk standar emas C++ modern.',
                'RAII, zero-copy views, Concepts, and std::expected define modern production C++.'
              ),
              t(
                'Kombinasikan kompilasi dengan -Wall -Wextra dan sanitizer (ASan/TSan) untuk ketangguhan maksimal.',
                'Pair these patterns with -Wall -Wextra and sanitizers (ASan/TSan) for maximum reliability.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

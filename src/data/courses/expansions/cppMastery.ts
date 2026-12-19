import { CourseMasteryPack } from './composeCourse';

export const cppMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Konkurensi Dasar, Optimasi & Modern C++',
    en: 'Core Concurrency, Optimization & Modern C++',
  },
  subtitle: {
    id: '12 Unit lengkap: dari iostream hingga pointer, RAII, templates, move semantics, C++20 ranges, smart memory, dan Ujian Final.',
    en: '12 complete units: from iostream to pointers, RAII, templates, move semantics, C++20 ranges, smart memory, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    cpp_u1_l1: [
      {
        id: 'cpp_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik perintah C++ untuk mencetak "Bitloop" ke std::cout.',
          en: 'Type the C++ statement to print "Bitloop" using std::cout.',
        },
        placeholder: 'std::cout << "Bitloop";',
        acceptedAnswers: ['std::cout << "Bitloop";', 'std::cout << "Bitloop"'],
        helperChips: ['std::cout', '<<', '"Bitloop"', ';'],
        conceptHint: {
          id: 'Gunakan operator aliran keluaran << setelah std::cout.',
          en: 'Use the stream insertion operator << after std::cout.',
        },
        explanation: {
          id: 'std::cout << "Bitloop"; mengirim literal string ke keluaran standar.',
          en: 'std::cout << "Bitloop"; sends the string literal to standard output.',
        },
      },
      {
        id: 'cpp_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Apa hasil cetakan dari operasi pembagian integer C++ berikut?',
          en: 'What does this C++ integer division snippet output?',
        },
        codeSnippet: 'int a = 9, b = 4;\nstd::cout << a / b;',
        options: ['2', '2.25', '3', '1'],
        correctAnswer: '2',
        conceptHint: {
          id: 'Pembagian antara dua int di C++ selalu membuang bagian desimalnya.',
          en: 'Dividing two int values in C++ truncates the fractional remainder.',
        },
        explanation: {
          id: '9 / 4 pada tipe int menghasilkan 2; untuk hasil 2.25 salah satu operan harus double.',
          en: '9 / 4 on int types evaluates to 2; cast an operand to double for 2.25.',
        },
      },
    ],
    cpp_u1_l2: [
      {
        id: 'cpp_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Evaluasi pernyataan mengenai kata kunci const pada variabel C++.',
          en: 'Evaluate this statement about const variables in C++.',
        },
        statement: {
          id: 'Variabel bertipe const int harus diinisialisasi saat deklarasi dan tidak boleh diubah nilainya.',
          en: 'A const int variable must be initialized at declaration and cannot be reassigned later.',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'Compiler C++ langsung menolak penugasan ulang ke objek const.',
          en: 'The C++ compiler rejects any subsequent assignment to a const object.',
        },
        explanation: {
          id: 'Benar! const melindungi nilai tetap sekaligus membantu compiler melakukan optimasi.',
          en: 'True! const protects invariants and enables stronger compiler optimizations.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'cpp_u11',
      title: {
        id: 'C++20 Ranges, Concepts & std::span',
        en: 'C++20 Ranges, Concepts & std::span',
      },
      description: {
        id: 'Tulis template jelas dengan concepts, pipeline filter/transform berbasis ranges, dan tampilan kontigu bebas salin std::span.',
        en: 'Write readable templates with concepts, composable ranges pipelines, and zero-copy views with std::span.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 11: C++20 Modern',
          en: 'C++ Unit 11 Cheat Sheet: Modern C++20',
        },
        rules: [
          {
            title: { id: 'std::string_view & std::span', en: 'std::string_view & std::span' },
            description: {
              id: 'Kirim tampilan non-owning ke string atau array kontigu tanpa alokasi heap tambahan.',
              en: 'Pass non-owning views over strings or contiguous arrays with zero heap allocation.',
            },
            syntax: 'void print_all(std::span<const int> nums) { ... }',
          },
          {
            title: { id: 'Concepts dengan requires', en: 'Concepts with requires' },
            description: {
              id: 'Batasi parameter template agar pesan error kompilasi jauh lebih singkat dan jelas.',
              en: 'Constrain template parameters for concise, clear compile-time diagnostics.',
            },
            syntax: 'template <std::integral T>\nT twice(T x) { return x * 2; }',
          },
          {
            title: { id: 'std::optional & std::variant', en: 'std::optional & std::variant' },
            description: {
              id: 'Wakili nilai opsional secara eksplisit tanpa pointer null atau nilai sentinel -1.',
              en: 'Represent optional values explicitly without null pointers or magic -1 sentinels.',
            },
            syntax: 'std::optional<int> find_id(std::string_view key);',
          },
        ],
        exampleTitle: { id: 'Fungsi Aman dengan std::span', en: 'Zero-Copy Function with std::span' },
        exampleCode:
          '#include <span>\n#include <numeric>\n\nint sum_values(std::span<const int> data) {\n  return std::accumulate(data.begin(), data.end(), 0);\n}',
      },
      lessons: [
        {
          id: 'cpp_u11_l1',
          title: { id: 'std::string_view & std::span', en: 'std::string_view & std::span' },
          subtitle: {
            id: 'Menghindari salinan string dan vector yang mahal memakai tampilan non-owning.',
            en: 'Avoid costly string and vector copies with non-owning views.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u11_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi parameter fungsi C++ bertipe tampilan string tanpa salinan bernama text.',
                en: 'Type a non-owning string view parameter named text.',
              },
              codePrefix: 'void log(',
              codeSuffix: ') {}',
              placeholder: 'std::string_view text',
              acceptedAnswers: ['std::string_view text'],
              helperChips: ['std::', 'string_view', 'text'],
              conceptHint: {
                id: 'std::string_view ringan (hanya pointer + panjang) sehingga dikirim by value.',
                en: 'std::string_view is tiny (pointer + length) and passed cheaply by value.',
              },
              explanation: {
                id: 'std::string_view menerima std::string maupun const char* tanpa alokasi heap baru.',
                en: 'std::string_view accepts both std::string and const char* with zero heap allocations.',
              },
            },
            {
              id: 'cpp_u11_l1_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai kepemilikan memori pada std::span.',
                en: 'Evaluate this statement about memory ownership in std::span.',
              },
              statement: {
                id: 'std::span tidak memiliki (non-owning) memori elemen yang ditunjuknya dan bekerja untuk std::vector maupun std::array.',
                en: 'std::span is non-owning and seamlessly wraps contiguous data from std::vector or std::array.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'std::span hanya menyimpan pointer awal dan jumlah elemen.',
                en: 'std::span stores only a pointer and an element count.',
              },
              explanation: {
                id: 'Benar! std::span membuat fungsi dapat menerima vector, array, maupun C-array tanpa menyalin data.',
                en: 'True! std::span lets one function accept vectors, std::array, or C-arrays with zero copies.',
              },
            },
            {
              id: 'cpp_u11_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menghasilkan dangling std::string_view menunjuk ke string sementara yang sudah mati.',
                en: 'Tap the line that creates a dangling std::string_view pointing to a destroyed temporary string.',
              },
              codeLines: [
                'std::string_view make_label() {',
                '  std::string temp = "Bitloop";',
                '  return temp;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel lokal temp dihancurkan begitu fungsi selesai, meninggalkan view menunjuk ke memori bebas.',
                en: 'Local variable temp is destroyed on return, leaving the view dangling.',
              },
              explanation: {
                id: 'Baris 3 mengembalikan string_view ke objek lokal temp. Kembalikan std::string by value jika membuat string baru.',
                en: 'Line 3 returns a view to local temp. Return std::string by value when constructing new text.',
              },
            },
            {
              id: 'cpp_u11_l1_q4',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari metode substr() pada std::string_view berikut?',
                en: 'What does substr() on this std::string_view print?',
              },
              codeSnippet: 'std::string_view sv = "Bitloop";\nstd::cout << sv.substr(0, 3);',
              options: ['Bit', 'Bitl', 'loop', 'Error'],
              correctAnswer: 'Bit',
              conceptHint: {
                id: 'substr(0, 3) mengambil 3 karakter mulai indeks 0 secara O(1) tanpa alokasi.',
                en: 'substr(0, 3) slices 3 characters from index 0 in O(1) time without allocation.',
              },
              explanation: {
                id: 'sv.substr(0, 3) hanya menggeser pointer dan panjang menjadi 3 karakter, mencetak "Bit".',
                en: 'sv.substr(0, 3) adjusts pointer and length to 3 characters, printing "Bit".',
              },
            },
            {
              id: 'cpp_u11_l1_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA kontainer yang memorinya kontigu dan dapat dibungkus std::span.',
                en: 'Select ALL contiguous containers that can be wrapped by std::span.',
              },
              options: [
                { id: 'a', label: { id: 'std::vector<int>', en: 'std::vector<int>' } },
                { id: 'b', label: { id: 'std::array<int, 4>', en: 'std::array<int, 4>' } },
                { id: 'c', label: { id: 'std::list<int> (doubly linked list)', en: 'std::list<int> (doubly linked list)' } },
                { id: 'd', label: { id: 'Array C int arr[8]', en: 'C-style array int arr[8]' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'std::list menyimpan node terpencar di heap sehingga tidak kontigu.',
                en: 'std::list scatters heap nodes and is not contiguous in memory.',
              },
              explanation: {
                id: 'vector, std::array, dan C-array menyimpan elemen berurutan sehingga kompatibel langsung dengan std::span.',
                en: 'vector, std::array, and C-arrays store contiguous elements compatible with std::span.',
              },
            },
          ],
        },
        {
          id: 'cpp_u11_l2',
          title: { id: 'std::optional, variant & Structured Bindings', en: 'std::optional, variant & Structured Bindings' },
          subtitle: {
            id: 'Menulis fungsi aman tanpa nilai magic number serta membongkar pair dan struct secara ringkas.',
            en: 'Write clear APIs without magic sentinels and unpack pairs or structs cleanly.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u11_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai khusus yang dikembalikan ketika std::optional tidak berisi nilai.',
                en: 'Fill in the constant representing an empty std::optional value.',
              },
              codeBefore: 'std::optional<int> find(bool ok) {\n  if (!ok) return std::',
              codeAfter: ';\n  return 42;\n}',
              options: ['nullopt', 'nullptr', 'empty', 'none'],
              correctAnswer: 'nullopt',
              conceptHint: {
                id: 'Namanya gabungan null dan opt di namespace std.',
                en: 'Its name combines null and opt inside the std namespace.',
              },
              explanation: {
                id: 'std::nullopt menandakan objek std::optional dalam keadaan kosong secara eksplisit.',
                en: 'std::nullopt explicitly constructs an empty std::optional.',
              },
            },
            {
              id: 'cpp_u11_l2_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil cetakan dari penggunaan value_or() pada std::optional kosong ini?',
                en: 'What does value_or() print on this empty std::optional?',
              },
              codeSnippet: 'std::optional<int> bonus = std::nullopt;\nstd::cout << bonus.value_or(15);',
              options: ['15', '0', 'nullopt', 'Exception'],
              correctAnswer: '15',
              conceptHint: {
                id: 'value_or(fallback) mengembalikan nilai bawaan saat optional kosong.',
                en: 'value_or(fallback) returns the fallback whenever the optional is empty.',
              },
              explanation: {
                id: 'Karena bonus kosong, bonus.value_or(15) mengembalikan 15 dengan aman tanpa exception.',
                en: 'Because bonus is empty, bonus.value_or(15) safely returns 15 without throwing.',
              },
            },
            {
              id: 'cpp_u11_l2_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik structured binding C++17 untuk membongkar std::pair p ke variabel key dan val.',
                en: 'Type a C++17 structured binding unpacking pair p into const references key and val.',
              },
              placeholder: 'const auto& [key, val] = p;',
              acceptedAnswers: ['const auto& [key, val] = p;', 'auto [key, val] = p;', 'const auto [key, val] = p;'],
              helperChips: ['const', 'auto&', '[', 'key', ',', 'val', ']', '=', 'p', ';'],
              conceptHint: {
                id: 'Gunakan kurung siku [key, val] setelah auto atau const auto&.',
                en: 'Use square brackets [key, val] right after auto or const auto&.',
              },
              explanation: {
                id: 'Structured binding membuat iterasi std::map atau tuple jauh lebih mudah dibaca daripada .first/.second.',
                en: 'Structured bindings make map and tuple unpacking much cleaner than .first and .second.',
              },
            },
            {
              id: 'cpp_u11_l2_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai std::variant dibanding union klasik C.',
                en: 'Evaluate this statement comparing std::variant to a classic C union.',
              },
              statement: {
                id: 'std::variant bersifat type-safe karena mencatat tipe aktif mana yang sedang disimpan saat runtime.',
                en: 'std::variant is type-safe because it tracks which alternative type is currently active at runtime.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Union C polos tidak menyimpan tag tipe sehingga mudah memicu undefined behavior.',
                en: 'Plain C unions carry no tag and easily cause undefined behavior.',
              },
              explanation: {
                id: 'Benar! std::variant adalah tagged union modern yang aman digunakan bersama std::visit.',
                en: 'True! std::variant is a type-safe tagged union designed to work with std::visit.',
              },
            },
            {
              id: 'cpp_u11_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas kosakata tipe C++ modern dengan perannya.',
                en: 'Match each modern C++ vocabulary type to its role.',
              },
              pairs: [
                { id: 'p1', left: 'std::optional<T>', right: { id: 'Menyimpan nilai T atau kosong (nullopt)', en: 'Holds a T value or empty (nullopt)' } },
                { id: 'p2', left: 'std::variant<A, B>', right: { id: 'Menyimpan tepat satu dari beberapa tipe aman', en: 'Type-safe union holding one of several types' } },
                { id: 'p3', left: 'std::string_view', right: { id: 'Tampilan baca teks tanpa alokasi heap', en: 'Read-only string view with zero allocation' } },
                { id: 'p4', left: 'std::span<T>', right: { id: 'Tampilan non-owning urutan data kontigu', en: 'Non-owning view over contiguous elements' } },
              ],
              conceptHint: {
                id: 'Keempat tipe ini menggantikan pointer mentah dan kode error ambigu di C++ modern.',
                en: 'These vocabulary types replace raw pointers and ambiguous sentinel codes in modern C++.',
              },
              explanation: {
                id: 'Tipe kosakata C++17/20 membuat intent fungsi tampak langsung pada signature-nya.',
                en: 'C++17/20 vocabulary types express function intent directly in the type signature.',
              },
            },
          ],
        },
        {
          id: 'cpp_u11_l3',
          title: { id: 'Concepts, Ranges & constexpr', en: 'Concepts, Ranges & constexpr' },
          subtitle: {
            id: 'Memindahkan kalkulasi ke waktu kompilasi dan menyusun pipeline std::views.',
            en: 'Move work to compile time with constexpr and build std::views pipelines.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u11_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci agar fungsi square dapat dievaluasi pada waktu kompilasi.',
                en: 'Fill in the keyword enabling compile-time evaluation of square.',
              },
              codeBefore: '',
              codeAfter: ' int square(int n) { return n * n; }',
              options: ['constexpr', 'static', 'mutable', 'extern'],
              correctAnswer: 'constexpr',
              conceptHint: {
                id: 'Kata kunci ini merupakan gabungan const dan expr.',
                en: 'This keyword combines const and expr.',
              },
              explanation: {
                id: 'constexpr memungkinkan hasil square(5) dihitung langsung oleh compiler menjadi konstanta 25.',
                en: 'constexpr lets the compiler evaluate square(5) directly to constant 25 at compile time.',
              },
            },
            {
              id: 'cpp_u11_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun template fungsi add yang dibatasi concept std::integral.',
                en: 'Arrange a function template add constrained by std::integral.',
              },
              blocks: ['T add(T a, T b)', 'template <std::integral T>', '{ return a + b; }'],
              correctOrder: ['template <std::integral T>', 'T add(T a, T b)', '{ return a + b; }'],
              conceptHint: {
                id: 'Header template <std::integral T> ditulis sebelum deklarasi fungsi.',
                en: 'Place template <std::integral T> directly before the function signature.',
              },
              explanation: {
                id: 'Constraint std::integral langsung menolak argumen float atau string dengan pesan error yang bersih.',
                en: 'The std::integral constraint rejects floats or strings with a crisp compile-time diagnostic.',
              },
            },
            {
              id: 'cpp_u11_l3_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai std::views::filter di C++20 Ranges.',
                en: 'Evaluate this statement about std::views::filter in C++20 Ranges.',
              },
              statement: {
                id: 'std::views::filter bersifat lazy sehingga tidak mengalokasikan vector baru saat menyaring elemen.',
                en: 'std::views::filter is lazy and does not allocate a new vector while filtering elements.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Views di C++20 hanya menerapkan predikat saat diiterasi.',
                en: 'C++20 views evaluate predicates on the fly during iteration.',
              },
              explanation: {
                id: 'Benar! Pipeline views seperti nums | views::filter(...) | views::transform(...) berjalan tanpa alokasi sementara.',
                en: 'True! Pipelines like nums | views::filter(...) | views::transform(...) avoid temporary allocations.',
              },
            },
            {
              id: 'cpp_u11_l3_q4',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi variabel konstanta waktu-kompilasi MAX_HP bertipe int bernilai 100.',
                en: 'Type a compile-time constant declaration MAX_HP of type int equal to 100.',
              },
              placeholder: 'constexpr int MAX_HP = 100;',
              acceptedAnswers: ['constexpr int MAX_HP = 100;', 'constexpr int MAX_HP = 100'],
              helperChips: ['constexpr', 'int', 'MAX_HP', '=', '100', ';'],
              conceptHint: {
                id: 'Awali dengan constexpr sebelum tipe int.',
                en: 'Start with constexpr before int.',
              },
              explanation: {
                id: 'constexpr int menjamin MAX_HP dievaluasi penuh saat kompilasi dan aman dipakai sebagai ukuran std::array.',
                en: 'constexpr int guarantees compile-time evaluation suitable for std::array bounds.',
              },
            },
            {
              id: 'cpp_u11_l3_q5',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari std::ranges::count pada array berikut?',
                en: 'What does std::ranges::count print on this array?',
              },
              codeSnippet: 'std::array<int, 4> a{2, 5, 2, 7};\nstd::cout << std::ranges::count(a, 2);',
              options: ['2', '4', '1', '0'],
              correctAnswer: '2',
              conceptHint: {
                id: 'Algoritma ranges menerima kontainer langsung tanpa perlu menulis a.begin(), a.end().',
                en: 'Ranges algorithms accept the whole container directly without manual begin()/end().',
              },
              explanation: {
                id: 'Angka 2 muncul sebanyak 2 kali di dalam array, sehingga hasilnya 2.',
                en: 'The value 2 appears twice in the array, printing 2.',
              },
            },
          ],
        },
        {
          id: 'cpp_u11_l4',
          title: { id: 'Ujian Unit 11: C++20 Modern', en: 'Unit 11 Checkpoint: Modern C++20' },
          subtitle: {
            id: 'Uji penguasaan span, optional, concepts, dan ranges untuk membuka Unit 12.',
            en: 'Pass the span, optional, concepts, and ranges checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil cetakan ketika std::optional berisi nilai 30 lalu dipanggil value_or(5)?',
                en: 'What does value_or(5) print when std::optional already holds 30?',
              },
              codeSnippet: 'std::optional<int> pts = 30;\nstd::cout << pts.value_or(5);',
              options: ['30', '5', '35', '0'],
              correctAnswer: '30',
              conceptHint: {
                id: 'Fallback pada value_or hanya dipakai jika optional dalam keadaan kosong.',
                en: 'The fallback in value_or is only used when the optional is empty.',
              },
              explanation: {
                id: 'Karena pts sudah menyimpan 30, value_or(5) langsung mengembalikan 30.',
                en: 'Since pts holds 30, value_or(5) returns 30 directly.',
              },
            },
            {
              id: 'cpp_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah untuk mengecek apakah std::optional<int> res memiliki nilai memakai metode eksplisit.',
                en: 'Type the explicit method call checking whether std::optional<int> res contains a value.',
              },
              codePrefix: 'if (',
              codeSuffix: ') { /* gunakan *res */ }',
              placeholder: 'res.has_value()',
              acceptedAnswers: ['res.has_value()'],
              helperChips: ['res', '.', 'has_value', '(', ')'],
              conceptHint: {
                id: 'Metode boolean pada std::optional memakai snake_case has_value().',
                en: 'The boolean observer on std::optional uses snake_case has_value().',
              },
              explanation: {
                id: 'res.has_value() (atau konversi boolean if (res)) memastikan nilai aman sebelum didereferensi.',
                en: 'res.has_value() verifies presence before dereferencing the optional.',
              },
            },
            {
              id: 'cpp_u11_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA keuntungan memakai C++20 Concepts pada template.',
                en: 'Select ALL benefits of using C++20 Concepts on templates.',
              },
              options: [
                { id: 'a', label: { id: 'Pesan error kompilasi jauh lebih singkat dan mudah dibaca', en: 'Shorter, clearer compiler error messages' } },
                { id: 'b', label: { id: 'Mendokumentasikan syarat tipe langsung di signature fungsi', en: 'Self-documenting type requirements in signatures' } },
                { id: 'c', label: { id: 'Menambah overhead memori saat runtime', en: 'Adds runtime memory overhead' } },
                { id: 'd', label: { id: 'Memudahkan overload template berdasarkan kemampuan tipe', en: 'Simplifies template overloading by type capabilities' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Concepts diperiksa 100% pada waktu kompilasi tanpa biaya runtime.',
                en: 'Concepts are checked purely at compile time with zero runtime overhead.',
              },
              explanation: {
                id: 'Concepts meningkatkan kejelasan error, dokumentasi kontrak, dan resolusi overload tanpa biaya runtime.',
                en: 'Concepts improve diagnostics, self-documentation, and overload selection at zero runtime cost.',
              },
            },
            {
              id: 'cpp_u11_l4_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan tentang pengiriman std::string_view sebagai parameter fungsi.',
                en: 'Evaluate this statement about passing std::string_view to functions.',
              },
              statement: {
                id: 'Mengirim std::string_view by value (bukan const std::string_view&) adalah praktik standar di C++ modern.',
                en: 'Passing std::string_view by value (rather than const std::string_view&) is standard practice in modern C++.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'std::string_view hanya sebesar 2 register (pointer + size_t) dan dapat disalin sangat cepat.',
                en: 'std::string_view fits in two CPU registers (pointer + length) and copies trivially.',
              },
              explanation: {
                id: 'Benar! Mengirim string_view by value menghindari indirection pointer tambahan.',
                en: 'True! Passing string_view by value avoids unnecessary pointer indirection.',
              },
            },
            {
              id: 'cpp_u11_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru karena memakai operator | ranges tanpa header atau salah memanggil sort tanpa begin/end pada std::sort klasik.',
                en: 'Tap the line that improperly passes a container directly to classic std::sort instead of std::ranges::sort.',
              },
              codeLines: [
                '#include <algorithm>',
                '#include <vector>',
                'void run() {',
                '  std::vector<int> v{3, 1, 2};',
                '  std::sort(v);',
                '}',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'std::sort klasik butuh pasangan iterator (v.begin(), v.end()); hanya std::ranges::sort yang menerima v langsung.',
                en: 'Classic std::sort expects an iterator pair (v.begin(), v.end()); std::ranges::sort accepts v directly.',
              },
              explanation: {
                id: 'Baris 5 (std::sort(v)) gagal kompilasi. Gunakan std::ranges::sort(v) atau std::sort(v.begin(), v.end()).',
                en: 'Line 5 (std::sort(v)) fails to compile. Use std::ranges::sort(v) or iterator pairs.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u12',
      title: {
        id: 'Arsitektur Memori Aman & Ujian Final C++',
        en: 'Safe Memory Architecture & C++ Final Boss',
      },
      description: {
        id: 'Kuasai Rule of Zero, smart pointer ownership, exception safety, dan taklukkan Ujian Final Mastery C++.',
        en: 'Master the Rule of Zero, smart pointer ownership, exception safety, and conquer the C++ Mastery Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++ Unit 12: Rule of Zero & Mastery',
          en: 'C++ Unit 12 Cheat Sheet: Rule of Zero & Mastery',
        },
        rules: [
          {
            title: { id: 'Rule of Zero', en: 'Rule of Zero' },
            description: {
              id: 'Andalkan tipe RAII (std::unique_ptr, std::vector, std::string) agar kelas tidak perlu menulis destructor manual.',
              en: 'Compose RAII members (std::unique_ptr, std::vector, std::string) so classes need no manual destructor.',
            },
            syntax: 'struct Session {\n  std::string user;\n  std::vector<int> scores;\n};',
          },
          {
            title: { id: 'Kepemilikan Tunggal std::unique_ptr', en: 'Exclusive Ownership with std::unique_ptr' },
            description: {
              id: 'Buat objek heap dengan std::make_unique dan pindahkan kepemilikan lewat std::move.',
              en: 'Allocate heap objects with std::make_unique and transfer ownership with std::move.',
            },
            syntax: 'auto ptr = std::make_unique<int>(42);\nauto next = std::move(ptr);',
          },
          {
            title: { id: 'Tandai Konstruktor explicit', en: 'Mark Single-Arg Constructors explicit' },
            description: {
              id: 'Cegah konversi implisit yang membingungkan dengan menandai konstruktor satu argumen sebagai explicit.',
              en: 'Prevent surprising implicit conversions by marking single-argument constructors explicit.',
            },
            syntax: 'explicit Buffer(std::size_t size);',
          },
        ],
        exampleTitle: { id: 'RAII & Kepemilikan Bersih', en: 'Clean RAII Ownership' },
        exampleCode:
          '#include <memory>\n#include <vector>\n\nstruct Engine {\n  std::unique_ptr<int> state = std::make_unique<int>(1);\n  std::vector<int> history;\n};',
      },
      lessons: [
        {
          id: 'cpp_u12_l1',
          title: { id: 'Rule of Zero & Kepemilikan RAII', en: 'Rule of Zero & RAII Ownership' },
          subtitle: {
            id: 'Menghilangkan new/delete manual dan mencegah memory leak lewat komposisi RAII.',
            en: 'Eliminate manual new/delete and prevent leaks through RAII composition.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u12_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik pembuatan unique_ptr bertipe int bernilai 99 secara aman dengan make_unique.',
                en: 'Type the safe make_unique call creating a unique_ptr<int> initialized to 99.',
              },
              codePrefix: 'auto p = ',
              placeholder: 'std::make_unique<int>(99);',
              acceptedAnswers: ['std::make_unique<int>(99);', 'std::make_unique<int>(99)'],
              helperChips: ['std::', 'make_unique', '<', 'int', '>', '(', '99', ')', ';'],
              conceptHint: {
                id: 'Gunakan fungsi pabrik std::make_unique<T>(arg) untuk menghindari raw new.',
                en: 'Use factory helper std::make_unique<T>(arg) instead of raw new.',
              },
              explanation: {
                id: 'std::make_unique<int>(99) aman dari kebocoran memori saat exception dan lebih ringkas.',
                en: 'std::make_unique<int>(99) is exception-safe and avoids repeating the type name.',
              },
            },
            {
              id: 'cpp_u12_l1_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai prinsip Rule of Zero di C++ modern.',
                en: 'Evaluate this statement about the Rule of Zero in modern C++.',
              },
              statement: {
                id: 'Kelas yang hanya berisi anggota RAII seperti std::string dan std::vector sebaiknya tidak menulis destructor atau copy operator manual.',
                en: 'Classes composed solely of RAII members like std::string and std::vector should avoid custom destructors or copy operators.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Compiler otomatis menghasilkan special member functions yang tepat jika kita tidak menimpanya.',
                en: 'The compiler synthesizes optimal special member functions when you do not override them.',
              },
              explanation: {
                id: 'Benar! Rule of Zero mengurangi bug dangling pointer dan membiarkan compiler menghasilkan move/copy optimal.',
                en: 'True! Rule of Zero eliminates manual cleanup bugs and preserves optimal compiler-generated moves.',
              },
            },
            {
              id: 'cpp_u12_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang gagal kompilasi karena std::unique_ptr tidak boleh disalin.',
                en: 'Tap the line that fails to compile because std::unique_ptr cannot be copied.',
              },
              codeLines: [
                'auto a = std::make_unique<int>(10);',
                'auto b = a;',
                'std::cout << *b;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Kepemilikan unique_ptr hanya boleh dipindahkan dengan std::move(a).',
                en: 'unique_ptr ownership can only be transferred via std::move(a).',
              },
              explanation: {
                id: 'Baris 2 mencoba menyalin unique_ptr. Gunakan auto b = std::move(a); untuk memindahkan kepemilikan.',
                en: 'Line 2 attempts to copy a unique_ptr. Use auto b = std::move(a); to transfer ownership.',
              },
            },
            {
              id: 'cpp_u12_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih smart pointer pemecah siklus referensi (cyclic reference) pada std::shared_ptr.',
                en: 'Choose the smart pointer that breaks reference cycles between std::shared_ptr objects.',
              },
              codeBefore: 'struct Node { std::',
              codeAfter: '<Node> parent; };',
              options: ['weak_ptr', 'shared_ptr', 'unique_ptr', 'raw_ptr'],
              correctAnswer: 'weak_ptr',
              conceptHint: {
                id: 'Pointer ini mengamati objek tanpa menambah reference count.',
                en: 'This smart pointer observes an object without incrementing its strong reference count.',
              },
              explanation: {
                id: 'std::weak_ptr mencegah kebocoran memori akibat dua objek shared_ptr saling menunjuk.',
                en: 'std::weak_ptr prevents memory leaks caused by cyclic shared_ptr references.',
              },
            },
            {
              id: 'cpp_u12_l1_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA keuntungan std::unique_ptr dibanding raw pointer new/delete.',
                en: 'Select ALL advantages of std::unique_ptr over raw new/delete.',
              },
              options: [
                { id: 'a', label: { id: 'Otomatis membebaskan memori saat keluar scope', en: 'Automatically frees memory on scope exit' } },
                { id: 'b', label: { id: 'Zero overhead ukuran dibanding raw pointer biasa', en: 'Zero size overhead compared to a raw pointer' } },
                { id: 'c', label: { id: 'Aman terhadap exception di tengah fungsi', en: 'Exception-safe when functions unwind early' } },
                { id: 'd', label: { id: 'Bisa disalin bebas ke banyak pemilik', en: 'Freely copyable across multiple owners' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'unique_ptr sengaja melarang copy agar kepemilikan selalu tunggal dan jelas.',
                en: 'unique_ptr deliberately forbids copying so ownership stays exclusive.',
              },
              explanation: {
                id: 'unique_ptr memberi cleanup otomatis, zero overhead, dan exception safety sambil menjaga kepemilikan eksklusif.',
                en: 'unique_ptr delivers automatic cleanup, zero overhead, and exception safety with exclusive ownership.',
              },
            },
          ],
        },
        {
          id: 'cpp_u12_l2',
          title: { id: 'Konstruktor explicit, noexcept & Safety', en: 'explicit, noexcept & Safety' },
          subtitle: {
            id: 'Mencegah konversi implisit tak diinginkan dan mengaktifkan optimasi move dengan noexcept.',
            en: 'Prevent unwanted implicit conversions and unlock vector move optimizations via noexcept.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u12_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi specifier pada move constructor agar std::vector berani memakai move saat realokasi.',
                en: 'Fill in the specifier on a move constructor so std::vector moves elements on reallocation.',
              },
              codeBefore: 'Buffer(Buffer&& other) ',
              codeAfter: ' = default;',
              options: ['noexcept', 'const', 'override', 'virtual'],
              correctAnswer: 'noexcept',
              conceptHint: {
                id: 'std::vector hanya memilih move alih-alih copy saat resize jika move dijamin tidak melempar exception.',
                en: 'std::vector only chooses move over copy during resize if moving cannot throw.',
              },
              explanation: {
                id: 'Menandai move constructor sebagai noexcept menjaga jaminan exception safety sekaligus mempercepat std::vector.',
                en: 'Marking move constructors noexcept preserves strong exception safety and speeds up std::vector.',
              },
            },
            {
              id: 'cpp_u12_l2_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik kata kunci di depan konstruktor agar Buffer(10) tidak terjadi secara implisit.',
                en: 'Type the keyword placed before a single-arg constructor to block implicit conversions.',
              },
              codeSuffix: ' Buffer(int size);',
              placeholder: 'explicit',
              acceptedAnswers: ['explicit'],
              helperChips: ['explicit', 'const', 'noexcept'],
              conceptHint: {
                id: 'Kata kunci 8 huruf ini memaksa pemanggil menulis konstruktor secara eksplisit.',
                en: 'This 8-letter keyword requires callers to invoke the constructor explicitly.',
              },
              explanation: {
                id: 'explicit mencegah bug halus di mana int secara diam-diam berubah menjadi objek Buffer.',
                en: 'explicit prevents subtle bugs where an int silently converts into a Buffer.',
              },
            },
            {
              id: 'cpp_u12_l2_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai std::lock_guard untuk mutex di C++.',
                en: 'Evaluate this statement about std::lock_guard with std::mutex in C++.',
              },
              statement: {
                id: 'std::lock_guard menerapkan RAII sehingga mutex otomatis dibuka (unlock) saat keluar scope, meski terjadi exception.',
                en: 'std::lock_guard uses RAII to unlock the mutex automatically on scope exit, even during exceptions.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Memanggil mtx.lock() dan mtx.unlock() manual rentan deadlock jika fungsi return lebih awal.',
                en: 'Manual mtx.lock()/unlock() risks deadlock on early returns or thrown exceptions.',
              },
              explanation: {
                id: 'Benar! std::lock_guard atau std::scoped_lock wajib dipakai agar tidak ada mutex tertinggal terkunci.',
                en: 'True! Always prefer std::lock_guard or std::scoped_lock to eliminate forgotten unlocks.',
              },
            },
            {
              id: 'cpp_u12_l2_q4',
              type: 'predict_output',
              prompt: {
                id: 'Apa output dari pemeriksaan indeks aman .at() vs [] pada vector?',
                en: 'What happens when calling .at(5) on a 3-element std::vector?',
              },
              codeSnippet: 'std::vector<int> v{10, 20, 30};\n// v.at(5) akan ...',
              options: ['Melempar std::out_of_range', 'Mengembalikan 0', 'Mengembalikan 30', 'Memperbesar vector otomatis'],
              correctAnswer: 'Melempar std::out_of_range',
              conceptHint: {
                id: 'Berbeda dengan operator [] yang tidak mengecek batas, .at() melakukan bounds checking.',
                en: 'Unlike unchecked operator[], .at() performs bounds checking.',
              },
              explanation: {
                id: 'v.at(5) mendeteksi indeks di luar batas dan melempar std::out_of_range daripada undefined behavior.',
                en: 'v.at(5) detects the out-of-bounds index and throws std::out_of_range instead of UB.',
              },
            },
            {
              id: 'cpp_u12_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kata kunci keamanan C++ modern dengan fungsinya.',
                en: 'Match each modern C++ safety keyword to its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'override', right: { id: 'Memastikan metode benar-benar menimpa virtual base', en: 'Verifies method actually overrides a virtual base method' } },
                { id: 'p2', left: 'noexcept', right: { id: 'Menjamin fungsi tidak melempar exception', en: 'Guarantees function does not throw exceptions' } },
                { id: 'p3', left: 'explicit', right: { id: 'Melarang konversi tipe implisit tak sengaja', en: 'Disallows accidental implicit type conversions' } },
                { id: 'p4', left: '[[nodiscard]]', right: { id: 'Memperingatkan jika nilai balik diabaikan', en: 'Warns if caller discards the return value' } },
              ],
              conceptHint: {
                id: 'Atribut [[nodiscard]] sangat berguna untuk fungsi yang mengembalikan kode error atau resource.',
                en: '[[nodiscard]] is especially helpful for functions returning error states or handles.',
              },
              explanation: {
                id: 'Keempat penanda ini memberdayakan compiler C++ untuk menangkap bug desain sebelum program berjalan.',
                en: 'These four specifiers empower the C++ compiler to catch design mistakes at compile time.',
              },
            },
          ],
        },
        {
          id: 'cpp_u12_l3',
          title: { id: 'Optimasi Cache & Algoritma STL', en: 'Cache Locality & STL Algorithms' },
          subtitle: {
            id: 'Memilih struktur data ramah CPU cache, reserve() vector, dan algoritma STL.',
            en: 'Choose cache-friendly containers, reserve() vectors, and apply STL algorithms.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'cpp_u12_l3_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik panggilan metode untuk memesan kapasitas 1000 elemen di vector bernama items tanpa mengubah size.',
                en: 'Type the method call pre-allocating capacity for 1000 elements in vector items without changing size.',
              },
              placeholder: 'items.reserve(1000);',
              acceptedAnswers: ['items.reserve(1000);', 'items.reserve(1000)'],
              helperChips: ['items', '.', 'reserve', '(', '1000', ')', ';'],
              conceptHint: {
                id: 'Bedakan reserve() (kapasitas saja) dengan resize() (mengubah jumlah elemen).',
                en: 'Distinguish reserve() (capacity only) from resize() (changes element count).',
              },
              explanation: {
                id: 'items.reserve(1000) mencegah realokasi berulang saat push_back 1000 kali berturut-turut.',
                en: 'items.reserve(1000) avoids repeated reallocations across 1000 consecutive push_back calls.',
              },
            },
            {
              id: 'cpp_u12_l3_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan tentang performa iterasi std::vector dibanding std::list.',
                en: 'Evaluate this statement comparing iteration speed of std::vector vs std::list.',
              },
              statement: {
                id: 'std::vector biasanya jauh lebih cepat diiterasi daripada std::list karena elemennya tersimpan kontigu dan ramah CPU cache.',
                en: 'std::vector typically iterates much faster than std::list because contiguous layout maximizes CPU cache locality.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'CPU prefetcher sangat efektif membaca blok memori berurutan, bukan pointer chase antar node.',
                en: 'CPU prefetchers excel at sequential memory scans rather than pointer-chasing linked nodes.',
              },
              explanation: {
                id: 'Benar! Karena cache locality, std::vector adalah kontainer default yang direkomendasikan di C++ modern.',
                en: 'True! Thanks to cache locality, std::vector is the default recommended container in modern C++.',
              },
            },
            {
              id: 'cpp_u12_l3_q3',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil cetakan ukuran (size) vector setelah memanggil reserve(50)?',
                en: 'What does v.size() print right after calling v.reserve(50) on an empty vector?',
              },
              codeSnippet: 'std::vector<int> v;\nv.reserve(50);\nstd::cout << v.size();',
              options: ['0', '50', '1', 'Undefined'],
              correctAnswer: '0',
              conceptHint: {
                id: 'reserve() hanya menaikkan capacity(), tidak membuat elemen baru.',
                en: 'reserve() only grows capacity() and constructs zero elements.',
              },
              explanation: {
                id: 'v.size() tetap 0 sedangkan v.capacity() minimal 50.',
                en: 'v.size() stays 0 while v.capacity() becomes at least 50.',
              },
            },
            {
              id: 'cpp_u12_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi C++20 untuk menghapus semua angka 0 dari vector dalam satu baris bersih.',
                en: 'Fill in the C++20 helper that removes all 0 values from a vector in one clean line.',
              },
              codeBefore: 'std::',
              codeAfter: '(nums, 0);',
              options: ['erase', 'delete', 'remove_all', 'drop'],
              correctAnswer: 'erase',
              conceptHint: {
                id: 'C++20 menggantikan idiom erase-remove panjang dengan fungsi bebas std::erase.',
                en: 'C++20 replaces the verbose erase-remove idiom with free function std::erase.',
              },
              explanation: {
                id: 'std::erase(nums, 0) menghapus seluruh elemen bernilai 0 sekaligus memperkecil ukuran vector.',
                en: 'std::erase(nums, 0) erases all matching 0 elements and shrinks the vector in one step.',
              },
            },
            {
              id: 'cpp_u12_l3_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan emplace_back untuk membangun elemen langsung di tempat tanpa objek sementara.',
                en: 'Arrange an emplace_back call constructing a pair in place inside vec.',
              },
              blocks: ['("py", 100);', 'vec', '.emplace_back'],
              correctOrder: ['vec', '.emplace_back', '("py", 100);'],
              conceptHint: {
                id: 'emplace_back meneruskan argumen konstruktor langsung ke memori belakang vector.',
                en: 'emplace_back forwards constructor arguments directly into the vector storage.',
              },
              explanation: {
                id: 'vec.emplace_back("py", 100) menghindari pembuatan dan pemindahan objek pair sementara.',
                en: 'vec.emplace_back("py", 100) avoids constructing and moving a temporary pair object.',
              },
            },
          ],
        },
        {
          id: 'cpp_u12_l4',
          title: { id: 'Ujian Final Mastery: C++', en: 'Final Mastery Boss: C++' },
          subtitle: {
            id: 'Ujian puncak lintas RAII, smart pointer, move semantics, C++20 views, dan keamanan memori.',
            en: 'Ultimate exam spanning RAII, smart pointers, move semantics, C++20 views, and memory safety.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'cpp_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output setelah referensi memodifikasi variabel targetnya?',
                en: 'What does this reference snippet output?',
              },
              codeSnippet: 'int score = 40;\nint& ref = score;\nref += 15;\nstd::cout << score;',
              options: ['55', '40', '15', 'Error'],
              correctAnswer: '55',
              conceptHint: {
                id: 'Referensi C++ adalah alias langsung ke variabel asli, bukan salinan.',
                en: 'A C++ reference is a direct alias to the original variable, not a copy.',
              },
              explanation: {
                id: 'Mengubah ref langsung mengubah score di memori yang sama menjadi 55.',
                en: 'Modifying ref updates score directly in place to 55.',
              },
            },
            {
              id: 'cpp_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah untuk memindahkan kepemilikan unique_ptr src ke variabel baru dst.',
                en: 'Type the statement moving unique_ptr src into a new variable dst.',
              },
              placeholder: 'auto dst = std::move(src);',
              acceptedAnswers: ['auto dst = std::move(src);', 'auto dst = std::move(src)'],
              helperChips: ['auto', 'dst', '=', 'std::move', '(', 'src', ')', ';'],
              conceptHint: {
                id: 'Gunakan std::move(src) untuk mengubah lvalue menjadi rvalue reference.',
                en: 'Use std::move(src) to cast src into an rvalue reference.',
              },
              explanation: {
                id: 'auto dst = std::move(src); memindahkan pointer internal ke dst dan menjadikan src nullptr.',
                en: 'auto dst = std::move(src); transfers ownership to dst and leaves src null.',
              },
            },
            {
              id: 'cpp_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA pilar penulisan C++ modern yang aman dan cepat.',
                en: 'Select ALL pillars of safe, high-performance modern C++.',
              },
              options: [
                { id: 'a', label: { id: 'RAII & smart pointer alih-alih raw new/delete', en: 'RAII & smart pointers instead of raw new/delete' } },
                { id: 'b', label: { id: 'Mengirim teks baca-saja via std::string_view', en: 'Passing read-only text via std::string_view' } },
                { id: 'c', label: { id: 'Mengabaikan warning compiler dan membiarkan uninitialized int', en: 'Ignoring compiler warnings and uninitialized ints' } },
                { id: 'd', label: { id: 'Memakai std::vector sebagai kontainer default ramah cache', en: 'Defaulting to cache-friendly std::vector' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Membaca variabel uninitialized adalah undefined behavior yang harus selalu dihindari.',
                en: 'Reading uninitialized variables causes undefined behavior and must always be avoided.',
              },
              explanation: {
                id: 'RAII, string_view, dan std::vector adalah tiga fondasi utama C++ modern yang bersih dan cepat.',
                en: 'RAII, string_view, and std::vector are core pillars of clean, fast modern C++.',
              },
            },
            {
              id: 'cpp_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan kebocoran memori (memory leak) jika fungsi kembali lebih awal.',
                en: 'Tap the line that leaks memory because raw new is never freed on early return.',
              },
              codeLines: [
                'int compute(bool valid) {',
                '  int* buf = new int[10];',
                '  if (!valid) return -1;',
                '  delete[] buf;',
                '  return 0;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Jika valid bernilai false, baris delete[] buf tidak pernah tercapai.',
                en: 'When valid is false, execution returns before reaching delete[] buf.',
              },
              explanation: {
                id: 'Baris 3 return sebelum delete[] buf. Ganti raw array dengan std::vector<int> agar otomatis dibersihkan.',
                en: 'Line 3 returns before delete[] buf. Use std::vector<int> for automatic RAII cleanup.',
              },
            },
            {
              id: 'cpp_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Pertanyaan penutup! Evaluasi pernyataan mengenai filosofi zero-overhead C++.',
                en: 'Final question! Evaluate this statement on the C++ zero-overhead principle.',
              },
              statement: {
                id: 'Abstraksi modern seperti constexpr, std::unique_ptr, dan std::span memberi keamanan tinggi tanpa mengorbankan performa runtime.',
                en: 'Modern abstractions like constexpr, std::unique_ptr, and std::span add strong safety without sacrificing runtime speed.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'C++ dirancang agar fitur yang kamu pakai secepat kode manual terbaik.',
                en: 'C++ is designed so well-crafted abstractions compile down as fast as hand-tuned code.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menaklukkan seluruh 12 Unit jalur penguasaan C++ di Bitloop.',
                en: 'True! Congratulations on conquering all 12 units of the C++ mastery path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

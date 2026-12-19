import { CourseExpansionPack } from './composeCourse';

export const cppExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari iostream & kontrol alur hingga referensi, pointer, RAII, templates, dan Ujian Final.',
    en: 'From iostream & control flow to references, pointers, RAII, templates, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    cpp_u1: {
      id: 'cpp_u1_l2b',
      title: { id: 'std::string & Konversi Tipe', en: 'std::string & Type Casting' },
      subtitle: {
        id: 'Mengolah teks dengan std::string, auto, dan konversi aman static_cast.',
        en: 'Work with std::string, auto type deduction, and safe static_cast conversions.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'cpp_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun deklarasi string name bernilai "Bitloop" memakai pustaka standar.',
            en: 'Arrange the blocks to declare a std::string named name set to "Bitloop".',
          },
          blocks: ['std::string', 'name', '=', '"Bitloop"', ';'],
          correctOrder: ['std::string', 'name', '=', '"Bitloop"', ';'],
          conceptHint: {
            id: 'Tipe diletakkan di awal, diikuti nama variabel, tanda =, literal teks, dan titik koma.',
            en: 'Type comes first, followed by variable name, =, string literal, and semicolon.',
          },
          explanation: {
            id: 'std::string mengelola memori teks secara otomatis dan jauh lebih aman dibanding char*.',
            en: 'std::string manages text memory automatically and is much safer than raw char*.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah std::string name = "Bitloop";.',
            en: 'The valid statement is std::string name = "Bitloop";.',
          },
        },
        {
          id: 'cpp_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan konversi tipe modern C++ untuk mengubah integer ke double.',
            en: 'Use the modern C++ cast to convert an integer into a double.',
          },
          codeBefore: 'double ratio = ',
          codeAfter: '<double>(score) / total;',
          options: ['static_cast', 'dynamic_cast', 'reinterpret_cast', 'cast_to'],
          correctAnswer: 'static_cast',
          conceptHint: {
            id: 'Konversi numerik standar di C++ memakai static_cast<T>(nilai).',
            en: 'Standard numeric conversions in C++ use static_cast<T>(value).',
          },
          explanation: {
            id: 'static_cast<double>(score) mencegah pembagian integer yang memotong angka desimal.',
            en: 'static_cast<double>(score) prevents integer division from truncating decimals.',
          },
          mistake_diagnosis: {
            id: 'dynamic_cast dipakai untuk kelas polimorfik, sedangkan static_cast untuk tipe numerik.',
            en: 'dynamic_cast is for polymorphic classes; use static_cast for numeric types.',
          },
        },
        {
          id: 'cpp_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang lupa menyertakan header <string> atau memakai tanda kutip tunggal untuk teks.',
            en: 'Tap the line that wrongly assigns a multi-character text literal with single quotes.',
          },
          codeLines: [
            '#include <string>',
            'std::string lang = "C++";',
            "std::string mode = 'fast';",
            'auto len = lang.size();',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Di C++, tanda kutip tunggal hanya untuk satu karakter char, bukan std::string.',
            en: 'In C++, single quotes denote a single char, never a std::string.',
          },
          explanation: {
            id: 'Literal teks untuk std::string wajib memakai tanda kutip ganda "fast".',
            en: 'String literals for std::string must use double quotes "fast".',
          },
          mistake_diagnosis: {
            id: 'Periksa baris mode yang membungkus teks dengan tanda kutip tunggal.',
            en: 'Check the mode line wrapping a word in single quotes.',
          },
        },
        {
          id: 'cpp_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan kata kunci C++ dengan perannya pada deklarasi variabel.',
            en: 'Match each C++ keyword with its role in variable declarations.',
          },
          pairs: [
            { id: 'p1', left: 'auto', right: { id: "Menyimpulkan tipe otomatis dari nilai awal", en: "Deduces variable type from initializer" } },
            { id: 'p2', left: 'constexpr', right: { id: "Nilai konstanta yang dihitung saat kompilasi", en: "Constant evaluated at compile time" } },
            { id: 'p3', left: 'size_t', right: { id: "Tipe bilangan bulat tak bertanda untuk ukuran", en: "Unsigned integer type for sizes and indices" } },
          ],
          conceptHint: {
            id: 'auto menyimpulkan tipe, constexpr dihitung saat compile-time, size_t untuk ukuran.',
            en: 'auto deduces types, constexpr runs at compile time, size_t stores sizes.',
          },
          explanation: {
            id: 'auto, constexpr, dan size_t adalah praktik standar C++ modern.',
            en: 'auto, constexpr, and size_t are foundational modern C++ idioms.',
          },
          mistake_diagnosis: {
            id: 'size_t digunakan untuk panjang container seperti .size(), bukan inferensi tipe.',
            en: 'size_t holds unsigned container sizes like .size(), not type deduction.',
          },
        },
        {
          id: 'cpp_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih metode std::string untuk mengecek apakah teks kosong.',
            en: 'Choose the std::string method that checks whether a string is empty.',
          },
          codeBefore: 'if (input.',
          codeAfter: '()) { return 0; }',
          options: ['empty', 'isEmpty', 'blank', 'zero'],
          correctAnswer: 'empty',
          conceptHint: {
            id: 'Pustaka STL C++ konsisten memakai nama fungsi singkat tanpa prefiks is.',
            en: 'C++ STL containers consistently use a short name without the is prefix.',
          },
          explanation: {
            id: 'input.empty() lebih idiomatik dan selalu O(1) di seluruh kontainer STL.',
            en: 'input.empty() is idiomatic and guaranteed O(1) across STL containers.',
          },
          mistake_diagnosis: {
            id: 'isEmpty adalah gaya Java; C++ STL memakai empty().',
            en: 'isEmpty is Java style; C++ STL uses empty().',
          },
        },
      ],
    },
    cpp_u2: {
      id: 'cpp_u2_l2b',
      title: { id: 'Range-Based For & Break/Continue', en: 'Range-Based For & Break/Continue' },
      subtitle: {
        id: 'Menjelajahi elemen kontainer secara bersih dengan range-based for tanpa indeks rawan bug.',
        en: 'Iterate cleanly over containers with range-based for loops without index bugs.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'cpp_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun range-based for untuk membaca setiap nilai x di vector nums tanpa menyalin.',
            en: 'Arrange the blocks for a range-based for reading const auto& x in nums.',
          },
          blocks: ['for', '(', 'const auto&', 'x', ':', 'nums', ')'],
          correctOrder: ['for', '(', 'const auto&', 'x', ':', 'nums', ')'],
          conceptHint: {
            id: 'Range-based for memakai tanda titik dua (:) antara variabel elemen dan kontainer.',
            en: 'Range-based for separates the element variable and container with a colon (:).',
          },
          explanation: {
            id: 'const auto& menghindari penyalinan elemen sekaligus mencegah perubahan tak sengaja.',
            en: 'const auto& avoids unnecessary element copies while keeping elements read-only.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah for (const auto& x : nums).',
            en: 'The valid syntax is for (const auto& x : nums).',
          },
        },
        {
          id: 'cpp_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih kata kunci untuk melompati angka negatif dan langsung lanjut ke iterasi berikutnya.',
            en: 'Choose the keyword to skip negative numbers and move to the next iteration.',
          },
          codeBefore: 'for (int n : nums) {\n  if (n < 0) ',
          codeAfter: ';\n  sum += n;\n}',
          options: ['continue', 'break', 'skip', 'next'],
          correctAnswer: 'continue',
          conceptHint: {
            id: 'break menghentikan seluruh loop, sedangkan kata kunci ini hanya melewati satu putaran.',
            en: 'break exits the whole loop, whereas this keyword skips only the current iteration.',
          },
          explanation: {
            id: 'continue melompat ke elemen berikutnya tanpa menjalankan sum += n.',
            en: 'continue jumps straight to the next element without executing sum += n.',
          },
          mistake_diagnosis: {
            id: 'break akan menghentikan penjumlahan seluruh sisa elemen di vector.',
            en: 'break would abort summing all remaining numbers in the vector.',
          },
        },
        {
          id: 'cpp_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris bug pada switch yang lupa break sehingga terjadi fallthrough.',
            en: 'Find the bug line in switch where a missing break causes unintended fallthrough.',
          },
          codeLines: [
            'switch (code) {',
            '  case 1: status = "OK";',
            '  case 2: status = "ERR"; break;',
            '  default: status = "NONE";',
            '}',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Tanpa break di akhir case 1, eksekusi akan langsung turun ke case 2.',
            en: 'Without break at the end of case 1, execution falls straight into case 2.',
          },
          explanation: {
            id: 'Case 1 menimpa status menjadi "ERR" karena tidak diakhiri pernyataan break.',
            en: 'Case 1 overwrites status with "ERR" because it lacks a terminating break.',
          },
          mistake_diagnosis: {
            id: 'Periksa baris case 1 yang tidak memiliki kata kunci break.',
            en: 'Look at the case 1 line which is missing break.',
          },
        },
        {
          id: 'cpp_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan pola perulangan C++ dengan kegunaan terbaiknya.',
            en: 'Match each C++ loop form with its ideal scenario.',
          },
          pairs: [
            { id: 'p1', left: 'for (const auto& x : v)', right: { id: "Membaca seluruh isi kontainer dengan aman", en: "Reads all container items safely with zero copies" } },
            { id: 'p2', left: 'do { ... } while (cond);', right: { id: "Menjalankan blok minimal satu kali", en: "Executes the loop body at least once" } },
            { id: 'p3', left: 'for (size_t i = 0; i < n; ++i)', right: { id: "Membutuhkan nomor indeks saat iterasi", en: "Ideal when you need the numeric index" } },
          ],
          conceptHint: {
            id: 'do-while mengecek kondisi di akhir sehingga pasti jalan minimal sekali.',
            en: 'do-while tests its condition at the end, guaranteeing at least one run.',
          },
          explanation: {
            id: 'Memilih jenis loop yang tepat membuat kode C++ lebih cepat dibaca dan minim bug off-by-one.',
            en: 'Choosing the right loop avoids off-by-one bugs and keeps intent clear.',
          },
          mistake_diagnosis: {
            id: 'Range-based for tidak langsung memberi indeks; gunakan for klasik jika perlu i.',
            en: 'Range-based for does not expose index i; use an indexed for loop when needed.',
          },
        },
        {
          id: 'cpp_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan simbol referensi agar setiap elemen vector bisa dikalikan dua langsung di tempat.',
            en: 'Add the reference symbol so each vector element is doubled in place.',
          },
          codeBefore: 'for (int',
          codeAfter: ' x : scores) {\n  x *= 2;\n}',
          options: ['&', '*', '^', '&&'],
          correctAnswer: '&',
          conceptHint: {
            id: 'Tanpa tanda referensi, x hanyalah salinan lokal yang tidak mengubah vector asli.',
            en: 'Without a reference, x is a local copy and mutating it will not update scores.',
          },
          explanation: {
            id: 'int& x merujuk langsung ke elemen asli di dalam scores sehingga x *= 2 mengubah kontainer.',
            en: 'int& x binds directly to each element in scores so x *= 2 mutates it in place.',
          },
          mistake_diagnosis: {
            id: 'Simbol * adalah pointer; untuk referensi C++ gunakan &.',
            en: '* declares a pointer; C++ references use &.',
          },
        },
      ],
    },
    cpp_u3: {
      id: 'cpp_u3_l2b',
      title: { id: 'Const Reference & Function Overloading', en: 'Const References & Function Overloading' },
      subtitle: {
        id: 'Mengirim objek besar tanpa salinan mahal dengan const T& serta membebani fungsi.',
        en: 'Pass large objects with zero copies via const T& and overload functions cleanly.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'cpp_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun parameter fungsi yang menerima std::vector<int> secara const reference.',
            en: 'Arrange the blocks for a function taking std::vector<int> by const reference.',
          },
          blocks: ['int', 'sum', '(', 'const', 'std::vector<int>&', 'nums', ')'],
          correctOrder: ['int', 'sum', '(', 'const', 'std::vector<int>&', 'nums', ')'],
          conceptHint: {
            id: 'Letakkan const tepat sebelum tipe std::vector<int>&.',
            en: 'Place const immediately before std::vector<int>&.',
          },
          explanation: {
            id: 'const std::vector<int>& menghindari duplikasi jutaan elemen sekaligus menjamin data aman.',
            en: 'const std::vector<int>& avoids copying the vector while guaranteeing read-only safety.',
          },
          mistake_diagnosis: {
            id: 'Urutan parameter adalah const std::vector<int>& nums.',
            en: 'The parameter declaration is const std::vector<int>& nums.',
          },
        },
        {
          id: 'cpp_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih metode std::vector yang langsung membuat objek di tempat tanpa salinan ekstra.',
            en: 'Choose the std::vector method that constructs an item in place without an extra copy.',
          },
          codeBefore: 'users.',
          codeAfter: '("Ada", 100);',
          options: ['emplace_back', 'push_front', 'append', 'insert_end'],
          correctAnswer: 'emplace_back',
          conceptHint: {
            id: 'Pasangan modern dari push_back yang meneruskan argumen konstruktor adalah emplace_back.',
            en: 'The modern counterpart to push_back forwarding constructor arguments is emplace_back.',
          },
          explanation: {
            id: 'emplace_back membangun objek langsung di memori akhir vector secara efisien.',
            en: 'emplace_back constructs the object directly inside vector storage at the end.',
          },
          mistake_diagnosis: {
            id: 'std::vector tidak memiliki push_front atau append.',
            en: 'std::vector does not provide push_front or append.',
          },
        },
        {
          id: 'cpp_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang mencoba mengubah parameter bertipe const reference.',
            en: 'Tap the line that illegally mutates a const reference parameter.',
          },
          codeLines: [
            'void printTitle(const std::string& title) {',
            '  std::cout << title;',
            '  title += "!";',
            '}',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Parameter const std::string& hanya boleh dibaca, tidak boleh diubah.',
            en: 'A const std::string& parameter is read-only and cannot be modified.',
          },
          explanation: {
            id: 'title += "!" ditolak compiler karena title dideklarasikan const.',
            en: 'title += "!" fails to compile because title is declared const.',
          },
          mistake_diagnosis: {
            id: 'Mencetak title dengan std::cout sah; mutasi title += "!" adalah bugnya.',
            en: 'Printing title with std::cout is fine; mutating it with += is the error.',
          },
        },
        {
          id: 'cpp_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan cara pengiriman parameter C++ dengan perilakunya.',
            en: 'Match each C++ parameter passing mode with its behavior.',
          },
          pairs: [
            { id: 'p1', left: 'int x', right: { id: "Menyalin nilai (cocok untuk tipe kecil)", en: "Copies value (ideal for small primitives)" } },
            { id: 'p2', left: 'const std::string& s', right: { id: "Tanpa salinan dan tidak bisa diubah", en: "Zero copy and read-only" } },
            { id: 'p3', left: 'int& out', right: { id: "Dapat memodifikasi variabel pemanggil", en: "Can mutate the caller variable directly" } },
          ],
          conceptHint: {
            id: 'Tanpa & berarti salinan, const & berarti baca saja, & saja berarti boleh ubah.',
            en: 'No & copies, const & is read-only alias, plain & allows caller mutation.',
          },
          explanation: {
            id: 'Memilih pass-by-value vs pass-by-const-ref adalah kunci performa C++.',
            en: 'Picking pass-by-value vs const-ref is essential for idiomatic C++ performance.',
          },
          mistake_diagnosis: {
            id: 'const std::string& tidak mengizinkan modifikasi; int& yang mengizinkan perubahan.',
            en: 'const std::string& forbids writes; non-const int& permits mutating the caller variable.',
          },
        },
        {
          id: 'cpp_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan nilai argumen default agar parameter retries opsional saat dipanggil.',
            en: 'Add a default argument so retries is optional when calling connect().',
          },
          codeBefore: 'bool connect(const std::string& host, int retries ',
          codeAfter: ' 3);',
          options: ['=', ':', ':=', '=='],
          correctAnswer: '=',
          conceptHint: {
            id: 'Argumen default di C++ memakai operator penugasan =.',
            en: 'Default function arguments in C++ use the assignment operator =.',
          },
          explanation: {
            id: 'int retries = 3 mengizinkan pemanggilan connect("local") memakai nilai default 3.',
            en: 'int retries = 3 lets callers invoke connect("local") with retries defaulting to 3.',
          },
          mistake_diagnosis: {
            id: '== adalah perbandingan kesetaraan, bukan penetapan nilai default.',
            en: '== tests equality rather than assigning a default parameter value.',
          },
        },
      ],
    },
    cpp_u4: {
      id: 'cpp_u4_l2b',
      title: { id: 'std::shared_ptr, std::weak_ptr & std::move', en: 'std::shared_ptr, std::weak_ptr & std::move' },
      subtitle: {
        id: 'Memindahkan kepemilikan unique_ptr dengan std::move dan memutus siklus referensi.',
        en: 'Transfer unique_ptr ownership with std::move and break reference cycles safely.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'cpp_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun pemindahan kepemilikan unique_ptr dari p1 ke p2 memakai std::move.',
            en: 'Arrange the blocks to transfer unique_ptr ownership from p1 to p2 using std::move.',
          },
          blocks: ['auto', 'p2', '=', 'std::move', '(', 'p1', ')', ';'],
          correctOrder: ['auto', 'p2', '=', 'std::move', '(', 'p1', ')', ';'],
          conceptHint: {
            id: 'unique_ptr tidak dapat disalin, jadi bungkus p1 dengan std::move(...).',
            en: 'unique_ptr cannot be copied, so wrap p1 inside std::move(...).',
          },
          explanation: {
            id: 'std::move(p1) menyerahkan kepemilikan objek ke p2 dan menjadikan p1 bernilai nullptr.',
            en: 'std::move(p1) hands ownership to p2 and resets p1 to nullptr.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah auto p2 = std::move(p1);.',
            en: 'The valid statement is auto p2 = std::move(p1);.',
          },
        },
        {
          id: 'cpp_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih fungsi pabrik standar untuk membuat std::shared_ptr dalam satu alokasi efisien.',
            en: 'Choose the standard factory function creating a std::shared_ptr in one allocation.',
          },
          codeBefore: 'auto node = std::',
          codeAfter: '<Node>(42);',
          options: ['make_shared', 'new_shared', 'create_shared', 'alloc_shared'],
          correctAnswer: 'make_shared',
          conceptHint: {
            id: 'Pasangan dari std::make_unique untuk kepemilikan bersama adalah std::make_shared.',
            en: 'The shared-ownership counterpart to std::make_unique is std::make_shared.',
          },
          explanation: {
            id: 'std::make_shared mengalokasikan objek dan control block sekaligus sehingga lebih cepat dan aman.',
            en: 'std::make_shared allocates the object and control block together for speed and safety.',
          },
          mistake_diagnosis: {
            id: 'Pustaka <memory> menyediakan make_unique dan make_shared, bukan new_shared.',
            en: 'Header <memory> provides make_unique and make_shared, not new_shared.',
          },
        },
        {
          id: 'cpp_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang gagal kompilasi karena mencoba menyalin std::unique_ptr.',
            en: 'Tap the line that fails to compile by copying a std::unique_ptr.',
          },
          codeLines: [
            'auto a = std::make_unique<int>(10);',
            'auto b = a;',
            'auto c = std::move(a);',
            'std::cout << *c;',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'std::unique_ptr menghapus copy constructor agar kepemilikan selalu tunggal.',
            en: 'std::unique_ptr deletes its copy constructor to enforce single ownership.',
          },
          explanation: {
            id: 'auto b = a ditolak compiler; kepemilikan unique_ptr hanya boleh dipindahkan dengan std::move.',
            en: 'auto b = a fails compilation; unique_ptr ownership must be moved via std::move.',
          },
          mistake_diagnosis: {
            id: 'Baris auto c = std::move(a) sudah benar; bug ada pada salinan langsung auto b = a.',
            en: 'auto c = std::move(a) is valid; the direct copy auto b = a is the bug.',
          },
        },
        {
          id: 'cpp_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan jenis smart pointer C++ dengan model kepemilikannya.',
            en: 'Match each C++ smart pointer with its ownership model.',
          },
          pairs: [
            { id: 'p1', left: 'std::unique_ptr', right: { id: "Kepemilikan tunggal tanpa overhead", en: "Single ownership with zero overhead" } },
            { id: 'p2', left: 'std::shared_ptr', right: { id: "Kepemilikan bersama memakai reference count", en: "Shared ownership via reference counting" } },
            { id: 'p3', left: 'std::weak_ptr', right: { id: "Pengamat tanpa menambah reference count", en: "Non-owning observer preventing reference cycles" } },
          ],
          conceptHint: {
            id: 'weak_ptr memecah siklus referensi karena tidak mempertahankan objek tetap hidup.',
            en: 'weak_ptr breaks reference cycles because it does not keep the object alive.',
          },
          explanation: {
            id: 'Smart pointer modern hampir sepenuhnya menggantikan pemakaian raw new dan delete.',
            en: 'Modern smart pointers almost completely replace manual raw new and delete.',
          },
          mistake_diagnosis: {
            id: 'shared_ptr menghitung referensi, sedangkan weak_ptr hanya mengamati tanpa memiliki.',
            en: 'shared_ptr increments reference count, whereas weak_ptr observes without owning.',
          },
        },
        {
          id: 'cpp_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Panggil metode pada std::weak_ptr untuk memperoleh shared_ptr sementara secara aman.',
            en: 'Call the std::weak_ptr method that safely obtains a temporary shared_ptr.',
          },
          codeBefore: 'if (auto live = weakNode.',
          codeAfter: '()) {\n  live->render();\n}',
          options: ['lock', 'get', 'acquire', 'open'],
          correctAnswer: 'lock',
          conceptHint: {
            id: 'Metode weak_ptr ini mengunci objek agar tidak hancur selama dipakai di dalam blok if.',
            en: 'This weak_ptr method locks the object alive for the duration of the if block.',
          },
          explanation: {
            id: 'weakNode.lock() mengembalikan shared_ptr valid atau kosong jika objek sudah dihapus.',
            en: 'weakNode.lock() returns a live shared_ptr or an empty one if already destroyed.',
          },
          mistake_diagnosis: {
            id: 'weak_ptr tidak punya get(); selalu gunakan lock() untuk akses aman.',
            en: 'weak_ptr has no get(); always call lock() for safe access.',
          },
        },
      ],
    },
    cpp_u5: {
      id: 'cpp_u5_l2b',
      title: { id: 'Pewarisan, Virtual & Override', en: 'Inheritance, Virtual & Override' },
      subtitle: {
        id: 'Menerapkan polimorfisme dinamis dengan virtual, override, dan virtual destructor.',
        en: 'Implement runtime polymorphism safely with virtual, override, and virtual destructors.',
      },
      xpReward: 40,
      gemReward: 15,
      questions: [
        {
          id: 'cpp_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun deklarasi metode draw pada subclass yang menimpa metode virtual induk.',
            en: 'Arrange the blocks for a subclass method overriding a virtual base draw().',
          },
          blocks: ['void', 'draw()', 'const', 'override', ';'],
          correctOrder: ['void', 'draw()', 'const', 'override', ';'],
          conceptHint: {
            id: 'Kualifikasi const diletakkan tepat setelah (), lalu diikuti override dan titik koma.',
            en: 'Place const right after (), followed by override and the semicolon.',
          },
          explanation: {
            id: 'Kata kunci override memerintahkan compiler memastikan metode benar-benar cocok dengan kelas induk.',
            en: 'override makes the compiler verify the signature matches a virtual base method.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah void draw() const override;.',
            en: 'The valid declaration is void draw() const override;.',
          },
        },
        {
          id: 'cpp_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan sintaks pure virtual agar Shape menjadi kelas abstrak murni.',
            en: 'Add the pure virtual specifier so Shape becomes an abstract base class.',
          },
          codeBefore: 'virtual double area() const ',
          codeAfter: ';',
          options: ['= 0', '= abstract', '= null', '= default'],
          correctAnswer: '= 0',
          conceptHint: {
            id: 'C++ menandai metode pure virtual dengan akhiran sama dengan nol.',
            en: 'C++ denotes a pure virtual method by appending equals zero.',
          },
          explanation: {
            id: 'virtual double area() const = 0; mewajibkan setiap kelas turunan menyediakan implementasi area().',
            en: 'virtual double area() const = 0; forces every concrete subclass to implement area().',
          },
          mistake_diagnosis: {
            id: 'C++ tidak memiliki kata kunci abstract; gunakan `= 0` pada fungsi virtual.',
            en: 'C++ has no abstract keyword; use `= 0` on a virtual member function.',
          },
        },
        {
          id: 'cpp_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris pada kelas dasar polimorfik yang berisiko kebocoran memori karena destructor tidak virtual.',
            en: 'Find the polymorphic base class line risking memory leaks due to a non-virtual destructor.',
          },
          codeLines: [
            'class Asset {',
            'public:',
            '  ~Asset() = default;',
            '  virtual void load() = 0;',
            '};',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Jika kelas punya metode virtual, destructor-nya juga wajib bertanda virtual.',
            en: 'Whenever a base class has virtual methods, its destructor must also be virtual.',
          },
          explanation: {
            id: 'Tanpa virtual ~Asset(), menghapus subclass lewat pointer Asset* tidak memanggil destructor subclass.',
            en: 'Without virtual ~Asset(), deleting a derived object through Asset* skips derived cleanup.',
          },
          mistake_diagnosis: {
            id: 'Periksa baris destructor `~Asset() = default;` yang kehilangan kata kunci virtual.',
            en: 'Look at `~Asset() = default;` which is missing the virtual keyword.',
          },
        },
        {
          id: 'cpp_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan kata kunci OOP C++ dengan fungsinya.',
            en: 'Match each C++ OOP specifier with its purpose.',
          },
          pairs: [
            { id: 'p1', left: 'virtual', right: { id: "Mengaktifkan dynamic dispatch saat runtime", en: "Enables runtime dynamic dispatch" } },
            { id: 'p2', left: 'override', right: { id: "Memverifikasi tanda tangan metode induk", en: "Verifies base virtual signature match" } },
            { id: 'p3', left: 'final', right: { id: "Melarang kelas atau metode diturunkan lagi", en: "Prevents further subclassing or overriding" } },
          ],
          conceptHint: {
            id: 'virtual membuka polimorfisme, override memvalidasi, final mengunci pewarisan.',
            en: 'virtual enables polymorphism, override validates signatures, final stops further inheritance.',
          },
          explanation: {
            id: 'Kombinasi virtual, override, dan final mencegah bug pewarisan yang sulit dilacak.',
            en: 'Using virtual, override, and final prevents subtle inheritance mismatches.',
          },
          mistake_diagnosis: {
            id: 'final melarang pewarisan lebih lanjut, sedangkan override mengecek kesesuaian induk.',
            en: 'final prevents subclassing, whereas override verifies a base class match.',
          },
        },
        {
          id: 'cpp_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan pewarisan publik agar Button mewarisi antarmuka publik milik Widget.',
            en: 'Use public inheritance so Button exposes the public interface of Widget.',
          },
          codeBefore: 'class Button : ',
          codeAfter: ' Widget {\n  void draw() const override;\n};',
          options: ['public', 'extends', 'implements', 'inherits'],
          correctAnswer: 'public',
          conceptHint: {
            id: 'Setelah tanda titik dua, C++ menuliskan modifier akses seperti public.',
            en: 'After the colon, C++ specifies an access level such as public.',
          },
          explanation: {
            id: 'Tanpa kata kunci public, pewarisan pada `class` secara default bersifat private di C++.',
            en: 'Without public, inheritance on a C++ `class` defaults to private.',
          },
          mistake_diagnosis: {
            id: 'extends dan implements adalah sintaks Java/TypeScript; C++ memakai `: public Base`.',
            en: 'extends and implements are Java/TS syntax; C++ uses `: public Base`.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'cpp_u6',
      title: { id: 'Templates, Move Semantics & Kontainer STL', en: 'Templates, Move Semantics & STL Containers' },
      description: {
        id: 'Menulis fungsi dan kelas generic template, std::optional, serta memahami rvalue move semantics.',
        en: 'Write generic function/class templates, std::optional, and master rvalue move semantics.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 6: Templates & STL Modern', en: 'Unit 6 Cheat Sheet: Templates & Modern STL' },
        rules: [
          {
            title: { id: 'Function Template', en: 'Function Templates' },
            syntax: 'template <typename T>\nT maxOf(const T& a, const T& b) {\n  return (a > b) ? a : b;\n}',
            description: {
              id: 'Menghasilkan kode khusus tiap tipe saat kompilasi dengan nol biaya runtime.',
              en: 'Generates type-specialized machine code at compile time with zero runtime cost.',
            },
          },
          {
            title: { id: 'std::optional', en: 'std::optional' },
            syntax: 'std::optional<int> findIndex(const std::vector<int>& v, int target);',
            description: {
              id: 'Mewakili nilai yang mungkin ada atau kosong tanpa memakai angka ajaib -1.',
              en: 'Represents an optional return value cleanly without magic sentinel numbers like -1.',
            },
          },
          {
            title: { id: 'Move Constructor (&&)', en: 'Move Constructor (&&)' },
            syntax: 'Buffer(Buffer&& other) noexcept : data(other.data) {\n  other.data = nullptr;\n}',
            description: {
              id: 'Memindahkan sumber daya dari objek sementara tanpa menyalin memori.',
              en: 'Transfers resource ownership from temporary objects without deep copying.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'template <typename T>\nT maxOf(const T& a, const T& b) {\n  return (a > b) ? a : b;\n}',
      },
      lessons: [
        {
          id: 'cpp_u6_l1',
          title: { id: 'Function & Class Templates', en: 'Function & Class Templates' },
          subtitle: {
            id: 'Menulis kode generic berkinerja tinggi memakai template <typename T>.',
            en: 'Write high-performance generic code using template <typename T>.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header template generic untuk tipe T.',
                en: 'Arrange the blocks for a generic C++ template header with parameter T.',
              },
              blocks: ['template', '<', 'typename', 'T', '>'],
              correctOrder: ['template', '<', 'typename', 'T', '>'],
              conceptHint: {
                id: 'Header template dimulai dengan kata kunci template lalu parameter tipe dalam <...>.',
                en: 'Start with template followed by typename T inside angle brackets.',
              },
              explanation: {
                id: 'template <typename T> memungkinkan fungsi atau kelas bekerja pada tipe apa pun yang mendukung operasinya.',
                en: 'template <typename T> lets a function or class operate on any compatible type.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah template < typename T >.',
                en: 'The exact header order is template < typename T >.',
              },
            },
            {
              id: 'cpp_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kelas generic Box agar menyimpan satu nilai bertipe T.',
                en: 'Complete generic class Box to store a single value of type T.',
              },
              codeBefore: 'template <typename T>\nclass Box {\npublic:\n  ',
              codeAfter: ' value;\n};',
              options: ['T', 'auto', 'void', 'typename'],
              correctAnswer: 'T',
              conceptHint: {
                id: 'Gunakan nama parameter template yang baru saja dideklarasikan di baris atas.',
                en: 'Use the template parameter name declared on the line above.',
              },
              explanation: {
                id: 'Box<int> membuat field value bertipe int, sedangkan Box<std::string> bertipe std::string.',
                en: 'Box<int> instantiates value as int, and Box<std::string> as std::string.',
              },
              mistake_diagnosis: {
                id: 'Field kelas tidak boleh bertipe auto; gunakan parameter template T.',
                en: 'Non-static class members cannot use auto; use the template parameter T.',
              },
            },
            {
              id: 'cpp_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris pemanggilan template yang mengirim dua tipe berbeda sehingga deduksi T gagal.',
                en: 'Tap the template call where mismatched argument types make deducing T ambiguous.',
              },
              codeLines: [
                'template <typename T> T add(T a, T b) { return a + b; }',
                'int x = add(2, 3);',
                'double y = add(2, 3.5);',
                'double z = add<double>(2, 3.5);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Compiler bingung memilih T = int atau T = double bila argumennya campuran tanpa spesifikasi eksplisit.',
                en: 'The compiler cannot deduce a single T when given int and double without explicit <double>.',
              },
              explanation: {
                id: 'add(2, 3.5) ambigu karena a bertipe int dan b bertipe double; tambahkan <double> seperti baris berikutnya.',
                en: 'add(2, 3.5) is ambiguous between int and double unless <double> is specified.',
              },
              mistake_diagnosis: {
                id: 'add<double>(2, 3.5) sudah valid karena T ditentukan eksplisit; periksa baris y.',
                en: 'add<double>(2, 3.5) succeeds explicitly; the ambiguous call is on line y.',
              },
            },
            {
              id: 'cpp_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas tipe C++17 modern dengan fungsinya.',
                en: 'Match each modern C++17 type utility with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'std::optional<T>', right: { id: "Nilai yang bisa ada atau std::nullopt", en: "Optional value or std::nullopt" } },
                { id: 'p2', left: 'std::variant<int, std::string>', right: { id: "Union aman bertipe (type-safe union)", en: "Type-safe tagged union" } },
                { id: 'p3', left: 'std::string_view', right: { id: "Tampilan teks read-only tanpa alokasi heap", en: "Read-only string view with zero heap allocation" } },
              ],
              conceptHint: {
                id: 'optional untuk nilai opsional, variant untuk pilihan tipe, string_view untuk potongan teks ringan.',
                en: 'optional holds maybe-values, variant holds tagged alternatives, string_view borrows text.',
              },
              explanation: {
                id: 'Ketiga utilitas C++17 ini mengurangi pointer mentah dan alokasi memori yang tidak perlu.',
                en: 'These C++17 utilities eliminate raw pointers and unnecessary heap allocations.',
              },
              mistake_diagnosis: {
                id: 'std::string_view tidak memiliki data sendiri, hanya meminjam tampilan string tanpa alokasi.',
                en: 'std::string_view is a non-owning read-only view, not a tagged union.',
              },
            },
            {
              id: 'cpp_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi yang mengembalikan nilai kosong untuk std::optional<int>.',
                en: 'Complete the return statement representing an empty std::optional<int>.',
              },
              codeBefore: 'std::optional<int> findFirst() {\n  return std::',
              codeAfter: ';\n}',
              options: ['nullopt', 'nullptr', 'empty', 'none'],
              correctAnswer: 'nullopt',
              conceptHint: {
                id: 'Konstanta khusus header <optional> untuk menandai tidak ada nilai adalah std::nullopt.',
                en: 'The <optional> constant representing an empty optional is std::nullopt.',
              },
              explanation: {
                id: 'std::nullopt secara jelas menyatakan bahwa hasil pencarian kosong.',
                en: 'std::nullopt explicitly expresses the absence of a value.',
              },
              mistake_diagnosis: {
                id: 'nullptr dipakai untuk pointer, bukan std::optional; gunakan std::nullopt.',
                en: 'nullptr is for pointers; std::optional uses std::nullopt.',
              },
            },
          ],
        },
        {
          id: 'cpp_u6_l2',
          title: { id: 'Move Semantics & Rvalue Reference', en: 'Move Semantics & Rvalue References' },
          subtitle: {
            id: 'Memahami rvalue reference (&&), noexcept, dan memindahkan buffer besar tanpa salinan.',
            en: 'Understand rvalue references (&&), noexcept, and zero-copy resource transfers.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tanda tangan move constructor kelas Buffer dengan penanda noexcept.',
                en: 'Arrange the blocks for a noexcept move constructor of Buffer.',
              },
              blocks: ['Buffer', '(', 'Buffer&&', 'other', ')', 'noexcept'],
              correctOrder: ['Buffer', '(', 'Buffer&&', 'other', ')', 'noexcept'],
              conceptHint: {
                id: 'Move constructor menerima rvalue reference Buffer&& dan diakhiri noexcept.',
                en: 'A move constructor accepts an rvalue reference Buffer&& and ends with noexcept.',
              },
              explanation: {
                id: 'Menandai move constructor dengan noexcept mengizinkan std::vector memakai move saat realokasi.',
                en: 'Marking a move constructor noexcept lets std::vector move elements during reallocation.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah Buffer(Buffer&& other) noexcept.',
                en: 'The valid signature is Buffer(Buffer&& other) noexcept.',
              },
            },
            {
              id: 'cpp_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih simbol rvalue reference untuk menangkap objek sementara pada fungsi sink.',
                en: 'Choose the rvalue reference syntax to accept temporary strings cleanly.',
              },
              codeBefore: 'void consume(std::string',
              codeAfter: ' text) {\n  stored = std::move(text);\n}',
              options: ['&&', '&', '*', 'const&'],
              correctAnswer: '&&',
              conceptHint: {
                id: 'Lvalue reference memakai satu &, sedangkan rvalue reference memakai ganda.',
                en: 'Lvalue references use a single &, whereas rvalue references use double ampersands.',
              },
              explanation: {
                id: 'std::string&& mengikat ke objek sementara atau hasil std::move agar bisa dipindahkan tanpa salinan.',
                en: 'std::string&& binds to temporaries or moved values for zero-copy transfer.',
              },
              mistake_diagnosis: {
                id: 'const& tidak bisa dipindahkan sumber dayanya karena bersifat const.',
                en: 'A const& cannot be moved from because it is immutable.',
              },
            },
            {
              id: 'cpp_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memakai variabel name sesudah kepemilikannya dipindahkan ke vector.',
                en: 'Tap the line that reads name after it was moved into the vector.',
              },
              codeLines: [
                'std::vector<std::string> list;',
                'std::string name = "Bitloop";',
                'list.push_back(std::move(name));',
                'std::cout << name.at(0);',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Setelah std::move(name), isi name berada dalam keadaan kosong atau tidak pasti.',
                en: 'After std::move(name), name is in a valid-but-unspecified (likely empty) state.',
              },
              explanation: {
                id: 'Memanggil name.at(0) setelah move dapat melempar std::out_of_range.',
                en: 'Calling name.at(0) on a moved-from string can throw std::out_of_range.',
              },
              mistake_diagnosis: {
                id: 'push_back(std::move(name)) sah; bugnya adalah membaca name.at(0) sesudahnya.',
                en: 'push_back(std::move(name)) is fine; indexing name.at(0) afterwards is the bug.',
              },
            },
            {
              id: 'cpp_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan istilah manajemen sumber daya C++ dengan artinya.',
                en: 'Match each C++ resource management concept with its definition.',
              },
              pairs: [
                { id: 'p1', left: 'Rule of Zero', right: { id: "Andalkan smart pointer dan STL tanpa destructor manual", en: "Rely on STL and smart pointers with no manual destructor" } },
                { id: 'p2', left: 'noexcept', right: { id: "Menjamin fungsi tidak melempar exception", en: "Guarantees the function never throws" } },
                { id: 'p3', left: 'std::move', right: { id: "Mengubah ekspresi menjadi rvalue agar bisa dipindah", en: "Casts expression to rvalue to enable move" } },
              ],
              conceptHint: {
                id: 'Rule of Zero menganjurkan tidak menulis destructor/copy/move sendiri jika STL sudah cukup.',
                en: 'Rule of Zero prefers STL/smart-pointer members over hand-written special methods.',
              },
              explanation: {
                id: 'Rule of Zero dan noexcept membuat kelas C++ modern sangat ringkas dan bebas bocor memori.',
                en: 'Rule of Zero and noexcept make modern C++ classes concise and leak-free.',
              },
              mistake_diagnosis: {
                id: 'std::move sendiri tidak menyalin data; ia hanya melakukan cast ke rvalue.',
                en: 'std::move performs an rvalue cast rather than guaranteeing exception safety.',
              },
            },
            {
              id: 'cpp_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi struktur agar menonaktifkan penyalinan namun mengizinkan move default.',
                en: 'Complete the declaration to forbid copying while allowing default moves.',
              },
              codeBefore: 'Socket(const Socket&) = ',
              codeAfter: ';\nSocket(Socket&&) = default;',
              options: ['delete', 'disable', 'none', 'void'],
              correctAnswer: 'delete',
              conceptHint: {
                id: 'C++ modern menghapus fungsi anggota khusus memakai `= delete`.',
                en: 'Modern C++ explicitly disables special member functions with `= delete`.',
              },
              explanation: {
                id: '= delete mencegah penyalinan handle Socket secara tidak sengaja saat kompilasi.',
                en: '= delete stops accidental copying of a unique OS Socket handle at compile time.',
              },
              mistake_diagnosis: {
                id: 'Kata kunci standar C++ untuk menghapus copy constructor adalah delete.',
                en: 'The standard C++ keyword to forbid a copy constructor is delete.',
              },
            },
          ],
        },
        {
          id: 'cpp_u6_l3',
          title: { id: 'Kontainer STL & Iterator', en: 'STL Containers & Iterators' },
          subtitle: {
            id: 'Memilih vector, unordered_map, dan set serta memakai iterator find dengan tepat.',
            en: 'Pick between vector, unordered_map, and set while using find iterators safely.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'cpp_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemeriksaan aman apakah kunci "cpp" ditemukan di unordered_map scores.',
                en: 'Arrange the blocks to safely check if "cpp" was found in scores.',
              },
              blocks: ['if', '(', 'auto it = scores.find("cpp");', 'it != scores.end()', ')'],
              correctOrder: ['if', '(', 'auto it = scores.find("cpp");', 'it != scores.end()', ')'],
              conceptHint: {
                id: 'C++17 mendukung init-statement di dalam if: `if (auto it = ...; it != end())`.',
                en: 'C++17 supports an if init-statement: `if (auto it = ...; it != end())`.',
              },
              explanation: {
                id: 'find() memeriksa keberadaan kunci tanpa menyisipkan entri kosong seperti operator [].',
                en: 'find() checks membership without accidentally inserting a default entry like [].',
              },
              mistake_diagnosis: {
                id: 'Letakkan deklarasi `auto it = scores.find("cpp");` sebelum kondisi `it != scores.end()`.',
                en: 'Place `auto it = scores.find("cpp");` before the condition `it != scores.end()`.',
              },
            },
            {
              id: 'cpp_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Panggil metode vector untuk memesan kapasitas awal 1000 elemen demi mencegah realokasi berulang.',
                en: 'Call the vector method that pre-allocates capacity for 1000 elements.',
              },
              codeBefore: 'std::vector<int> ids;\nids.',
              codeAfter: '(1000);',
              options: ['reserve', 'resize', 'capacity', 'alloc'],
              correctAnswer: 'reserve',
              conceptHint: {
                id: 'resize membuat 1000 elemen bernilai 0, sedangkan metode ini hanya menyiapkan memori.',
                en: 'resize creates 1000 zero elements, whereas this method only prepares capacity.',
              },
              explanation: {
                id: 'ids.reserve(1000) menjaga size() tetap 0 sambil menghindari salinan realokasi saat push_back.',
                en: 'ids.reserve(1000) keeps size() at 0 while preventing repeated reallocations.',
              },
              mistake_diagnosis: {
                id: 'resize() menambah jumlah elemen nyata; untuk kapasitas saja gunakan reserve().',
                en: 'resize() changes actual element count; use reserve() for capacity pre-allocation.',
              },
            },
            {
              id: 'cpp_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mendereferensi iterator end() sehingga memicu undefined behavior.',
                en: 'Tap the line that dereferences end() causing undefined behavior.',
              },
              codeLines: [
                'auto it = std::find(nums.begin(), nums.end(), 99);',
                'if (it == nums.end()) {',
                '  std::cout << *it;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Iterator end() menunjuk satu posisi sesudah elemen terakhir dan tidak boleh didereferensi.',
                en: 'end() points past the last element and must never be dereferenced.',
              },
              explanation: {
                id: 'Ketika it == nums.end(), angka 99 tidak ditemukan sehingga *it adalah undefined behavior.',
                en: 'When it == nums.end(), 99 was not found so dereferencing *it is undefined behavior.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `std::cout << *it;` yang dijalankan justru saat it == nums.end().',
                en: 'Look at `std::cout << *it;` running inside the branch where it == nums.end().',
              },
            },
            {
              id: 'cpp_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kontainer STL dengan karakteristik kompleksitas pencariannya.',
                en: 'Match each STL container with its lookup complexity profile.',
              },
              pairs: [
                { id: 'p1', left: 'std::unordered_map', right: { id: "Rata-rata O(1) memakai hash table", en: "Average O(1) hash table lookups" } },
                { id: 'p2', left: 'std::map', right: { id: "Selalu terurut dengan pencarian O(log n)", en: "Always sorted with O(log n) lookups" } },
                { id: 'p3', left: 'std::vector', right: { id: "Memori bersebelahan dan indeks acak O(1)", en: "Contiguous memory with O(1) random access" } },
              ],
              conceptHint: {
                id: 'unordered_map memakai hash, map memakai pohon terurut, vector memakai blok memori rata.',
                en: 'unordered_map uses hashing, map uses sorted trees, vector uses contiguous memory.',
              },
              explanation: {
                id: 'std::vector hampir selalu menjadi pilihan default karena ramah cache CPU.',
                en: 'std::vector is the default choice thanks to superior CPU cache locality.',
              },
              mistake_diagnosis: {
                id: 'std::map terurut O(log n), sedangkan std::unordered_map tidak terurut namun rata-rata O(1).',
                en: 'std::map is ordered O(log n), whereas std::unordered_map is hashed average O(1).',
              },
            },
            {
              id: 'cpp_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi structured binding C++17 untuk membongkar key dan value dari map.',
                en: 'Complete the C++17 structured binding to unpack key and value from a map.',
              },
              codeBefore: 'for (const auto& ',
              codeAfter: ' : scores) {\n  std::cout << key << ": " << val;\n}',
              options: ['[key, val]', '(key, val)', '{key, val}', '<key, val>'],
              correctAnswer: '[key, val]',
              conceptHint: {
                id: 'Structured binding C++17 memakai tanda kurung siku [a, b].',
                en: 'C++17 structured bindings use square brackets [a, b].',
              },
              explanation: {
                id: 'const auto& [key, val] jauh lebih bersih dibanding mengakses pair.first dan pair.second.',
                en: 'const auto& [key, val] is cleaner and clearer than pair.first and pair.second.',
              },
              mistake_diagnosis: {
                id: 'C++ memakai kurung siku [key, val], bukan kurung biasa atau kurawal.',
                en: 'C++ structured bindings require square brackets [key, val].',
              },
            },
          ],
        },
        {
          id: 'cpp_u6_l4',
          title: { id: 'Ujian Unit 6: Templates & STL Modern', en: 'Unit 6 Checkpoint: Templates & Modern STL' },
          subtitle: {
            id: 'Uji keterampilan templates, move semantics, std::optional, dan kontainer STL.',
            en: 'Test your mastery of templates, move semantics, std::optional, and STL containers.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi fungsi template swapValues yang menukar dua referensi bertipe T.',
                en: 'Arrange the blocks for template swapValues taking two T& references.',
              },
              blocks: ['template <typename T>', 'void', 'swapValues', '(', 'T& a,', 'T& b', ')'],
              correctOrder: ['template <typename T>', 'void', 'swapValues', '(', 'T& a,', 'T& b', ')'],
              conceptHint: {
                id: 'Header template berada sebelum tipe kembalian void dan nama fungsi.',
                en: 'Place template <typename T> before the void return type and function name.',
              },
              explanation: {
                id: 'Parameter T& memungkinkan fungsi menukar nilai variabel asli di sisi pemanggil.',
                en: 'T& references let swapValues exchange the caller variables directly.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah template <typename T> void swapValues ( T& a, T& b ).',
                en: 'The valid order is template <typename T> void swapValues ( T& a, T& b ).',
              },
            },
            {
              id: 'cpp_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil nilai dari std::optional dengan cadangan 0 jika kosong.',
                en: 'Read a std::optional value with a fallback of 0 if empty.',
              },
              codeBefore: 'int result = maybeScore.',
              codeAfter: '(0);',
              options: ['value_or', 'or_else', 'unwrap_or', 'get_or'],
              correctAnswer: 'value_or',
              conceptHint: {
                id: 'Metode std::optional untuk nilai default cadangan adalah value_or().',
                en: 'The std::optional method returning a fallback default is value_or().',
              },
              explanation: {
                id: 'maybeScore.value_or(0) aman dipanggil meski optional sedang bernilai std::nullopt.',
                en: 'maybeScore.value_or(0) is always safe even when the optional holds std::nullopt.',
              },
              mistake_diagnosis: {
                id: 'unwrap_or adalah sintaks Rust; C++ memakai value_or.',
                en: 'unwrap_or is Rust syntax; C++ uses value_or.',
              },
            },
            {
              id: 'cpp_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang secara diam-diam menyisipkan kunci baru ke map saat sekadar mengecek.',
                en: 'Find the line that silently inserts a zero entry into a map while merely checking.',
              },
              codeLines: [
                'std::unordered_map<std::string, int> counts;',
                'if (counts["guest"] == 0) {',
                '  std::cout << "Empty";',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Operator [] pada map otomatis membuat entri bernilai 0 bila kunci belum ada.',
                en: 'map::operator[] inserts a default-initialized 0 entry if the key is missing.',
              },
              explanation: {
                id: 'Gunakan counts.find("guest") atau counts.contains("guest") agar tidak memodifikasi map.',
                en: 'Use counts.find("guest") or counts.contains("guest") to avoid mutating the map.',
              },
              mistake_diagnosis: {
                id: 'Baris if (counts["guest"] == 0) membuat kunci "guest" baru di dalam counts.',
                en: 'Evaluating counts["guest"] creates a brand-new "guest" key inside counts.',
              },
            },
            {
              id: 'cpp_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode STL modern dengan perilaku optimasinya.',
                en: 'Match each modern STL technique with its performance benefit.',
              },
              pairs: [
                { id: 'p1', left: 'v.reserve(n)', right: { id: "Menghindari realokasi berulang pada vector", en: "Prevents repeated vector reallocations" } },
                { id: 'p2', left: 'std::string_view', right: { id: "Menghindari salinan string pada parameter", en: "Avoids string copies in function parameters" } },
                { id: 'p3', left: 'v.emplace_back(...)', right: { id: "Konstruksi objek langsung di memori akhir", en: "Constructs objects directly in place at the back" } },
              ],
              conceptHint: {
                id: 'reserve menyiapkan kapasitas, string_view meminjam teks, emplace_back membuat di tempat.',
                en: 'reserve pre-allocates, string_view borrows text, emplace_back builds in place.',
              },
              explanation: {
                id: 'Tiga teknik ini menghilangkan alokasi heap yang tidak perlu pada jalur kode panas.',
                en: 'These three techniques eliminate unnecessary heap allocations on hot code paths.',
              },
              mistake_diagnosis: {
                id: 'emplace_back membangun objek langsung di tempat, bukan memesan kapasitas.',
                en: 'emplace_back constructs in place rather than reserving bulk capacity.',
              },
            },
            {
              id: 'cpp_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi generic dengan constraint C++20 concepts agar hanya menerima tipe integral.',
                en: 'Complete the C++20 concept constraint so only integral types are accepted.',
              },
              codeBefore: 'template <typename T>\n',
              codeAfter: ' std::integral<T>\nT doubleIt(T x) { return x * 2; }',
              options: ['requires', 'where', 'extends', 'constraint'],
              correctAnswer: 'requires',
              conceptHint: {
                id: 'C++20 memakai kata kunci requires untuk menuliskan klausa constraint concept.',
                en: 'C++20 uses the requires keyword to attach a concept constraint clause.',
              },
              explanation: {
                id: 'requires std::integral<T> menghasilkan pesan error kompilasi yang jauh lebih jelas.',
                en: 'requires std::integral<T> produces crisp, readable compile-time error messages.',
              },
              mistake_diagnosis: {
                id: 'where adalah sintaks Rust/C#; C++20 memakai requires.',
                en: 'where is Rust/C# syntax; C++20 concepts use requires.',
              },
            },
            {
              id: 'cpp_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perulangan structured binding yang mencetak setiap entri di map cache.',
                en: 'Arrange the blocks for a structured-binding loop over cache.',
              },
              blocks: ['for', '(', 'const auto&', '[k, v]', ':', 'cache', ')'],
              correctOrder: ['for', '(', 'const auto&', '[k, v]', ':', 'cache', ')'],
              conceptHint: {
                id: 'Gunakan const auto& [k, v] diikuti tanda : dan nama map cache.',
                en: 'Use const auto& [k, v] followed by : and the map name cache.',
              },
              explanation: {
                id: 'const auto& [k, v] membaca kunci dan nilai secara efisien tanpa menyalin entri map.',
                en: 'const auto& [k, v] unpacks keys and values cleanly with zero copying.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah for ( const auto& [k, v] : cache ).',
                en: 'The valid order is for ( const auto& [k, v] : cache ).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u7',
      title: { id: 'Algoritma, Konkurensi & Ujian Final', en: 'Algorithms, Concurrency & Final Boss' },
      description: {
        id: 'Menguasai algoritma STL kompleks, keamanan thread mutex/lock_guard, dan Ujian Final C++.',
        en: 'Master STL algorithms, mutex/lock_guard thread safety, and the C++ Final Boss.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 7: Performa & Konkurensi', en: 'Unit 7 Cheat Sheet: Performance & Concurrency' },
        rules: [
          {
            title: { id: 'RAII std::scoped_lock', en: 'RAII std::scoped_lock' },
            syntax: 'std::mutex mtx;\n{\n  std::scoped_lock lock(mtx);\n  sharedCount++;\n}',
            description: {
              id: 'Mengunci mutex secara otomatis dan melepaskannya saat keluar scope meski terjadi exception.',
              en: 'Locks a mutex automatically and releases it on scope exit even if exceptions occur.',
            },
          },
          {
            title: { id: 'Pencarian Biner std::binary_search', en: 'std::binary_search' },
            syntax: 'std::sort(v.begin(), v.end());\nbool found = std::binary_search(v.begin(), v.end(), 42);',
            description: {
              id: 'Mencari elemen dalam waktu O(log n) pada rentang yang sudah terurut.',
              en: 'Searches a sorted range in O(log n) time.',
            },
          },
          {
            title: { id: 'Erase-Remove Idiom / std::erase_if', en: 'std::erase_if (C++20)' },
            syntax: 'std::erase_if(nums, [](int x) { return x < 0; });',
            description: {
              id: 'Menghapus elemen yang memenuhi predikat secara ringkas dan aman dari iterator invalidation.',
              en: 'Removes matching elements concisely without manual iterator invalidation bugs.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'std::mutex mtx;\n{\n  std::scoped_lock lock(mtx);\n  sharedCount++;\n}',
      },
      lessons: [
        {
          id: 'cpp_u7_l1',
          title: { id: 'Algoritma STL Lanjutan', en: 'Advanced STL Algorithms' },
          subtitle: {
            id: 'Menggunakan std::accumulate, std::binary_search, dan std::erase_if secara efektif.',
            en: 'Leverage std::accumulate, std::binary_search, and std::erase_if effectively.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'cpp_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan std::erase_if untuk menghapus angka negatif dari vector nums.',
                en: 'Arrange the blocks to remove negative numbers from nums with std::erase_if.',
              },
              blocks: ['std::erase_if', '(', 'nums,', '[](int x) { return x < 0; }', ')', ';'],
              correctOrder: ['std::erase_if', '(', 'nums,', '[](int x) { return x < 0; }', ')', ';'],
              conceptHint: {
                id: 'Argumen pertama adalah kontainer nums, argumen kedua adalah lambda predikat.',
                en: 'First argument is the container nums, second is the predicate lambda.',
              },
              explanation: {
                id: 'std::erase_if (C++20) menyederhanakan erase-remove idiom menjadi satu baris aman.',
                en: 'C++20 std::erase_if condenses the classic erase-remove idiom into one safe call.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah std::erase_if(nums, [](int x) { return x < 0; });.',
                en: 'The valid call is std::erase_if(nums, [](int x) { return x < 0; });.',
              },
            },
            {
              id: 'cpp_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih algoritma <numeric> untuk menjumlahkan seluruh elemen vector dengan nilai awal 0.',
                en: 'Choose the <numeric> algorithm that sums all vector elements starting at 0.',
              },
              codeBefore: 'int total = std::',
              codeAfter: '(nums.begin(), nums.end(), 0);',
              options: ['accumulate', 'sum', 'fold', 'total'],
              correctAnswer: 'accumulate',
              conceptHint: {
                id: 'Nama fungsi standar di header <numeric> untuk agregasi rentang adalah accumulate.',
                en: 'The standard <numeric> range aggregation algorithm is accumulate.',
              },
              explanation: {
                id: 'std::accumulate menjumlahkan rentang mulai dari nilai awal 0 secara bersih.',
                en: 'std::accumulate sums the range from initial seed 0 cleanly.',
              },
              mistake_diagnosis: {
                id: 'C++ STL tidak memiliki std::sum; gunakan std::accumulate.',
                en: 'C++ STL has no std::sum; use std::accumulate.',
              },
            },
            {
              id: 'cpp_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memanggil binary_search pada vector yang belum diurutkan.',
                en: 'Tap the line calling binary_search on an unsorted vector.',
              },
              codeLines: [
                'std::vector<int> data = {9, 2, 7, 1};',
                'bool ok = std::binary_search(data.begin(), data.end(), 7);',
                'std::cout << ok;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'std::binary_search mewajibkan rentang sudah diurutkan terlebih dahulu dengan std::sort.',
                en: 'std::binary_search requires the range to be sorted first with std::sort.',
              },
              explanation: {
                id: 'Memanggil binary_search pada data tak terurut menghasilkan jawaban salah atau tidak menentu.',
                en: 'Running binary_search on unsorted input yields incorrect results.',
              },
              mistake_diagnosis: {
                id: 'Data {9, 2, 7, 1} belum terurut sehingga pemanggilan binary_search pada baris 2 cacat.',
                en: '{9, 2, 7, 1} is unsorted, making the binary_search call on line 2 invalid.',
              },
            },
            {
              id: 'cpp_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan algoritma STL dengan hasil yang diberikannya.',
                en: 'Match each STL algorithm with what it computes.',
              },
              pairs: [
                { id: 'p1', left: 'std::all_of', right: { id: "True jika semua elemen memenuhi predikat", en: "True when every element matches the predicate" } },
                { id: 'p2', left: 'std::lower_bound', right: { id: "Iterator pertama yang >= nilai target", en: "First iterator with value >= target" } },
                { id: 'p3', left: 'std::transform', right: { id: "Memetakan tiap elemen ke output baru", en: "Maps each element into an output range" } },
              ],
              conceptHint: {
                id: 'all_of mengecek semua, lower_bound mencari batas bawah terurut, transform memetakan.',
                en: 'all_of tests all items, lower_bound locates sorted thresholds, transform maps elements.',
              },
              explanation: {
                id: 'Algoritma STL mengekspresikan maksud kode lebih jelas daripada loop mentah.',
                en: 'STL algorithms express intent more clearly than hand-rolled raw loops.',
              },
              mistake_diagnosis: {
                id: 'std::lower_bound mengembalikan iterator >= target, bukan memetakan elemen.',
                en: 'std::lower_bound returns the first iterator >= target, rather than mapping values.',
              },
            },
            {
              id: 'cpp_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai awal std::accumulate agar penjumlahan double tidak terpotong menjadi int.',
                en: 'Complete the initial seed of std::accumulate so double addition is not truncated to int.',
              },
              codeBefore: 'double avgSum = std::accumulate(prices.begin(), prices.end(), ',
              codeAfter: ');',
              options: ['0.0', '0', 'false', 'null'],
              correctAnswer: '0.0',
              conceptHint: {
                id: 'Tipe akumulator ditentukan oleh tipe literal argumen ketiga.',
                en: 'The accumulator type is deduced from the third argument literal.',
              },
              explanation: {
                id: 'Memakai 0 (int) memotong setiap desimal saat menjumlah; 0.0 menjaga presisi double.',
                en: 'Passing integer 0 truncates every fraction during summing; 0.0 preserves double precision.',
              },
              mistake_diagnosis: {
                id: 'Argumen 0 bertipe int sehingga seluruh penjumlahan kehilangan pecahan desimal.',
                en: 'Literal 0 deduces int and silently drops fractional cents.',
              },
            },
          ],
        },
        {
          id: 'cpp_u7_l2',
          title: { id: 'Konkurensi, Mutex & RAII Lock', en: 'Concurrency, Mutex & RAII Locks' },
          subtitle: {
            id: 'Melindungi data bersama antar thread dengan std::mutex, std::scoped_lock, dan std::atomic.',
            en: 'Protect shared state across threads with std::mutex, std::scoped_lock, and std::atomic.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'cpp_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun penguncian RAII yang aman memakai std::scoped_lock untuk mutex mtx.',
                en: 'Arrange the blocks to acquire mtx safely with RAII std::scoped_lock.',
              },
              blocks: ['std::scoped_lock', 'guard', '(', 'mtx', ')', ';'],
              correctOrder: ['std::scoped_lock', 'guard', '(', 'mtx', ')', ';'],
              conceptHint: {
                id: 'Deklarasikan objek std::scoped_lock dengan argumen mutex di dalam tanda kurung.',
                en: 'Declare a std::scoped_lock object passing mtx in parentheses.',
              },
              explanation: {
                id: 'std::scoped_lock otomatis membuka kunci saat guard keluar dari blok meski exception dilempar.',
                en: 'std::scoped_lock automatically unlocks when guard leaves scope even during exceptions.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah std::scoped_lock guard(mtx);.',
                en: 'The valid statement is std::scoped_lock guard(mtx);.',
              },
            },
            {
              id: 'cpp_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan tipe thread-safe bebas kunci (lock-free) untuk penghitung angka sederhana.',
                en: 'Use the lock-free thread-safe wrapper for a simple shared integer counter.',
              },
              codeBefore: 'std::',
              codeAfter: '<int> activeUsers{0};',
              options: ['atomic', 'mutex', 'thread', 'volatile'],
              correctAnswer: 'atomic',
              conceptHint: {
                id: 'Header <atomic> menyediakan std::atomic<T> untuk operasi baca/tulis tanpa data race.',
                en: 'Header <atomic> provides std::atomic<T> for race-free scalar updates.',
              },
              explanation: {
                id: 'std::atomic<int> menjamin increment ++activeUsers bebas data race tanpa butuh mutex.',
                en: 'std::atomic<int> guarantees race-free ++activeUsers without mutex overhead.',
              },
              mistake_diagnosis: {
                id: 'volatile di C++ TIDAK memberikan keamanan thread; selalu gunakan std::atomic.',
                en: 'volatile does NOT guarantee thread safety in C++; always use std::atomic.',
              },
            },
            {
              id: 'cpp_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa membuka kunci manual jika terjadi return lebih awal (risiko deadlock).',
                en: 'Tap the line causing a deadlock risk when returning early after manual mtx.lock().',
              },
              codeLines: [
                'void update(int v) {',
                '  mtx.lock();',
                '  if (v < 0) return;',
                '  sharedVal = v;',
                '  mtx.unlock();',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Jika v < 0, fungsi keluar tanpa pernah mengeksekusi mtx.unlock().',
                en: 'When v < 0, the function exits without ever reaching mtx.unlock().',
              },
              explanation: {
                id: 'Inilah alasan wajib memakai std::scoped_lock daripada mtx.lock()/unlock() manual.',
                en: 'This exact early-return trap is why RAII std::scoped_lock beats manual lock/unlock.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `if (v < 0) return;` yang melompati mtx.unlock().',
                en: 'Look at `if (v < 0) return;` bypassing mtx.unlock().',
              },
            },
            {
              id: 'cpp_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan primitif konkurensi C++ dengan peran spesifiknya.',
                en: 'Match each C++ concurrency primitive with its role.',
              },
              pairs: [
                { id: 'p1', left: 'std::jthread', right: { id: "Thread C++20 yang otomatis join saat dihancurkan", en: "C++20 thread that automatically joins on destruction" } },
                { id: 'p2', left: 'std::scoped_lock', right: { id: "Mengunci satu atau banyak mutex tanpa deadlock", en: "Locks one or more mutexes deadlock-free" } },
                { id: 'p3', left: 'std::atomic<bool>', right: { id: "Bendera status antar thread tanpa data race", en: "Cross-thread status flag free of data races" } },
              ],
              conceptHint: {
                id: 'jthread otomatis join, scoped_lock mengunci mutex, atomic untuk bendera sederhana.',
                en: 'jthread auto-joins, scoped_lock guards mutexes, atomic handles simple flags.',
              },
              explanation: {
                id: 'Menggunakan jthread dan scoped_lock menjadikan kode paralel C++20 jauh lebih aman.',
                en: 'Using jthread and scoped_lock makes C++20 multithreaded code dramatically safer.',
              },
              mistake_diagnosis: {
                id: 'std::jthread mengelola siklus hidup thread, bukan mengunci mutex.',
                en: 'std::jthread manages thread lifetime rather than locking mutexes.',
              },
            },
            {
              id: 'cpp_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Panggil metode pada std::thread agar thread utama menunggu pekerja selesai.',
                en: 'Call the std::thread method so the main thread waits for worker completion.',
              },
              codeBefore: 'std::thread worker(runTask);\nworker.',
              codeAfter: '();',
              options: ['join', 'wait', 'await', 'finish'],
              correctAnswer: 'join',
              conceptHint: {
                id: 'Tanpa join() atau detach(), destruktor std::thread akan memanggil std::terminate.',
                en: 'Without join() or detach(), destroying a joinable std::thread calls std::terminate.',
              },
              explanation: {
                id: 'worker.join() memblokir sampai runTask selesai dengan rapi.',
                en: 'worker.join() waits cleanly until runTask completes.',
              },
              mistake_diagnosis: {
                id: 'std::thread memakai join(), bukan wait() atau await().',
                en: 'std::thread uses join(), not wait() or await().',
              },
            },
          ],
        },
        {
          id: 'cpp_u7_l3',
          title: { id: 'Optimasi Memori & Cache Locality', en: 'Memory Optimization & Cache Locality' },
          subtitle: {
            id: 'Menghindari alokasi tak perlu dengan std::span, consteval, dan desain ramah cache.',
            en: 'Avoid unnecessary allocations using std::span, consteval, and cache-friendly layout.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'cpp_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun parameter fungsi yang menerima tampilan non-owning std::span<const int>.',
                en: 'Arrange the blocks for a function taking a read-only std::span<const int>.',
              },
              blocks: ['int', 'sumSpan', '(', 'std::span<const int>', 'view', ')'],
              correctOrder: ['int', 'sumSpan', '(', 'std::span<const int>', 'view', ')'],
              conceptHint: {
                id: 'std::span berukuran sangat kecil (pointer + panjang) sehingga dikirim by-value.',
                en: 'std::span is tiny (pointer + length) and is passed cleanly by value.',
              },
              explanation: {
                id: 'std::span<const int> menerima std::vector, std::array, maupun array C tanpa alokasi apa pun.',
                en: 'std::span<const int> accepts std::vector, std::array, or C arrays with zero copies.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah int sumSpan ( std::span<const int> view ).',
                en: 'The valid signature is int sumSpan ( std::span<const int> view ).',
              },
            },
            {
              id: 'cpp_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih kontainer ukuran tetap di stack tanpa alokasi heap sama sekali.',
                en: 'Choose the fixed-size stack container with zero heap allocation.',
              },
              codeBefore: 'std::',
              codeAfter: '<int, 4> rgba = {255, 128, 0, 255};',
              options: ['array', 'vector', 'list', 'deque'],
              correctAnswer: 'array',
              conceptHint: {
                id: 'Kontainer ini menerima tipe dan ukuran konstan di dalam kurung sudut.',
                en: 'This container takes both element type and compile-time size in angle brackets.',
              },
              explanation: {
                id: 'std::array<int, 4> menyimpan elemen langsung di stack dengan kinerja setara array C namun aman.',
                en: 'std::array<int, 4> lives on the stack with C-array speed plus bounds and STL support.',
              },
              mistake_diagnosis: {
                id: 'std::vector mengalokasikan memori di heap dan tidak menerima ukuran sebagai argumen template.',
                en: 'std::vector allocates on the heap and does not take size as a template argument.',
              },
            },
            {
              id: 'cpp_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengembalikan referensi ke variabel lokal stack (dangling reference).',
                en: 'Tap the line that returns a dangling reference to a local stack variable.',
              },
              codeLines: [
                'const std::string& makeGreeting() {',
                '  std::string local = "Halo";',
                '  return local;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel local dihancurkan tepat saat fungsi selesai.',
                en: 'The local string is destroyed the moment makeGreeting() returns.',
              },
              explanation: {
                id: 'Mengembalikan referensi ke variabel lokal menyebabkan undefined behavior; kembalikan std::string by value.',
                en: 'Returning a reference to a local causes undefined behavior; return std::string by value.',
              },
              mistake_diagnosis: {
                id: 'Baris `return local;` mengembalikan referensi ke memori stack yang sudah hangus.',
                en: '`return local;` returns a reference to stack storage that is immediately destroyed.',
              },
            },
            {
              id: 'cpp_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep performa C++ dengan dampak langsungnya.',
                en: 'Match each C++ performance concept with its direct impact.',
              },
              pairs: [
                { id: 'p1', left: 'std::span<const T>', right: { id: "Tampilan irisan kontainer tanpa alokasi", en: "Non-owning slice view with zero allocation" } },
                { id: 'p2', left: 'std::array<T, N>', right: { id: "Alokasi stack tetap tanpa heap", en: "Fixed-size stack allocation with zero heap" } },
                { id: 'p3', left: 'constexpr', right: { id: "Memindahkan perhitungan ke waktu kompilasi", en: "Moves computation to compile time" } },
              ],
              conceptHint: {
                id: 'span untuk tampilan, array untuk stack tetap, constexpr untuk compile-time.',
                en: 'span creates views, array uses fixed stack memory, constexpr computes at compile time.',
              },
              explanation: {
                id: 'Prinsip zero-overhead abstraction C++ bersinar saat memanfaatkan span, array, dan constexpr.',
                en: 'C++ zero-overhead abstractions shine when combining span, array, and constexpr.',
              },
              mistake_diagnosis: {
                id: 'constexpr menjalankan kalkulasi saat kompilasi, bukan membuat tampilan irisan.',
                en: 'constexpr evaluates at compile time rather than creating a non-owning view.',
              },
            },
            {
              id: 'cpp_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan atribut C++17 agar compiler memperingatkan jika nilai kembalian penting diabaikan.',
                en: 'Add the C++17 attribute warning if a caller ignores an important return value.',
              },
              codeBefore: '[[',
              codeAfter: ']] bool saveProgress();',
              options: ['nodiscard', 'must_use', 'important', 'nonnull'],
              correctAnswer: 'nodiscard',
              conceptHint: {
                id: 'Atribut standar C++17 untuk mencegah pemanggil membuang hasil fungsi adalah [[nodiscard]].',
                en: 'The standard C++17 attribute preventing ignored return values is [[nodiscard]].',
              },
              explanation: {
                id: '[[nodiscard]] menangkap bug saat status error atau hasil komputasi lupa diperiksa.',
                en: '[[nodiscard]] catches bugs when callers forget to inspect status or error returns.',
              },
              mistake_diagnosis: {
                id: 'must_use adalah atribut Rust; standar C++17 memakai [[nodiscard]].',
                en: 'must_use is Rust syntax; C++17 standardizes [[nodiscard]].',
              },
            },
          ],
        },
        {
          id: 'cpp_u7_l4',
          title: { id: 'Ujian Final C++: Master Sistem & STL', en: 'C++ Final Boss: Systems & STL Master' },
          subtitle: {
            id: 'Tantangan puncak menggabungkan RAII, smart pointer, templates, algoritma STL, dan konkurensi.',
            en: 'Ultimate challenge combining RAII, smart pointers, templates, STL algorithms, and concurrency.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'cpp_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pembuatan unique_ptr Engine memakai std::make_unique.',
                en: 'Arrange the blocks to construct a unique_ptr<Engine> using std::make_unique.',
              },
              blocks: ['auto', 'eng', '=', 'std::make_unique', '<Engine>', '()', ';'],
              correctOrder: ['auto', 'eng', '=', 'std::make_unique', '<Engine>', '()', ';'],
              conceptHint: {
                id: 'Gunakan auto eng = std::make_unique<Engine>(); tanpa operator new mentah.',
                en: 'Use auto eng = std::make_unique<Engine>(); without raw new.',
              },
              explanation: {
                id: 'std::make_unique menjaga kepemilikan RAII tunggal dan aman terhadap exception.',
                en: 'std::make_unique ensures exception-safe single RAII ownership.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah auto eng = std::make_unique<Engine>();.',
                en: 'The valid statement is auto eng = std::make_unique<Engine>();.',
              },
            },
            {
              id: 'cpp_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi template agar mengunci mutex dengan aman sebelum memperbarui nilai.',
                en: 'Complete the RAII lock type guarding mutex mtx inside the critical section.',
              },
              codeBefore: 'void pushSafe(int v) {\n  std::',
              codeAfter: ' lock(mtx);\n  queue.push_back(v);\n}',
              options: ['scoped_lock', 'raw_lock', 'mutex_hold', 'thread_lock'],
              correctAnswer: 'scoped_lock',
              conceptHint: {
                id: 'Pengunci RAII modern C++17 di header <mutex> adalah std::scoped_lock.',
                en: 'The modern C++17 RAII mutex guard in <mutex> is std::scoped_lock.',
              },
              explanation: {
                id: 'std::scoped_lock secara otomatis membuka mutex ketika fungsi keluar dari scope.',
                en: 'std::scoped_lock automatically releases the mutex when exiting the scope.',
              },
              mistake_diagnosis: {
                id: 'Gunakan std::scoped_lock, bukan nama buatan seperti raw_lock.',
                en: 'Use the standard std::scoped_lock rather than non-standard names.',
              },
            },
            {
              id: 'cpp_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa memindahkan ownership unique_ptr saat mengirim ke fungsi sink().',
                en: 'Find the line that forgets std::move when passing a unique_ptr into sink().',
              },
              codeLines: [
                'void sink(std::unique_ptr<int> p) { std::cout << *p; }',
                'auto ptr = std::make_unique<int>(7);',
                'sink(ptr);',
                'return 0;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'sink menerima unique_ptr by value, sehingga pemanggil wajib memakai std::move(ptr).',
                en: 'sink takes unique_ptr by value, so callers must pass std::move(ptr).',
              },
              explanation: {
                id: 'sink(ptr) gagal kompilasi karena mencoba menyalin unique_ptr; tulis sink(std::move(ptr)).',
                en: 'sink(ptr) fails because unique_ptr is non-copyable; write sink(std::move(ptr)).',
              },
              mistake_diagnosis: {
                id: 'Kesalahan ada pada pemanggilan sink(ptr) yang tidak memakai std::move.',
                en: 'The bug is calling sink(ptr) without wrapping ptr in std::move.',
              },
            },
            {
              id: 'cpp_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan idiom C++ modern dengan jaminan keamanannya.',
                en: 'Match each modern C++ idiom with the safety guarantee it gives.',
              },
              pairs: [
                { id: 'p1', left: 'virtual ~Base() = default;', right: { id: "Mencegah kebocoran saat hapus subclass", en: "Prevents leaks when deleting derived objects" } },
                { id: 'p2', left: 'std::optional<T>', right: { id: "Menghilangkan nilai kosong ajaib seperti -1", en: "Eliminates magic sentinel values like -1" } },
                { id: 'p3', left: '[[nodiscard]]', right: { id: 'Memperingatkan jika hasil fungsi diabaikan', en: 'Warns if callers discard an important return value' } },
              ],
              conceptHint: {
                id: 'virtual destructor untuk pewarisan, optional untuk ketiadaan nilai, nodiscard untuk return.',
                en: 'virtual destructor protects subclasses, optional models absence, nodiscard guards returns.',
              },
              explanation: {
                id: 'Menggabungkan ketiga idiom ini adalah ciri khas kode C++ modern berkualitas produksi.',
                en: 'Combining these three idioms defines production-grade modern C++.',
              },
              mistake_diagnosis: {
                id: '[[nodiscard]] memperingatkan nilai kembalian yang diabaikan, bukan masalah destructor.',
                en: '[[nodiscard]] warns on discarded return values rather than destructor leaks.',
              },
            },
            {
              id: 'cpp_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi lambda C++ untuk mengurutkan vector struct berdasarkan skor tertinggi dulu.',
                en: 'Complete the comparison operator to sort players by highest score first.',
              },
              codeBefore: 'std::sort(players.begin(), players.end(),\n  [](const Player& a, const Player& b) { return a.score ',
              codeAfter: ' b.score; });',
              options: ['>', '<', '==', '>='],
              correctAnswer: '>',
              conceptHint: {
                id: 'std::sort membutuhkan strict weak ordering: a mendahului b jika a.score lebih besar.',
                en: 'std::sort requires strict weak ordering: a comes before b when a.score is greater.',
              },
              explanation: {
                id: 'Memakai `>` mengurutkan menurun; memakai `>=` melanggar strict weak ordering dan bisa crash.',
                en: 'Using `>` sorts descending; `>=` violates strict weak ordering and triggers UB.',
              },
              mistake_diagnosis: {
                id: 'Jangan pernah pakai `>=` pada komparator std::sort; gunakan `>` untuk urutan menurun.',
                en: 'Never use `>=` in a std::sort comparator; use strict `>` for descending order.',
              },
            },
            {
              id: 'cpp_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi counter atomic bertipe int dengan nilai awal nol.',
                en: 'Arrange the blocks for an atomic int counter initialized to zero.',
              },
              blocks: ['std::atomic', '<int>', 'counter', '{0}', ';'],
              correctOrder: ['std::atomic', '<int>', 'counter', '{0}', ';'],
              conceptHint: {
                id: 'Tulis std::atomic<int> diikuti nama variabel counter dan brace initializer {0}.',
                en: 'Write std::atomic<int> followed by counter and brace initializer {0}.',
              },
              explanation: {
                id: 'std::atomic<int> counter{0}; aman diakses serentak oleh banyak thread tanpa data race.',
                en: 'std::atomic<int> counter{0}; is safely updated concurrently without data races.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah std::atomic<int> counter{0};.',
                en: 'The valid declaration is std::atomic<int> counter{0};.',
              },
            },
          ],
        },
      ],
    },
  ],
};

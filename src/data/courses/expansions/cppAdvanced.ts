import { CourseAdvancedPack } from './composeCourse';

export const cppAdvanced: CourseAdvancedPack = {
  unit7TitleOverride: {
    id: 'Algoritma & Konkurensi C++',
    en: 'C++ Algorithms & Concurrency',
  },
  subtitle: {
    id: 'Dari iostream & kontrol alur hingga smart pointers, C++20 optional/variant, optimasi performa, dan Ujian Final.',
    en: 'From iostream & control flow to smart pointers, C++20 optional/variant, performance tuning, and the Final Boss.',
  },
  advancedUnits: [
    {
      id: 'cpp_u8',
      title: {
        id: 'Smart Pointers, RAII & Keamanan Memori',
        en: 'Smart Pointers, RAII & Memory Safety',
      },
      description: {
        id: 'Kelola kepemilikan memori otomatis tanpa kebocoran memakai unique_ptr, shared_ptr, weak_ptr, dan RAII.',
        en: 'Manage memory ownership automatically with zero leaks using unique_ptr, shared_ptr, weak_ptr, and RAII.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Smart Pointers & RAII',
          en: 'Smart Pointers & RAII Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'std::unique_ptr & std::make_unique', en: 'std::unique_ptr & std::make_unique' },
            description: {
              id: 'Pilih unique_ptr secara default untuk kepemilikan tunggal tanpa biaya overhead; pindahkan lewat std::move.',
              en: 'Default to unique_ptr for zero-overhead exclusive ownership; transfer ownership via std::move.',
            },
            syntax: 'auto node = std::make_unique<Node>(42);\nauto moved = std::move(node);',
          },
          {
            title: { id: 'std::shared_ptr & std::weak_ptr', en: 'std::shared_ptr & std::weak_ptr' },
            description: {
              id: 'Gunakan weak_ptr untuk memutus siklus referensi antar shared_ptr agar memori bebas dari leak.',
              en: 'Use weak_ptr to break reference cycles between shared_ptr instances and prevent leaks.',
            },
            syntax: 'std::weak_ptr<Node> parent;\nif (auto locked = parent.lock()) { /* safe */ }',
          },
          {
            title: { id: 'Prinsip RAII (Scope Cleanup)', en: 'RAII Scope Cleanup' },
            description: {
              id: 'Ikat masa hidup resource (file, mutex, memori) ke objek stack sehingga destructor otomatis membersihkan saat keluar scope.',
              en: 'Bind resource lifetimes (files, mutexes, memory) to stack objects so destructors always clean up on scope exit.',
            },
            syntax: '{\n  std::lock_guard<std::mutex> lock(mtx);\n} // otomatis unlock di sini',
          },
        ],
        exampleTitle: { id: 'Kepemilikan Aman dengan unique_ptr', en: 'Safe Ownership with unique_ptr' },
        exampleCode:
          '#include <memory>\n\nstruct Buffer {\n  int size;\n};\n\nstd::unique_ptr<Buffer> createBuffer(int n) {\n  return std::make_unique<Buffer>(Buffer{n});\n}',
      },
      lessons: [
        {
          id: 'cpp_u8_l1',
          title: { id: 'unique_ptr & make_unique', en: 'unique_ptr & make_unique' },
          subtitle: {
            id: 'Menggantikan new/delete manual dengan kepemilikan tunggal otomatis.',
            en: 'Replace manual new/delete with automatic exclusive ownership.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u8_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi pabrik standar C++14 untuk membuat std::unique_ptr secara aman.',
                en: 'Fill in the standard C++14 factory function to construct a std::unique_ptr safely.',
              },
              codeBefore: 'auto player = std::',
              codeAfter: '<Player>("Awan");',
              options: ['make_unique', 'new_unique', 'create_unique', 'alloc_unique'],
              correctAnswer: 'make_unique',
              conceptHint: {
                id: 'Pasangan dari std::make_shared untuk kepemilikan tunggal.',
                en: 'The single-ownership counterpart to std::make_shared.',
              },
              explanation: {
                id: 'std::make_unique mencegah kebocoran memori saat terjadi exception dan menghilangkan keyword new mentah.',
                en: 'std::make_unique is exception-safe and removes raw new calls completely.',
              },
              mistake_diagnosis: {
                id: 'Fungsi standar di <memory> adalah std::make_unique.',
                en: 'The standard helper in <memory> is std::make_unique.',
              },
            },
            {
              id: 'cpp_u8_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemindahan kepemilikan unique_ptr dari a ke b dengan std::move.',
                en: 'Arrange transferring unique_ptr ownership from a to b with std::move.',
              },
              blocks: ['auto a = std::make_unique<int>(99);', 'auto b = std::move(a);', '// a kini nullptr'],
              correctOrder: ['auto a = std::make_unique<int>(99);', 'auto b = std::move(a);', '// a kini nullptr'],
              conceptHint: {
                id: 'Buat unique_ptr a dulu, lalu pindahkan ke b dengan std::move(a).',
                en: 'Create unique_ptr a first, then transfer it to b with std::move(a).',
              },
              explanation: {
                id: 'unique_ptr tidak bisa disalin; kepemilikan hanya bisa dipindahkan secara eksplisit lewat std::move.',
                en: 'unique_ptr cannot be copied; ownership transfers explicitly via std::move.',
              },
              mistake_diagnosis: {
                id: 'Deklarasi a harus mendahului pemindahan std::move(a).',
                en: 'Declare a before moving it with std::move(a).',
              },
            },
            {
              id: 'cpp_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang memicu compile error karena mencoba menyalin std::unique_ptr.',
                en: 'Find the line that fails to compile because std::unique_ptr cannot be copied.',
              },
              codeLines: [
                'auto p1 = std::make_unique<int>(10);',
                'std::unique_ptr<int> p2 = p1;',
                'std::cout << *p2 << "\\n";',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Copy constructor pada std::unique_ptr dihapus (= delete).',
                en: 'The copy constructor on std::unique_ptr is explicitly deleted.',
              },
              explanation: {
                id: 'Gunakan std::move(p1) untuk memindahkan kepemilikan, atau pakai shared_ptr jika memang perlu berbagi.',
                en: 'Use std::move(p1) to transfer ownership, or shared_ptr when shared ownership is needed.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 menyalin p1 langsung tanpa std::move.',
                en: 'Line 2 copies p1 directly without std::move.',
              },
            },
            {
              id: 'cpp_u8_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jenis smart pointer C++ dengan model kepemilikannya.',
                en: 'Match each C++ smart pointer with its ownership model.',
              },
              pairs: [
                { id: 'p1', left: 'std::unique_ptr', right: { id: 'Kepemilikan tunggal, nol overhead', en: 'Exclusive ownership, zero overhead' } },
                { id: 'p2', left: 'std::shared_ptr', right: { id: 'Kepemilikan bersama via reference count', en: 'Shared ownership via reference count' } },
                { id: 'p3', left: 'std::weak_ptr', right: { id: 'Pengamat non-pemilik pemutus siklus', en: 'Non-owning observer breaking cycles' } },
              ],
              conceptHint: {
                id: 'unique = satu pemilik, shared = banyak pemilik, weak = pengamat tanpa menaikkan ref count.',
                en: 'unique = single owner, shared = shared owners, weak = observer without owning.',
              },
              explanation: {
                id: 'Memilih smart pointer yang tepat membuat manajemen memori C++ modern aman dan ekspresif.',
                en: 'Choosing the right smart pointer makes modern C++ memory management safe and expressive.',
              },
              mistake_diagnosis: {
                id: 'weak_ptr tidak memiliki objek dan dipakai untuk memutus siklus shared_ptr.',
                en: 'weak_ptr does not own the object and is used to break shared_ptr cycles.',
              },
            },
            {
              id: 'cpp_u8_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi header standar C++ yang menyediakan unique_ptr, shared_ptr, dan weak_ptr.',
                en: 'Fill in the standard C++ header that defines unique_ptr, shared_ptr, and weak_ptr.',
              },
              codeBefore: '#include <',
              codeAfter: '>',
              options: ['memory', 'pointer', 'smart_ptr', 'alloc'],
              correctAnswer: 'memory',
              conceptHint: {
                id: 'Header ini bernama satu kata pendek berbahasa Inggris untuk memori.',
                en: 'This header is a single common word for memory.',
              },
              explanation: {
                id: 'Seluruh smart pointer modern dan std::make_unique berada di dalam header <memory>.',
                en: 'All modern smart pointers and std::make_unique live in <memory>.',
              },
              mistake_diagnosis: {
                id: 'Header standarnya adalah <memory>, bukan <pointer> atau <smart_ptr>.',
                en: 'The standard header is <memory>, not <pointer> or <smart_ptr>.',
              },
            },
          ],
        },
        {
          id: 'cpp_u8_l2',
          title: { id: 'shared_ptr, weak_ptr & Siklus', en: 'shared_ptr, weak_ptr & Cycles' },
          subtitle: {
            id: 'Mencegah kebocoran memori akibat siklus referensi menggunakan weak_ptr::lock().',
            en: 'Prevent reference-cycle memory leaks using weak_ptr::lock().',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode weak_ptr untuk mempromosikannya sementara menjadi shared_ptr yang aman.',
                en: 'Fill in the weak_ptr method to safely promote it to a temporary shared_ptr.',
              },
              codeBefore: 'if (auto sp = weakParent.',
              codeAfter: '()) {\n  sp->notify();\n}',
              options: ['lock', 'get', 'acquire', 'promote'],
              correctAnswer: 'lock',
              conceptHint: {
                id: 'Metode ini mengembalikan shared_ptr kosong jika objek sudah dihancurkan.',
                en: 'This method returns an empty shared_ptr if the target has already been destroyed.',
              },
              explanation: {
                id: 'weak.lock() aman terhadap race condition karena mempertahankan objek tetap hidup selama sp di scope.',
                en: 'weak.lock() is thread-safe because it keeps the object alive while sp remains in scope.',
              },
              mistake_diagnosis: {
                id: 'weak_ptr tidak punya operator -> atau get(); selalu panggil .lock().',
                en: 'weak_ptr has no -> or get(); always call .lock().',
              },
            },
            {
              id: 'cpp_u8_l2_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan penyebab kebocoran memori siklus antara Node induk dan anak berikut.',
                en: 'Find the line that creates a circular shared_ptr memory leak between parent and child.',
              },
              codeLines: [
                'struct Node {',
                '  std::shared_ptr<Node> child;',
                '  std::shared_ptr<Node> parent;',
                '};',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Jika parent memegang shared_ptr ke child dan child memegang shared_ptr ke parent, reference count tidak pernah 0.',
                en: 'If parent owns child and child owns parent via shared_ptr, ref counts never reach 0.',
              },
              explanation: {
                id: 'Ubah std::shared_ptr<Node> parent menjadi std::weak_ptr<Node> parent untuk memutus siklus.',
                en: 'Change std::shared_ptr<Node> parent to std::weak_ptr<Node> parent to break the cycle.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memakai shared_ptr untuk pointer balik ke parent.',
                en: 'Line 3 uses shared_ptr for the back-pointer to parent.',
              },
            },
            {
              id: 'cpp_u8_l2_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pembuatan shared_ptr dan weak_ptr pengamatnya.',
                en: 'Arrange creating a shared_ptr and a non-owning weak_ptr observer.',
              },
              blocks: ['auto owner = std::make_shared<int>(42);', 'std::weak_ptr<int> observer = owner;', 'if (auto locked = observer.lock()) { std::cout << *locked; }'],
              correctOrder: ['auto owner = std::make_shared<int>(42);', 'std::weak_ptr<int> observer = owner;', 'if (auto locked = observer.lock()) { std::cout << *locked; }'],
              conceptHint: {
                id: 'Buat shared_ptr dulu, assign ke weak_ptr, baru lock() untuk mengakses nilainya.',
                en: 'Create shared_ptr first, assign to weak_ptr, then lock() to dereference safely.',
              },
              explanation: {
                id: 'std::make_shared mengalokasikan objek dan control block dalam satu alokasi heap sehingga lebih cepat.',
                en: 'std::make_shared allocates object and control block together in one heap allocation.',
              },
              mistake_diagnosis: {
                id: 'observer harus dibuat dari owner sebelum memanggil observer.lock().',
                en: 'observer must be initialized from owner before calling observer.lock().',
              },
            },
            {
              id: 'cpp_u8_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk membuat shared_ptr dalam satu alokasi memori yang efisien.',
                en: 'Fill in the factory that constructs a shared_ptr in a single heap allocation.',
              },
              codeBefore: 'auto cfg = std::',
              codeAfter: '<Config>("dark");',
              options: ['make_shared', 'create_shared', 'shared_new', 'build_shared'],
              correctAnswer: 'make_shared',
              conceptHint: {
                id: 'Polanya sama seperti std::make_unique tetapi untuk shared_ptr.',
                en: 'Same naming pattern as std::make_unique but for shared_ptr.',
              },
              explanation: {
                id: 'std::make_shared mengurangi fragmentasi heap dan mempercepat cache locality.',
                en: 'std::make_shared reduces heap allocations and improves cache locality.',
              },
              mistake_diagnosis: {
                id: 'Gunakan std::make_shared<T>(...), bukan create_shared.',
                en: 'Use std::make_shared<T>(...), not create_shared.',
              },
            },
            {
              id: 'cpp_u8_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode smart pointer dengan fungsinya.',
                en: 'Match each smart pointer method with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'weak.lock()', right: { id: 'Dapatkan shared_ptr sementara yang aman', en: 'Get temporary safe shared_ptr' } },
                { id: 'p2', left: 'ptr.reset()', right: { id: 'Lepaskan objek yang dikelola sekarang', en: 'Release currently managed object' } },
                { id: 'p3', left: 'sp.use_count()', right: { id: 'Jumlah pemilik shared_ptr saat ini', en: 'Current number of shared owners' } },
              ],
              conceptHint: {
                id: 'Cocokkan lock, reset, dan use_count.',
                en: 'Match lock, reset, and use_count.',
              },
              explanation: {
                id: 'Memahami operasi kontrol ini memudahkan debugging masa hidup objek di C++.',
                en: 'Knowing these lifecycle helpers makes object lifetime debugging clear.',
              },
              mistake_diagnosis: {
                id: 'reset() melepas kepemilikan, sedangkan lock() mempromosikan weak_ptr.',
                en: 'reset() releases ownership, while lock() promotes a weak_ptr.',
              },
            },
          ],
        },
        {
          id: 'cpp_u8_l3',
          title: { id: 'RAII & Menghindari Dangling Reference', en: 'RAII & Avoiding Dangling References' },
          subtitle: {
            id: 'Mencegah bug lifetime berbahaya seperti mengembalikan referensi ke variabel lokal.',
            en: 'Eliminate lifetime bugs like returning references to local stack variables.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u8_l3_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug dangling reference yang memicu Undefined Behavior berikut.',
                en: 'Find the dangling reference bug that causes Undefined Behavior.',
              },
              codeLines: [
                'const std::string& makeGreeting() {',
                '  std::string msg = "Hello Bitloop";',
                '  return msg;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel lokal msg dihancurkan tepat saat fungsi berakhir.',
                en: 'Local variable msg is destroyed the moment the function returns.',
              },
              explanation: {
                id: 'Kembalikan std::string by value (NRVO/move otomatis membuatnya cepat dan 100% aman).',
                en: 'Return std::string by value (NRVO and move semantics make it both fast and safe).',
              },
              mistake_diagnosis: {
                id: 'Mengembalikan referensi ke variabel stack lokal msg menghasilkan dangling reference.',
                en: 'Returning a reference to local stack variable msg produces a dangling reference.',
              },
            },
            {
              id: 'cpp_u8_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kelas penjaga RAII sederhana yang otomatis menutup file pada destructor.',
                en: 'Arrange a simple RAII guard class that closes a resource in its destructor.',
              },
              blocks: ['class FileGuard {', '  FILE* handle;', 'public:', '  explicit FileGuard(FILE* f) : handle(f) {}', '  ~FileGuard() { if (handle) std::fclose(handle); }\n};'],
              correctOrder: ['class FileGuard {', '  FILE* handle;', 'public:', '  explicit FileGuard(FILE* f) : handle(f) {}', '  ~FileGuard() { if (handle) std::fclose(handle); }\n};'],
              conceptHint: {
                id: 'Deklarasi class, field privat handle, bagian public, constructor, lalu destructor ~FileGuard.',
                en: 'Class header, private handle field, public section, constructor, then ~FileGuard destructor.',
              },
              explanation: {
                id: 'Destructor ~FileGuard() dijamin dipanggil saat objek keluar scope, bahkan ketika exception dilempar.',
                en: 'Destructor ~FileGuard() runs deterministically on scope exit, even during stack unwinding.',
              },
              mistake_diagnosis: {
                id: 'Constructor dan destructor harus berada setelah label public:.',
                en: 'Both constructor and destructor must follow the public: specifier.',
              },
            },
            {
              id: 'cpp_u8_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks untuk melarang penyalinan kelas RAII agar tidak terjadi double-close.',
                en: 'Fill in the syntax to forbid copying an RAII wrapper and prevent double-close bugs.',
              },
              codeBefore: 'FileGuard(const FileGuard&) = ',
              codeAfter: ';',
              options: ['delete', 'default', 'null', 'disable'],
              correctAnswer: 'delete',
              conceptHint: {
                id: 'C++11 memakai = delete; untuk menonaktifkan copy constructor.',
                en: 'C++11 uses = delete; to disable a copy constructor.',
              },
              explanation: {
                id: 'Menghapus copy constructor dan copy assignment mencegah dua objek RAII menutup handle yang sama.',
                en: 'Deleting copy operations prevents two RAII wrappers from freeing the same handle twice.',
              },
              mistake_diagnosis: {
                id: 'Gunakan = delete;, bukan = disable atau = null.',
                en: 'Use = delete;, not = disable or = null.',
              },
            },
            {
              id: 'cpp_u8_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi wrapper RAII standar untuk mengunci mutex sepanjang satu blok scope.',
                en: 'Fill in the standard RAII wrapper that locks a mutex for the duration of a scope.',
              },
              codeBefore: '{\n  std::',
              codeAfter: '<std::mutex> guard(mtx);\n  counter++;\n}',
              options: ['lock_guard', 'auto_lock', 'mutex_ptr', 'scope_lock_ptr'],
              correctAnswer: 'lock_guard',
              conceptHint: {
                id: 'Wrapper paling ringan di <mutex> bernama lock_guard (atau scoped_lock).',
                en: 'The lightweight scope locker in <mutex> is lock_guard.',
              },
              explanation: {
                id: 'std::lock_guard mengunci mutex di constructor dan otomatis membuka kunci di destructor.',
                en: 'std::lock_guard acquires the mutex on construction and always unlocks on destruction.',
              },
              mistake_diagnosis: {
                id: 'Nama standar di pustaka C++ adalah std::lock_guard.',
                en: 'The standard C++ library class is std::lock_guard.',
              },
            },
            {
              id: 'cpp_u8_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan aturan desain C++ modern dengan tujuannya.',
                en: 'Match each modern C++ design rule with its goal.',
              },
              pairs: [
                { id: 'p1', left: 'Rule of Zero', right: { id: 'Andalkan smart pointer/STL tanpa destructor manual', en: 'Rely on smart pointers/STL with no manual destructor' } },
                { id: 'p2', left: '= delete copy', right: { id: 'Cegah double-free pada resource tunggal', en: 'Prevent double-free on unique resources' } },
                { id: 'p3', left: 'Return by value', right: { id: 'Hindari dangling reference variabel lokal', en: 'Avoid local variable dangling references' } },
              ],
              conceptHint: {
                id: 'Rule of Zero menghindari manajemen memori manual; = delete mencegah salinan berbahaya.',
                en: 'Rule of Zero avoids manual memory code; = delete stops unsafe copies.',
              },
              explanation: {
                id: 'Mengikuti Rule of Zero membuat kode C++ jauh lebih singkat, cepat, dan aman.',
                en: 'Following the Rule of Zero makes C++ code shorter, faster, and safer.',
              },
              mistake_diagnosis: {
                id: 'Return by value mencegah dangling reference ke objek lokal.',
                en: 'Returning by value prevents dangling references to local variables.',
              },
            },
          ],
        },
        {
          id: 'cpp_u8_l4',
          title: { id: 'Ujian Unit 8: Memori Bebas Leak', en: 'Unit 8 Checkpoint: Leak-Free Memory' },
          subtitle: {
            id: 'Uji penguasaan smart pointers, pemutusan siklus weak_ptr, dan prinsip RAII.',
            en: 'Verify mastery of smart pointers, weak_ptr cycle breaking, and RAII.',
          },
          xpReward: 65,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u8_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun vektor penyimpan objek polimorfik memakai std::unique_ptr.',
                en: 'Arrange a vector storing polymorphic objects safely using std::unique_ptr.',
              },
              blocks: ['std::vector<std::unique_ptr<Shape>> shapes;', 'shapes.push_back(std::make_unique<Circle>(5));', 'shapes.push_back(std::make_unique<Square>(4));'],
              correctOrder: ['std::vector<std::unique_ptr<Shape>> shapes;', 'shapes.push_back(std::make_unique<Circle>(5));', 'shapes.push_back(std::make_unique<Square>(4));'],
              conceptHint: {
                id: 'Deklarasikan vector shapes dulu, lalu push_back objek Circle dan Square.',
                en: 'Declare the shapes vector first, then push_back Circle and Square.',
              },
              explanation: {
                id: 'Menyimpan unique_ptr<Base> mencegah object slicing sekaligus membebaskan semua objek otomatis saat vector hancur.',
                en: 'Storing unique_ptr<Base> avoids object slicing and frees every element automatically.',
              },
              mistake_diagnosis: {
                id: 'Deklarasi vector shapes harus berada di baris pertama.',
                en: 'The shapes vector declaration belongs on line 1.',
              },
            },
            {
              id: 'cpp_u8_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug kebocoran memori ketika exception terjadi sebelum delete manual.',
                en: 'Find the line that leaks raw heap memory if process() throws an exception.',
              },
              codeLines: [
                'void run() {',
                '  int* buf = new int[1024];',
                '  process(buf); // may throw',
                '  delete[] buf;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Raw new int[1024] tidak akan terhapus jika process() melempar exception sebelum baris 4.',
                en: 'Raw new int[1024] is leaked if process() throws before line 4 executes.',
              },
              explanation: {
                id: 'Ganti raw new[]/delete[] dengan std::vector<int> buf(1024); agar RAII membersihkannya otomatis.',
                en: 'Replace raw new[]/delete[] with std::vector<int> buf(1024); for automatic RAII cleanup.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memakai raw new[] manual yang tidak exception-safe.',
                en: 'Line 2 allocates raw new[] manually without RAII.',
              },
            },
            {
              id: 'cpp_u8_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara menerima unique_ptr hanya untuk dibaca tanpa mengambil alih kepemilikan.',
                en: 'Complete the parameter style to inspect a resource without taking ownership.',
              },
              codeBefore: 'void printUser(',
              codeAfter: ' user) {\n  std::cout << user.name;\n}',
              options: ['const User&', 'std::unique_ptr<User>', 'User*', 'std::shared_ptr<User>'],
              correctAnswer: 'const User&',
              conceptHint: {
                id: 'Jika fungsi hanya membaca objek yang dijamin ada, tidak perlu smart pointer di parameter.',
                en: 'If a function only reads a guaranteed object, pass a const reference instead of a smart pointer.',
              },
              explanation: {
                id: 'const User& bekerja untuk objek stack, unique_ptr (*p), maupun shared_ptr (*p) tanpa biaya salin.',
                en: 'const User& works cleanly for stack objects, *unique_ptr, and *shared_ptr with zero copies.',
              },
              mistake_diagnosis: {
                id: 'Mengirim unique_ptr by value memaksa caller menyerahkan kepemilikan; pakai const User&.',
                en: 'Taking unique_ptr by value steals ownership from callers; use const User&.',
              },
            },
            {
              id: 'cpp_u8_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kebutuhan C++ modern dengan pilihan paling idiomatis.',
                en: 'Match each modern C++ need with the most idiomatic choice.',
              },
              pairs: [
                { id: 'p1', left: 'Array dinamis aman RAII', right: { id: 'std::vector<T>', en: 'std::vector<T>' } },
                { id: 'p2', left: 'Objek heap milik tunggal', right: { id: 'std::unique_ptr<T>', en: 'std::unique_ptr<T>' } },
                { id: 'p3', left: 'Kunci mutex otomatis', right: { id: 'std::lock_guard', en: 'std::lock_guard' } },
              ],
              conceptHint: {
                id: 'Cocokkan vector, unique_ptr, dan lock_guard.',
                en: 'Match vector, unique_ptr, and lock_guard.',
              },
              explanation: {
                id: 'Ketiganya menghilangkan hampir seluruh kebutuhan manajemen resource manual di C++ modern.',
                en: 'These three remove nearly all manual resource management in modern C++.',
              },
              mistake_diagnosis: {
                id: 'Untuk array dinamis, selalu pilih std::vector<T> daripada new[].',
                en: 'For dynamic arrays, always prefer std::vector<T> over new[].',
              },
            },
            {
              id: 'cpp_u8_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi destructor virtual yang wajib ada pada kelas dasar polimorfik.',
                en: 'Fill in the keyword required on a polymorphic base class destructor.',
              },
              codeBefore: 'struct Shape {\n  ',
              codeAfter: ' ~Shape() = default;\n  virtual double area() const = 0;\n};',
              options: ['virtual', 'override', 'static', 'explicit'],
              correctAnswer: 'virtual',
              conceptHint: {
                id: 'Tanpa kata kunci ini, menghapus objek turunan lewat pointer induk memicu Undefined Behavior.',
                en: 'Without this keyword, deleting a derived object through a base pointer is Undefined Behavior.',
              },
              explanation: {
                id: 'virtual ~Shape() = default; memastikan destructor kelas turunan dipanggil saat unique_ptr<Shape> hancur.',
                en: 'virtual ~Shape() = default; ensures derived destructors run when unique_ptr<Shape> is destroyed.',
              },
              mistake_diagnosis: {
                id: 'Kelas dasar polimorfik selalu membutuhkan virtual pada destructor-nya.',
                en: 'Polymorphic base classes always need a virtual destructor.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u9',
      title: {
        id: 'C++20 Modern: optional, variant & span',
        en: 'Modern C++20: optional, variant & span',
      },
      description: {
        id: 'Tulis API ekspresif bebas pointer null dengan std::optional, std::variant, std::span, dan constexpr.',
        en: 'Write expressive null-free APIs using std::optional, std::variant, std::span, and constexpr.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan C++20 Modern',
          en: 'Modern C++20 Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'std::optional<T> untuk Nilai Opsional', en: 'std::optional<T> for Optional Values' },
            description: {
              id: 'Gantikan nilai ajaib seperti -1 atau nullptr dengan std::optional dan std::nullopt.',
              en: 'Replace magic sentinels like -1 or nullptr with std::optional and std::nullopt.',
            },
            syntax: 'std::optional<int> findId(std::string_view key);\nint id = findId("py").value_or(0);',
          },
          {
            title: { id: 'std::variant & std::visit', en: 'std::variant & std::visit' },
            description: {
              id: 'Tagged union type-safe di stack tanpa alokasi heap, diproses bersih memakai std::visit.',
              en: 'Type-safe stack-allocated tagged union handled cleanly with std::visit.',
            },
            syntax: 'std::variant<int, std::string> v = "ok";\nstd::visit([](const auto& x) { std::cout << x; }, v);',
          },
          {
            title: { id: 'std::span & std::string_view', en: 'std::span & std::string_view' },
            description: {
              id: 'Tampilan non-pemilik tanpa alokasi salinan untuk irisan array (span) atau teks (string_view).',
              en: 'Zero-copy non-owning views over contiguous slices (span) or strings (string_view).',
            },
            syntax: 'int sum(std::span<const int> nums);',
          },
        ],
        exampleTitle: { id: 'Pencarian Aman dengan optional & span', en: 'Safe Lookup with optional & span' },
        exampleCode:
          '#include <optional>\n#include <span>\n\nstd::optional<int> firstEven(std::span<const int> nums) {\n  for (int n : nums) {\n    if (n % 2 == 0) return n;\n  }\n  return std::nullopt;\n}',
      },
      lessons: [
        {
          id: 'cpp_u9_l1',
          title: { id: 'std::optional & std::nullopt', en: 'std::optional & std::nullopt' },
          subtitle: {
            id: 'Menyatakan ketiadaan nilai secara eksplisit dan bebas sentinel ajaib.',
            en: 'Represent absent values explicitly without magic sentinel numbers.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u9_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai kosong standar untuk dikembalikan oleh fungsi bertipe std::optional<int>.',
                en: 'Fill in the standard empty constant returned by a std::optional<int> function.',
              },
              codeBefore: 'std::optional<int> findIndex(int target) {\n  if (notFound) return std::',
              codeAfter: ';\n  return idx;\n}',
              options: ['nullopt', 'nullptr', 'none', 'empty'],
              correctAnswer: 'nullopt',
              conceptHint: {
                id: 'Konstanta khusus <optional> bernama std::nullopt.',
                en: 'The dedicated <optional> empty constant is std::nullopt.',
              },
              explanation: {
                id: 'std::nullopt secara eksplisit menandakan optional kosong tanpa ambiguity.',
                en: 'std::nullopt explicitly constructs an empty std::optional with zero ambiguity.',
              },
              mistake_diagnosis: {
                id: 'nullptr hanya untuk pointer; untuk std::optional pakai std::nullopt.',
                en: 'nullptr is for pointers; for std::optional use std::nullopt.',
              },
            },
            {
              id: 'cpp_u9_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode std::optional untuk mengambil isi atau mengembalikan nilai cadangan.',
                en: 'Fill in the std::optional method that returns the contained value or a fallback.',
              },
              codeBefore: 'int port = parsePort(env).',
              codeAfter: '(3000);',
              options: ['value_or', 'get_or', 'or_else', 'default_to'],
              correctAnswer: 'value_or',
              conceptHint: {
                id: 'Namanya terdiri dari dua kata dipisah garis bawah: value_...',
                en: 'Its name is two words separated by an underscore: value_...',
              },
              explanation: {
                id: 'opt.value_or(3000) aman karena tidak pernah melempar std::bad_optional_access.',
                en: 'opt.value_or(3000) safely supplies a default without throwing bad_optional_access.',
              },
              mistake_diagnosis: {
                id: 'Metode standar std::optional adalah .value_or(defaultVal).',
                en: 'The standard std::optional method is .value_or(defaultVal).',
              },
            },
            {
              id: 'cpp_u9_l1_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pengecekan aman sebelum membaca isi std::optional.',
                en: 'Arrange a safe check before reading a std::optional result.',
              },
              blocks: ['if (auto found = findUser("awan")) {', '  std::cout << *found;', '}'],
              correctOrder: ['if (auto found = findUser("awan")) {', '  std::cout << *found;', '}'],
              conceptHint: {
                id: 'Inisialisasi found di dalam if, lalu dereference *found di dalam blok.',
                en: 'Initialize found inside the if condition, then dereference *found inside the block.',
              },
              explanation: {
                id: 'Memeriksa if (auto found = ...) menjaga variabel tetap berada dalam scope aman.',
                en: 'Checking if (auto found = ...) scopes the variable strictly to the valid branch.',
              },
              mistake_diagnosis: {
                id: 'Pastikan if (auto found = ...) membungkus std::cout << *found;.',
                en: 'Make sure if (auto found = ...) wraps std::cout << *found;.',
              },
            },
            {
              id: 'cpp_u9_l1_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mendereference std::optional kosong (Undefined Behavior).',
                en: 'Find the line that dereferences an empty std::optional (Undefined Behavior).',
              },
              codeLines: [
                'std::optional<int> score = std::nullopt;',
                'int val = *score;',
                'std::cout << val << "\\n";',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Operator * pada optional tidak mengecek has_value(); memakainya saat kosong adalah UB.',
                en: 'Operator * on optional does not check has_value(); using it when empty is UB.',
              },
              explanation: {
                id: 'Cek if (score) dulu atau gunakan score.value_or(0) agar 100% aman.',
                en: 'Check if (score) first or use score.value_or(0) for complete safety.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memanggil *score saat score bernilai std::nullopt.',
                en: 'Line 2 dereferences *score while score is std::nullopt.',
              },
            },
            {
              id: 'cpp_u9_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode std::optional dengan perilakunya saat kosong.',
                en: 'Match each std::optional operation with its behavior when empty.',
              },
              pairs: [
                { id: 'p1', left: 'opt.value_or(0)', right: { id: 'Kembalikan nilai cadangan 0', en: 'Returns fallback value 0' } },
                { id: 'p2', left: 'opt.value()', right: { id: 'Lempar std::bad_optional_access', en: 'Throws std::bad_optional_access' } },
                { id: 'p3', left: '*opt', right: { id: 'Undefined Behavior bila belum dicek', en: 'Undefined Behavior if unchecked' } },
              ],
              conceptHint: {
                id: 'value_or paling aman, value() melempar exception, *opt tanpa pengecekan adalah UB.',
                en: 'value_or is safest, value() throws, unchecked *opt is UB.',
              },
              explanation: {
                id: 'Mengenal perbedaan ketiga akses ini mencegah bug runtime halus di C++.',
                en: 'Knowing these three access semantics prevents subtle runtime bugs in C++.',
              },
              mistake_diagnosis: {
                id: 'opt.value() melempar exception, sedangkan *opt langsung menimbulkan UB saat kosong.',
                en: 'opt.value() throws an exception, whereas *opt causes UB when empty.',
              },
            },
          ],
        },
        {
          id: 'cpp_u9_l2',
          title: { id: 'std::variant & std::visit', en: 'std::variant & std::visit' },
          subtitle: {
            id: 'Memodelkan sum type di stack dan memproses setiap varian secara aman.',
            en: 'Model stack-allocated sum types and dispatch every alternative safely.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u9_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi standar untuk memproses nilai aktif di dalam std::variant.',
                en: 'Fill in the standard helper to dispatch logic on the active type in a std::variant.',
              },
              codeBefore: 'std::',
              codeAfter: '([](const auto& val) { std::cout << val; }, token);',
              options: ['visit', 'match', 'switch_variant', 'apply'],
              correctAnswer: 'visit',
              conceptHint: {
                id: 'Fungsi di <variant> ini menerapkan pola visitor.',
                en: 'This <variant> helper applies the visitor pattern.',
              },
              explanation: {
                id: 'std::visit memastikan seluruh tipe alternatif di variant ditangani di compile-time.',
                en: 'std::visit guarantees every variant alternative is handled at compile time.',
              },
              mistake_diagnosis: {
                id: 'Di C++17+, dispatch variant selalu memakai std::visit.',
                en: 'In C++17+, variant dispatch uses std::visit.',
              },
            },
            {
              id: 'cpp_u9_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi yang mengembalikan pointer non-throwing saat mengecek tipe aktif variant.',
                en: 'Fill in the non-throwing helper that returns a pointer if the variant holds type T.',
              },
              codeBefore: 'if (auto* num = std::',
              codeAfter: '<int>(&value)) {\n  std::cout << *num;\n}',
              options: ['get_if', 'get', 'try_get', 'as_ptr'],
              correctAnswer: 'get_if',
              conceptHint: {
                id: 'Berbeda dengan std::get yang melempar exception, fungsi ini menerima pointer &value.',
                en: 'Unlike std::get which throws, this helper accepts &value and returns nullptr on mismatch.',
              },
              explanation: {
                id: 'std::get_if<int>(&value) mengembalikan int* atau nullptr tanpa exception.',
                en: 'std::get_if<int>(&value) returns int* or nullptr with zero exceptions.',
              },
              mistake_diagnosis: {
                id: 'std::get melempar bad_variant_access; untuk pointer aman gunakan std::get_if.',
                en: 'std::get throws bad_variant_access; for a safe pointer use std::get_if.',
              },
            },
            {
              id: 'cpp_u9_l2_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi std::variant dan pengecekan tipe aktif dengan std::holds_alternative.',
                en: 'Arrange declaring a std::variant and checking its active type with std::holds_alternative.',
              },
              blocks: ['std::variant<int, std::string> payload = "ready";', 'if (std::holds_alternative<std::string>(payload)) {', '  std::cout << std::get<std::string>(payload);', '}'],
              correctOrder: ['std::variant<int, std::string> payload = "ready";', 'if (std::holds_alternative<std::string>(payload)) {', '  std::cout << std::get<std::string>(payload);', '}'],
              conceptHint: {
                id: 'Deklarasi variant, lalu cek holds_alternative, baru ambil nilainya dengan std::get.',
                en: 'Declare the variant, guard with holds_alternative, then read via std::get.',
              },
              explanation: {
                id: 'holds_alternative memastikan std::get tidak akan melempar std::bad_variant_access.',
                en: 'holds_alternative ensures std::get will never throw std::bad_variant_access.',
              },
              mistake_diagnosis: {
                id: 'Pastikan payload dideklarasikan sebelum if (std::holds_alternative...).',
                en: 'Declare payload before checking if (std::holds_alternative...).',
              },
            },
            {
              id: 'cpp_u9_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang akan melempar std::bad_variant_access saat runtime.',
                en: 'Find the line that throws std::bad_variant_access at runtime.',
              },
              codeLines: [
                'std::variant<int, double> v = 3.14;',
                'int x = std::get<int>(v);',
                'std::cout << x << "\\n";',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'v sedang menyimpan double (3.14), tetapi baris 2 memaksa mengambil int.',
                en: 'v currently holds double (3.14), yet line 2 demands int.',
              },
              explanation: {
                id: 'Gunakan std::get_if<int>(&v) atau std::visit agar tidak melempar bad_variant_access.',
                en: 'Use std::get_if<int>(&v) or std::visit to avoid bad_variant_access.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memanggil std::get<int>(v) padahal tipe aktifnya adalah double.',
                en: 'Line 2 calls std::get<int>(v) while the active type is double.',
              },
            },
            {
              id: 'cpp_u9_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas <variant> dengan fungsinya.',
                en: 'Match each <variant> utility with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'std::visit', right: { id: 'Jalankan visitor pada tipe aktif', en: 'Dispatch visitor on active type' } },
                { id: 'p2', left: 'std::get_if<T>(&v)', right: { id: 'Ambil pointer T* atau nullptr', en: 'Return T* or nullptr safely' } },
                { id: 'p3', left: 'std::holds_alternative<T>', right: { id: 'Cek boolean apakah T aktif', en: 'Check boolean if T is active' } },
              ],
              conceptHint: {
                id: 'Cocokkan visit, get_if, dan holds_alternative.',
                en: 'Match visit, get_if, and holds_alternative.',
              },
              explanation: {
                id: 'std::variant adalah alternatif aman modern untuk union C mentah.',
                en: 'std::variant is the type-safe modern replacement for raw C unions.',
              },
              mistake_diagnosis: {
                id: 'holds_alternative mengembalikan bool, sedangkan get_if mengembalikan pointer.',
                en: 'holds_alternative returns a bool, whereas get_if returns a pointer.',
              },
            },
          ],
        },
        {
          id: 'cpp_u9_l3',
          title: { id: 'std::span, string_view & constexpr', en: 'std::span, string_view & constexpr' },
          subtitle: {
            id: 'Menghindari salinan data tidak perlu dan menghitung konstanta saat compile-time.',
            en: 'Avoid unnecessary copies and evaluate constants at compile time.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'cpp_u9_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe parameter C++20 yang menerima std::vector, std::array, maupun array C tanpa menyalin.',
                en: 'Fill in the C++20 view type that accepts std::vector, std::array, or C arrays with zero copies.',
              },
              codeBefore: 'int sumAll(std::',
              codeAfter: '<const int> values) {\n  int s = 0;\n  for (int x : values) s += x;\n  return s;\n}',
              options: ['span', 'slice', 'view', 'range'],
              correctAnswer: 'span',
              conceptHint: {
                id: 'Tipe di header <span> ini membungkus pointer + panjang secara ringan.',
                en: 'This <span> type wraps a pointer and length with zero heap allocation.',
              },
              explanation: {
                id: 'std::span<const int> membuat satu fungsi dapat memproses berbagai kontainer berurutan secara generik.',
                en: 'std::span<const int> lets one function handle any contiguous sequence without copying.',
              },
              mistake_diagnosis: {
                id: 'Di C++20 namanya std::span, bukan std::slice.',
                en: 'In C++20 it is named std::span, not std::slice.',
              },
            },
            {
              id: 'cpp_u9_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi constexpr untuk menghitung batas XP maksimum saat compile-time.',
                en: 'Arrange a constexpr function to compute max XP at compile time.',
              },
              blocks: ['constexpr int maxUnitXp(int lessons) {', '  return lessons * 50;', '}', 'static_assert(maxUnitXp(4) == 200);'],
              correctOrder: ['constexpr int maxUnitXp(int lessons) {', '  return lessons * 50;', '}', 'static_assert(maxUnitXp(4) == 200);'],
              conceptHint: {
                id: 'Definisikan fungsi constexpr dulu, lalu verifikasi hasilnya dengan static_assert.',
                en: 'Define the constexpr function first, then verify it with static_assert.',
              },
              explanation: {
                id: 'Kombinasi constexpr dan static_assert memvalidasi logika langsung saat kompilasi tanpa biaya runtime.',
                en: 'Pairing constexpr with static_assert verifies logic at compile time with zero runtime cost.',
              },
              mistake_diagnosis: {
                id: 'static_assert harus berada sesudah deklarasi fungsi maxUnitXp.',
                en: 'static_assert must come after maxUnitXp is defined.',
              },
            },
            {
              id: 'cpp_u9_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug lifetime saat menyimpan std::string_view yang menunjuk ke std::string sementara.',
                en: 'Find the lifetime bug where a std::string_view points to a destroyed temporary std::string.',
              },
              codeLines: [
                'std::string_view badView() {',
                '  std::string temp = "Bitloop";',
                '  return temp;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'string_view tidak memiliki data; ketika temp hancur, view menunjuk memori rusak.',
                en: 'string_view does not own memory; once temp is destroyed, the view dangles.',
              },
              explanation: {
                id: 'std::string_view ideal untuk parameter fungsi, tetapi hindari mengembalikannya dari std::string lokal.',
                en: 'std::string_view is great for function parameters, never return one referencing a local std::string.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 mengembalikan view ke variabel lokal temp yang segera dihapus.',
                en: 'Line 3 returns a view referencing local variable temp which is immediately destroyed.',
              },
            },
            {
              id: 'cpp_u9_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi structured binding C++17 untuk membongkar pasangan kunci dan nilai dari std::map.',
                en: 'Complete the C++17 structured binding to unpack key and value from a std::map.',
              },
              codeBefore: 'for (const auto& ',
              codeAfter: ' : scores) {\n  std::cout << lang << ": " << xp;\n}',
              options: ['[lang, xp]', '(lang, xp)', '{lang, xp}', '<lang, xp>'],
              correctAnswer: '[lang, xp]',
              conceptHint: {
                id: 'Structured binding di C++17 memakai kurung siku [].',
                en: 'C++17 structured bindings use square brackets [].',
              },
              explanation: {
                id: 'const auto& [lang, xp] jauh lebih bersih daripada menulis it.first dan it.second.',
                en: 'const auto& [lang, xp] is far cleaner than writing it.first and it.second.',
              },
              mistake_diagnosis: {
                id: 'Structured binding C++ memakai [lang, xp], bukan (lang, xp).',
                en: 'C++ structured bindings use [lang, xp], not (lang, xp).',
              },
            },
            {
              id: 'cpp_u9_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur C++17/20 dengan manfaat utamanya.',
                en: 'Match each C++17/20 feature with its primary benefit.',
              },
              pairs: [
                { id: 'p1', left: 'std::span<const T>', right: { id: 'Tampilan irisan array tanpa salinan', en: 'Zero-copy contiguous array view' } },
                { id: 'p2', left: 'std::string_view', right: { id: 'Tampilan string tanpa alokasi heap', en: 'Zero-allocation string view' } },
                { id: 'p3', left: 'constexpr', right: { id: 'Evaluasi fungsi saat compile-time', en: 'Compile-time function evaluation' } },
              ],
              conceptHint: {
                id: 'Cocokkan span, string_view, dan constexpr.',
                en: 'Match span, string_view, and constexpr.',
              },
              explanation: {
                id: 'Ketiganya adalah pilar utama performa zero-cost abstraction di C++ modern.',
                en: 'These three are cornerstones of zero-cost abstraction in modern C++.',
              },
              mistake_diagnosis: {
                id: 'span untuk irisan elemen generik T, sedangkan string_view khusus teks.',
                en: 'span views any contiguous T sequence, while string_view is for text.',
              },
            },
          ],
        },
        {
          id: 'cpp_u9_l4',
          title: { id: 'Ujian Unit 9: Idiom C++20', en: 'Unit 9 Checkpoint: C++20 Idioms' },
          subtitle: {
            id: 'Uji penggunaan optional, variant, span, dan structured bindings secara aman.',
            en: 'Verify safe usage of optional, variant, span, and structured bindings.',
          },
          xpReward: 70,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'cpp_u9_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi pencarian yang menerima span dan mengembalikan optional.',
                en: 'Arrange a search helper taking a span and returning an optional.',
              },
              blocks: ['std::optional<int> findMax(std::span<const int> xs) {', '  if (xs.empty()) return std::nullopt;', '  return *std::max_element(xs.begin(), xs.end());', '}'],
              correctOrder: ['std::optional<int> findMax(std::span<const int> xs) {', '  if (xs.empty()) return std::nullopt;', '  return *std::max_element(xs.begin(), xs.end());', '}'],
              conceptHint: {
                id: 'Header fungsi -> cek xs.empty() -> kembalikan max_element -> tutup kurawal.',
                en: 'Function header -> guard xs.empty() -> return max_element -> closing brace.',
              },
              explanation: {
                id: 'Memeriksa xs.empty() terlebih dahulu mencegah dereference iterator end() saat input kosong.',
                en: 'Guarding xs.empty() prevents dereferencing the end() iterator on empty inputs.',
              },
              mistake_diagnosis: {
                id: 'if (xs.empty()) harus berjalan sebelum *std::max_element(...).',
                en: 'if (xs.empty()) must run before *std::max_element(...).',
              },
            },
            {
              id: 'cpp_u9_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode std::span untuk mengambil 3 elemen pertama secara zero-copy.',
                en: 'Fill in the std::span method to slice the first 3 elements with zero copies.',
              },
              codeBefore: 'auto topThree = scores.',
              codeAfter: '(3);',
              options: ['first', 'take', 'slice', 'head'],
              correctAnswer: 'first',
              conceptHint: {
                id: 'std::span menyediakan metode .first(n), .last(n), dan .subspan(offset, count).',
                en: 'std::span provides .first(n), .last(n), and .subspan(offset, count).',
              },
              explanation: {
                id: 'scores.first(3) membuat sub-view baru dalam waktu O(1) tanpa menyalin elemen.',
                en: 'scores.first(3) creates a new sub-view in O(1) time with zero element copies.',
              },
              mistake_diagnosis: {
                id: 'Metode resmi pada std::span adalah .first(3), bukan .take atau .head.',
                en: 'The standard std::span method is .first(3), not .take or .head.',
              },
            },
            {
              id: 'cpp_u9_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa const& di structured binding sehingga menyalin seluruh std::string.',
                en: 'Find the line that omits const& in a structured binding, unnecessarily copying strings.',
              },
              codeLines: [
                'std::unordered_map<std::string, int> xpMap;',
                'for (auto [course, xp] : xpMap) {',
                '  std::cout << course << ": " << xp << "\\n";',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'auto [course, xp] tanpa & menyalin setiap kunci std::string di tiap iterasi.',
                en: 'auto [course, xp] without & copies every std::string key on every iteration.',
              },
              explanation: {
                id: 'Tulis for (const auto& [course, xp] : xpMap) agar zero-copy saat hanya membaca.',
                en: 'Write for (const auto& [course, xp] : xpMap) for zero-copy read-only iteration.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memakai auto by value alih-alih const auto&.',
                en: 'Line 2 uses by-value auto instead of const auto&.',
              },
            },
            {
              id: 'cpp_u9_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe C++ modern dengan alternatif lama yang digantikannya.',
                en: 'Match each modern C++ type with the legacy pattern it replaces.',
              },
              pairs: [
                { id: 'p1', left: 'std::optional<T>', right: { id: 'Nilai sentinel -1 atau nullptr', en: 'Magic -1 or nullptr sentinels' } },
                { id: 'p2', left: 'std::variant<A, B>', right: { id: 'union C mentah tak bertag', en: 'Untagged raw C unions' } },
                { id: 'p3', left: 'std::span<T>', right: { id: 'Pasangan parameter (T* ptr, size_t n)', en: 'Raw (T* ptr, size_t n) pairs' } },
              ],
              conceptHint: {
                id: 'Hubungkan optional, variant, dan span ke pola C lama masing-masing.',
                en: 'Connect optional, variant, and span to the legacy C idioms they replace.',
              },
              explanation: {
                id: 'Mengadopsi tiga tipe ini drastis mengurangi bug pointer dan indeks di kode C++.',
                en: 'Adopting these three types dramatically cuts pointer and bounds bugs in C++.',
              },
              mistake_diagnosis: {
                id: 'span menggantikan pasangan pointer + ukuran (ptr, len).',
                en: 'span replaces raw (pointer, length) parameter pairs.',
              },
            },
            {
              id: 'cpp_u9_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pernyataan C++ untuk memverifikasi kondisi konstan saat kompilasi.',
                en: 'Fill in the keyword to verify a compile-time constant expression.',
              },
              codeBefore: '',
              codeAfter: '(sizeof(int) >= 4, "32-bit int required");',
              options: ['static_assert', 'const_assert', 'compile_assert', 'assert'],
              correctAnswer: 'static_assert',
              conceptHint: {
                id: 'assert biasa berjalan di runtime; versi compile-time diawali static_.',
                en: 'Regular assert runs at runtime; the compile-time version starts with static_.',
              },
              explanation: {
                id: 'static_assert menghentikan kompilasi segera dengan pesan jelas jika asumsi tipe tidak terpenuhi.',
                en: 'static_assert halts compilation immediately with a clear error if an invariant fails.',
              },
              mistake_diagnosis: {
                id: 'Gunakan static_assert, bukan assert atau compile_assert.',
                en: 'Use static_assert, not assert or compile_assert.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'cpp_u10',
      title: {
        id: 'Optimasi Performa, Debugging & Ujian Final',
        en: 'Performance Tuning, Debugging & Final Boss',
      },
      description: {
        id: 'Kuasai reserve() & emplace_back, const-correctness, deteksi Undefined Behavior, dan taklukkan Ujian Final C++.',
        en: 'Master reserve() & emplace_back, const-correctness, Undefined Behavior audits, and conquer the C++ Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Optimasi & Keamanan C++',
          en: 'C++ Performance & Safety Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'reserve() & emplace_back()', en: 'reserve() & emplace_back()' },
            description: {
              id: 'Panggil v.reserve(n) sebelum mengisi banyak elemen untuk menghindari realokasi berulang dan invalidasi iterator.',
              en: 'Call v.reserve(n) before bulk inserts to prevent repeated reallocations and iterator invalidation.',
            },
            syntax: 'std::vector<Item> items;\nitems.reserve(100);\nitems.emplace_back("py", 40);',
          },
          {
            title: { id: 'const Correctness & [[nodiscard]]', en: 'const Correctness & [[nodiscard]]' },
            description: {
              id: 'Tandai fungsi getter sebagai const dan tambahkan [[nodiscard]] agar nilai kembalian penting tidak diabaikan.',
              en: 'Mark read-only methods const and annotate important return values with [[nodiscard]].',
            },
            syntax: '[[nodiscard]] int xp() const noexcept { return xp_; }',
          },
          {
            title: { id: 'Waspada Iterator Invalidation', en: 'Watch Out for Iterator Invalidation' },
            description: {
              id: 'Jangan memanggil push_back() pada std::vector di tengah loop range-for atas vector yang sama.',
              en: 'Never call push_back() on a std::vector while iterating over that same vector.',
            },
            syntax: '// Kumpulkan item baru terpisah lalu gabungkan setelah loop.',
          },
        ],
        exampleTitle: { id: 'Konstruksi Vektor Cepat & Aman', en: 'Fast & Safe Vector Building' },
        exampleCode:
          '#include <vector>\n\n[[nodiscard]] std::vector<int> buildSquares(int n) {\n  std::vector<int> out;\n  out.reserve(n);\n  for (int i = 0; i < n; ++i) {\n    out.push_back(i * i);\n  }\n  return out;\n}',
      },
      lessons: [
        {
          id: 'cpp_u10_l1',
          title: { id: 'reserve(), emplace_back & Cache', en: 'reserve(), emplace_back & Cache' },
          subtitle: {
            id: 'Mengurangi alokasi heap dan membangun objek langsung di tempat pada kontainer STL.',
            en: 'Eliminate extra heap reallocations and construct objects in-place in STL containers.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'cpp_u10_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode std::vector untuk memesan kapasitas memori awal tanpa mengubah size().',
                en: 'Fill in the std::vector method that pre-allocates capacity without changing size().',
              },
              codeBefore: 'std::vector<int> nums;\nnums.',
              codeAfter: '(1000);',
              options: ['reserve', 'resize', 'alloc', 'capacity'],
              correctAnswer: 'reserve',
              conceptHint: {
                id: 'resize() menambah elemen nol ke dalam vector; kita hanya ingin memesan kapasitas.',
                en: 'resize() inserts zero-initialized elements; we only want to pre-allocate capacity.',
              },
              explanation: {
                id: 'nums.reserve(1000) mencegah serangkaian realokasi dan penyalinan saat push_back berjalan.',
                en: 'nums.reserve(1000) prevents repeated reallocations and copies during push_back.',
              },
              mistake_diagnosis: {
                id: 'resize(1000) mengubah size() menjadi 1000; gunakan reserve(1000) sebelum push_back.',
                en: 'resize(1000) sets size() to 1000; use reserve(1000) before push_back.',
              },
            },
            {
              id: 'cpp_u10_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pengisian vektor optimal memakai reserve dan emplace_back.',
                en: 'Arrange optimal vector population using reserve and emplace_back.',
              },
              blocks: ['std::vector<std::pair<int, int>> pts;', 'pts.reserve(2);', 'pts.emplace_back(1, 2);', 'pts.emplace_back(3, 4);'],
              correctOrder: ['std::vector<std::pair<int, int>> pts;', 'pts.reserve(2);', 'pts.emplace_back(1, 2);', 'pts.emplace_back(3, 4);'],
              conceptHint: {
                id: 'Deklarasikan vector, panggil reserve(2), lalu bangun langsung elemen dengan emplace_back.',
                en: 'Declare the vector, call reserve(2), then construct elements in-place with emplace_back.',
              },
              explanation: {
                id: 'emplace_back membangun objek langsung di memori vector tanpa membuat objek sementara dulu.',
                en: 'emplace_back constructs objects directly inside vector storage without temporaries.',
              },
              mistake_diagnosis: {
                id: 'reserve(2) harus dipanggil sebelum emplace_back agar kapasitas sudah siap.',
                en: 'Call reserve(2) before emplace_back so capacity is already allocated.',
              },
            },
            {
              id: 'cpp_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug iterator invalidation saat menambah elemen ke vector yang sedang diiterasi.',
                en: 'Find the iterator invalidation bug caused by modifying a vector while iterating over it.',
              },
              codeLines: [
                'std::vector<int> nums = {1, 2, 3};',
                'for (int x : nums) {',
                '  if (x == 2) nums.push_back(4);',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'push_back dapat merealokasi buffer vector sehingga iterator loop range-for menjadi invalid (UB).',
                en: 'push_back may reallocate the vector buffer, invalidating the active range-for iterators (UB).',
              },
              explanation: {
                id: 'Simpan elemen baru di vector terpisah atau iterasi dengan indeks ukuran awal.',
                en: 'Collect new items separately or iterate by initial index count.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil nums.push_back(4) di dalam range-for atas nums.',
                en: 'Line 3 calls nums.push_back(4) inside a range-for loop over nums.',
              },
            },
            {
              id: 'cpp_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara terbaik menerima std::vector besar yang hanya dibaca fungsi.',
                en: 'Fill in the zero-copy parameter declaration to read a large std::vector.',
              },
              codeBefore: 'double average(',
              codeAfter: ' data);',
              options: ['const std::vector<int>&', 'std::vector<int>', 'std::vector<int>* const', 'volatile std::vector<int>'],
              correctAnswer: 'const std::vector<int>&',
              conceptHint: {
                id: 'Gunakan referensi konstan agar seluruh isi vector tidak disalin.',
                en: 'Pass by const reference so the entire vector is not copied.',
              },
              explanation: {
                id: 'const std::vector<int>& (atau std::span<const int>) menghindari salinan O(n) sekaligus melarang mutasi.',
                en: 'const std::vector<int>& (or std::span<const int>) avoids O(n) copies while forbidding mutation.',
              },
              mistake_diagnosis: {
                id: 'std::vector<int> by value menyalin seluruh elemen setiap kali fungsi dipanggil.',
                en: 'Passing std::vector<int> by value copies every element on each call.',
              },
            },
            {
              id: 'cpp_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode std::vector dengan pengaruhnya terhadap size dan capacity.',
                en: 'Match each std::vector method with its effect on size and capacity.',
              },
              pairs: [
                { id: 'p1', left: 'reserve(n)', right: { id: 'Naikkan capacity saja, size tetap', en: 'Increases capacity only, size unchanged' } },
                { id: 'p2', left: 'resize(n)', right: { id: 'Ubah jumlah elemen (size) menjadi n', en: 'Changes element count (size) to n' } },
                { id: 'p3', left: 'clear()', right: { id: 'Size jadi 0, capacity biasanya tetap', en: 'Sets size to 0, keeps capacity' } },
              ],
              conceptHint: {
                id: 'Bedakan capacity (memori terpesan) dan size (elemen aktif).',
                en: 'Distinguish capacity (allocated memory) from size (active elements).',
              },
              explanation: {
                id: 'Memahami size vs capacity adalah fondasi penulisan kode C++ berkinerja tinggi.',
                en: 'Mastering size vs capacity is fundamental to high-performance C++.',
              },
              mistake_diagnosis: {
                id: 'clear() mengosongkan size tetapi umumnya mempertahankan capacity untuk dipakai ulang.',
                en: 'clear() resets size to 0 while retaining capacity for reuse.',
              },
            },
          ],
        },
        {
          id: 'cpp_u10_l2',
          title: { id: 'const Correctness, noexcept & nodiscard', en: 'const Correctness, noexcept & nodiscard' },
          subtitle: {
            id: 'Memakai anotasi compiler C++ modern untuk menangkap kesalahan lebih awal.',
            en: 'Use modern C++ compiler annotations to catch mistakes earlier and enable optimizations.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'cpp_u10_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi atribut C++17 agar compiler memberi peringatan jika nilai return fungsi diabaikan.',
                en: 'Fill in the C++17 attribute that warns if a caller ignores an important return value.',
              },
              codeBefore: '',
              codeAfter: ' bool saveProgress();',
              options: ['[[nodiscard]]', '[[must_use]]', '[[required]]', '[[checked]]'],
              correctAnswer: '[[nodiscard]]',
              conceptHint: {
                id: 'Atribut standar C++17 memakai kurung siku ganda [[...]].',
                en: 'Standard C++17 attributes use double brackets [[...]].',
              },
              explanation: {
                id: '[[nodiscard]] sangat berguna pada fungsi yang mengembalikan kode error, Result, atau std::optional.',
                en: '[[nodiscard]] is invaluable on functions returning status bools, Results, or optionals.',
              },
              mistake_diagnosis: {
                id: 'Nama atribut standar C++ adalah [[nodiscard]], bukan [[must_use]].',
                en: 'The standard C++ attribute is [[nodiscard]], not [[must_use]].',
              },
            },
            {
              id: 'cpp_u10_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun getter kelas yang benar secara const dan noexcept.',
                en: 'Arrange a properly qualified const noexcept getter method.',
              },
              blocks: ['[[nodiscard]]', 'int hearts() const noexcept {', '  return hearts_;', '}'],
              correctOrder: ['[[nodiscard]]', 'int hearts() const noexcept {', '  return hearts_;', '}'],
              conceptHint: {
                id: 'Atribut [[nodiscard]] di atas signature, lalu const noexcept, lalu return hearts_;.',
                en: '[[nodiscard]] above the signature, then const noexcept, then return hearts_;.',
              },
              explanation: {
                id: 'const mengizinkan pemanggilan pada objek const, sedangkan noexcept membantu optimasi compiler.',
                en: 'const allows calls on const instances, while noexcept unlocks compiler optimizations.',
              },
              mistake_diagnosis: {
                id: '[[nodiscard]] diletakkan sebelum tipe kembalian fungsi.',
                en: '[[nodiscard]] goes before the function return type.',
              },
            },
            {
              id: 'cpp_u10_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang gagal di-compile karena metode getter lupa ditandai const.',
                en: 'Find the line that prevents calling total() on a const Score& parameter.',
              },
              codeLines: [
                'class Score {',
                '  int xp_ = 0;',
                'public:',
                '  int total() { return xp_; }',
                '};',
                'void show(const Score& s) { std::cout << s.total(); }',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Objek const hanya boleh memanggil metode anggota yang bertanda const.',
                en: 'A const reference may only call member functions qualified with const.',
              },
              explanation: {
                id: 'Ubah int total() menjadi int total() const { return xp_; } pada baris 4.',
                en: 'Change int total() to int total() const { return xp_; } on line 4.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 tidak memiliki kualifikasi const di belakang total().',
                en: 'Line 4 is missing const after total().',
              },
            },
            {
              id: 'cpp_u10_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi penanda agar std::vector memilih move constructor alih-alih copy saat realokasi.',
                en: 'Fill in the specifier that lets std::vector use your move constructor instead of copying on growth.',
              },
              codeBefore: 'Buffer(Buffer&& other) ',
              codeAfter: ' = default;',
              options: ['noexcept', 'const', 'inline', 'override'],
              correctAnswer: 'noexcept',
              conceptHint: {
                id: 'std::vector hanya berani memindahkan elemen saat resize jika move dijamin tidak melempar exception.',
                en: 'std::vector only moves elements during reallocation if the move constructor cannot throw.',
              },
              explanation: {
                id: 'Menandai move constructor dengan noexcept menjaga jaminan strong exception safety sekaligus mempercepat realokasi.',
                en: 'Marking move constructors noexcept preserves strong exception safety and unlocks fast moves.',
              },
              mistake_diagnosis: {
                id: 'Gunakan noexcept pada move constructor agar STL tidak jatuh kembali ke copy.',
                en: 'Add noexcept to move constructors so STL containers do not fall back to copying.',
              },
            },
            {
              id: 'cpp_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kualifikasi C++ modern dengan fungsinya.',
                en: 'Match each modern C++ qualifier with its purpose.',
              },
              pairs: [
                { id: 'p1', left: '[[nodiscard]]', right: { id: 'Peringatkan jika return diabaikan', en: 'Warn if return value is ignored' } },
                { id: 'p2', left: 'noexcept', right: { id: 'Jamin fungsi tidak melempar exception', en: 'Guarantee function never throws' } },
                { id: 'p3', left: 'explicit', right: { id: 'Cegah konversi konstruktor implisit', en: 'Prevent implicit constructor conversions' } },
              ],
              conceptHint: {
                id: 'Cocokkan nodiscard, noexcept, dan explicit.',
                en: 'Match nodiscard, noexcept, and explicit.',
              },
              explanation: {
                id: 'Tiga kata kunci ini adalah standar emas API C++ modern yang bebas kejutan.',
                en: 'These three keywords are the gold standard for clean, surprise-free C++ APIs.',
              },
              mistake_diagnosis: {
                id: 'explicit mencegah konversi diam-diam pada konstruktor satu argumen.',
                en: 'explicit blocks accidental implicit conversions on single-argument constructors.',
              },
            },
          ],
        },
        {
          id: 'cpp_u10_l3',
          title: { id: 'Audit Undefined Behavior & Debugging', en: 'Undefined Behavior Audits & Debugging' },
          subtitle: {
            id: 'Mengenali akses out-of-bounds, variabel belum diinisialisasi, dan signed overflow.',
            en: 'Spot out-of-bounds reads, uninitialized variables, and signed overflow early.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'cpp_u10_l3_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang membaca variabel lokal belum diinisialisasi (Undefined Behavior).',
                en: 'Find the line that reads an uninitialized local variable (Undefined Behavior).',
              },
              codeLines: [
                'int sumPositive(std::span<const int> xs) {',
                '  int total;',
                '  for (int x : xs) if (x > 0) total += x;',
                '  return total;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Variabel int lokal di C++ tidak otomatis bernilai 0.',
                en: 'Local int variables in C++ are not automatically zero-initialized.',
              },
              explanation: {
                id: 'Selalu inisialisasi dengan int total = 0; atau int total{};.',
                en: 'Always initialize via int total = 0; or int total{};.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 mendeklarasikan int total; tanpa nilai awal.',
                en: 'Line 2 declares int total; without initializing it to 0.',
              },
            },
            {
              id: 'cpp_u10_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode std::vector yang memeriksa batas indeks dan melempar std::out_of_range jika salah.',
                en: 'Fill in the std::vector method that performs bounds checking and throws std::out_of_range.',
              },
              codeBefore: 'int val = nums.',
              codeAfter: '(idx);',
              options: ['at', 'get', 'checked', 'item'],
              correctAnswer: 'at',
              conceptHint: {
                id: 'Operator [] tidak mengecek batas; metode aman ini hanya terdiri dari dua huruf.',
                en: 'Operator [] skips bounds checks; this safe method is just two letters.',
              },
              explanation: {
                id: 'nums.at(idx) aman untuk indeks dari input eksternal karena melempar exception dibanding UB.',
                en: 'nums.at(idx) is safe for external indices because it throws rather than causing UB.',
              },
              mistake_diagnosis: {
                id: 'Metode bounds-checked standar pada std::vector adalah .at(idx).',
                en: 'The standard bounds-checked vector accessor is .at(idx).',
              },
            },
            {
              id: 'cpp_u10_l3_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perhitungan titik tengah pencarian biner yang bebas signed integer overflow.',
                en: 'Arrange an overflow-safe binary search midpoint calculation.',
              },
              blocks: ['int mid = ', 'lo + ', '(hi - lo) / 2;'],
              correctOrder: ['int mid = ', 'lo + ', '(hi - lo) / 2;'],
              conceptHint: {
                id: 'Hindari (lo + hi) / 2 karena lo + hi bisa meluap melewati INT_MAX.',
                en: 'Avoid (lo + hi) / 2 because lo + hi can overflow INT_MAX.',
              },
              explanation: {
                id: 'lo + (hi - lo) / 2 (atau std::midpoint di C++20) tidak pernah meluap pada integer besar.',
                en: 'lo + (hi - lo) / 2 (or C++20 std::midpoint) never overflows for large indices.',
              },
              mistake_diagnosis: {
                id: 'Mulai dengan int mid = lo + (hi - lo) / 2;.',
                en: 'Assemble int mid = lo + (hi - lo) / 2;.',
              },
            },
            {
              id: 'cpp_u10_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi standar C++20 di <numeric> untuk menghitung titik tengah tanpa overflow.',
                en: 'Fill in the C++20 <numeric> function that computes an overflow-safe midpoint.',
              },
              codeBefore: 'int mid = std::',
              codeAfter: '(lo, hi);',
              options: ['midpoint', 'middle', 'avg', 'half'],
              correctAnswer: 'midpoint',
              conceptHint: {
                id: 'Namanya persis kata Inggris untuk titik tengah.',
                en: 'Its name is the exact English word for midpoint.',
              },
              explanation: {
                id: 'std::midpoint(lo, hi) aman untuk semua bilangan bulat maupun pointer tanpa risiko overflow.',
                en: 'std::midpoint(lo, hi) safely computes midpoints for integers and pointers without overflow.',
              },
              mistake_diagnosis: {
                id: 'Nama fungsi standar C++20 adalah std::midpoint.',
                en: 'The standard C++20 helper is std::midpoint.',
              },
            },
            {
              id: 'cpp_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan sumber bug C++ dengan pertahanan terbaiknya.',
                en: 'Match each C++ bug source with its best defense.',
              },
              pairs: [
                { id: 'p1', left: 'Akses indeks liar', right: { id: 'vec.at(i) atau cek batas', en: 'vec.at(i) or bounds check' } },
                { id: 'p2', left: 'Variabel tak terinisialisasi', right: { id: 'Inisialisasi brace int x{};', en: 'Brace initialization int x{};' } },
                { id: 'p3', left: 'Overflow (lo + hi) / 2', right: { id: 'std::midpoint(lo, hi)', en: 'std::midpoint(lo, hi)' } },
              ],
              conceptHint: {
                id: 'Hubungkan bounds check, brace initialization, dan midpoint.',
                en: 'Connect bounds checks, brace initialization, and midpoint.',
              },
              explanation: {
                id: 'Menutup ketiga celah UB ini menjaga aplikasi C++ tetap kokoh di semua platform.',
                en: 'Closing these three UB gaps keeps C++ programs rock-solid across platforms.',
              },
              mistake_diagnosis: {
                id: 'int x{}; otomatis menginisialisasi ke 0, sedangkan std::midpoint mencegah overflow.',
                en: 'int x{}; zero-initializes safely, while std::midpoint prevents overflow.',
              },
            },
          ],
        },
        {
          id: 'cpp_u10_l4',
          title: { id: 'Ujian Final C++', en: 'C++ Final Boss' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 10 unit C++ untuk gelar Master C++.',
            en: 'The ultimate challenge across all 10 C++ units to prove full C++ mastery.',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'cpp_u10_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi C++20 yang menyaring angka positif ke vector baru secara efisien.',
                en: 'Arrange a C++20 function that filters positive numbers into a new vector efficiently.',
              },
              blocks: ['[[nodiscard]] std::vector<int> positives(std::span<const int> xs) {', '  std::vector<int> out;\n  out.reserve(xs.size());', '  for (int x : xs) if (x > 0) out.push_back(x);', '  return out;\n}'],
              correctOrder: ['[[nodiscard]] std::vector<int> positives(std::span<const int> xs) {', '  std::vector<int> out;\n  out.reserve(xs.size());', '  for (int x : xs) if (x > 0) out.push_back(x);', '  return out;\n}'],
              conceptHint: {
                id: 'Header [[nodiscard]] -> siapkan out + reserve -> loop filter -> return out.',
                en: '[[nodiscard]] header -> create out + reserve -> filter loop -> return out.',
              },
              explanation: {
                id: 'Fungsi ini memadukan span zero-copy, reserve bebas realokasi, [[nodiscard]], dan NRVO return by value.',
                en: 'This blends zero-copy span, reallocation-free reserve, [[nodiscard]], and NRVO return by value.',
              },
              mistake_diagnosis: {
                id: 'out dan reserve harus dibuat sebelum loop for.',
                en: 'Create out and call reserve before the for loop.',
              },
            },
            {
              id: 'cpp_u10_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug yang menyalin std::unique_ptr alih-alih memindahkannya.',
                en: 'Find the line that attempts to copy a std::unique_ptr instead of moving it.',
              },
              codeLines: [
                'auto item = std::make_unique<int>(7);',
                'std::vector<std::unique_ptr<int>> bag;',
                'bag.push_back(item);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'push_back(item) mencoba memanggil copy constructor unique_ptr yang dihapus.',
                en: 'push_back(item) tries to copy item, whose copy constructor is deleted.',
              },
              explanation: {
                id: 'Tulis bag.push_back(std::move(item)); untuk memindahkan kepemilikan ke dalam vector.',
                en: 'Write bag.push_back(std::move(item)); to transfer ownership into the vector.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 lupa membungkus item dengan std::move(item).',
                en: 'Line 3 forgets to wrap item in std::move(item).',
              },
            },
            {
              id: 'cpp_u10_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara aman mempromosikan std::weak_ptr sebelum mengakses anggotanya.',
                en: 'Fill in the method to safely promote a std::weak_ptr before accessing its members.',
              },
              codeBefore: 'if (auto node = weakRef.',
              codeAfter: '()) {\n  node->render();\n}',
              options: ['lock', 'get', 'deref', 'pin'],
              correctAnswer: 'lock',
              conceptHint: {
                id: 'Metode ini mengembalikan shared_ptr valid atau kosong.',
                en: 'This method returns a valid shared_ptr or an empty one.',
              },
              explanation: {
                id: 'weakRef.lock() mencegah use-after-free sekaligus memutus siklus kepemilikan.',
                en: 'weakRef.lock() prevents use-after-free while keeping ownership cycle-free.',
              },
              mistake_diagnosis: {
                id: 'Gunakan .lock(), bukan .get() atau .pin().',
                en: 'Use .lock(), not .get() or .pin().',
              },
            },
            {
              id: 'cpp_u10_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan alat C++ modern dengan perannya dalam produksi.',
                en: 'Match each modern C++ tool with its production role.',
              },
              pairs: [
                { id: 'p1', left: 'std::unique_ptr', right: { id: 'Kepemilikan heap tunggal RAII', en: 'Exclusive RAII heap ownership' } },
                { id: 'p2', left: 'std::optional', right: { id: 'Nilai mungkin kosong tanpa sentinel', en: 'Nullable value without sentinels' } },
                { id: 'p3', left: 'std::span', right: { id: 'View kontainer berurutan zero-copy', en: 'Zero-copy contiguous sequence view' } },
                { id: 'p4', left: 'std::visit', right: { id: 'Dispatch type-safe pada variant', en: 'Type-safe dispatch on variant' } },
              ],
              conceptHint: {
                id: 'Cocokkan kepemilikan memori, nilai opsional, view array, dan dispatch variant.',
                en: 'Map memory ownership, optional values, array views, and variant dispatch.',
              },
              explanation: {
                id: 'Keempat pilar ini menandai gaya C++20 yang modern, cepat, dan aman memori.',
                en: 'These four pillars define modern, fast, memory-safe C++20.',
              },
              mistake_diagnosis: {
                id: 'std::visit untuk variant, sedangkan std::span untuk tampilan irisan array.',
                en: 'std::visit dispatches variants, whereas std::span views contiguous arrays.',
              },
            },
            {
              id: 'cpp_u10_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug yang mengembalikan referensi ke std::string lokal.',
                en: 'Find the line that returns a dangling reference to a local std::string.',
              },
              codeLines: [
                'const std::string& formatXp(int xp) {',
                '  std::string out = std::to_string(xp) + " XP";',
                '  return out;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'out adalah objek lokal yang hancur tepat ketika fungsi selesai.',
                en: 'out is a local object destroyed as soon as formatXp exits.',
              },
              explanation: {
                id: 'Ubah tipe return menjadi std::string by value agar aman dan dioptimalkan oleh NRVO.',
                en: 'Return std::string by value so it is completely safe and NRVO-optimized.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 mengembalikan referensi ke variabel stack lokal out.',
                en: 'Line 3 returns a reference to local stack variable out.',
              },
            },
            {
              id: 'cpp_u10_l4_q6',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai kembalian std::optional saat item tidak ditemukan.',
                en: 'Fill in the constant returned by a std::optional function when an item is missing.',
              },
              codeBefore: 'return std::',
              codeAfter: ';',
              options: ['nullopt', 'nullptr', 'empty_opt', 'void'],
              correctAnswer: 'nullopt',
              conceptHint: {
                id: 'Konstanta standar <optional> untuk ketiadaan nilai.',
                en: 'The standard <optional> constant representing no value.',
              },
              explanation: {
                id: 'std::nullopt mengekspresikan optional kosong dengan jelas dan aman di tipe.',
                en: 'std::nullopt expresses an empty optional clearly and type-safely.',
              },
              mistake_diagnosis: {
                id: 'Jangan gunakan nullptr untuk std::optional; selalu pakai std::nullopt.',
                en: 'Do not use nullptr for std::optional; always use std::nullopt.',
              },
            },
          ],
        },
      ],
    },
  ],
};

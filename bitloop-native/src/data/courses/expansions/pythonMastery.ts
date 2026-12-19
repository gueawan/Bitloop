import { CourseMasteryPack } from './composeCourse';

export const pythonMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Arsitektur Kode, Typing & Testing',
    en: 'Code Architecture, Typing & Testing',
  },
  subtitle: {
    id: '12 Unit lengkap: dari print & variabel hingga OOP, generator, async, profiling, arsitektur aman, dan Ujian Final.',
    en: '12 complete units: from print & variables to OOP, generators, async, profiling, safe architecture, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    py_u1_l1: [
      {
        id: 'py_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik perintah Python untuk mencetak teks "Bitloop" ke konsol.',
          en: 'Type the Python statement to print "Bitloop" to the console.',
        },
        placeholder: 'print("Bitloop")',
        acceptedAnswers: ['print("Bitloop")', "print('Bitloop')"],
        helperChips: ['print', '(', ')', '"', "'"],
        conceptHint: {
          id: 'Gunakan fungsi print() dengan teks "Bitloop" di dalam tanda kutip.',
          en: 'Call print() with the text "Bitloop" wrapped in quotes.',
        },
        explanation: {
          id: 'print("Bitloop") menampilkan string Bitloop langsung ke layar konsol.',
          en: 'print("Bitloop") outputs the string Bitloop directly to the console.',
        },
        mistake_diagnosis: {
          id: 'Pastikan huruf print kecil semua dan teks dibungkus tanda kutip di dalam kurung.',
          en: 'Ensure print is lowercase and the text is wrapped in quotes inside parentheses.',
        },
      },
      {
        id: 'py_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Apa output yang akan tercetak di konsol dari cuplikan Python ini?',
          en: 'What output will this Python snippet print to the console?',
        },
        codeSnippet: 'x = 4\ny = 3\nprint(x + y * 2)',
        options: ['10', '14', '9', '43'],
        correctAnswer: '10',
        conceptHint: {
          id: 'Perkalian (*) selalu dieksekusi lebih dulu daripada penjumlahan (+).',
          en: 'Multiplication (*) has higher precedence than addition (+).',
        },
        explanation: {
          id: 'y * 2 dihitung lebih dulu menghasilkan 6, lalu 4 + 6 menghasilkan 10.',
          en: 'y * 2 evaluates first to 6, then 4 + 6 equals 10.',
        },
        mistake_diagnosis: {
          id: 'Jangan hitung dari kiri ke kanan tanpa memperhatikan prioritas operator (* sebelum +).',
          en: 'Do not evaluate left to right without operator precedence (* runs before +).',
        },
      },
    ],
    py_u1_l2: [
      {
        id: 'py_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Tentukan apakah pernyataan tentang tipe data Python ini Benar atau Salah.',
          en: 'Decide whether this statement about Python data types is True or False.',
        },
        codeSnippet: 'ratio = 7 // 2\nprint(type(ratio))',
        statement: {
          id: 'Operator // pada 7 // 2 menghasilkan bilangan bulat (int) bernilai 3.',
          en: 'The // operator in 7 // 2 returns an integer (int) with value 3.',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'Operator // adalah floor division yang membuang sisa pecahan.',
          en: 'The // operator performs floor division and drops the fractional remainder.',
        },
        explanation: {
          id: 'Benar! 7 // 2 menghasilkan integer 3, berbeda dengan 7 / 2 yang menghasilkan float 3.5.',
          en: 'True! 7 // 2 produces the integer 3, unlike 7 / 2 which yields float 3.5.',
        },
        mistake_diagnosis: {
          id: 'Ingat bahwa 7 / 2 menghasilkan float 3.5, sedangkan 7 // 2 menghasilkan int 3.',
          en: 'Remember 7 / 2 produces float 3.5 while 7 // 2 produces int 3.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'py_u11',
      title: {
        id: 'Asyncio, Generator & Optimasi Performa',
        en: 'Asyncio, Generators & Performance',
      },
      description: {
        id: 'Bangun pipeline hemat memori dengan yield, jalankan tugas konkuren lewat asyncio, dan profil bottleneck kode.',
        en: 'Build memory-lean pipelines with yield, run concurrent tasks with asyncio, and profile bottlenecks.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 11: Generator & Asyncio',
          en: 'Python Unit 11 Cheat Sheet: Generators & Asyncio',
        },
        rules: [
          {
            title: { id: 'Generator dengan yield', en: 'Generators with yield' },
            description: {
              id: 'yield menghasilkan satu elemen per permintaan tanpa memuat seluruh daftar ke RAM.',
              en: 'yield produces one value on demand without holding the entire list in memory.',
            },
            syntax: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1',
          },
          {
            title: { id: 'Korutin async / await', en: 'async / await Coroutines' },
            description: {
              id: 'Gunakan async def untuk korutin dan await asyncio.gather() untuk menjalankan banyak tugas paralel.',
              en: 'Declare coroutines with async def and run concurrent tasks with await asyncio.gather().',
            },
            syntax: 'import asyncio\nasync def fetch():\n    await asyncio.sleep(0.1)\n    return "ok"',
          },
          {
            title: { id: 'Memoisasi lru_cache', en: 'lru_cache Memoization' },
            description: {
              id: 'Dekorator @lru_cache menyimpan hasil panggilan fungsi murni untuk menghindari hitung ulang.',
              en: 'The @lru_cache decorator caches pure function calls to avoid recomputation.',
            },
            syntax: 'from functools import lru_cache\n@lru_cache(maxsize=128)\ndef fib(n): ...',
          },
        ],
        exampleTitle: { id: 'Pipeline Generator & Cache', en: 'Generator & Cache Pipeline' },
        exampleCode:
          'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef square(n: int) -> int:\n    return n * n\n\ngen = (square(x) for x in range(4))\nprint(list(gen))',
      },
      lessons: [
        {
          id: 'py_u11_l1',
          title: { id: 'Generator & Lazy Evaluation', en: 'Generators & Lazy Evaluation' },
          subtitle: {
            id: 'Menghemat memori dengan fungsi yield dan ekspresi generator.',
            en: 'Save memory using yield functions and generator expressions.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'py_u11_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik kata kunci yang mengubah fungsi biasa menjadi generator yang mengirim nilai n.',
                en: 'Type the statement inside a generator function that emits value n.',
              },
              codePrefix: 'def stream(n):',
              placeholder: 'yield n',
              acceptedAnswers: ['yield n'],
              helperChips: ['yield', 'return', 'next', '(', ')'],
              conceptHint: {
                id: 'Gunakan kata kunci 5 huruf yang menjeda fungsi dan mengirim satu nilai.',
                en: 'Use the 5-letter keyword that pauses the function and produces one value.',
              },
              explanation: {
                id: 'yield n mengirim nilai n dan menyimpan state lokal hingga pemanggilan next() berikutnya.',
                en: 'yield n emits n and preserves local state until the next call to next().',
              },
            },
            {
              id: 'py_u11_l1_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa output dari pemanggilan next() pada ekspresi generator berikut?',
                en: 'What does calling next() twice on this generator expression print?',
              },
              codeSnippet: 'g = (x * 10 for x in range(1, 4))\nnext(g)\nprint(next(g))',
              options: ['20', '10', '30', '[10, 20, 30]'],
              correctAnswer: '20',
              conceptHint: {
                id: 'Pemanggilan next(g) pertama mengonsumsi 10; pemanggilan kedua mengambil elemen berikutnya.',
                en: 'The first next(g) consumes 10; the second call pulls the next value.',
              },
              explanation: {
                id: 'range(1, 4) menghasilkan 1, 2, 3. next(g) pertama mengambil 10, dan print(next(g)) mencetak 20.',
                en: 'range(1, 4) yields 1, 2, 3. First next(g) returns 10, and print(next(g)) prints 20.',
              },
            },
            {
              id: 'py_u11_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai objek generator di Python.',
                en: 'Evaluate this statement about Python generator objects.',
              },
              statement: {
                id: 'Sebuah objek generator hanya bisa diiterasi satu kali hingga habis sebelum perlu dibuat ulang.',
                en: 'A generator instance can only be iterated once until exhausted before it must be recreated.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Generator tidak menyimpan riwayat elemen yang sudah dilewati.',
                en: 'Generators do not buffer previously yielded elements for replay.',
              },
              explanation: {
                id: 'Benar! Setelah StopIteration tercapai, generator habis dan iterasi ulang akan menghasilkan kosong.',
                en: 'True! Once StopIteration is reached, a generator is exhausted and yields nothing more.',
              },
            },
            {
              id: 'py_u11_l1_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA keuntungan menggunakan generator dibanding membuat list penuh di memori.',
                en: 'Select ALL benefits of using a generator over building a full list in memory.',
              },
              options: [
                { id: 'a', label: { id: 'Konsumsi RAM tetap konstan O(1)', en: 'Constant O(1) memory footprint' } },
                { id: 'b', label: { id: 'Mendukung urutan data tak terbatas', en: 'Supports infinite data streams' } },
                { id: 'c', label: { id: 'Bisa diakses langsung lewat indeks gen[5]', en: 'Supports random indexing via gen[5]' } },
                { id: 'd', label: { id: 'Menghitung item secara malas (lazy) saat diminta', en: 'Computes items lazily on demand' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Generator bukan sequence berindeks, jadi gen[5] akan memicu TypeError.',
                en: 'Generators are not subscriptable sequences, so gen[5] raises TypeError.',
              },
              explanation: {
                id: 'Generator hemat memori, mendukung aliran tak terbatas, dan lazy, tetapi tidak mendukung indeks acak.',
                en: 'Generators are memory-efficient, support infinite streams, and evaluate lazily, without random indexing.',
              },
            },
            {
              id: 'py_u11_l1_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru saat mengambil item berikutnya dari generator.',
                en: 'Tap the line that improperly advances a generator iterator.',
              },
              codeLines: [
                'def pairs():',
                '    yield "A"',
                '    yield "B"',
                'it = pairs()',
                'print(it.next())',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Di Python 3, gunakan fungsi bawaan next(it), bukan metode .next().',
                en: 'In Python 3, call the built-in next(it) instead of .next().',
              },
              explanation: {
                id: 'Baris 5 memakai it.next() dari Python 2. Di Python 3 yang benar adalah next(it).',
                en: 'Line 5 calls Python 2 style it.next(). Python 3 requires built-in next(it).',
              },
            },
          ],
        },
        {
          id: 'py_u11_l2',
          title: { id: 'Asyncio & Korutin Modern', en: 'Asyncio & Modern Coroutines' },
          subtitle: {
            id: 'Menjalankan tugas I/O konkuren memakai async, await, dan asyncio.gather.',
            en: 'Run concurrent I/O tasks with async, await, and asyncio.gather.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'py_u11_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header fungsi asinkron bernama load_user yang menerima id.',
                en: 'Arrange an asynchronous function header named load_user accepting id.',
              },
              blocks: ['load_user(id):', 'async', 'def'],
              correctOrder: ['async', 'def', 'load_user(id):'],
              conceptHint: {
                id: 'Kata kunci async selalu mendahului def.',
                en: 'The async keyword always precedes def.',
              },
              explanation: {
                id: 'async def mendefinisikan fungsi korutin yang bisa menggunakan await di dalamnya.',
                en: 'async def declares a coroutine function capable of awaiting awaitables.',
              },
            },
            {
              id: 'py_u11_l2_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik ekspresi untuk menunggu hasil korutin fetch_data() di dalam fungsi async.',
                en: 'Type the expression to await the fetch_data() coroutine inside an async function.',
              },
              codePrefix: 'data = ',
              placeholder: 'await fetch_data()',
              acceptedAnswers: ['await fetch_data()'],
              helperChips: ['await', 'async', '(', ')', '.'],
              conceptHint: {
                id: 'Awali pemanggilan korutin dengan kata kunci await.',
                en: 'Prefix the coroutine call with the await keyword.',
              },
              explanation: {
                id: 'await menyerahkan kontrol ke event loop sampai fetch_data() selesai dan mengembalikan nilainya.',
                en: 'await yields control to the event loop until fetch_data() completes and returns its value.',
              },
            },
            {
              id: 'py_u11_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi asyncio untuk menjalankan dua korutin secara bersamaan.',
                en: 'Fill in the asyncio helper to execute two coroutines concurrently.',
              },
              codeBefore: 'a, b = await asyncio.',
              codeAfter: '(task_a(), task_b())',
              options: ['gather', 'merge', 'join', 'parallel'],
              correctAnswer: 'gather',
              conceptHint: {
                id: 'Fungsi ini mengumpulkan banyak awaitable dan mengembalikan list hasilnya sesuai urutan.',
                en: 'This function gathers multiple awaitables and returns results in order.',
              },
              explanation: {
                id: 'asyncio.gather() menjadwalkan semua korutin secara konkuren di event loop.',
                en: 'asyncio.gather() schedules all given coroutines concurrently on the event loop.',
              },
            },
            {
              id: 'py_u11_l2_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai time.sleep() di dalam korutin asyncio.',
                en: 'Evaluate this statement about calling time.sleep() inside an asyncio coroutine.',
              },
              statement: {
                id: 'Memanggil time.sleep(2) di dalam fungsi async akan memblokir seluruh event loop.',
                en: 'Calling time.sleep(2) inside an async function blocks the entire event loop.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'time.sleep bersifat sinkron; gunakan await asyncio.sleep(2) untuk jeda non-blocking.',
                en: 'time.sleep is synchronous; use await asyncio.sleep(2) for non-blocking delays.',
              },
              explanation: {
                id: 'Benar! time.sleep menghentikan thread utama sehingga tugas async lain tidak bisa berjalan.',
                en: 'True! time.sleep halts the main thread so no other coroutines can make progress.',
              },
            },
            {
              id: 'py_u11_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas asyncio dengan perannya.',
                en: 'Match each asyncio utility to its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'asyncio.run()', right: { id: 'Menjalankan titik masuk korutin utama', en: 'Runs the top-level coroutine entry point' } },
                { id: 'p2', left: 'asyncio.create_task()', right: { id: 'Menjadwalkan korutin di latar belakang', en: 'Schedules a coroutine as a background task' } },
                { id: 'p3', left: 'asyncio.sleep()', right: { id: 'Menunda eksekusi tanpa memblokir loop', en: 'Delays without blocking the event loop' } },
                { id: 'p4', left: 'asyncio.wait_for()', right: { id: 'Menambahkan batas waktu (timeout)', en: 'Applies a timeout to an awaitable' } },
              ],
              conceptHint: {
                id: 'asyncio.run() memulai loop, create_task() membuat Task, dan wait_for() memberi batas waktu.',
                en: 'asyncio.run() starts the loop, create_task() creates a Task, and wait_for() enforces timeouts.',
              },
              explanation: {
                id: 'Keempat primitif ini membentuk fondasi orkestrasi tugas konkuren modern di Python.',
                en: 'These four primitives form the core of modern Python concurrent task orchestration.',
              },
            },
          ],
        },
        {
          id: 'py_u11_l3',
          title: { id: 'Caching, Slots & Profiling', en: 'Caching, Slots & Profiling' },
          subtitle: {
            id: 'Mempercepat fungsi berulang dengan lru_cache dan menekan jejak RAM kelas.',
            en: 'Speed up repeated calls with lru_cache and cut class memory with __slots__.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'py_u11_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi dekorator dari modul functools untuk caching otomatis hasil fungsi.',
                en: 'Fill in the functools decorator that caches function return values automatically.',
              },
              codeBefore: 'from functools import ',
              codeAfter: '\n@lru_cache(maxsize=64)\ndef compute(x): return x ** 2',
              options: ['lru_cache', 'memo', 'cached', 'store'],
              correctAnswer: 'lru_cache',
              conceptHint: {
                id: 'Namanya singkatan dari Least Recently Used cache.',
                en: 'Its name stands for Least Recently Used cache.',
              },
              explanation: {
                id: 'functools.lru_cache menyimpan hasil berdasarkan argumen hashable agar tidak dihitung ulang.',
                en: 'functools.lru_cache memoizes calls keyed by hashable arguments.',
              },
            },
            {
              id: 'py_u11_l3_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil eksekusi pencarian keanggotaan pada set berikut?',
                en: 'What does this set membership lookup print?',
              },
              codeSnippet: 'tags = {"py", "sql", "py"}\nprint(len(tags), "sql" in tags)',
              options: ['2 True', '3 True', '2 False', '3 False'],
              correctAnswer: '2 True',
              conceptHint: {
                id: 'Set menghapus duplikat otomatis dan mendukung pengecekan keanggotaan O(1).',
                en: 'Sets deduplicate elements automatically and support O(1) membership tests.',
              },
              explanation: {
                id: 'Duplikat "py" dihapus sehingga len(tags) adalah 2, dan "sql" ada di dalam set (True).',
                en: 'Duplicate "py" is removed leaving len(tags) == 2, and "sql" is present (True).',
              },
            },
            {
              id: 'py_u11_l3_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi atribut kelas untuk membatasi field hanya x dan y demi hemat memori.',
                en: 'Type the class attribute declaration that restricts fields to x and y to save memory.',
              },
              codePrefix: 'class Vector:',
              placeholder: '__slots__ = ("x", "y")',
              acceptedAnswers: ['__slots__ = ("x", "y")', "__slots__ = ('x', 'y')", '__slots__ = ["x", "y"]', "__slots__ = ['x', 'y']"],
              helperChips: ['__slots__', '=', '(', ')', '"', ','],
              conceptHint: {
                id: 'Gunakan atribut dunder __slots__ berisi tuple nama field.',
                en: 'Use the __slots__ dunder attribute with a tuple of field names.',
              },
              explanation: {
                id: '__slots__ menghilangkan pembuatan __dict__ per instance sehingga konsumsi RAM turun drastis.',
                en: '__slots__ avoids allocating a per-instance __dict__, cutting RAM overhead substantially.',
              },
            },
            {
              id: 'py_u11_l3_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik yang efektif mempercepat kode Python murni.',
                en: 'Select ALL practices that effectively speed up pure Python code.',
              },
              options: [
                { id: 'a', label: { id: 'Menggunakan set untuk cek keanggotaan berulang', en: 'Using a set for repeated membership lookups' } },
                { id: 'b', label: { id: 'Menggabungkan banyak string dengan "".join()', en: 'Joining many strings using "".join()' } },
                { id: 'c', label: { id: 'Menambah komentar panjang di setiap baris', en: 'Adding verbose comments on every line' } },
                { id: 'd', label: { id: 'Memakai @lru_cache pada fungsi rekursif murni', en: 'Applying @lru_cache to pure recursive functions' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Komentar diabaikan parser dan tidak memengaruhi kecepatan eksekusi runtime.',
                en: 'Comments are stripped during compilation and have no effect on runtime speed.',
              },
              explanation: {
                id: 'Lookup O(1) dengan set, "".join() linear, dan lru_cache secara nyata menekan waktu eksekusi.',
                en: 'O(1) set lookups, linear "".join(), and lru_cache deliver measurable speedups.',
              },
            },
            {
              id: 'py_u11_l3_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang boros memori dan lambat saat menggabungkan 10.000 potongan teks.',
                en: 'Tap the line that performs quadratic string reallocation in this loop.',
              },
              codeLines: [
                'parts = ["a"] * 10000',
                'result = ""',
                'for ch in parts:',
                '    result += ch',
                'print(len(result))',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'String bersifat immutable sehingga += di dalam loop membuat salinan baru berulang kali.',
                en: 'Strings are immutable, so += inside a loop allocates repeated copies.',
              },
              explanation: {
                id: 'Baris 4 (result += ch) berisiko O(n^2). Gunakan "".join(parts) untuk performa linear.',
                en: 'Line 4 (result += ch) risks O(n^2) copying. Use "".join(parts) for linear performance.',
              },
            },
          ],
        },
        {
          id: 'py_u11_l4',
          title: { id: 'Ujian Unit 11: Performa & Async', en: 'Unit 11 Checkpoint: Performance & Async' },
          subtitle: {
            id: 'Uji keahlian generator, asyncio, dan optimasi Python untuk membuka Unit 12.',
            en: 'Pass the generator, asyncio, and performance checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa output dari kombinasi sum() dengan ekspresi generator ini?',
                en: 'What does combining sum() with this generator expression output?',
              },
              codeSnippet: 'total = sum(n for n in range(1, 6) if n % 2 == 1)\nprint(total)',
              options: ['9', '15', '6', '12'],
              correctAnswer: '9',
              conceptHint: {
                id: 'Angka ganjil di range(1, 6) adalah 1, 3, dan 5.',
                en: 'The odd numbers in range(1, 6) are 1, 3, and 5.',
              },
              explanation: {
                id: '1 + 3 + 5 = 9, dihitung langsung dari generator tanpa membuat list sementara.',
                en: '1 + 3 + 5 = 9, summed directly from the generator without creating a temporary list.',
              },
            },
            {
              id: 'py_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik panggilan untuk menjalankan korutin main() menggunakan asyncio.',
                en: 'Type the call to execute the main() coroutine via asyncio.',
              },
              placeholder: 'asyncio.run(main())',
              acceptedAnswers: ['asyncio.run(main())'],
              helperChips: ['asyncio', '.', 'run', '(', ')', 'main'],
              conceptHint: {
                id: 'Gunakan fungsi titik masuk standar asyncio.run(...).',
                en: 'Use the standard entry helper asyncio.run(...).',
              },
              explanation: {
                id: 'asyncio.run(main()) membuat event loop baru, menjalankan main(), dan menutupnya dengan bersih.',
                en: 'asyncio.run(main()) creates a fresh event loop, runs main(), and closes it cleanly.',
              },
            },
            {
              id: 'py_u11_l4_q3',
              type: 'true_false',
              prompt: {
                id: 'Tentukan benar atau salah pernyataan tentang argumen fungsi yang memakai @lru_cache.',
                en: 'Decide if this statement about @lru_cache function arguments is True or False.',
              },
              statement: {
                id: 'Argumen yang dikirim ke fungsi berdekorator @lru_cache harus bersifat hashable (misalnya int, str, tuple).',
                en: 'Arguments passed to an @lru_cache decorated function must be hashable (such as int, str, or tuple).',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Cache internal memakai dictionary yang membutuhkan kunci hashable.',
                en: 'The internal cache relies on a dictionary requiring hashable keys.',
              },
              explanation: {
                id: 'Benar! Mengirim list yang tidak hashable ke fungsi @lru_cache akan memicu TypeError.',
                en: 'True! Passing an unhashable list to an @lru_cache function raises TypeError.',
              },
            },
            {
              id: 'py_u11_l4_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA pernyataan yang tepat tentang async/await di Python.',
                en: 'Select ALL accurate statements about async/await in Python.',
              },
              options: [
                { id: 'a', label: { id: 'await hanya boleh ditulis di dalam async def', en: 'await is only valid inside async def' } },
                { id: 'b', label: { id: 'Cocok untuk beban kerja I/O seperti file atau jaringan', en: 'Well suited for I/O-bound workloads' } },
                { id: 'c', label: { id: 'Memanggil korutin tanpa await langsung mengeksekusi isinya', en: 'Calling a coroutine without await executes its body immediately' } },
                { id: 'd', label: { id: 'asyncio.gather dapat menjalankan banyak korutin paralel', en: 'asyncio.gather runs multiple coroutines concurrently' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Memanggil fungsi async tanpa await hanya mengembalikan objek coroutine tanpa menjalankannya.',
                en: 'Calling an async function without await only returns a coroutine object without running it.',
              },
              explanation: {
                id: 'await membutuhkan async def, ideal untuk I/O, dan gather menjalankan banyak korutin secara konkuren.',
                en: 'await requires async def, shines on I/O workloads, and gather runs coroutines concurrently.',
              },
            },
            {
              id: 'py_u11_l4_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk menyatukan list kata words dengan pemisah spasi secara efisien.',
                en: 'Arrange the code to join a list of words with spaces efficiently.',
              },
              blocks: ['words)', '.join(', '" "'],
              correctOrder: ['" "', '.join(', 'words)'],
              conceptHint: {
                id: 'String pemisah berada di depan metode .join().',
                en: 'The separator string comes before the .join() method.',
              },
              explanation: {
                id: '" ".join(words) mengalokasikan memori satu kali sehingga jauh lebih cepat daripada += dalam loop.',
                en: '" ".join(words) allocates once and is far faster than repeated += concatenation.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u12',
      title: {
        id: 'Desain Paket, Keamanan & Ujian Final Python',
        en: 'Package Design, Security & Python Final Boss',
      },
      description: {
        id: 'Kuasai desain paket bersih, validasi input aman, konteks resource, dan taklukkan Ujian Final Mastery Python.',
        en: 'Master clean package design, safe input validation, resource contexts, and conquer the Python Mastery Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 12: Arsitektur & Mastery',
          en: 'Python Unit 12 Cheat Sheet: Architecture & Mastery',
        },
        rules: [
          {
            title: { id: 'Context Manager (with)', en: 'Context Managers (with)' },
            description: {
              id: 'Gunakan blok with atau @contextmanager agar file dan koneksi selalu ditutup otomatis.',
              en: 'Use with blocks or @contextmanager so files and resources always close cleanly.',
            },
            syntax: 'with open("notes.txt", encoding="utf-8") as f:\n    text = f.read()',
          },
          {
            title: { id: 'Hindari eval() pada Input Pengguna', en: 'Avoid eval() on User Input' },
            description: {
              id: 'Gunakan json.loads() atau ast.literal_eval() alih-alih eval() agar aman dari eksekusi kode liar.',
              en: 'Use json.loads() or ast.literal_eval() instead of eval() to prevent arbitrary code execution.',
            },
            syntax: 'import ast\nsafe_val = ast.literal_eval("[1, 2, 3]")',
          },
          {
            title: { id: 'Titik Masuk __main__', en: '__main__ Entry Guard' },
            description: {
              id: 'Lindungi skrip eksekusi dengan if __name__ == "__main__": agar aman saat diimpor sebagai modul.',
              en: 'Guard script execution with if __name__ == "__main__": so imports stay side-effect free.',
            },
            syntax: 'if __name__ == "__main__":\n    main()',
          },
        ],
        exampleTitle: { id: 'Skrip Python Produksi Aman', en: 'Production-Safe Python Script' },
        exampleCode:
          'import json\nfrom pathlib import Path\n\ndef load_config(path: Path) -> dict:\n    with path.open(encoding="utf-8") as handle:\n        return json.load(handle)\n\nif __name__ == "__main__":\n    print("Ready")',
      },
      lessons: [
        {
          id: 'py_u12_l1',
          title: { id: 'Context Manager & pathlib', en: 'Context Managers & pathlib' },
          subtitle: {
            id: 'Mengelola file lintas sistem operasi dengan pathlib dan protokol __enter__/__exit__.',
            en: 'Manage cross-platform paths with pathlib and __enter__/__exit__ protocols.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'py_u12_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik guard standar agar main() hanya berjalan saat file dieksekusi langsung.',
                en: 'Type the standard Python guard so main() runs only when executed directly.',
              },
              placeholder: 'if __name__ == "__main__":',
              acceptedAnswers: ['if __name__ == "__main__":', "if __name__ == '__main__':"],
              helperChips: ['if', '__name__', '==', '"__main__"', ':'],
              conceptHint: {
                id: 'Bandingkan variabel khusus __name__ dengan string "__main__".',
                en: 'Compare the special __name__ variable against "__main__".',
              },
              explanation: {
                id: 'if __name__ == "__main__": mencegah kode eksekusi berjalan otomatis saat file diimpor modul lain.',
                en: 'if __name__ == "__main__": prevents top-level code from running when imported as a module.',
              },
            },
            {
              id: 'py_u12_l1_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa output dari operator penggabungan jalur pathlib.Path berikut?',
                en: 'What does this pathlib.Path join expression print?',
              },
              codeSnippet: 'from pathlib import Path\np = Path("data") / "scores.json"\nprint(p.suffix)',
              options: ['.json', 'json', 'scores', 'data'],
              correctAnswer: '.json',
              conceptHint: {
                id: 'Properti .suffix mengembalikan ekstensi file lengkap dengan tanda titik.',
                en: 'The .suffix property returns the file extension including the leading dot.',
              },
              explanation: {
                id: 'Path("data") / "scores.json" menggabungkan jalur secara aman, dan .suffix bernilai ".json".',
                en: 'Path("data") / "scores.json" joins path parts safely, and .suffix evaluates to ".json".',
              },
            },
            {
              id: 'py_u12_l1_q3',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode Context Manager dan pathlib dengan perannya.',
                en: 'Match each Context Manager or pathlib member to its role.',
              },
              pairs: [
                { id: 'p1', left: '__enter__', right: { id: 'Menyiapkan resource saat masuk blok with', en: 'Acquires resource entering a with block' } },
                { id: 'p2', left: '__exit__', right: { id: 'Membersihkan resource saat keluar blok with', en: 'Cleans up resource leaving a with block' } },
                { id: 'p3', left: 'Path.stem', right: { id: 'Nama file tanpa ekstensi', en: 'Filename without its extension' } },
                { id: 'p4', left: 'Path.exists()', right: { id: 'Mengecek keberadaan berkas', en: 'Checks whether the path exists' } },
              ],
              conceptHint: {
                id: 'Protokol with selalu berpasangan antara __enter__ dan __exit__.',
                en: 'The with protocol pairs __enter__ setup with __exit__ teardown.',
              },
              explanation: {
                id: '__enter__ dan __exit__ menjamin pembersihan resource meski terjadi exception.',
                en: '__enter__ and __exit__ guarantee deterministic cleanup even when exceptions happen.',
              },
            },
            {
              id: 'py_u12_l1_q4',
              type: 'true_false',
              prompt: {
                id: 'Tentukan kebenaran pernyataan mengenai blok with di Python.',
                en: 'Determine whether this statement about Python with blocks is True or False.',
              },
              statement: {
                id: 'Blok with tetap menutup file secara otomatis meskipun terjadi exception di tengah blok.',
                en: 'A with block still closes the opened file automatically even if an exception occurs inside.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Itulah alasan utama memakai with dibandingkan open() lalu close() manual.',
                en: 'That is the primary advantage of with over manual open() and close().',
              },
              explanation: {
                id: 'Benar! Python selalu memanggil __exit__ saat keluar dari blok with dalam kondisi apa pun.',
                en: 'True! Python always invokes __exit__ when leaving a with block under any exit path.',
              },
            },
            {
              id: 'py_u12_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi dekorator contextlib untuk membuat context manager dari fungsi generator.',
                en: 'Fill in the contextlib decorator to build a context manager from a generator.',
              },
              codeBefore: 'from contextlib import ',
              codeAfter: '\n@contextmanager\ndef timer():\n    yield',
              options: ['contextmanager', 'withmanager', 'manager', 'resource'],
              correctAnswer: 'contextmanager',
              conceptHint: {
                id: 'Nama dekoratornya gabungan kata context dan manager tanpa garis bawah.',
                en: 'The decorator name joins context and manager with no underscore.',
              },
              explanation: {
                id: '@contextmanager mengubah kode sebelum yield menjadi __enter__ dan sesudah yield menjadi __exit__.',
                en: '@contextmanager turns code before yield into __enter__ and after yield into __exit__.',
              },
            },
          ],
        },
        {
          id: 'py_u12_l2',
          title: { id: 'Keamanan & Validasi Data', en: 'Security & Data Validation' },
          subtitle: {
            id: 'Menghindari eval berbahaya, secrets token, dan parsing input tepercaya.',
            en: 'Avoid unsafe eval, generate secrets tokens, and parse untrusted input safely.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'py_u12_l2_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuka celah keamanan eksekusi kode berbahaya.',
                en: 'Tap the line that introduces an arbitrary code execution vulnerability.',
              },
              codeLines: [
                'raw = input("Data: ")',
                'cleaned = raw.strip()',
                'parsed = eval(cleaned)',
                'print(parsed)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Fungsi eval() mengeksekusi ekspresi Python apa pun dari string input.',
                en: 'eval() executes arbitrary Python code contained in the input string.',
              },
              explanation: {
                id: 'Baris 3 memakai eval(cleaned). Ganti dengan json.loads() atau ast.literal_eval().',
                en: 'Line 3 calls eval(cleaned). Replace it with json.loads() or ast.literal_eval().',
              },
            },
            {
              id: 'py_u12_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih modul standar Python yang aman secara kriptografi untuk membuat token sesi.',
                en: 'Choose the cryptographically secure Python standard module for session tokens.',
              },
              codeBefore: 'import ',
              codeAfter: '\ntoken = secrets.token_hex(16)',
              options: ['secrets', 'random', 'math', 'crypto'],
              correctAnswer: 'secrets',
              conceptHint: {
                id: 'Modul random biasa dapat diprediksi sehingga tidak cocok untuk token keamanan.',
                en: 'The standard random module is predictable and unsuitable for security tokens.',
              },
              explanation: {
                id: 'Modul secrets menggunakan generator acak aman dari sistem operasi untuk token dan kunci.',
                en: 'The secrets module uses the OS cryptographic RNG for safe tokens and keys.',
              },
            },
            {
              id: 'py_u12_l2_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik keamanan yang direkomendasikan pada aplikasi Python.',
                en: 'Select ALL recommended security practices in Python applications.',
              },
              options: [
                { id: 'a', label: { id: 'Menggunakan secrets.compare_digest untuk token', en: 'Using secrets.compare_digest for tokens' } },
                { id: 'b', label: { id: 'Memakai query berparameter (placeholder) untuk SQL', en: 'Using parameterized queries for SQL' } },
                { id: 'c', label: { id: 'Menyimpan password polos di dalam kode sumber', en: 'Hardcoding plaintext passwords in source code' } },
                { id: 'd', label: { id: 'Memakai json.loads() alih-alih pickle untuk data asing', en: 'Using json.loads() instead of pickle on untrusted data' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Menyimpan rahasia di kode sumber adalah kesalahan keamanan fatal.',
                en: 'Hardcoding secrets in source files is a critical security flaw.',
              },
              explanation: {
                id: 'compare_digest mencegah timing attack, parameterized SQL mencegah injeksi, dan JSON aman dari exploit pickle.',
                en: 'compare_digest prevents timing attacks, parameterized SQL blocks injection, and JSON avoids pickle exploits.',
              },
            },
            {
              id: 'py_u12_l2_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai modul pickle pada data dari sumber tidak dikenal.',
                en: 'Evaluate this statement about using pickle on untrusted data.',
              },
              statement: {
                id: 'Memanggil pickle.loads() pada data dari pengguna tidak tepercaya aman dilakukan.',
                en: 'Calling pickle.loads() on data received from untrusted users is safe.',
              },
              correctBoolean: false,
              conceptHint: {
                id: 'Dokumentasi resmi Python memperingatkan bahwa pickle dapat mengeksekusi kode arbitrer saat unpickling.',
                en: 'Official Python docs warn that unpickling untrusted payloads can execute arbitrary code.',
              },
              explanation: {
                id: 'Salah! Jangan pernah melakukan unpickle pada data yang tidak tepercaya; gunakan JSON.',
                en: 'False! Never unpickle untrusted payloads; prefer JSON or validated schemas.',
              },
            },
            {
              id: 'py_u12_l2_q5',
              type: 'type_code',
              prompt: {
                id: 'Ketik pemanggilan aman untuk mem-parsing string JSON payload menjadi dictionary Python.',
                en: 'Type the safe call to parse a JSON string variable payload into a Python dict.',
              },
              codePrefix: 'import json\ndata = ',
              placeholder: 'json.loads(payload)',
              acceptedAnswers: ['json.loads(payload)'],
              helperChips: ['json', '.', 'loads', '(', ')', 'payload'],
              conceptHint: {
                id: 'Fungsi dengan akhiran s berarti "load string".',
                en: 'The function ending in s stands for "load string".',
              },
              explanation: {
                id: 'json.loads(payload) mengubah teks JSON menjadi struktur Python murni tanpa mengeksekusi kode.',
                en: 'json.loads(payload) parses JSON text into pure Python data without executing code.',
              },
            },
          ],
        },
        {
          id: 'py_u12_l3',
          title: { id: 'Desain Modul & Clean Architecture', en: 'Module Design & Clean Architecture' },
          subtitle: {
            id: 'Memisahkan fungsi murni, kontrak Protocol, dan penanganan error berlapis.',
            en: 'Separate pure functions, Protocol contracts, and layered error handling.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'py_u12_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi daftar ekspor publik __all__ yang hanya mempublikasikan fungsi parse.',
                en: 'Arrange the __all__ export list that exposes only the parse function.',
              },
              blocks: ['["parse"]', '__all__', '='],
              correctOrder: ['__all__', '=', '["parse"]'],
              conceptHint: {
                id: 'Gunakan variabel dunder __all__ di tingkat modul.',
                en: 'Assign a list of public names to the module-level __all__ variable.',
              },
              explanation: {
                id: '__all__ menentukan simbol publik resmi saat modul didokumentasikan atau diimpor dengan wildcard.',
                en: '__all__ defines the explicit public API surface exported by a Python module.',
              },
            },
            {
              id: 'py_u12_l3_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa output dari fungsi murni yang mengembalikan list baru ini?',
                en: 'What does this pure function returning a new list print?',
              },
              codeSnippet: 'def add_tag(tags, tag):\n    return [*tags, tag]\n\nbase = ["py"]\nnext_tags = add_tag(base, "async")\nprint(len(base), len(next_tags))',
              options: ['1 2', '2 2', '1 1', '2 1'],
              correctAnswer: '1 2',
              conceptHint: {
                id: 'Unpacking [*tags, tag] membuat list baru tanpa memutasi list base.',
                en: 'Unpacking [*tags, tag] constructs a fresh list without mutating base.',
              },
              explanation: {
                id: 'base tetap memiliki 1 elemen sementara next_tags memiliki 2 elemen karena tidak ada mutasi langsung.',
                en: 'base retains 1 item while next_tags has 2 because no in-place mutation occurred.',
              },
            },
            {
              id: 'py_u12_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kelas dasar typing untuk membuat kontrak duck-typing struktural.',
                en: 'Fill in the typing base class used to define structural duck-typing contracts.',
              },
              codeBefore: 'from typing import ',
              codeAfter: '\nclass Storage(Protocol):\n    def save(self, key: str) -> None: ...',
              options: ['Protocol', 'Interface', 'Trait', 'Contract'],
              correctAnswer: 'Protocol',
              conceptHint: {
                id: 'PEP 544 memperkenalkan kelas bernama Protocol di modul typing.',
                en: 'PEP 544 introduced Protocol inside the typing module.',
              },
              explanation: {
                id: 'typing.Protocol memungkinkan static type checker memverifikasi metode tanpa pewarisan eksplisit.',
                en: 'typing.Protocol enables structural subtyping without requiring explicit inheritance.',
              },
            },
            {
              id: 'py_u12_l3_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan tentang fungsi murni (pure functions) dalam unit testing.',
                en: 'Evaluate this statement about pure functions in unit testing.',
              },
              statement: {
                id: 'Fungsi murni selalu mengembalikan output yang sama untuk input yang sama tanpa efek samping tersembunyi.',
                en: 'A pure function always returns the same output for the same inputs with no hidden side effects.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Sifat deterministik ini membuat fungsi murni sangat mudah diuji secara otomatis.',
                en: 'This deterministic property makes pure functions straightforward to unit test.',
              },
              explanation: {
                id: 'Benar! Memisahkan logika murni dari I/O membuat codebase lebih stabil dan mudah dirawat.',
                en: 'True! Separating pure logic from I/O keeps codebases reliable and easy to test.',
              },
            },
            {
              id: 'py_u12_l3_q5',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah assert untuk memverifikasi bahwa calc(2, 3) sama dengan 5.',
                en: 'Type the assert statement verifying that calc(2, 3) equals 5.',
              },
              placeholder: 'assert calc(2, 3) == 5',
              acceptedAnswers: ['assert calc(2, 3) == 5'],
              helperChips: ['assert', 'calc', '(', ')', '==', ','],
              conceptHint: {
                id: 'Tulis kata kunci assert diikuti ekspresi perbandingan == 5.',
                en: 'Write assert followed by the equality check == 5.',
              },
              explanation: {
                id: 'assert calc(2, 3) == 5 memicu AssertionError otomatis jika hasil fungsi menyimpang dari 5.',
                en: 'assert calc(2, 3) == 5 raises AssertionError immediately if the result deviates from 5.',
              },
            },
          ],
        },
        {
          id: 'py_u12_l4',
          title: { id: 'Ujian Final Mastery: Python', en: 'Final Mastery Boss: Python' },
          subtitle: {
            id: 'Tantangan puncak mencakup sintaks, generator, asyncio, keamanan, dan arsitektur Python.',
            en: 'Ultimate challenge spanning syntax, generators, asyncio, security, and Python architecture.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'py_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil cetakan dari dictionary comprehension berikut?',
                en: 'What does this dictionary comprehension output?',
              },
              codeSnippet: 'nums = [1, 2, 3]\nsquares = {n: n * n for n in nums if n > 1}\nprint(squares[3])',
              options: ['9', '4', '6', 'KeyError'],
              correctAnswer: '9',
              conceptHint: {
                id: 'Hanya elemen 2 dan 3 yang lolos filter n > 1.',
                en: 'Only elements 2 and 3 pass the n > 1 filter.',
              },
              explanation: {
                id: 'squares berisi {2: 4, 3: 9}, sehingga squares[3] mencetak 9.',
                en: 'squares becomes {2: 4, 3: 9}, so squares[3] prints 9.',
              },
            },
            {
              id: 'py_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik dekorator dataclass agar seluruh field tidak bisa dimutasi (immutable).',
                en: 'Type the dataclass decorator that makes all instance fields immutable.',
              },
              placeholder: '@dataclass(frozen=True)',
              acceptedAnswers: ['@dataclass(frozen=True)'],
              helperChips: ['@', 'dataclass', '(', 'frozen=True', ')'],
              conceptHint: {
                id: 'Berikan parameter argumen kata kunci frozen=True di dalam @dataclass(...).',
                en: 'Pass the keyword argument frozen=True inside @dataclass(...).',
              },
              explanation: {
                id: '@dataclass(frozen=True) melindungi model data dari mutasi tak sengaja dan menjadikannya hashable.',
                en: '@dataclass(frozen=True) protects data models from accidental mutation and makes them hashable.',
              },
            },
            {
              id: 'py_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA pernyataan yang benar mengenai Python modern (3.10+).',
                en: 'Select ALL true statements about modern Python (3.10+).',
              },
              options: [
                { id: 'a', label: { id: 'Tipe union bisa ditulis int | str', en: 'Union types can be written as int | str' } },
                { id: 'b', label: { id: 'Blok with menjamin cleanup resource otomatis', en: 'with blocks guarantee automatic resource cleanup' } },
                { id: 'c', label: { id: 'eval() disarankan untuk parsing JSON pengguna', en: 'eval() is recommended for parsing user JSON' } },
                { id: 'd', label: { id: 'Generator yield menjaga penggunaan memori tetap rendah', en: 'yield generators keep memory usage low' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Hindari eval() pada input asing; pilih tiga fitur modern yang aman dan idiomatik.',
                en: 'Never use eval() on untrusted input; pick the three safe, idiomatic features.',
              },
              explanation: {
                id: 'int | str, blok with, dan generator yield adalah pilar kode Python modern yang bersih dan aman.',
                en: 'int | str unions, with blocks, and yield generators are pillars of clean, safe modern Python.',
              },
            },
            {
              id: 'py_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyebabkan default list berbagi memori antar panggilan fungsi.',
                en: 'Find the line that causes a mutable default list to leak across function calls.',
              },
              codeLines: [
                'def record(item, log=[]):',
                '    log.append(item)',
                '    return log',
                'print(record("py"))',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Nilai default parameter di Python dievaluasi sekali saat definisi fungsi.',
                en: 'Default parameter values in Python are evaluated once at function definition time.',
              },
              explanation: {
                id: 'Baris 1 memakai log=[] sebagai default mutable. Gunakan log=None lalu buat list baru di dalam fungsi.',
                en: 'Line 1 uses a mutable default log=[]. Use log=None and initialize a new list inside.',
              },
            },
            {
              id: 'py_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Pertanyaan penutup! Evaluasi pernyataan arsitektur Python berikut.',
                en: 'Final question! Evaluate this Python architecture statement.',
              },
              statement: {
                id: 'Menggunakan asyncio.gather() memungkinkan beberapa operasi I/O asinkron berjalan bersamaan dalam satu event loop.',
                en: 'Using asyncio.gather() allows multiple asynchronous I/O operations to progress concurrently on one event loop.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Event loop mengalihkan eksekusi saat satu korutin sedang menunggu I/O.',
                en: 'The event loop switches execution while another coroutine awaits I/O.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menaklukkan seluruh 12 Unit jalur penguasaan Python di Bitloop.',
                en: 'True! Congratulations on conquering all 12 units of the Python mastery path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

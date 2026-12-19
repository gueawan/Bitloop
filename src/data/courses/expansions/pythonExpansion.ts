import { CourseExpansionPack } from './composeCourse';

export const pythonExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari dasar print & variabel hingga fungsi, struktur data, decorator, OOP, dan Ujian Final.',
    en: 'From print & variables to functions, data structures, decorators, OOP, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    py_u1: {
      id: 'py_u1_l2b',
      title: { id: 'Konversi Tipe & Aritmetika', en: 'Type Casting & Arithmetic' },
      subtitle: {
        id: 'Mengubah tipe data memakai int(), str(), dan memakai pembagian bulat //.',
        en: 'Convert values with int(), str(), and use integer floor division //.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'py_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun kode untuk mengubah string "42" menjadi integer lalu simpan ke num.',
            en: 'Arrange the blocks to cast "42" into an integer stored in num.',
          },
          blocks: ['num', 'int', '(', '"42"', ')', '='],
          correctOrder: ['num', '=', 'int', '(', '"42"', ')'],
          conceptHint: {
            id: 'Gunakan nama variabel, tanda =, lalu fungsi int() membungkus string angka.',
            en: 'Write variable name, =, then call int() wrapping the numeric string.',
          },
          explanation: {
            id: 'int("42") mengonversi teks angka menjadi bilangan bulat 42.',
            en: 'int("42") converts the numeric string into integer 42.',
          },
          mistake_diagnosis: {
            id: 'Pastikan "42" berada di dalam tanda kurung int(...) tepat setelah tanda =.',
            en: 'Make sure "42" sits inside int(...) right after the = operator.',
          },
        },
        {
          id: 'py_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih operator yang menghasilkan pembagian bulat (17 bagi 5 = 3).',
            en: 'Choose the operator for integer floor division (17 divided by 5 = 3).',
          },
          codeBefore: 'pages = 17 ',
          codeAfter: ' 5',
          options: ['//', '/', '%', '**'],
          correctAnswer: '//',
          conceptHint: {
            id: 'Operator / menghasilkan float 3.4, sedangkan pembagian bulat memakai garis miring ganda.',
            en: 'Single / yields float 3.4; floor division uses a double slash.',
          },
          explanation: {
            id: 'Operator // membuang pecahan desimal dan menghasilkan bilangan bulat 3.',
            en: 'The // operator discards the fractional part and returns integer 3.',
          },
          mistake_diagnosis: {
            id: 'Tanda / menghasilkan float, % memberi sisa bagi, dan ** untuk pangkat.',
            en: 'Single / returns a float, % returns remainder, and ** is exponentiation.',
          },
        },
        {
          id: 'py_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris yang menyebabkan TypeError saat menggabungkan string dan angka.',
            en: 'Spot the line that raises a TypeError when concatenating string and int.',
          },
          codeLines: [
            'points = 80',
            'label = "Skor: " + str(points)',
            'bad = "Bonus: " + points',
            'print(label)',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Python tidak mengizinkan operator + menggabungkan str langsung dengan int.',
            en: 'Python does not allow + to join a str directly with an int.',
          },
          explanation: {
            id: 'Ubah angka dengan str(points) atau gunakan f-string sebelum digabungkan dengan teks.',
            en: 'Convert numbers with str(points) or use an f-string before combining with text.',
          },
          mistake_diagnosis: {
            id: 'Baris 3 menjumlahkan string "Bonus: " dengan integer points tanpa str().',
            en: 'Line 3 adds string "Bonus: " directly to integer points without str().',
          },
        },
        {
          id: 'py_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan fungsi dan operator dasar Python dengan hasil kerjanya.',
            en: 'Match each Python built-in or operator to what it does.',
          },
          pairs: [
            { id: 'p1', left: 'int("9")', right: { id: 'Mengubah teks menjadi bilangan bulat', en: 'Converts text to integer' } },
            { id: 'p2', left: 'str(9)', right: { id: 'Mengubah angka menjadi teks', en: 'Converts number to string' } },
            { id: 'p3', left: '2 ** 3', right: { id: 'Menghitung 2 pangkat 3 (= 8)', en: 'Computes 2 to the power of 3 (= 8)' } },
            { id: 'p4', left: '10 % 3', right: { id: 'Mengambil sisa pembagian (= 1)', en: 'Returns division remainder (= 1)' } },
          ],
          conceptHint: {
            id: 'Perhatikan perbedaan pangkat (**) dan sisa bagi (%).',
            en: 'Notice the difference between exponentiation (**) and modulo (%).',
          },
          explanation: {
            id: 'Casting tipe dan operator aritmetika adalah pondasi pengolahan input di Python.',
            en: 'Type casting and arithmetic operators are foundational for processing data in Python.',
          },
          mistake_diagnosis: {
            id: 'Cocokkan int() untuk ke angka bulat, str() untuk ke teks, ** pangkat, dan % sisa bagi.',
            en: 'Pair int() with integer conversion, str() with text, ** with power, and % with remainder.',
          },
        },
        {
          id: 'py_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi ekspresi agar nilai price bertambah 15 secara ringkas.',
            en: 'Complete the shorthand assignment to increase price by 15.',
          },
          codeBefore: 'price ',
          codeAfter: ' 15',
          options: ['+=', '=+', '==', '++'],
          correctAnswer: '+=',
          conceptHint: {
            id: 'Python tidak memiliki ++, gunakan operator tambah lalu sama dengan.',
            en: 'Python has no ++ operator; put + before = for augmented addition.',
          },
          explanation: {
            id: 'price += 15 setara dengan price = price + 15 dan lebih ringkas dibaca.',
            en: 'price += 15 is equivalent to price = price + 15 and reads cleanly.',
          },
          mistake_diagnosis: {
            id: 'Operator =+ hanya menetapkan bilangan positif (+15), bukan menambahkan ke nilai lama.',
            en: '=+ assigns positive 15 rather than adding 15 to the existing value.',
          },
        },
      ],
    },
    py_u2: {
      id: 'py_u2_l2b',
      title: { id: 'Break, Continue & Range', en: 'Break, Continue & Range' },
      subtitle: {
        id: 'Mengendalikan langkah perulangan memakai range(), break, dan continue.',
        en: 'Control loop stepping with range(), break, and continue.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'py_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun header loop for untuk mengulang angka 0 sampai 4.',
            en: 'Arrange the for loop header to iterate from 0 through 4.',
          },
          blocks: ['range(5)', 'for', ':', 'i', 'in'],
          correctOrder: ['for', 'i', 'in', 'range(5)', ':'],
          conceptHint: {
            id: 'Struktur Python adalah: for variabel in iterable diakhiri titik dua.',
            en: 'Python syntax is: for variable in iterable ending with a colon.',
          },
          explanation: {
            id: 'range(5) menghasilkan urutan 0, 1, 2, 3, 4 dan header blok wajib ditutup dengan titik dua.',
            en: 'range(5) yields 0, 1, 2, 3, 4 and the block header must end with a colon.',
          },
          mistake_diagnosis: {
            id: 'Urutan yang valid adalah for i in range(5): dengan tanda titik dua di akhir.',
            en: 'The valid order is for i in range(5): with the trailing colon.',
          },
        },
        {
          id: 'py_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih kata kunci untuk melewati satu iterasi dan lanjut ke putaran berikutnya.',
            en: 'Pick the keyword that skips the current iteration and moves to the next one.',
          },
          codeBefore: 'if n == 0:\n    ',
          codeAfter: '\nprint(10 / n)',
          options: ['continue', 'break', 'pass', 'exit'],
          correctAnswer: 'continue',
          conceptHint: {
            id: 'Kita tidak ingin menghentikan seluruh loop, hanya melewati nilai 0.',
            en: 'We do not want to exit the entire loop, only skip when n is 0.',
          },
          explanation: {
            id: 'continue melompat ke iterasi berikutnya sehingga pembagian dengan nol tidak dijalankan.',
            en: 'continue jumps straight to the next iteration so division by zero is avoided.',
          },
          mistake_diagnosis: {
            id: 'break menghentikan seluruh loop, sedangkan pass tidak melewati baris di bawahnya.',
            en: 'break exits the whole loop, while pass still executes the lines below it.',
          },
        },
        {
          id: 'py_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris yang menyebabkan infinite loop karena variabel counter tidak pernah berubah.',
            en: 'Tap the line causing an infinite loop because the counter never updates.',
          },
          codeLines: [
            'count = 3',
            'while count > 0:',
            '    print(count)',
            '    count = count + 1',
          ],
          bugLineIndex: 3,
          conceptHint: {
            id: 'Syarat berhenti adalah count <= 0, jadi count harus mengecil setiap putaran.',
            en: 'The stop condition is count <= 0, so count must decrease each cycle.',
          },
          explanation: {
            id: 'Menambah count (+ 1) membuat count > 0 selalu bernilai True; seharusnya count -= 1.',
            en: 'Incrementing count keeps count > 0 forever; it should decrement with count -= 1.',
          },
          mistake_diagnosis: {
            id: 'Baris 4 menambah nilai count alih-alih menguranginya menuju nol.',
            en: 'Line 4 increases count instead of decreasing it toward zero.',
          },
        },
        {
          id: 'py_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan perintah kontrol perulangan dengan efeknya.',
            en: 'Match each loop control expression with its behavior.',
          },
          pairs: [
            { id: 'p1', left: 'break', right: { id: 'Menghentikan loop seketika', en: 'Exits the loop immediately' } },
            { id: 'p2', left: 'continue', right: { id: 'Melewati sisa iterasi saat ini', en: 'Skips the rest of the current turn' } },
            { id: 'p3', left: 'range(2, 8, 2)', right: { id: 'Menghasilkan 2, 4, 6', en: 'Generates 2, 4, 6' } },
            { id: 'p4', left: 'pass', right: { id: 'Placeholder kosong tanpa aksi', en: 'No-op placeholder statement' } },
          ],
          conceptHint: {
            id: 'Argumen ketiga range(start, stop, step) adalah langkah kenaikan.',
            en: 'The third argument of range(start, stop, step) sets the increment step.',
          },
          explanation: {
            id: 'Memahami break, continue, pass, dan step pada range memberi kontrol penuh atas alur iterasi.',
            en: 'Mastering break, continue, pass, and stepped ranges gives full control over iteration.',
          },
          mistake_diagnosis: {
            id: 'Ingat range(2, 8, 2) berhenti sebelum 8 sehingga nilainya 2, 4, 6.',
            en: 'Remember range(2, 8, 2) stops before 8, producing 2, 4, 6.',
          },
        },
        {
          id: 'py_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi fungsi bawaan untuk mendapat indeks sekaligus nilai saat loop list.',
            en: 'Fill in the built-in that yields both index and value while iterating a list.',
          },
          codeBefore: 'for idx, item in ',
          codeAfter: '(tasks):',
          options: ['enumerate', 'range', 'len', 'zip'],
          correctAnswer: 'enumerate',
          conceptHint: {
            id: 'Fungsi ini membungkus list menjadi pasangan (indeks, elemen).',
            en: 'This built-in wraps an iterable into (index, element) pairs.',
          },
          explanation: {
            id: 'enumerate(tasks) adalah cara Pythonic untuk mengakses indeks dan nilai sekaligus.',
            en: 'enumerate(tasks) is the Pythonic way to access index and item together.',
          },
          mistake_diagnosis: {
            id: 'range() hanya menghasilkan angka, sedangkan enumerate() memberi pasangan indeks dan item.',
            en: 'range() only yields numbers, whereas enumerate() yields both index and item.',
          },
        },
      ],
    },
    py_u3: {
      id: 'py_u3_l2b',
      title: { id: 'Parameter Default & Dictionary Aman', en: 'Default Args & Safe Dicts' },
      subtitle: {
        id: 'Menulis fungsi fleksibel dengan nilai default dan membaca dict dengan .get().',
        en: 'Write flexible default parameters and read dictionaries safely via .get().',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'py_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun definisi fungsi greet dengan parameter default role="siswa".',
            en: 'Arrange the function header greet with default parameter role="siswa".',
          },
          blocks: ['def', '(', 'role="siswa"', 'greet', '):'],
          correctOrder: ['def', 'greet', '(', 'role="siswa"', '):'],
          conceptHint: {
            id: 'Awali dengan def, nama fungsi, tanda kurung parameter, lalu titik dua.',
            en: 'Start with def, function name, parenthesized default parameter, and colon.',
          },
          explanation: {
            id: 'Parameter default memungkinkan fungsi dipanggil tanpa harus selalu mengirim argumen tersebut.',
            en: 'Default parameters let callers omit an argument and fall back to a sensible value.',
          },
          mistake_diagnosis: {
            id: 'Susunan yang tepat adalah def greet(role="siswa"):.',
            en: 'The exact syntax is def greet(role="siswa"): .',
          },
        },
        {
          id: 'py_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi method dictionary agar mengembalikan 0 jika kunci "coins" tidak ada.',
            en: 'Fill in the dictionary method that returns 0 if key "coins" is missing.',
          },
          codeBefore: 'coins = profile.',
          codeAfter: '("coins", 0)',
          options: ['get', 'find', 'fetch', 'pop'],
          correctAnswer: 'get',
          conceptHint: {
            id: 'Method ini membaca kunci dengan aman tanpa melempar KeyError.',
            en: 'This method reads a key safely without raising a KeyError.',
          },
          explanation: {
            id: 'dict.get(key, default) mencegah KeyError dan mengembalikan nilai cadangan bila kunci absen.',
            en: 'dict.get(key, default) prevents KeyError and returns the fallback value when absent.',
          },
          mistake_diagnosis: {
            id: 'pop() menghapus item dari dict, sedangkan get() hanya membaca dengan nilai cadangan.',
            en: 'pop() mutates and removes the key, while get() safely reads with a fallback.',
          },
        },
        {
          id: 'py_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris dengan urutan parameter default yang tidak valid di Python.',
            en: 'Tap the line with an invalid default parameter order in Python.',
          },
          codeLines: [
            'def add_tax(price, rate=0.1):',
            '    return price * (1 + rate)',
            'def make_tag(prefix="#", name):',
            '    return prefix + name',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Parameter wajib (tanpa default) tidak boleh diletakkan setelah parameter ber-default.',
            en: 'A required parameter cannot appear after a parameter with a default value.',
          },
          explanation: {
            id: 'Python mewajibkan semua parameter tanpa default berada sebelum parameter ber-default.',
            en: 'Python requires non-default parameters to precede parameters with default values.',
          },
          mistake_diagnosis: {
            id: 'Baris 3 menempatkan name (wajib) setelah prefix="#" (default), yang memicu SyntaxError.',
            en: 'Line 3 places required parameter name after default parameter prefix="#", raising SyntaxError.',
          },
        },
        {
          id: 'py_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan method list dan dictionary dengan fungsinya.',
            en: 'Match each list or dictionary method to its behavior.',
          },
          pairs: [
            { id: 'p1', left: '.append(x)', right: { id: 'Menambah item ke ujung list', en: 'Adds an item to the end of a list' } },
            { id: 'p2', left: '.items()', right: { id: 'Mengembalikan pasangan (kunci, nilai)', en: 'Returns (key, value) pairs' } },
            { id: 'p3', left: '.keys()', right: { id: 'Mengambil semua kunci dict', en: 'Returns all dictionary keys' } },
            { id: 'p4', left: 'len(data)', right: { id: 'Menghitung jumlah elemen koleksi', en: 'Counts elements in a collection' } },
          ],
          conceptHint: {
            id: 'items() sangat sering dipakai bersama for k, v in d.items().',
            en: 'items() is commonly unpacked via for k, v in d.items().',
          },
          explanation: {
            id: 'Menguasai method inti list dan dict mempercepat pengolahan data harian di Python.',
            en: 'Knowing core list and dict methods makes everyday Python data handling concise.',
          },
          mistake_diagnosis: {
            id: 'Periksa kembali: .items() untuk pasangan kunci+nilai, .keys() hanya kunci.',
            en: 'Double-check: .items() yields key+value pairs, .keys() yields keys only.',
          },
        },
        {
          id: 'py_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi fungsi agar mengembalikan dua nilai sekaligus sebagai tuple.',
            en: 'Complete the keyword to send two values back from the function as a tuple.',
          },
          codeBefore: 'def bounds(nums):\n    ',
          codeAfter: ' min(nums), max(nums)',
          options: ['return', 'yields', 'output', 'print'],
          correctAnswer: 'return',
          conceptHint: {
            id: 'Kata kunci ini mengirim nilai kembali ke pemanggil fungsi.',
            en: 'This keyword sends values back to the caller of the function.',
          },
          explanation: {
            id: 'return a, b secara otomatis membungkus beberapa nilai menjadi tuple yang mudah di-unpack.',
            en: 'return a, b automatically packs multiple values into a tuple ready for unpacking.',
          },
          mistake_diagnosis: {
            id: 'print hanya menampilkan teks ke konsol dan membuat fungsi mengembalikan None.',
            en: 'print only displays output and leaves the function returning None.',
          },
        },
      ],
    },
    py_u4: {
      id: 'py_u4_l2b',
      title: { id: 'Slicing & Pembersihan Teks', en: 'Slicing & Text Cleanup' },
      subtitle: {
        id: 'Memotong string/list dengan slicing [::-1] dan merapikan input dengan strip/split.',
        en: 'Slice sequences including [::-1] and normalize text with strip and split.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'py_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun ekspresi untuk menghapus spasi pinggir lalu mengubah text menjadi huruf kecil.',
            en: 'Arrange the chain to trim outer spaces and lowercase text.',
          },
          blocks: ['text', '.lower()', '.strip()', 'clean', '='],
          correctOrder: ['clean', '=', 'text', '.strip()', '.lower()'],
          conceptHint: {
            id: 'Panggil .strip() pada text lalu rangkai .lower() di belakangnya.',
            en: 'Call .strip() on text and chain .lower() right after it.',
          },
          explanation: {
            id: 'Method string Python mengembalikan string baru sehingga bisa dirangkai secara bersih.',
            en: 'Python string methods return new strings so they chain cleanly left-to-right.',
          },
          mistake_diagnosis: {
            id: 'Susun clean = text.strip().lower() (atau text.lower().strip(), pastikan urutan target tepat).',
            en: 'Arrange clean = text.strip().lower() in the requested order.',
          },
        },
        {
          id: 'py_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih sintaks slicing untuk membalik urutan karakter pada string word.',
            en: 'Select the slice syntax that reverses the characters in word.',
          },
          codeBefore: 'rev = word',
          codeAfter: '',
          options: ['[::-1]', '[-1:]', '[:1]', '[1::-1]'],
          correctAnswer: '[::-1]',
          conceptHint: {
            id: 'Biarkan start dan stop kosong, lalu isi step dengan -1.',
            en: 'Leave start and stop empty and set step to -1.',
          },
          explanation: {
            id: 'Step negatif -1 melangkah mundur dari karakter terakhir ke karakter pertama.',
            en: 'A step of -1 walks backward from the last character to the first.',
          },
          mistake_diagnosis: {
            id: '[-1:] hanya mengambil 1 karakter terakhir, bukan membalik seluruh string.',
            en: '[-1:] only slices the final character rather than reversing the whole string.',
          },
        },
        {
          id: 'py_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Temukan baris yang salah karena string di Python bersifat immutable.',
            en: 'Tap the buggy line that fails because Python strings are immutable.',
          },
          codeLines: [
            'word = "kode"',
            'upper_word = word.upper()',
            'word[0] = "K"',
            'print(upper_word)',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Karakter di dalam string tidak bisa ditimpa langsung memakai indeks.',
            en: 'Characters inside a Python string cannot be reassigned by index.',
          },
          explanation: {
            id: 'String bersifat immutable; buat string baru seperti "K" + word[1:] jika ingin mengubahnya.',
            en: 'Strings are immutable; construct a new string like "K" + word[1:] instead.',
          },
          mistake_diagnosis: {
            id: 'Baris 3 mencoba mengubah word[0] secara langsung yang memicu TypeError.',
            en: 'Line 3 attempts direct item assignment on a string, causing a TypeError.',
          },
        },
        {
          id: 'py_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan method string dengan hasil yang dikembalikannya.',
            en: 'Match each string method with its output.',
          },
          pairs: [
            { id: 'p1', left: '"a,b,c".split(",")', right: { id: 'Memecah string menjadi list ["a", "b", "c"]', en: 'Splits string into ["a", "b", "c"]' } },
            { id: 'p2', left: '"-".join(["x","y"])', right: { id: 'Menggabungkan list menjadi "x-y"', en: 'Joins list into "x-y"' } },
            { id: 'p3', left: '" hi ".strip()', right: { id: 'Menghapus spasi di awal dan akhir', en: 'Removes leading and trailing spaces' } },
            { id: 'p4', left: '"py".startswith("p")', right: { id: 'Mengembalikan True jika awalan cocok', en: 'Returns True when prefix matches' } },
          ],
          conceptHint: {
            id: 'split() adalah kebalikan dari join().',
            en: 'split() is the inverse operation of join().',
          },
          explanation: {
            id: 'Kombinasi split, join, strip, dan startswith mencakup mayoritas kebutuhan parsing teks.',
            en: 'Combining split, join, strip, and startswith handles most everyday text parsing.',
          },
          mistake_diagnosis: {
            id: 'Ingat separator.join(list) menggabungkan list ke string, sedangkan string.split() memecah ke list.',
            en: 'Remember separator.join(list) joins into a string, while string.split() splits into a list.',
          },
        },
        {
          id: 'py_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi list comprehension untuk menyaring angka genap saja.',
            en: 'Complete the list comprehension to filter even numbers only.',
          },
          codeBefore: 'evens = [n for n in nums ',
          codeAfter: ' n % 2 == 0]',
          options: ['if', 'where', 'when', 'filter'],
          correctAnswer: 'if',
          conceptHint: {
            id: 'Kondisi penyaring di bagian kanan list comprehension memakai kata kunci percabangan standar.',
            en: 'The trailing filter clause in a list comprehension uses the standard conditional keyword.',
          },
          explanation: {
            id: '[n for n in nums if n % 2 == 0] membangun list baru berisi elemen yang lolos syarat.',
            en: '[n for n in nums if n % 2 == 0] builds a new list containing only matching items.',
          },
          mistake_diagnosis: {
            id: 'Python memakai if di dalam list comprehension, bukan where atau when.',
            en: 'Python uses if inside list comprehensions, not where or when.',
          },
        },
      ],
    },
    py_u5: {
      id: 'py_u5_l2b',
      title: { id: 'Raise, Finally & Validasi', en: 'Raise, Finally & Validation' },
      subtitle: {
        id: 'Melempar error kustom dengan raise dan membersihkan resource memakai finally.',
        en: 'Throw explicit errors with raise and guarantee cleanup with finally.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'py_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun baris untuk melempar ValueError saat angka bernilai negatif.',
            en: 'Arrange the statement to raise a ValueError on negative input.',
          },
          blocks: ['ValueError', '(', 'raise', '"Negatif"', ')'],
          correctOrder: ['raise', 'ValueError', '(', '"Negatif"', ')'],
          conceptHint: {
            id: 'Python memakai kata kunci raise diikuti kelas Exception dan pesannya.',
            en: 'Python uses the raise keyword followed by the Exception class and message.',
          },
          explanation: {
            id: 'raise ValueError("Negatif") menghentikan eksekusi dengan pesan error yang jelas.',
            en: 'raise ValueError("Negatif") aborts execution with a clear domain error.',
          },
          mistake_diagnosis: {
            id: 'Urutan yang benar adalah raise ValueError("Negatif").',
            en: 'The exact order is raise ValueError("Negatif").',
          },
        },
        {
          id: 'py_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih blok yang SELALU dijalankan baik terjadi error maupun tidak.',
            en: 'Choose the block that ALWAYS executes whether an error happened or not.',
          },
          codeBefore: 'try:\n    run_task()\nexcept ValueError:\n    log_err()\n',
          codeAfter: ':\n    cleanup()',
          options: ['finally', 'always', 'after', 'else'],
          correctAnswer: 'finally',
          conceptHint: {
            id: 'Blok else hanya jalan jika tidak ada error; kita butuh yang selalu jalan.',
            en: 'else runs only on success; we need the clause that always runs.',
          },
          explanation: {
            id: 'finally menjamin kode pembersihan seperti menutup file selalu dieksekusi.',
            en: 'finally guarantees cleanup code like closing files runs no matter what.',
          },
          mistake_diagnosis: {
            id: 'else hanya berjalan saat try sukses, sedangkan finally berjalan pada sukses maupun gagal.',
            en: 'else only runs if try succeeds; finally runs on both success and failure.',
          },
        },
        {
          id: 'py_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang membuat set kosong secara keliru (menjadi dict kosong).',
            en: 'Tap the line that accidentally creates an empty dict instead of an empty set.',
          },
          codeLines: [
            'tags = {"python", "web"}',
            'empty_ok = set()',
            'empty_set = {}',
            'tags.add("sql")',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Kurung kurawal kosong {} di Python selalu bermakna dictionary kosong.',
            en: 'Empty curly braces {} in Python always create an empty dictionary.',
          },
          explanation: {
            id: 'Gunakan set() untuk membuat set kosong, bukan {}.',
            en: 'Always call set() to create an empty set rather than {}.',
          },
          mistake_diagnosis: {
            id: 'Baris 3 menulis {} yang menghasilkan dict kosong, sehingga .add() akan gagal.',
            en: 'Line 3 writes {} which creates an empty dict rather than a set.',
          },
        },
        {
          id: 'py_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Pasangkan operasi himpunan (set) dengan artinya.',
            en: 'Match each Python set operator to its meaning.',
          },
          pairs: [
            { id: 'p1', left: 'a | b', right: { id: 'Gabungan (union) elemen a dan b', en: 'Union of elements in a and b' } },
            { id: 'p2', left: 'a & b', right: { id: 'Irisan (intersection) yang ada di keduanya', en: 'Intersection present in both' } },
            { id: 'p3', left: 'a - b', right: { id: 'Selisih elemen di a namun bukan di b', en: 'Elements in a but not in b' } },
            { id: 'p4', left: 'x in a', right: { id: 'Cek keanggotaan O(1) yang cepat', en: 'Fast O(1) membership check' } },
          ],
          conceptHint: {
            id: 'Simbol | berarti OR (gabung), & berarti AND (irisan).',
            en: 'Think of | as OR (union) and & as AND (intersection).',
          },
          explanation: {
            id: 'Operator set membuat perbandingan dua kumpulan data unik menjadi sangat ringkas dan cepat.',
            en: 'Set operators make comparing unique collections concise and fast.',
          },
          mistake_diagnosis: {
            id: 'Bedakan | untuk gabungan semua anggota dan & hanya untuk anggota bersama.',
            en: 'Distinguish | for combined union and & for shared intersection.',
          },
        },
        {
          id: 'py_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi penangkapan error untuk menyimpan objek error ke variabel err.',
            en: 'Complete the except clause to bind the exception object to variable err.',
          },
          codeBefore: 'except ZeroDivisionError ',
          codeAfter: ' err:',
          options: ['as', 'in', 'to', '->'],
          correctAnswer: 'as',
          conceptHint: {
            id: 'Kata kunci dua huruf ini juga dipakai pada pernyataan import dan with.',
            en: 'This two-letter keyword is also used in import and with statements.',
          },
          explanation: {
            id: 'except ErrorType as err: memberi akses ke detail pesan pengecualian secara aman.',
            en: 'except ErrorType as err: binds the caught exception instance for inspection.',
          },
          mistake_diagnosis: {
            id: 'Python menggunakan kata kunci as untuk memberi alias pada exception.',
            en: 'Python uses the keyword as to bind an exception variable.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'py_u6',
      title: { id: 'Modularitas, Scope & File I/O', en: 'Modularity, Scope & File I/O' },
      description: {
        id: 'Kuasai *args/**kwargs, lambda, scope variabel, context manager with, dan decorator.',
        en: 'Master *args/**kwargs, lambdas, variable scope, with context managers, and decorators.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 6: Modular & Scope',
          en: 'Python Unit 6 Cheat Sheet: Modular & Scope',
        },
        rules: [
          {
            title: { id: 'Context Manager with', en: 'with Context Manager' },
            description: {
              id: 'Gunakan with open(...) agar file selalu tertutup otomatis meski terjadi error.',
              en: 'Use with open(...) so files always close automatically even on exceptions.',
            },
            syntax: 'with open("log.txt", "r") as f:\n    data = f.read()',
          },
          {
            title: { id: 'Argumen Fleksibel *args & **kwargs', en: 'Flexible *args & **kwargs' },
            description: {
              id: '*args menampung argumen posisi sebagai tuple, **kwargs menampung argumen kunci sebagai dict.',
              en: '*args collects positional arguments as a tuple; **kwargs collects keyword args as a dict.',
            },
            syntax: 'def log_all(*args, **kwargs):\n    return len(args), kwargs',
          },
          {
            title: { id: 'Lambda & Pengurutan key=', en: 'Lambda & key= Sorting' },
            description: {
              id: 'Lambda membuat fungsi anonim satu baris, ideal untuk sorted(..., key=...).',
              en: 'Lambdas create one-line anonymous functions, ideal for sorted(..., key=...).',
            },
            syntax: 'sorted(users, key=lambda u: u["xp"], reverse=True)',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 6', en: 'Unit 6 Complete Example' },
        exampleCode: 'def double_result(fn):\n    def wrapper(*args):\n        return fn(*args) * 2\n    return wrapper\n\n@double_result\ndef base_xp(n):\n    return n + 5',
      },
      lessons: [
        {
          id: 'py_u6_l1',
          title: { id: 'Scope, *args & **kwargs', en: 'Scope, *args & **kwargs' },
          subtitle: {
            id: 'Memahami aturan LEGB serta argumen fungsi dinamis.',
            en: 'Understand LEGB scope rules and dynamic function arguments.',
          },
          xpReward: 35,
          gemReward: 14,
          questions: [
            {
              id: 'py_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi total yang menerima jumlah argumen angka tak terbatas.',
                en: 'Arrange a function header total accepting unlimited positional numbers.',
              },
              blocks: ['def', '*nums', 'total', '(', '):'],
              correctOrder: ['def', 'total', '(', '*nums', '):'],
              conceptHint: {
                id: 'Bintang tunggal (*) sebelum nama parameter mengumpulkan argumen posisi ke tuple.',
                en: 'A single asterisk (*) before a parameter packs positional args into a tuple.',
              },
              explanation: {
                id: 'def total(*nums): mengizinkan pemanggilan seperti total(1, 2, 3, 4).',
                en: 'def total(*nums): allows calls like total(1, 2, 3, 4).',
              },
              mistake_diagnosis: {
                id: 'Tanda * harus menempel tepat di depan nums di dalam tanda kurung parameter.',
                en: 'Place * directly before nums inside the parameter parentheses.',
              },
            },
            {
              id: 'py_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi simbol parameter untuk menampung argumen kata kunci ke dalam dict.',
                en: 'Fill in the prefix that collects keyword arguments into a dictionary.',
              },
              codeBefore: 'def config(',
              codeAfter: 'options):\n    return options.get("theme")',
              options: ['**', '*', '&', '@@'],
              correctAnswer: '**',
              conceptHint: {
                id: 'Gunakan bintang ganda untuk parameter keyword arguments (kwargs).',
                en: 'Use a double asterisk for keyword arguments (kwargs).',
              },
              explanation: {
                id: '**options menampung argumen bernama seperti config(theme="dark") sebagai dict.',
                en: '**options captures named arguments like config(theme="dark") as a dict.',
              },
              mistake_diagnosis: {
                id: 'Satu bintang (*) hanya untuk argumen posisi (tuple), bukan pasangan kunci=nilai.',
                en: 'A single * only packs positional args into a tuple, not key=value pairs.',
              },
            },
            {
              id: 'py_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang memicu UnboundLocalError saat mengubah variabel global.',
                en: 'Tap the line that triggers UnboundLocalError when mutating a global variable.',
              },
              codeLines: [
                'score = 10',
                'def add_bonus():',
                '    score = score + 5',
                '    return score',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Mengisi ulang variabel bernama sama di dalam fungsi membuatnya dianggap lokal.',
                en: 'Reassigning an outer variable inside a function marks it local unless declared global.',
              },
              explanation: {
                id: 'Karena score diubah di fungsi tanpa deklarasi global atau parameter, Python menganggapnya lokal sebelum diisi.',
                en: 'Assigning to score inside add_bonus makes it local, so reading score before assignment fails.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 membaca lalu menimpa score tanpa parameter atau kata kunci global.',
                en: 'Line 3 reads and reassigns score without passing it in or declaring global.',
              },
            },
            {
              id: 'py_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan tingkat scope LEGB Python dengan cakupannya.',
                en: 'Match each Python LEGB scope tier to its lookup area.',
              },
              pairs: [
                { id: 'p1', left: 'Local (L)', right: { id: 'Variabel di dalam fungsi aktif saat ini', en: 'Names inside the current function' } },
                { id: 'p2', left: 'Enclosing (E)', right: { id: 'Variabel di fungsi luar (nested function)', en: 'Names in an enclosing outer function' } },
                { id: 'p3', left: 'Global (G)', right: { id: 'Variabel di tingkat modul teratas', en: 'Top-level module variables' } },
                { id: 'p4', left: 'Built-in (B)', right: { id: 'Nama bawaan seperti len dan print', en: 'Built-ins like len and print' } },
              ],
              conceptHint: {
                id: 'Python mencari nama dari dalam ke luar: L -> E -> G -> B.',
                en: 'Python resolves names inside-out: L -> E -> G -> B.',
              },
              explanation: {
                id: 'Aturan LEGB membantu mencegah bug shadowing variabel antar fungsi.',
                en: 'Understanding LEGB prevents subtle variable shadowing bugs across functions.',
              },
              mistake_diagnosis: {
                id: 'Enclosing adalah fungsi pembungkus, sedangkan Built-in adalah pustaka inti Python.',
                en: 'Enclosing refers to outer functions; Built-in refers to Python core names.',
              },
            },
            {
              id: 'py_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk mengubah variabel pada fungsi pembungkus (closure).',
                en: 'Fill in the keyword used to modify a variable in an enclosing function.',
              },
              codeBefore: 'def counter():\n    n = 0\n    def inc():\n        ',
              codeAfter: ' n\n        n += 1\n        return n',
              options: ['nonlocal', 'global', 'outer', 'ref'],
              correctAnswer: 'nonlocal',
              conceptHint: {
                id: 'Variabel n bukan global, melainkan berada di fungsi luar terdekat.',
                en: 'n is not module-global; it lives in the nearest enclosing scope.',
              },
              explanation: {
                id: 'nonlocal mengikat nama ke scope fungsi pembungkus agar closure bisa memperbarui state.',
                en: 'nonlocal binds the variable to the enclosing function scope so closures can update state.',
              },
              mistake_diagnosis: {
                id: 'global merujuk ke tingkat modul, sedangkan nonlocal merujuk ke fungsi pembungkus.',
                en: 'global targets module scope, whereas nonlocal targets the enclosing function.',
              },
            },
          ],
        },
        {
          id: 'py_u6_l2',
          title: { id: 'File I/O & Modul', en: 'File I/O & Modules' },
          subtitle: {
            id: 'Membaca file secara aman dengan with open() dan mengimpor modul standar.',
            en: 'Read files safely via with open() and import standard library modules.',
          },
          xpReward: 35,
          gemReward: 14,
          questions: [
            {
              id: 'py_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun context manager untuk membuka "notes.txt" dalam mode baca sebagai f.',
                en: 'Arrange the context manager opening "notes.txt" in read mode as f.',
              },
              blocks: ['open("notes.txt", "r")', 'with', 'as', 'f:'],
              correctOrder: ['with', 'open("notes.txt", "r")', 'as', 'f:'],
              conceptHint: {
                id: 'Pola context manager Python selalu: with <sumber> as <alias>:',
                en: 'Python context managers always follow: with <resource> as <alias>:',
              },
              explanation: {
                id: 'Blok with otomatis memanggil f.close() segera setelah keluar dari indentasi.',
                en: 'The with block automatically calls f.close() as soon as the block exits.',
              },
              mistake_diagnosis: {
                id: 'Pastikan urutan: with open("notes.txt", "r") as f:.',
                en: 'Ensure the exact sequence: with open("notes.txt", "r") as f:.',
              },
            },
            {
              id: 'py_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih mode open() yang menambahkan teks di akhir file tanpa menghapus isi lama.',
                en: 'Choose the open() mode that appends text to the end without erasing existing lines.',
              },
              codeBefore: 'with open("log.txt", ',
              codeAfter: ') as f:\n    f.write("OK\\n")',
              options: ['"a"', '"w"', '"r"', '"x"'],
              correctAnswer: '"a"',
              conceptHint: {
                id: 'Huruf pertama dari kata append.',
                en: 'First letter of the word append.',
              },
              explanation: {
                id: 'Mode "a" menambah di ujung file, sedangkan "w" menimpa seluruh isi file.',
                en: 'Mode "a" appends to the end, whereas "w" truncates and overwrites the file.',
              },
              mistake_diagnosis: {
                id: 'Mode "w" menghapus isi lama file; gunakan "a" untuk menambah baris baru.',
                en: 'Mode "w" erases existing content; use "a" to preserve and append.',
              },
            },
            {
              id: 'py_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris impor modul Python yang tidak valid secara sintaks.',
                en: 'Spot the syntactically invalid Python module import line.',
              },
              codeLines: [
                'import math',
                'from datetime import date',
                'import sqrt from math',
                'import json as js',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Untuk mengambil satu simbol dari modul, kata kunci from harus berada di depan.',
                en: 'When importing a specific symbol, the from keyword must come first.',
              },
              explanation: {
                id: 'Sintaks yang benar adalah from math import sqrt, bukan import sqrt from math.',
                en: 'The valid Python form is from math import sqrt, not import sqrt from math.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 terbalik; Python selalu menulis from <modul> import <nama>.',
                en: 'Line 3 is reversed; Python always expects from <module> import <name>.',
              },
            },
            {
              id: 'py_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan modul pustaka standar Python dengan kegunaan utamanya.',
                en: 'Match each Python standard library module to its main purpose.',
              },
              pairs: [
                { id: 'p1', left: 'json', right: { id: 'Mengurai dan menulis data JSON', en: 'Parses and serializes JSON data' } },
                { id: 'p2', left: 'math', right: { id: 'Fungsi matematika seperti sqrt dan floor', en: 'Math helpers like sqrt and floor' } },
                { id: 'p3', left: 'pathlib', right: { id: 'Mengelola path file lintas sistem operasi', en: 'Cross-platform file path handling' } },
                { id: 'p4', left: 'random', right: { id: 'Mengacak angka atau memilih item acak', en: 'Generates random numbers or picks' } },
              ],
              conceptHint: {
                id: 'pathlib adalah standar modern untuk jalur direktori di Python 3.',
                en: 'pathlib is the modern Python 3 standard for file paths.',
              },
              explanation: {
                id: 'Pustaka standar Python ("batteries included") menghemat banyak kode tanpa instalasi tambahan.',
                en: 'Python standard library modules solve common tasks cleanly with zero extra dependencies.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan json dengan JSON, math dengan sqrt, pathlib dengan path, random dengan acak.',
                en: 'Pair json with JSON, math with sqrt, pathlib with paths, and random with randomness.',
              },
            },
            {
              id: 'py_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi modul json untuk mengubah string JSON menjadi dict Python.',
                en: 'Complete the json function that parses a JSON string into a Python dict.',
              },
              codeBefore: 'data = json.',
              codeAfter: '(\'{"xp": 120}\')',
              options: ['loads', 'dumps', 'parse', 'read'],
              correctAnswer: 'loads',
              conceptHint: {
                id: 'Huruf s di akhir berarti string (load string).',
                en: 'The trailing s stands for string (load string).',
              },
              explanation: {
                id: 'json.loads() mengurai string JSON ke objek Python; json.dumps() melakukan kebalikannya.',
                en: 'json.loads() parses a JSON string into Python objects; json.dumps() serializes back.',
              },
              mistake_diagnosis: {
                id: 'dumps() mengubah dict ke string, sedangkan loads() mengurai string ke dict.',
                en: 'dumps() turns a dict into text, while loads() parses text into a dict.',
              },
            },
          ],
        },
        {
          id: 'py_u6_l3',
          title: { id: 'Lambda, Map & Decorator', en: 'Lambdas, Map & Decorators' },
          subtitle: {
            id: 'Memakai fungsi lambda untuk sorting dan membungkus perilaku fungsi dengan @decorator.',
            en: 'Use lambda expressions for sorting and wrap function behavior with @decorators.',
          },
          xpReward: 35,
          gemReward: 15,
          questions: [
            {
              id: 'py_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi lambda ringkas yang menggandakan nilai x.',
                en: 'Arrange a concise lambda expression that doubles x.',
              },
              blocks: ['x * 2', 'double', 'lambda', 'x:', '='],
              correctOrder: ['double', '=', 'lambda', 'x:', 'x * 2'],
              conceptHint: {
                id: 'Format lambda adalah: lambda parameter: ekspresi_hasil.',
                en: 'Lambda syntax is: lambda parameter: returned_expression.',
              },
              explanation: {
                id: 'lambda x: x * 2 secara otomatis mengembalikan nilai ekspresi tanpa kata kunci return.',
                en: 'lambda x: x * 2 implicitly returns its expression value without a return keyword.',
              },
              mistake_diagnosis: {
                id: 'Pastikan kata kunci lambda mendahului x: lalu diikuti ekspresi x * 2.',
                en: 'Place lambda before x:, followed by the expression x * 2.',
              },
            },
            {
              id: 'py_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi argumen sorted() untuk mengurutkan list berdasarkan panjang kata.',
                en: 'Fill in the sorted() keyword argument to sort words by length.',
              },
              codeBefore: 'ordered = sorted(words, ',
              codeAfter: '=len)',
              options: ['key', 'by', 'sort', 'cmp'],
              correctAnswer: 'key',
              conceptHint: {
                id: 'Parameter fungsi pengurutan Python bernama tiga huruf.',
                en: 'Python sorting accepts a three-letter function parameter name.',
              },
              explanation: {
                id: 'key=len memanggil len(item) untuk menentukan bobot urutan tiap elemen.',
                en: 'key=len computes the sort weight of each element using len(item).',
              },
              mistake_diagnosis: {
                id: 'Python menggunakan parameter key=, bukan by= atau cmp=.',
                en: 'Python uses key=, not by= or cmp=.',
              },
            },
            {
              id: 'py_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris lambda yang salah karena menulis kata kunci return.',
                en: 'Spot the invalid lambda line that illegally includes a return keyword.',
              },
              codeLines: [
                'nums = [1, 2, 3, 4]',
                'squares = list(map(lambda n: n * n, nums))',
                'triples = list(map(lambda n: return n * 3, nums))',
                'print(squares)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Tubuh lambda hanya boleh berupa ekspresi tunggal, bukan statement return.',
                en: 'A lambda body can only hold a single expression, never a return statement.',
              },
              explanation: {
                id: 'Hapus kata return pada baris 3 menjadi lambda n: n * 3.',
                en: 'Remove return on line 3 so it reads lambda n: n * 3.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 menulis return di dalam lambda yang dilarang di Python.',
                en: 'Line 3 places return inside a lambda, which is a SyntaxError in Python.',
              },
            },
            {
              id: 'py_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan konsep fungsional Python dengan perannya.',
                en: 'Match each Python functional construct with its role.',
              },
              pairs: [
                { id: 'p1', left: '@timer', right: { id: 'Sintaks decorator pembungkus fungsi', en: 'Decorator syntax wrapping a function' } },
                { id: 'p2', left: 'map(fn, seq)', right: { id: 'Menerapkan fn ke tiap elemen', en: 'Applies fn to every element' } },
                { id: 'p3', left: 'filter(fn, seq)', right: { id: 'Menyaring elemen yang bernilai True', en: 'Keeps elements where fn returns True' } },
                { id: 'p4', left: 'zip(a, b)', right: { id: 'Memasangkan dua list sejajar', en: 'Pairs elements from two iterables' } },
              ],
              conceptHint: {
                id: 'Simbol @ tepat di atas def menerapkan decorator.',
                en: 'An @ line directly above def applies a decorator.',
              },
              explanation: {
                id: 'Decorator, map, filter, dan zip memungkinkan komposisi kode modular yang bersih.',
                en: 'Decorators, map, filter, and zip enable clean, modular function composition.',
              },
              mistake_diagnosis: {
                id: 'Ingat zip() menggabungkan dua urutan sejajar, sedangkan filter() menyaring elemen.',
                en: 'Remember zip() pairs sequences side-by-side while filter() selects matching items.',
              },
            },
            {
              id: 'py_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk membuat fungsi generator yang hemat memori.',
                en: 'Complete the keyword that turns a function into a memory-efficient generator.',
              },
              codeBefore: 'def count_up(n):\n    for i in range(n):\n        ',
              codeAfter: ' i',
              options: ['yield', 'return', 'emit', 'next'],
              correctAnswer: 'yield',
              conceptHint: {
                id: 'Kata kunci ini mengeluarkan satu nilai lalu menjeda eksekusi fungsi.',
                en: 'This keyword produces one value and pauses function state until the next request.',
              },
              explanation: {
                id: 'yield menghasilkan nilai satu per satu tanpa memuat seluruh urutan ke memori.',
                en: 'yield produces items lazily one at a time without storing the entire list in memory.',
              },
              mistake_diagnosis: {
                id: 'return mengakhiri fungsi pada nilai pertama; yield menjeda dan melanjutkannya.',
                en: 'return exits on the first item; yield pauses and resumes on demand.',
              },
            },
          ],
        },
        {
          id: 'py_u6_l4',
          title: { id: 'Ujian Unit 6: Python Modular', en: 'Unit 6 Checkpoint: Modular Python' },
          subtitle: {
            id: 'Uji penguasaan scope, file I/O, JSON, lambda, dan decorator.',
            en: 'Validate mastery of scope, file I/O, JSON, lambdas, and decorators.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris untuk mengurutkan list users berdasarkan kunci "score".',
                en: 'Arrange the expression sorting users by their "score" key.',
              },
              blocks: ['sorted(', 'users,', 'key=lambda u:', 'u["score"])'],
              correctOrder: ['sorted(', 'users,', 'key=lambda u:', 'u["score"])'],
              conceptHint: {
                id: 'Kirim koleksi terlebih dahulu, lalu parameter key=lambda u: u["score"].',
                en: 'Pass the collection first, then key=lambda u: u["score"].',
              },
              explanation: {
                id: 'sorted() mengembalikan list terurut baru tanpa mengubah list asli.',
                en: 'sorted() returns a new sorted list without mutating the original list.',
              },
              mistake_diagnosis: {
                id: 'Pastikan urutan blok adalah sorted( users, key=lambda u: u["score"]).',
                en: 'Check the order: sorted( users, key=lambda u: u["score"]).',
              },
            },
            {
              id: 'py_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih guard standar agar kode pengujian hanya jalan saat file dijalankan langsung.',
                en: 'Choose the standard guard value so code runs only when executed directly.',
              },
              codeBefore: 'if __name__ == ',
              codeAfter: ':\n    main()',
              options: ['"__main__"', '"main"', '"__init__"', '"__file__"'],
              correctAnswer: '"__main__"',
              conceptHint: {
                id: 'Nama modul utama memakai dua garis bawah di depan dan belakang.',
                en: 'The entry-point module name has double underscores on both sides.',
              },
              explanation: {
                id: 'if __name__ == "__main__": mencegah kode eksekusi ikut berjalan saat file diimpor modul lain.',
                en: 'if __name__ == "__main__": prevents script execution when the file is imported elsewhere.',
              },
              mistake_diagnosis: {
                id: 'Tulis "__main__" lengkap dengan tanda garis bawah ganda di awal dan akhir.',
                en: 'Write "__main__" with double underscores on both sides.',
              },
            },
            {
              id: 'py_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris decorator yang salah karena memanggil fungsi terlalu cepat.',
                en: 'Spot the decorator line that mistakenly invokes the function instead of wrapping it.',
              },
              codeLines: [
                'def logger(fn):',
                '    def wrapper(*args):',
                '        return fn(*args)',
                '    return wrapper()',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Decorator harus mengembalikan referensi fungsi wrapper, bukan hasil panggilannya.',
                en: 'A decorator must return the wrapper function reference, not call it immediately.',
              },
              explanation: {
                id: 'Ubah return wrapper() menjadi return wrapper agar fungsi pembungkus disimpan dengan benar.',
                en: 'Change return wrapper() to return wrapper so the wrapper function itself is returned.',
              },
              mistake_diagnosis: {
                id: 'Tanda () di baris 4 langsung mengeksekusi wrapper saat dekorasi berlangsung.',
                en: 'The () on line 4 immediately invokes wrapper during decoration time.',
              },
            },
            {
              id: 'py_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan fitur modular Python dengan manfaat utamanya.',
                en: 'Match each modular Python feature to its core benefit.',
              },
              pairs: [
                { id: 'p1', left: 'with open(...)', right: { id: 'Menutup file otomatis saat blok selesai', en: 'Auto-closes file when block finishes' } },
                { id: 'p2', left: 'yield', right: { id: 'Iterasi lazy hemat memori', en: 'Memory-efficient lazy iteration' } },
                { id: 'p3', left: '**kwargs', right: { id: 'Menampung argumen bernama dinamis', en: 'Captures dynamic keyword arguments' } },
                { id: 'p4', left: 'json.dumps()', right: { id: 'Mengubah objek Python ke string JSON', en: 'Serializes Python object to JSON text' } },
              ],
              conceptHint: {
                id: 'Ingat dumps = dump string, with = context manager.',
                en: 'Remember dumps = dump string, with = context manager.',
              },
              explanation: {
                id: 'Keempat alat ini adalah pondasi proyek Python berskala menengah hingga produksi.',
                en: 'These four tools form the backbone of clean intermediate and production Python.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali peran yield untuk generator dan json.dumps() untuk serialisasi teks.',
                en: 'Review yield for generators and json.dumps() for text serialization.',
              },
            },
            {
              id: 'py_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih fungsi functools untuk mempertahankan metadata __name__ pada decorator.',
                en: 'Choose the functools decorator that preserves __name__ metadata inside wrappers.',
              },
              codeBefore: 'from functools import wraps\ndef trace(fn):\n    @',
              codeAfter: '(fn)\n    def wrapper(*args):',
              options: ['wraps', 'cache', 'partial', 'reduce'],
              correctAnswer: 'wraps',
              conceptHint: {
                id: 'Nama fungsi ini sudah diimpor tepat di baris pertama.',
                en: 'Look at the helper already imported on line 1.',
              },
              explanation: {
                id: '@wraps(fn) menyalin nama dan docstring fungsi asli ke fungsi wrapper.',
                en: '@wraps(fn) copies the original function name and docstring onto the wrapper.',
              },
              mistake_diagnosis: {
                id: 'cache dipakai untuk memoization, sedangkan wraps menyalin metadata fungsi.',
                en: 'cache memoizes results, while wraps preserves function metadata.',
              },
            },
            {
              id: 'py_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun generator expression untuk menjumlahkan kuadrat angka dalam nums.',
                en: 'Arrange a generator expression summing squares of nums.',
              },
              blocks: ['sum(', 'n * n', 'for n', 'in nums)'],
              correctOrder: ['sum(', 'n * n', 'for n', 'in nums)'],
              conceptHint: {
                id: 'Langsung tulis ekspresi n * n for n in nums di dalam kurung sum(...).',
                en: 'Place n * n for n in nums directly inside sum(...).',
              },
              explanation: {
                id: 'Generator expression di dalam sum() tidak perlu membuat list sementara di RAM.',
                en: 'A generator expression inside sum() avoids allocating an intermediate list in RAM.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar: sum( n * n for n in nums).',
                en: 'Expected order: sum( n * n for n in nums).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u7',
      title: { id: 'OOP Dasar, Algoritma & Ujian Final', en: 'OOP, Mini Algorithms & Final Boss' },
      description: {
        id: 'Bangun kelas Python, pewarisan, algoritma pencarian/frekuensi, lalu taklukkan Ujian Final (+100 XP).',
        en: 'Build Python classes, inheritance, frequency/search algorithms, then conquer the Final Boss (+100 XP).',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 7: OOP & Algoritma Final',
          en: 'Python Unit 7 Cheat Sheet: OOP & Final Algorithms',
        },
        rules: [
          {
            title: { id: 'Kelas & Konstruktor __init__', en: 'Classes & __init__ Constructor' },
            description: {
              id: 'Method __init__(self, ...) menginisialisasi atribut objek saat instansiasi.',
              en: '__init__(self, ...) initializes instance attributes when an object is created.',
            },
            syntax: 'class Coder:\n    def __init__(self, name):\n        self.name = name',
          },
          {
            title: { id: 'Pewarisan & super()', en: 'Inheritance & super()' },
            description: {
              id: 'Subkelas mewarisi kelas induk lewat class Child(Parent): dan memanggil super().__init__().',
              en: 'Subclasses inherit via class Child(Parent): and delegate with super().__init__().',
            },
            syntax: 'class ProCoder(Coder):\n    def __init__(self, name, rank):\n        super().__init__(name)\n        self.rank = rank',
          },
          {
            title: { id: 'Pola Hash Map O(n)', en: 'O(n) Frequency Map Pattern' },
            description: {
              id: 'Hitung frekuensi atau cari pasangan Two Sum dalam satu lintasan memakai dict.',
              en: 'Count frequencies or solve Two Sum in a single pass using a dict.',
            },
            syntax: 'counts = {}\nfor ch in word:\n    counts[ch] = counts.get(ch, 0) + 1',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 7', en: 'Unit 7 Complete Example' },
        exampleCode: 'class ScoreBoard:\n    def __init__(self):\n        self.scores = {}\n    def add(self, user, pts):\n        self.scores[user] = self.scores.get(user, 0) + pts\n    def top(self):\n        return max(self.scores, key=self.scores.get)',
      },
      lessons: [
        {
          id: 'py_u7_l1',
          title: { id: 'Kelas, __init__ & Self', en: 'Classes, __init__ & Self' },
          subtitle: {
            id: 'Merancang cetak biru objek Python dengan atribut dan method.',
            en: 'Design Python object blueprints with attributes and methods.',
          },
          xpReward: 40,
          gemReward: 16,
          questions: [
            {
              id: 'py_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header konstruktor __init__ yang menerima self dan name.',
                en: 'Arrange the __init__ constructor header accepting self and name.',
              },
              blocks: ['def', '__init__', '(self,', 'name):'],
              correctOrder: ['def', '__init__', '(self,', 'name):'],
              conceptHint: {
                id: 'Method kelas selalu diawali def, nama __init__, lalu self sebagai parameter pertama.',
                en: 'Instance methods start with def, __init__, and self as the first parameter.',
              },
              explanation: {
                id: '__init__ otomatis dipanggil saat objek baru dibuat dari kelas.',
                en: '__init__ runs automatically whenever a new instance of the class is constructed.',
              },
              mistake_diagnosis: {
                id: 'self harus selalu menjadi parameter pertama dalam method instance Python.',
                en: 'self must always be the first parameter in Python instance methods.',
              },
            },
            {
              id: 'py_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi baris untuk menyimpan parameter xp sebagai atribut objek.',
                en: 'Fill in the keyword to attach xp as an instance attribute.',
              },
              codeBefore: 'def __init__(self, xp):\n    ',
              codeAfter: '.xp = xp',
              options: ['self', 'this', 'cls', 'obj'],
              correctAnswer: 'self',
              conceptHint: {
                id: 'Python memakai self, bukan this.',
                en: 'Python uses self rather than this.',
              },
              explanation: {
                id: 'self merujuk pada objek spesifik yang sedang diinisialisasi.',
                en: 'self refers to the specific object instance being initialized.',
              },
              mistake_diagnosis: {
                id: 'this dipakai di Java/JS; Python konvensional menggunakan self.',
                en: 'this is used in Java/JS; idiomatic Python uses self.',
              },
            },
            {
              id: 'py_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris method yang lupa menyertakan parameter self.',
                en: 'Tap the method definition that forgot to include the self parameter.',
              },
              codeLines: [
                'class Pet:',
                '    def __init__(self, name):',
                '        self.name = name',
                '    def speak():',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Setiap method instance wajib menerima self sebagai argumen pertama.',
                en: 'Every instance method must declare self as its first argument.',
              },
              explanation: {
                id: 'Memanggil pet.speak() otomatis mengirim pet sebagai argumen pertama, sehingga def speak(self): wajib ditulis.',
                en: 'Calling pet.speak() passes pet automatically, so def speak(self): is required.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 menulis def speak(): tanpa self sehingga akan memicu TypeError saat dipanggil.',
                en: 'Line 4 defines def speak(): without self, raising TypeError on invocation.',
              },
            },
            {
              id: 'py_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan dunder method Python dengan fungsinya.',
                en: 'Match each Python dunder method to its role.',
              },
              pairs: [
                { id: 'p1', left: '__init__', right: { id: 'Menginisialisasi objek baru', en: 'Initializes a newly created object' } },
                { id: 'p2', left: '__str__', right: { id: 'Representasi teks ramah pembaca untuk print()', en: 'Human-readable string for print()' } },
                { id: 'p3', left: '__len__', right: { id: 'Mengaktifkan fungsi len(objek)', en: 'Enables calling len(object)' } },
                { id: 'p4', left: '__eq__', right: { id: 'Menentukan perilaku operator ==', en: 'Defines == equality behavior' } },
              ],
              conceptHint: {
                id: 'Dunder (double underscore) menghubungkan objek ke operator bawaan Python.',
                en: 'Dunder methods hook custom classes into Python built-in operations.',
              },
              explanation: {
                id: 'Dunder method membuat kelas kustom terasa alami layaknya tipe bawaan Python.',
                en: 'Dunder methods make custom objects behave seamlessly like built-in Python types.',
              },
              mistake_diagnosis: {
                id: 'Ingat __str__ untuk tampilan print() dan __len__ untuk len().',
                en: 'Remember __str__ controls print() formatting and __len__ powers len().',
              },
            },
            {
              id: 'py_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih decorator untuk membuat method yang diakses layaknya properti baca-saja.',
                en: 'Pick the decorator that exposes a method as a read-only attribute.',
              },
              codeBefore: '@',
              codeAfter: '\ndef full_name(self):\n    return f"{self.first} {self.last}"',
              options: ['property', 'getter', 'readonly', 'attr'],
              correctAnswer: 'property',
              conceptHint: {
                id: 'Decorator bawaan Python ini memungkinkan akses user.full_name tanpa tanda ().',
                en: 'This built-in decorator enables user.full_name access without parentheses.',
              },
              explanation: {
                id: '@property mengubah method menjadi atribut terhitung yang rapi dan aman.',
                en: '@property turns a method into a clean computed attribute.',
              },
              mistake_diagnosis: {
                id: 'Python menggunakan decorator bawaan @property, bukan @getter.',
                en: 'Python uses the built-in @property decorator, not @getter.',
              },
            },
          ],
        },
        {
          id: 'py_u7_l2',
          title: { id: 'Pewarisan & Polimorfisme', en: 'Inheritance & Polymorphism' },
          subtitle: {
            id: 'Memperluas kelas induk memakai super() dan menimpa method secara bersih.',
            en: 'Extend base classes via super() and override methods cleanly.',
          },
          xpReward: 40,
          gemReward: 16,
          questions: [
            {
              id: 'py_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi kelas Admin yang mewarisi kelas User.',
                en: 'Arrange the declaration for class Admin inheriting from User.',
              },
              blocks: ['(User):', 'class', 'Admin'],
              correctOrder: ['class', 'Admin', '(User):'],
              conceptHint: {
                id: 'Tuliskan nama kelas induk di dalam tanda kurung tepat setelah nama kelas anak.',
                en: 'Place the parent class name in parentheses right after the child class name.',
              },
              explanation: {
                id: 'class Admin(User): membuat Admin mewarisi seluruh method dan atribut User.',
                en: 'class Admin(User): lets Admin inherit all methods and attributes of User.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah class Admin(User):.',
                en: 'The exact syntax is class Admin(User):.',
              },
            },
            {
              id: 'py_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pemanggilan konstruktor kelas induk dari dalam subkelas.',
                en: 'Complete the call that delegates initialization to the parent class.',
              },
              codeBefore: 'def __init__(self, name, level):\n    ',
              codeAfter: '().__init__(name)\n    self.level = level',
              options: ['super', 'parent', 'base', 'self'],
              correctAnswer: 'super',
              conceptHint: {
                id: 'Fungsi bawaan Python 3 ini mengembalikan proxy ke kelas induk.',
                en: 'This Python 3 built-in returns a proxy to the parent class.',
              },
              explanation: {
                id: 'super().__init__(name) menghindari duplikasi inisialisasi di kelas turunan.',
                en: 'super().__init__(name) reuses parent initialization cleanly without duplication.',
              },
              mistake_diagnosis: {
                id: 'Python tidak punya kata kunci parent() atau base(); gunakan super().',
                en: 'Python has no parent() or base() function; always use super().',
              },
            },
            {
              id: 'py_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris pengecekan tipe objek yang menggunakan fungsi salah.',
                en: 'Spot the line using the wrong built-in to check if bot is an instance of Robot.',
              },
              codeLines: [
                'class Robot:',
                '    pass',
                'bot = Robot()',
                'ok = issubclass(bot, Robot)',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'bot adalah objek instance, bukan kelas.',
                en: 'bot is an object instance, not a class.',
              },
              explanation: {
                id: 'Gunakan isinstance(bot, Robot) untuk objek; issubclass() hanya menerima kelas.',
                en: 'Use isinstance(bot, Robot) for instances; issubclass() expects two classes.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 mengirim objek bot ke issubclass(), yang memicu TypeError.',
                en: 'Line 4 passes an instance to issubclass(), raising a TypeError.',
              },
            },
            {
              id: 'py_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan konsep OOP Python dengan penjelasannya.',
                en: 'Match each Python OOP concept to its explanation.',
              },
              pairs: [
                { id: 'p1', left: 'Inheritance', right: { id: 'Subkelas mewarisi sifat kelas induk', en: 'Subclass reuses parent class behavior' } },
                { id: 'p2', left: 'Override', right: { id: 'Subkelas mengganti implementasi method induk', en: 'Subclass redefines an inherited method' } },
                { id: 'p3', left: 'isinstance(x, C)', right: { id: 'Memeriksa apakah objek bertipe C', en: 'Checks whether object is an instance of C' } },
                { id: 'p4', left: '@dataclass', right: { id: 'Otomatis membuat __init__ dan __repr__', en: 'Auto-generates __init__ and __repr__' } },
              ],
              conceptHint: {
                id: '@dataclass dari modul dataclasses menghemat kode boilerplate kelas data.',
                en: '@dataclass from dataclasses removes boilerplate for data-holding classes.',
              },
              explanation: {
                id: 'Kombinasi pewarisan, override, dan dataclass membuat struktur objek Python sangat ekspresif.',
                en: 'Inheritance, method overriding, and dataclasses make Python object modeling crisp.',
              },
              mistake_diagnosis: {
                id: 'Bedakan Inheritance (mewarisi) dan Override (menimpa method induk).',
                en: 'Distinguish Inheritance (reusing parent) from Override (replacing a parent method).',
              },
            },
            {
              id: 'py_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih decorator untuk membuat method statis yang tidak memerlukan self maupun cls.',
                en: 'Choose the decorator for a utility method on a class needing neither self nor cls.',
              },
              codeBefore: '@',
              codeAfter: '\ndef is_valid_id(raw):\n    return len(raw) >= 4',
              options: ['staticmethod', 'classmethod', 'property', 'abstract'],
              correctAnswer: 'staticmethod',
              conceptHint: {
                id: 'Method ini bersifat statis dan tidak mengakses state objek atau kelas.',
                en: 'This method is static and accesses neither instance nor class state.',
              },
              explanation: {
                id: '@staticmethod mengelompokkan fungsi utilitas terkait langsung di dalam namespace kelas.',
                en: '@staticmethod groups related helper logic cleanly inside a class namespace.',
              },
              mistake_diagnosis: {
                id: '@classmethod tetap menerima parameter cls, sedangkan @staticmethod tidak butuh keduanya.',
                en: '@classmethod receives cls, while @staticmethod takes neither self nor cls.',
              },
            },
          ],
        },
        {
          id: 'py_u7_l3',
          title: { id: 'Algoritma Mini & Kompleksitas', en: 'Mini Algorithms & Complexity' },
          subtitle: {
            id: 'Menyelesaikan pencarian biner, frekuensi kata, dan Two Sum secara efisien.',
            en: 'Solve binary search, frequency counting, and Two Sum efficiently.',
          },
          xpReward: 40,
          gemReward: 18,
          questions: [
            {
              id: 'py_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris inti penghitung frekuensi memakai dict.get().',
                en: 'Arrange the core frequency-counter increment using dict.get().',
              },
              blocks: ['counts[ch]', '=', 'counts.get(ch, 0)', '+ 1'],
              correctOrder: ['counts[ch]', '=', 'counts.get(ch, 0)', '+ 1'],
              conceptHint: {
                id: 'Ambil hitungan lama (default 0) lalu tambahkan 1 dan simpan ke counts[ch].',
                en: 'Fetch current count (default 0), add 1, and store back in counts[ch].',
              },
              explanation: {
                id: 'Pola dict.get(ch, 0) + 1 menghitung seluruh frekuensi karakter dalam waktu O(n).',
                en: 'The dict.get(ch, 0) + 1 idiom counts all frequencies in linear O(n) time.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah counts[ch] = counts.get(ch, 0) + 1.',
                en: 'Expected order: counts[ch] = counts.get(ch, 0) + 1.',
              },
            },
            {
              id: 'py_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi rumus titik tengah (mid) pada algoritma Binary Search.',
                en: 'Complete the midpoint formula in Binary Search.',
              },
              codeBefore: 'mid = (left + right) ',
              codeAfter: ' 2',
              options: ['//', '/', '%', '**'],
              correctAnswer: '//',
              conceptHint: {
                id: 'Indeks list wajib berupa bilangan bulat (integer), bukan float.',
                en: 'List indices must be integers, not floating-point numbers.',
              },
              explanation: {
                id: 'Pembagian bulat // memastikan mid adalah indeks integer yang valid untuk arr[mid].',
                en: 'Floor division // ensures mid is a valid integer index for arr[mid].',
              },
              mistake_diagnosis: {
                id: 'Memakai / menghasilkan float seperti 2.5 yang memicu TypeError saat mengindeks list.',
                en: 'Using / produces a float like 2.5 which raises TypeError when indexing a list.',
              },
            },
            {
              id: 'py_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang membuat fungsi rekursif faktorial tidak pernah berhenti.',
                en: 'Spot the line that causes this recursive factorial function to recurse infinitely.',
              },
              codeLines: [
                'def fact(n):',
                '    if n <= 1:',
                '        return 1',
                '    return n * fact(n + 1)',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Panggilan rekursif harus bergerak mendekati base case n <= 1.',
                en: 'Each recursive step must move closer to the base case n <= 1.',
              },
              explanation: {
                id: 'fact(n + 1) menjauh dari 1 hingga RecursionError; seharusnya fact(n - 1).',
                en: 'fact(n + 1) diverges away from 1 until RecursionError; it must be fact(n - 1).',
              },
              mistake_diagnosis: {
                id: 'Baris 4 memanggil fact(n + 1) alih-alih mengurangi n dengan fact(n - 1).',
                en: 'Line 4 calls fact(n + 1) instead of decrementing via fact(n - 1).',
              },
            },
            {
              id: 'py_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan operasi struktur data dengan kompleksitas waktu rata-ratanya.',
                en: 'Match each data structure operation to its average time complexity.',
              },
              pairs: [
                { id: 'p1', left: 'key in my_dict', right: { id: 'O(1) pencarian tabel hash', en: 'O(1) hash table lookup' } },
                { id: 'p2', left: 'Binary Search', right: { id: 'O(log n) membelah dua data terurut', en: 'O(log n) halving sorted data' } },
                { id: 'p3', left: 'x in my_list', right: { id: 'O(n) pemindaian linear', en: 'O(n) linear scan' } },
                { id: 'p4', left: 'sorted(my_list)', right: { id: 'O(n log n) Timsort', en: 'O(n log n) Timsort' } },
              ],
              conceptHint: {
                id: 'dict/set menggunakan hashing O(1), sedangkan list scan memeriksa satu per satu O(n).',
                en: 'dict/set use O(1) hashing, while scanning a list checks items one by one in O(n).',
              },
              explanation: {
                id: 'Memilih struktur data yang tepat sering memberi peningkatan kecepatan paling besar.',
                en: 'Choosing the right data structure often delivers the biggest performance win.',
              },
              mistake_diagnosis: {
                id: 'Ingat Binary Search adalah O(log n) dan Timsort pada sorted() adalah O(n log n).',
                en: 'Remember Binary Search is O(log n) and Timsort in sorted() is O(n log n).',
              },
            },
            {
              id: 'py_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi koleksi deque untuk mengambil elemen paling kiri dalam waktu O(1).',
                en: 'Complete the deque method that removes the leftmost item in O(1) time.',
              },
              codeBefore: 'from collections import deque\nq = deque([10, 20, 30])\nfirst = q.',
              codeAfter: '()',
              options: ['popleft', 'shift', 'dequeue', 'popfirst'],
              correctAnswer: 'popleft',
              conceptHint: {
                id: 'Method deque menggabungkan kata pop dan arah kiri (left).',
                en: 'The deque method combines pop with the direction left.',
              },
              explanation: {
                id: 'q.popleft() berjalan dalam O(1), jauh lebih cepat daripada list.pop(0) yang O(n).',
                en: 'q.popleft() runs in O(1), much faster than O(n) list.pop(0).',
              },
              mistake_diagnosis: {
                id: 'shift dipakai di JavaScript; Python collections.deque memakai popleft().',
                en: 'shift is JavaScript; Python collections.deque uses popleft().',
              },
            },
          ],
        },
        {
          id: 'py_u7_l4',
          title: { id: 'Ujian Final: Master Python', en: 'Final Boss: Python Mastery' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 7 unit Python untuk hadiah +100 XP & +40 Permata.',
            en: 'Ultimate challenge across all 7 Python units for +100 XP & +40 Gems.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'py_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun dictionary comprehension yang memetakan kata ke panjangnya untuk kata > 3 huruf.',
                en: 'Arrange a dict comprehension mapping words longer than 3 chars to their length.',
              },
              blocks: ['{w: len(w)', 'for w in words', 'if len(w) > 3}'],
              correctOrder: ['{w: len(w)', 'for w in words', 'if len(w) > 3}'],
              conceptHint: {
                id: 'Formatnya adalah {kunci: nilai for item in koleksi if kondisi}.',
                en: 'Syntax is {key: value for item in iterable if condition}.',
              },
              explanation: {
                id: 'Dictionary comprehension menggabungkan transformasi dan penyaringan secara deklaratif.',
                en: 'Dict comprehensions combine key-value transformation and filtering declaratively.',
              },
              mistake_diagnosis: {
                id: 'Letakkan pasangan {w: len(w) di awal, lalu loop for, lalu filter if di akhir.',
                en: 'Put {w: len(w) first, then the for loop, and finally the if filter.',
              },
            },
            {
              id: 'py_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi baris Two Sum untuk mengecek apakah pasangan pelengkap sudah dilihat.',
                en: 'Complete the Two Sum lookup checking whether the complement was already seen.',
              },
              codeBefore: 'seen = {}\nfor i, n in enumerate(nums):\n    need = target - n\n    if need ',
              codeAfter: ' seen:\n        return [seen[need], i]',
              options: ['in', '==', 'is', 'has'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Gunakan operator keanggotaan O(1) milik dictionary Python.',
                en: 'Use Python O(1) dictionary membership operator.',
              },
              explanation: {
                id: 'need in seen memeriksa keberadaan kunci dalam O(1), menjadikan Two Sum berjalan dalam O(n).',
                en: 'need in seen checks keys in O(1), solving Two Sum in linear O(n) time.',
              },
              mistake_diagnosis: {
                id: 'Operator in memeriksa keberadaan kunci di dictionary; is memeriksa identitas objek.',
                en: 'in tests key membership in a dict; is tests object identity.',
              },
            },
            {
              id: 'py_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan jebakan klasik mutable default argument pada definisi fungsi ini.',
                en: 'Spot the classic mutable default argument trap in this Python function.',
              },
              codeLines: [
                'def add_item(item, bag=[]):',
                '    bag.append(item)',
                '    return bag',
                'print(add_item("buku"))',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'List kosong [] di header fungsi hanya dibuat sekali dan dipakai bersama antar panggilan.',
                en: 'A default list [] in the signature is created once and shared across all calls.',
              },
              explanation: {
                id: 'Gunakan bag=None lalu buat bag = [] di dalam tubuh fungsi agar setiap panggilan terisolasi.',
                en: 'Default to bag=None and initialize bag = [] inside the body so calls stay isolated.',
              },
              mistake_diagnosis: {
                id: 'Baris 1 memakai bag=[] sebagai default mutable; ubah menjadi bag=None.',
                en: 'Line 1 uses a mutable default bag=[]; replace it with bag=None.',
              },
            },
            {
              id: 'py_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan pola profesional Python dengan skenario terbaiknya.',
                en: 'Match each idiomatic Python pattern to its best scenario.',
              },
              pairs: [
                { id: 'p1', left: 'collections.Counter', right: { id: 'Menghitung frekuensi item dalam satu baris', en: 'Counts item frequencies in one line' } },
                { id: 'p2', left: 'with open() as f', right: { id: 'Menjamin file tertutup aman', en: 'Guarantees safe file closure' } },
                { id: 'p3', left: 'super().__init__()', right: { id: 'Memanggil inisialisasi kelas induk', en: 'Delegates to parent constructor' } },
                { id: 'p4', left: 'set(items)', right: { id: 'Menghapus duplikat secara cepat', en: 'Deduplicates items quickly' } },
              ],
              conceptHint: {
                id: 'Counter adalah subclass dict khusus penghitungan frekuensi.',
                en: 'Counter is a specialized dict subclass built for tallying frequencies.',
              },
              explanation: {
                id: 'Mengetahui idiom pustaka standar Python membuat solusi algoritmik lebih singkat dan bebas bug.',
                en: 'Knowing standard Python idioms makes algorithmic solutions shorter and safer.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali: Counter untuk frekuensi, set() untuk hapus duplikat, with untuk file.',
                en: 'Review: Counter for tallies, set() for deduplication, with for file safety.',
              },
            },
            {
              id: 'py_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi bawaan untuk mengecek apakah SEMUA skor >= 75.',
                en: 'Complete the built-in checking whether ALL scores are >= 75.',
              },
              codeBefore: 'passed = ',
              codeAfter: '(s >= 75 for s in scores)',
              options: ['all', 'any', 'every', 'sum'],
              correctAnswer: 'all',
              conceptHint: {
                id: 'Fungsi ini mengembalikan True hanya jika setiap elemen bernilai benar.',
                en: 'This built-in returns True only when every element evaluates truthy.',
              },
              explanation: {
                id: 'all() melakukan short-circuit begitu menemukan skor pertama yang < 75.',
                en: 'all() short-circuits immediately on the first score below 75.',
              },
              mistake_diagnosis: {
                id: 'any() mengembalikan True jika cukup satu cocok; every() bukan nama fungsi Python.',
                en: 'any() returns True if even one matches; every() is JavaScript, not Python.',
              },
            },
            {
              id: 'py_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris unpacking elemen pertama, tengah, dan terakhir dari list items.',
                en: 'Arrange starred unpacking to grab first, middle, and last items.',
              },
              blocks: ['first,', '*mid,', 'last', '=', 'items'],
              correctOrder: ['first,', '*mid,', 'last', '=', 'items'],
              conceptHint: {
                id: 'Variabel bertanda * di tengah menyerap semua sisa elemen sebagai list.',
                en: 'The starred variable in the middle absorbs all remaining elements into a list.',
              },
              explanation: {
                id: 'first, *mid, last = items memecah urutan panjang secara bersih tanpa menghitung indeks manual.',
                en: 'first, *mid, last = items unpacks arbitrary sequences cleanly without manual indexing.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah first, *mid, last = items.',
                en: 'Expected order: first, *mid, last = items.',
              },
            },
          ],
        },
      ],
    },
  ],
};

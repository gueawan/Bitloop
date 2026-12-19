import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { pythonExpansion } from './expansions/pythonExpansion';
import { pythonAdvanced } from './expansions/pythonAdvanced';
import { pythonMastery } from './expansions/pythonMastery';
import { pythonCapstone } from './expansions/pythonCapstone';

const basePythonCourse: Course = {
  id: 'python_basics',
  languageKey: 'python',
  title: { id: 'Python', en: 'Python' },
  subtitle: {
    id: 'Sintaks ringkas, logika percabangan, fungsi, dan struktur data modern.',
    en: 'Clean syntax, control flow, functions, and core data structures.',
  },
  units: [
    {
      id: 'py_u1',
      title: { id: 'Dasar Sintaks & Variabel', en: 'Basics & Variables' },
      description: {
        id: 'Kuasai output print(), penamaan variabel, tipe data dasar, dan operasi aritmetika.',
        en: 'Master print() output, variable assignment, core data types, and arithmetic.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 1: Dasar Sintaks',
          en: 'Python Unit 1 Cheat Sheet: Core Basics',
        },
        rules: [
          {
            title: { id: 'Output dengan print()', en: 'Output with print()' },
            description: {
              id: 'Gunakan print() dengan tanda kurung dan tanda kutip untuk string teks.',
              en: 'Call print() with parentheses and quotation marks around text strings.',
            },
            syntax: 'print("Halo Bitloop")',
          },
          {
            title: { id: 'Variabel Dinamis', en: 'Dynamic Variables' },
            description: {
              id: 'Isi nilai variabel memakai tanda sama dengan tunggal (=) tanpa deklarasi tipe.',
              en: 'Assign values with a single equals sign (=) with no type keyword required.',
            },
            syntax: 'age = 20\nname = "Dina"\nis_ready = True',
          },
          {
            title: { id: 'String Format (f-string)', en: 'Formatted Strings (f-strings)' },
            description: {
              id: 'Awali string dengan huruf f lalu sisipkan ekspresi di dalam kurung kurawal.',
              en: 'Prefix a string with f and embed variables inside curly braces.',
            },
            syntax: 'print(f"Skor: {age}")',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode: 'student = "Nadia"\nscore = 95\nbonus = 5\nprint(f"{student}: {score + bonus}")',
      },
      lessons: [
        {
          id: 'py_u1_l1',
          title: { id: 'Output & Variabel', en: 'Output & Variables' },
          subtitle: {
            id: 'Mencetak teks ke konsol dan menyimpan nilai pertama kamu.',
            en: 'Print text to the console and store your first values.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'py_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun blok untuk menampilkan teks "Halo Python" ke layar.',
                en: 'Arrange the blocks to print "Halo Python" to the screen.',
              },
              blocks: ['"Halo Python"', 'print', ')', '('],
              correctOrder: ['print', '(', '"Halo Python"', ')'],
              conceptHint: {
                id: 'Pemanggilan fungsi Python 3 dimulai dari nama fungsi lalu tanda kurung buka dan tutup.',
                en: 'Python 3 function calls start with the function name followed by parentheses.',
              },
              explanation: {
                id: 'print adalah fungsi bawaan Python 3 sehingga argumennya harus berada di dalam kurung.',
                en: 'print is a built-in function in Python 3, so its argument belongs inside parentheses.',
              },
            },
            {
              id: 'py_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi baris berikut agar angka 24 tersimpan ke variabel level.',
                en: 'Complete the line to assign 24 to the variable level.',
              },
              codeBefore: 'level ',
              codeAfter: ' 24',
              options: ['=', '==', ':=', '->'],
              correctAnswer: '=',
              conceptHint: {
                id: 'Bedakan operator pengisian nilai tunggal dengan operator perbandingan kesamaan.',
                en: 'Distinguish the single assignment operator from the equality comparison operator.',
              },
              explanation: {
                id: 'Tanda = tunggal menetapkan nilai ke variabel, sedangkan == memeriksa kesamaan dua nilai.',
                en: 'A single = assigns a value to a variable, whereas == tests equality.',
              },
            },
            {
              id: 'py_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memiliki nama variabel tidak valid di Python.',
                en: 'Tap the line that uses an invalid Python variable name.',
              },
              codeLines: [
                'user_name = "Raka"',
                'total2 = 50',
                '2score = 100',
                'print(user_name)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Nama variabel di Python tidak boleh diawali dengan angka.',
                en: 'Python variable names cannot start with a numeric digit.',
              },
              explanation: {
                id: 'Baris 3 (2score) melanggar aturan identifier Python karena dimulai dengan angka.',
                en: 'Line 3 (2score) violates Python identifier rules because it begins with a digit.',
              },
            },
            {
              id: 'py_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan simbol atau tipe dasar Python dengan fungsinya.',
                en: 'Match each Python symbol or basic type to its role.',
              },
              pairs: [
                { id: 'm1', left: 'print()', right: { id: 'Menampilkan teks ke konsol', en: 'Prints output to console' } },
                { id: 'm2', left: '#', right: { id: 'Memulai komentar satu baris', en: 'Starts a single-line comment' } },
                { id: 'm3', left: 'str', right: { id: 'Tipe data teks', en: 'Text string type' } },
                { id: 'm4', left: 'int', right: { id: 'Bilangan bulat', en: 'Whole integer number' } },
              ],
              conceptHint: {
                id: 'Tanda pagar menandai catatan programmer, dan int/str adalah nama tipe bawaan.',
                en: 'The hash symbol marks programmer notes, while int and str are built-in types.',
              },
              explanation: {
                id: 'print() mencetak output, # memulai komentar, str menyimpan teks, dan int menyimpan bilangan bulat.',
                en: 'print() outputs values, # starts a comment, str holds text, and int holds whole numbers.',
              },
            },
            {
              id: 'py_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk memeriksa tipe data dari variabel score.',
                en: 'Complete the built-in call to inspect the data type of score.',
              },
              codeBefore: 'print(',
              codeAfter: '(score))',
              options: ['type', 'typeof', 'kind', 'class'],
              correctAnswer: 'type',
              conceptHint: {
                id: 'Python memakai fungsi pendek empat huruf untuk mengecek tipe objek.',
                en: 'Python uses a four-letter built-in function to check an object type.',
              },
              explanation: {
                id: 'type(obj) mengembalikan tipe data dari sebuah objek di Python, misalnya <class "int">.',
                en: 'type(obj) returns the runtime class type of any Python value.',
              },
            },
          ],
        },
        {
          id: 'py_u1_l2',
          title: { id: 'Tipe Data & Operasi', en: 'Data Types & Operators' },
          subtitle: {
            id: 'Angka float, boolean, f-string, dan konversi tipe.',
            en: 'Floats, booleans, f-strings, and type conversion.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'py_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun f-string untuk mencetak nilai variabel xp.',
                en: 'Arrange the blocks to print an f-string showing xp.',
              },
              blocks: ['{xp}', 'f"XP: ', 'print(', '")'],
              correctOrder: ['print(', 'f"XP: ', '{xp}', '")'],
              conceptHint: {
                id: 'Huruf f ditulis tepat sebelum tanda kutip pembuka string.',
                en: 'Place the letter f right before the opening quote of the string.',
              },
              explanation: {
                id: 'f-string mengevaluasi ekspresi di dalam kurung kurawal {} dan menggabungkannya ke teks.',
                en: 'An f-string evaluates expressions inside {} braces and formats them into the string.',
              },
            },
            {
              id: 'py_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator pembagian bulat (floor division) agar 7 dibagi 2 menghasilkan 3.',
                en: 'Choose the floor division operator so 7 divided by 2 yields 3.',
              },
              codeBefore: 'result = 7 ',
              codeAfter: ' 2',
              options: ['//', '/', '%', '**'],
              correctAnswer: '//',
              conceptHint: {
                id: 'Satu garis miring (/) selalu menghasilkan float (3.5).',
                en: 'A single slash (/) always produces a float (3.5).',
              },
              explanation: {
                id: 'Operator // membagi dua bilangan dan membulatkan hasilnya ke bawah menjadi bilangan bulat.',
                en: 'The // operator divides two numbers and rounds down to an integer quotient.',
              },
            },
            {
              id: 'py_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris dengan penulisan nilai boolean yang salah di Python.',
                en: 'Find the line with an invalid boolean literal in Python.',
              },
              codeLines: [
                'is_offline = True',
                'has_key = False',
                'is_active = true',
                'print(is_offline)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Nilai boolean Python peka huruf besar di karakter pertamanya.',
                en: 'Python boolean literals are capitalized on their first letter.',
              },
              explanation: {
                id: 'Boolean Python wajib ditulis True atau False dengan huruf kapital awal, bukan true huruf kecil.',
                en: 'Python booleans must be capitalized as True or False, not lowercase true.',
              },
            },
            {
              id: 'py_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator atau fungsi konversi Python dengan hasilnya.',
                en: 'Match each Python operator or conversion function to its result.',
              },
              pairs: [
                { id: 'm1', left: '2 ** 3', right: { id: 'Perpangkatan menghasilkan 8', en: 'Exponentiation yielding 8' } },
                { id: 'm2', left: '10 % 3', right: { id: 'Sisa bagi menghasilkan 1', en: 'Modulo remainder yielding 1' } },
                { id: 'm3', left: 'int("42")', right: { id: 'Mengubah teks menjadi angka 42', en: 'Converts string into integer 42' } },
                { id: 'm4', left: 'float(5)', right: { id: 'Mengubah angka menjadi 5.0', en: 'Converts integer into 5.0' } },
              ],
              conceptHint: {
                id: 'Dua bintang (**) berarti pangkat, dan % menghasilkan sisa pembagian.',
                en: 'Double asterisks (**) compute powers, and % computes remainders.',
              },
              explanation: {
                id: '** menghitung pangkat, % mengambil sisa bagi, serta int() dan float() mengonversi tipe angka.',
                en: '** computes powers, % returns remainder, and int()/float() convert numeric types.',
              },
            },
            {
              id: 'py_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ubah angka 100 menjadi string agar dapat digabungkan dengan teks.',
                en: 'Convert 100 into a string so it can be concatenated with text.',
              },
              codeBefore: 'label = "Skor: " + ',
              codeAfter: '(100)',
              options: ['str', 'text', 'string', 'chr'],
              correctAnswer: 'str',
              conceptHint: {
                id: 'Nama fungsi konversi teks sama dengan nama tipe string di Python.',
                en: 'The string conversion function shares the same 3-letter name as the text type.',
              },
              explanation: {
                id: 'Python tidak menggabungkan str dan int secara otomatis; str(100) mengubah angka menjadi teks terlebih dahulu.',
                en: 'Python does not implicitly join str and int; str(100) converts the integer to text first.',
              },
            },
          ],
        },
        {
          id: 'py_u1_l3',
          title: { id: 'Ujian Unit 1: Dasar Python', en: 'Unit 1 Checkpoint: Python Basics' },
          subtitle: {
            id: 'Uji pemahaman sintaks, variabel, dan tipe data untuk membuka Unit 2.',
            en: 'Prove your basics mastery to unlock Unit 2.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris untuk mengonversi input string "15" menjadi bilangan bulat.',
                en: 'Arrange the blocks to convert the string "15" into an integer.',
              },
              blocks: ['int(', '"15"', 'count =', ')'],
              correctOrder: ['count =', 'int(', '"15"', ')'],
              conceptHint: {
                id: 'Variabel penerima berada di sebelah kiri tanda sama dengan.',
                en: 'The target variable goes on the left side of the equals sign.',
              },
              explanation: {
                id: 'count = int("15") memanggil fungsi int() untuk memparsing teks angka sebelum menyimpannya.',
                en: 'count = int("15") parses the numeric string with int() before storing it.',
              },
            },
            {
              id: 'py_u1_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan TypeError saat menggabungkan teks dan angka.',
                en: 'Tap the line that triggers a TypeError when joining text and an integer.',
              },
              codeLines: [
                'name = "Sari"',
                'xp = 50',
                'msg = name + xp',
                'print(msg)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Periksa operasi penjumlahan antara variabel str dan variabel int.',
                en: 'Inspect the addition operation combining a str variable and an int variable.',
              },
              explanation: {
                id: 'Baris 3 menggabungkan str dan int dengan +. Gunakan f"{name}{xp}" atau str(xp).',
                en: 'Line 3 adds a str and an int directly. Use an f-string or str(xp) instead.',
              },
            },
            {
              id: 'py_u1_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi ekspresi agar 3 pangkat 4 menghasilkan 81.',
                en: 'Complete the expression so 3 raised to the power of 4 equals 81.',
              },
              codeBefore: 'power = 3 ',
              codeAfter: ' 4',
              options: ['**', '^', '*', '//'],
              correctAnswer: '**',
              conceptHint: {
                id: 'Simbol ^ di Python adalah XOR bit, bukan perpangkatan.',
                en: 'In Python, ^ is bitwise XOR rather than exponentiation.',
              },
              explanation: {
                id: 'Python menggunakan operator ** untuk perpangkatan, sehingga 3 ** 4 bernilai 81.',
                en: 'Python uses ** for exponentiation, so 3 ** 4 evaluates to 81.',
              },
            },
            {
              id: 'py_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan nilai literal Python dengan tipe datanya.',
                en: 'Match each Python literal value to its data type.',
              },
              pairs: [
                { id: 'm1', left: '3.14', right: { id: 'float', en: 'float' } },
                { id: 'm2', left: 'False', right: { id: 'bool', en: 'bool' } },
                { id: 'm3', left: '"Bitloop"', right: { id: 'str', en: 'str' } },
                { id: 'm4', left: 'None', right: { id: 'NoneType (nilai kosong)', en: 'NoneType (empty value)' } },
              ],
              conceptHint: {
                id: 'Angka bertitik adalah float, dan None menandakan ketiadaan nilai.',
                en: 'Numbers with decimals are floats, and None represents the absence of a value.',
              },
              explanation: {
                id: '3.14 adalah float, False adalah bool, "Bitloop" adalah str, dan None bertipe NoneType.',
                en: '3.14 is float, False is bool, "Bitloop" is str, and None is NoneType.',
              },
            },
            {
              id: 'py_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kode untuk membaca panjang teks "Bitloop" (hasilnya 7).',
                en: 'Complete the call to measure the length of "Bitloop" (returns 7).',
              },
              codeBefore: 'size = ',
              codeAfter: '("Bitloop")',
              options: ['len', 'length', 'size', 'count'],
              correctAnswer: 'len',
              conceptHint: {
                id: 'Fungsi bawaan Python untuk panjang objek hanya terdiri dari tiga huruf.',
                en: 'Python uses a three-letter built-in function to get an object length.',
              },
              explanation: {
                id: 'len() menghitung jumlah karakter pada string maupun jumlah elemen pada koleksi.',
                en: 'len() returns the number of characters in a string or items in a collection.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u2',
      title: { id: 'Logika, Percabangan & Perulangan', en: 'Control Flow & Loops' },
      description: {
        id: 'Buat keputusan dengan if/elif/else, operator logika, serta ulangi tugas dengan for dan while.',
        en: 'Make decisions with if/elif/else, logical operators, and repeat tasks with for and while.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 2: Percabangan & Loop',
          en: 'Python Unit 2 Cheat Sheet: Control Flow & Loops',
        },
        rules: [
          {
            title: { id: 'Percabangan if / elif / else', en: 'if / elif / else Branching' },
            description: {
              id: 'Akhiri setiap header kondisi dengan titik dua (:) dan beri indentasi 4 spasi.',
              en: 'End each branch header with a colon (:) and indent the body by 4 spaces.',
            },
            syntax: 'if score >= 80:\n    print("A")\nelif score >= 60:\n    print("B")\nelse:\n    print("C")',
          },
          {
            title: { id: 'Perulangan for dengan range()', en: 'for Loops with range()' },
            description: {
              id: 'range(n) menghasilkan angka dari 0 hingga n - 1.',
              en: 'range(n) yields integers from 0 up to n - 1.',
            },
            syntax: 'for i in range(3):\n    print(i)',
          },
          {
            title: { id: 'Operator Logika Kata', en: 'Word-Based Logical Operators' },
            description: {
              id: 'Python menggunakan kata and, or, dan not daripada simbol && atau ||.',
              en: 'Python uses the words and, or, and not instead of && or ||.',
            },
            syntax: 'if age >= 18 and has_id:\n    print("Masuk")',
          },
        ],
        exampleTitle: { id: 'Contoh Loop & Kondisi', en: 'Loop & Condition Example' },
        exampleCode: 'for num in range(1, 6):\n    if num % 2 == 0:\n        print(num, "genap")',
      },
      lessons: [
        {
          id: 'py_u2_l1',
          title: { id: 'Kondisi if, elif & else', en: 'if, elif & else Conditions' },
          subtitle: {
            id: 'Perbandingan, operator logika and/or/not, dan indentasi blok.',
            en: 'Comparisons, logical and/or/not operators, and block indentation.',
          },
          xpReward: 30,
          gemReward: 12,
          questions: [
            {
              id: 'py_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header percabangan untuk mengecek apakah score minimal 75.',
                en: 'Arrange the blocks to check whether score is at least 75.',
              },
              blocks: ['75', 'if', ':', 'score >='],
              correctOrder: ['if', 'score >=', '75', ':'],
              conceptHint: {
                id: 'Setiap pernyataan if di Python harus ditutup dengan titik dua.',
                en: 'Every Python if header must end with a colon.',
              },
              explanation: {
                id: 'if score >= 75: memeriksa apakah score lebih besar atau sama dengan 75 sebelum menjalankan blok.',
                en: 'if score >= 75: tests whether score is greater than or equal to 75 before running the block.',
              },
            },
            {
              id: 'py_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci cabang kondisi kedua di Python.',
                en: 'Fill in the keyword for a second conditional branch in Python.',
              },
              codeBefore: 'if x > 10:\n    print("Besar")\n',
              codeAfter: ' x > 5:\n    print("Sedang")',
              options: ['elif', 'else if', 'elseif', 'when'],
              correctAnswer: 'elif',
              conceptHint: {
                id: 'Python menyingkat "else if" menjadi satu kata empat huruf.',
                en: 'Python shortens "else if" into a single four-letter keyword.',
              },
              explanation: {
                id: 'elif adalah singkatan resmi else if di Python untuk memeriksa kondisi alternatif berikutnya.',
                en: 'elif is Python syntax for else if to test the next alternative condition.',
              },
            },
            {
              id: 'py_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan SyntaxError pada percabangan ini.',
                en: 'Tap the line that causes a SyntaxError in this conditional.',
              },
              codeLines: [
                'hearts = 5',
                'if hearts > 0',
                '    print("Siap belajar")',
                'print("Selesai")',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Perhatikan akhir baris pernyataan if.',
                en: 'Look at the end of the if statement header.',
              },
              explanation: {
                id: 'Baris 2 kekurangan tanda titik dua (:) di akhir pernyataan if.',
                en: 'Line 2 is missing a colon (:) at the end of the if header.',
              },
            },
            {
              id: 'py_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator perbandingan dan logika Python dengan maknanya.',
                en: 'Match each Python comparison or logical operator to its meaning.',
              },
              pairs: [
                { id: 'm1', left: '!=', right: { id: 'Tidak sama dengan', en: 'Not equal to' } },
                { id: 'm2', left: '==', right: { id: 'Sama dengan', en: 'Equal to' } },
                { id: 'm3', left: 'and', right: { id: 'Benar jika keduanya benar', en: 'True if both sides are true' } },
                { id: 'm4', left: 'not', right: { id: 'Membalik nilai boolean', en: 'Inverts a boolean value' } },
              ],
              conceptHint: {
                id: 'Tanda seru (!) menandakan negasi pada perbandingan !=.',
                en: 'The exclamation mark indicates negation in !=.',
              },
              explanation: {
                id: '== mengecek kesamaan, != mengecek ketidaksamaan, and menuntut dua kondisi benar, dan not membalik boolean.',
                en: '== tests equality, != tests inequality, and requires both true, and not negates booleans.',
              },
            },
            {
              id: 'py_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator logika agar syarat terpenuhi jika salah satu kondisi benar.',
                en: 'Choose the logical operator that succeeds if at least one condition is true.',
              },
              codeBefore: 'if is_admin ',
              codeAfter: ' is_editor:\n    print("Akses dibuka")',
              options: ['or', '||', 'and', 'xor'],
              correctAnswer: 'or',
              conceptHint: {
                id: 'Python tidak memakai simbol || untuk logika ATAU.',
                en: 'Python does not use || symbols for logical OR.',
              },
              explanation: {
                id: 'Kata kunci or menghasilkan True jika minimal satu dari dua kondisi bernilai True.',
                en: 'The or keyword evaluates to True when at least one side is True.',
              },
            },
          ],
        },
        {
          id: 'py_u2_l2',
          title: { id: 'Perulangan for & while', en: 'for & while Loops' },
          subtitle: {
            id: 'Iterasi dengan range(), kondisi while, break, dan continue.',
            en: 'Iterate with range(), while conditions, break, and continue.',
          },
          xpReward: 30,
          gemReward: 12,
          questions: [
            {
              id: 'py_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perulangan for untuk mengulang 5 kali memakai variabel i.',
                en: 'Arrange a for loop to iterate 5 times using variable i.',
              },
              blocks: ['range(5)', 'for', 'in', ':', 'i'],
              correctOrder: ['for', 'i', 'in', 'range(5)', ':'],
              conceptHint: {
                id: 'Polanya adalah for <nama> in <koleksi>:',
                en: 'The pattern is for <name> in <iterable>:',
              },
              explanation: {
                id: 'for i in range(5): menjalankan blok untuk nilai i dari 0 sampai 4.',
                en: 'for i in range(5): runs the indented body for i values 0 through 4.',
              },
            },
            {
              id: 'py_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk menghentikan perulangan seketika.',
                en: 'Fill in the keyword to stop a loop immediately.',
              },
              codeBefore: 'for n in range(10):\n    if n == 4:\n        ',
              codeAfter: '',
              options: ['break', 'stop', 'exit', 'skip'],
              correctAnswer: 'break',
              conceptHint: {
                id: 'Kata kunci ini keluar penuh dari loop saat ini.',
                en: 'This keyword exits the enclosing loop completely.',
              },
              explanation: {
                id: 'break langsung keluar dari perulangan terdekat ketika kondisi tertentu tercapai.',
                en: 'break exits the innermost loop immediately once the condition is met.',
              },
            },
            {
              id: 'py_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyebabkan perulangan while berjalan tanpa henti.',
                en: 'Find the line that causes this while loop to run forever.',
              },
              codeLines: [
                'n = 3',
                'while n > 0:',
                '    print(n)',
                '    n = n + 1',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Perhatikan arah perubahan nilai n terhadap syarat n > 0.',
                en: 'Check how n changes relative to the loop condition n > 0.',
              },
              explanation: {
                id: 'Baris 4 menambah n terus-menerus sehingga n > 0 selalu benar. Seharusnya n = n - 1.',
                en: 'Line 4 increments n so n > 0 stays true forever. It should decrement with n = n - 1.',
              },
            },
            {
              id: 'py_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan perintah kontrol perulangan Python dengan perilakunya.',
                en: 'Match each Python loop construct to its behavior.',
              },
              pairs: [
                { id: 'm1', left: 'range(1, 4)', right: { id: 'Menghasilkan angka 1, 2, 3', en: 'Produces numbers 1, 2, 3' } },
                { id: 'm2', left: 'continue', right: { id: 'Lompat ke iterasi berikutnya', en: 'Skips to the next iteration' } },
                { id: 'm3', left: 'break', right: { id: 'Keluar dari loop sepenuhnya', en: 'Exits the loop completely' } },
                { id: 'm4', left: 'while', right: { id: 'Mengulang selama kondisi True', en: 'Repeats while condition is True' } },
              ],
              conceptHint: {
                id: 'Batas akhir pada range(start, stop) tidak ikut dimasukkan.',
                en: 'The stop argument in range(start, stop) is exclusive.',
              },
              explanation: {
                id: 'range(1, 4) berhenti sebelum 4, continue melewati sisa iterasi, break menghentikan loop, dan while mengecek kondisi.',
                en: 'range(1, 4) stops before 4, continue skips the rest of the turn, break exits, and while checks a condition.',
              },
            },
            {
              id: 'py_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lewati angka ganjil dan lanjutkan langsung ke iterasi berikutnya.',
                en: 'Skip odd numbers and jump straight to the next loop iteration.',
              },
              codeBefore: 'for n in range(6):\n    if n % 2 != 0:\n        ',
              codeAfter: '\n    print(n)',
              options: ['continue', 'break', 'pass', 'next'],
              correctAnswer: 'continue',
              conceptHint: {
                id: 'Kita tidak ingin menghentikan seluruh loop, hanya melewati print(n) untuk giliran ini.',
                en: 'We want to skip print(n) for this turn without ending the loop.',
              },
              explanation: {
                id: 'continue melompati baris tersisa pada iterasi saat ini lalu langsung melanjutkan ke elemen berikutnya.',
                en: 'continue skips remaining lines in the current iteration and moves to the next item.',
              },
            },
          ],
        },
        {
          id: 'py_u2_l3',
          title: { id: 'Ujian Unit 2: Kontrol Alur', en: 'Unit 2 Checkpoint: Control Flow' },
          subtitle: {
            id: 'Selesaikan tantangan kondisi dan loop untuk membuka Unit 3.',
            en: 'Pass the control flow challenge to unlock Unit 3.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun loop while yang berjalan selama lives lebih dari 0.',
                en: 'Arrange a while loop that runs as long as lives is greater than 0.',
              },
              blocks: ['lives > 0', ':', 'while'],
              correctOrder: ['while', 'lives > 0', ':'],
              conceptHint: {
                id: 'Awali dengan while, diikuti kondisi boolean, lalu titik dua.',
                en: 'Start with while, follow with the boolean condition, then end with a colon.',
              },
              explanation: {
                id: 'while lives > 0: terus mengeksekusi blok terindentasi selama lives bernilai positif.',
                en: 'while lives > 0: keeps executing its indented body while lives stays positive.',
              },
            },
            {
              id: 'py_u2_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan operator logika tidak valid di Python.',
                en: 'Find the line that uses an invalid logical operator in Python.',
              },
              codeLines: [
                'age = 20',
                'has_pass = True',
                'if age >= 18 && has_pass:',
                '    print("Selamat datang")',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Python tidak memakai && dari C atau JavaScript.',
                en: 'Python does not use && from C or JavaScript.',
              },
              explanation: {
                id: 'Baris 3 memakai && yang bukan sintaks Python. Ganti dengan kata kunci and.',
                en: 'Line 3 uses && which is invalid in Python. Replace it with the keyword and.',
              },
            },
            {
              id: 'py_u2_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi header loop untuk mengunjungi setiap huruf pada kata "kode".',
                en: 'Complete the loop header to visit each letter in "kode".',
              },
              codeBefore: 'for ch ',
              codeAfter: ' "kode":\n    print(ch)',
              options: ['in', 'of', 'from', 'inside'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Python memakai kata kunci keanggotaan dua huruf pada perulangan for.',
                en: 'Python uses a two-letter membership keyword inside for loops.',
              },
              explanation: {
                id: 'for ch in "kode": mengiterasi setiap karakter di dalam string secara berurutan.',
                en: 'for ch in "kode": iterates through every character in the string sequentially.',
              },
            },
            {
              id: 'py_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi kondisi Python dengan hasil evaluasinya.',
                en: 'Match each Python boolean expression to its evaluated value.',
              },
              pairs: [
                { id: 'm1', left: 'not False', right: { id: 'True', en: 'True' } },
                { id: 'm2', left: '5 == 5 and 2 > 9', right: { id: 'False', en: 'False' } },
                { id: 'm3', left: '3 < 1 or 4 == 4', right: { id: 'True (salah satu benar)', en: 'True (one side holds)' } },
                { id: 'm4', left: 'pass', right: { id: 'Blok kosong tanpa aksi', en: 'No-op placeholder statement' } },
              ],
              conceptHint: {
                id: 'Operator and butuh kedua sisi True; pass dipakai agar blok kosong tetap valid.',
                en: 'and requires both sides True; pass keeps an empty block syntactically valid.',
              },
              explanation: {
                id: 'not False menjadi True, and gagal jika satu sisi False, or cukup satu True, dan pass adalah pernyataan kosong.',
                en: 'not False is True, and fails if either side is False, or needs one True, and pass is a no-op.',
              },
            },
            {
              id: 'py_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pemanggilan range agar mencetak 0, 2, 4 (langkah 2).',
                en: 'Complete range so it yields 0, 2, 4 with a step of 2.',
              },
              codeBefore: 'for n in range(0, 6, ',
              codeAfter: '):\n    print(n)',
              options: ['2', '1', '0', '3'],
              correctAnswer: '2',
              conceptHint: {
                id: 'Argumen ketiga pada range(start, stop, step) menentukan loncatan angka.',
                en: 'The third argument of range(start, stop, step) sets the increment size.',
              },
              explanation: {
                id: 'range(0, 6, 2) melompat 2 angka setiap langkah sehingga menghasilkan 0, 2, dan 4.',
                en: 'range(0, 6, 2) steps by 2 each turn, yielding 0, 2, and 4.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u3',
      title: { id: 'Fungsi, Struktur Data & Studi Kasus', en: 'Functions & Data Structures' },
      description: {
        id: 'Definisikan fungsi reusable dengan def, kelola list dan dictionary, serta pecahkan kasus nyata.',
        en: 'Define reusable def functions, work with lists and dictionaries, and solve practical cases.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 3: Fungsi & Koleksi',
          en: 'Python Unit 3 Cheat Sheet: Functions & Collections',
        },
        rules: [
          {
            title: { id: 'Fungsi def & return', en: 'def Functions & return' },
            description: {
              id: 'Gunakan def untuk mendeklarasikan fungsi dan return untuk mengembalikan hasil.',
              en: 'Declare functions with def and send values back with return.',
            },
            syntax: 'def add(a, b):\n    return a + b',
          },
          {
            title: { id: 'Daftar (List)', en: 'Lists' },
            description: {
              id: 'Indeks list dimulai dari 0; gunakan append() untuk menambah elemen di akhir.',
              en: 'List indices start at 0; call append() to add an element at the end.',
            },
            syntax: 'nums = [10, 20]\nnums.append(30)',
          },
          {
            title: { id: 'Kamus (Dictionary)', en: 'Dictionaries' },
            description: {
              id: 'Simpan pasangan kunci: nilai di dalam kurung kurawal {}.',
              en: 'Store key: value pairs inside curly braces {}.',
            },
            syntax: 'user = {"name": "Raka", "xp": 120}\nprint(user["name"])',
          },
        ],
        exampleTitle: { id: 'Contoh Fungsi & Dictionary', en: 'Function & Dictionary Example' },
        exampleCode: 'def total_xp(scores):\n    return sum(scores)\n\nprint(total_xp([25, 30, 50]))',
      },
      lessons: [
        {
          id: 'py_u3_l1',
          title: { id: 'Fungsi def & Return', en: 'def Functions & Return' },
          subtitle: {
            id: 'Membuat fungsi berparameter, nilai default, dan nilai balik.',
            en: 'Build parameterized functions, default values, and return statements.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'py_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header fungsi bernama greet dengan parameter name.',
                en: 'Arrange a function header named greet accepting parameter name.',
              },
              blocks: ['(name)', 'def', ':', 'greet'],
              correctOrder: ['def', 'greet', '(name)', ':'],
              conceptHint: {
                id: 'Awali deklarasi fungsi Python dengan kata kunci def dan akhiri titik dua.',
                en: 'Begin Python function declarations with def and end with a colon.',
              },
              explanation: {
                id: 'def greet(name): mendefinisikan fungsi bernama greet yang menerima satu argumen name.',
                en: 'def greet(name): defines a function named greet accepting a single name parameter.',
              },
            },
            {
              id: 'py_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pernyataan agar fungsi mengembalikan hasil kali a dan b.',
                en: 'Complete the statement so the function returns the product of a and b.',
              },
              codeBefore: 'def multiply(a, b):\n    ',
              codeAfter: ' a * b',
              options: ['return', 'print', 'send', 'output'],
              correctAnswer: 'return',
              conceptHint: {
                id: 'print hanya menulis ke layar tanpa mengirim nilai balik ke pemanggil.',
                en: 'print only displays output and does not hand a value back to the caller.',
              },
              explanation: {
                id: 'return menghentikan fungsi dan mengirimkan nilai hasil perhitungan kembali ke pemanggil.',
                en: 'return exits the function and hands the computed result back to the caller.',
              },
            },
            {
              id: 'py_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyebabkan IndentationError pada definisi fungsi ini.',
                en: 'Find the line that causes an IndentationError in this function.',
              },
              codeLines: [
                'def double(x):',
                'return x * 2',
                'result = double(4)',
                'print(result)',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Isi di dalam fungsi Python harus menjorok ke dalam.',
                en: 'Statements inside a Python function body must be indented.',
              },
              explanation: {
                id: 'Baris 2 (return x * 2) tidak memiliki indentasi di dalam blok fungsi def.',
                en: 'Line 2 (return x * 2) lacks indentation inside the def function block.',
              },
            },
            {
              id: 'py_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep fungsi Python dengan penjelasannya.',
                en: 'Match each Python function concept to its description.',
              },
              pairs: [
                { id: 'm1', left: 'def', right: { id: 'Mendefinisikan fungsi baru', en: 'Defines a new function' } },
                { id: 'm2', left: 'return', right: { id: 'Mengirim nilai balik fungsi', en: 'Returns a value from a function' } },
                { id: 'm3', left: 'def hi(n="Tim"):', right: { id: 'Parameter dengan nilai default', en: 'Parameter with a default value' } },
                { id: 'm4', left: 'None', right: { id: 'Nilai balik jika tanpa return', en: 'Returned when no return is given' } },
              ],
              conceptHint: {
                id: 'Fungsi tanpa perintah return tetap mengembalikan nilai khusus None.',
                en: 'A function without a return statement implicitly returns None.',
              },
              explanation: {
                id: 'def membuat fungsi, return mengirim nilai, n="Tim" memberi default, dan fungsi tanpa return menghasilkan None.',
                en: 'def declares functions, return sends results, n="Tim" sets a default, and omitting return yields None.',
              },
            },
            {
              id: 'py_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Panggil fungsi calc_xp dengan argumen 40.',
                en: 'Call the calc_xp function passing 40 as its argument.',
              },
              codeBefore: 'earned = ',
              codeAfter: '(40)',
              options: ['calc_xp', 'def calc_xp', 'call calc_xp', 'run calc_xp'],
              correctAnswer: 'calc_xp',
              conceptHint: {
                id: 'Saat memanggil fungsi, tulis langsung namanya diikuti tanda kurung.',
                en: 'To call a function, write its name directly followed by parentheses.',
              },
              explanation: {
                id: 'def hanya dipakai saat mendefinisikan fungsi, sedangkan pemanggilan cukup menulis calc_xp(40).',
                en: 'def is only used when defining a function; calling it simply uses calc_xp(40).',
              },
            },
          ],
        },
        {
          id: 'py_u3_l2',
          title: { id: 'List & Dictionary', en: 'Lists & Dictionaries' },
          subtitle: {
            id: 'Mengakses elemen indeks, append(), dan pasangan kunci-nilai dict.',
            en: 'Access indexed elements, append(), and dictionary key-value pairs.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'py_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk menambahkan "SQL" ke akhir list langs.',
                en: 'Arrange the blocks to append "SQL" to the end of the langs list.',
              },
              blocks: ['("SQL")', 'langs', '.append'],
              correctOrder: ['langs', '.append', '("SQL")'],
              conceptHint: {
                id: 'Metode list dipanggil memakai tanda titik setelah nama list.',
                en: 'List methods are called using dot notation after the list name.',
              },
              explanation: {
                id: 'langs.append("SQL") menambahkan item baru tepat di posisi terakhir list.',
                en: 'langs.append("SQL") inserts the new element at the end of the list.',
              },
            },
            {
              id: 'py_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil elemen terakhir dari list items menggunakan indeks negatif Python.',
                en: 'Access the last item of items using Python negative indexing.',
              },
              codeBefore: 'last_item = items[',
              codeAfter: ']',
              options: ['-1', '0', 'last', 'end'],
              correctAnswer: '-1',
              conceptHint: {
                id: 'Indeks 0 mengambil elemen pertama; indeks negatif menghitung dari belakang.',
                en: 'Index 0 grabs the first element; negative indices count from the end.',
              },
              explanation: {
                id: 'items[-1] adalah cara cepat dan aman di Python untuk mengambil elemen terakhir list.',
                en: 'items[-1] is the standard Python shorthand for accessing the final list element.',
              },
            },
            {
              id: 'py_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memicu IndexError karena indeks melebihi panjang list.',
                en: 'Tap the line that raises an IndexError for an out-of-range index.',
              },
              codeLines: [
                'tools = ["git", "python", "sql"]',
                'first = tools[0]',
                'last = tools[3]',
                'print(first, last)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'List berisi 3 item memiliki indeks valid 0, 1, dan 2.',
                en: 'A 3-element list has valid indices 0, 1, and 2.',
              },
              explanation: {
                id: 'Baris 3 mengakses tools[3] padahal indeks maksimum untuk 3 elemen adalah 2.',
                en: 'Line 3 accesses tools[3], while the maximum valid index for 3 items is 2.',
              },
            },
            {
              id: 'py_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan struktur data atau metode Python dengan kegunaannya.',
                en: 'Match each Python collection syntax or method to its role.',
              },
              pairs: [
                { id: 'm1', left: '[1, 2, 3]', right: { id: 'List terurut yang dapat diubah', en: 'Mutable ordered list' } },
                { id: 'm2', left: '{"a": 1}', right: { id: 'Dictionary pasangan kunci-nilai', en: 'Key-value dictionary' } },
                { id: 'm3', left: 'dict.get("k")', right: { id: 'Akses nilai aman tanpa KeyError', en: 'Safe lookup without KeyError' } },
                { id: 'm4', left: 'list.pop()', right: { id: 'Menghapus dan mengambil item akhir', en: 'Removes and returns last item' } },
              ],
              conceptHint: {
                id: 'Kurung siku [] membuat list, sedangkan kurung kurawal {"k": v} membuat dictionary.',
                en: 'Square brackets [] create lists, while {"k": v} creates dictionaries.',
              },
              explanation: {
                id: 'List memakai [], dictionary memakai {k: v}, .get() menghindari KeyError, dan .pop() mengeluarkan item terakhir.',
                en: 'Lists use [], dicts use {k: v}, .get() avoids KeyError, and .pop() removes the final element.',
              },
            },
            {
              id: 'py_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil nilai "xp" dari dictionary user.',
                en: 'Retrieve the "xp" value from the user dictionary.',
              },
              codeBefore: 'user = {"name": "Budi", "xp": 80}\npoints = user[',
              codeAfter: ']',
              options: ['"xp"', '1', 'xp', 'value'],
              correctAnswer: '"xp"',
              conceptHint: {
                id: 'Dictionary diakses memakai nama kunci string, bukan nomor indeks.',
                en: 'Dictionaries are looked up by their string key rather than a numeric index.',
              },
              explanation: {
                id: 'user["xp"] membaca nilai yang tersimpan pada kunci "xp", yaitu 80.',
                en: 'user["xp"] retrieves the value associated with the "xp" key, which is 80.',
              },
            },
          ],
        },
        {
          id: 'py_u3_l3',
          title: { id: 'Ujian Unit 3: Studi Kasus Python', en: 'Unit 3 Checkpoint: Python Applied' },
          subtitle: {
            id: 'Gabungkan fungsi, list, dan dictionary dalam ujian akhir kursus Python.',
            en: 'Combine functions, lists, and dictionaries in the final Python checkpoint.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi list comprehension untuk menggandakan setiap x di nums.',
                en: 'Arrange a list comprehension to double each x in nums.',
              },
              blocks: ['for x in nums', 'x * 2', '[', ']'],
              correctOrder: ['[', 'x * 2', 'for x in nums', ']'],
              conceptHint: {
                id: 'List comprehension menulis ekspresi hasil dulu sebelum klausa for.',
                en: 'List comprehensions put the output expression first before the for clause.',
              },
              explanation: {
                id: '[x * 2 for x in nums] membangun list baru secara ringkas dari setiap elemen nums.',
                en: '[x * 2 for x in nums] concisely builds a new list transforming each item in nums.',
              },
            },
            {
              id: 'py_u3_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru memakai tanda kurung untuk mengakses kunci dictionary.',
                en: 'Tap the line that mistakenly uses parentheses to look up a dictionary key.',
              },
              codeLines: [
                'profile = {"lang": "Python", "xp": 90}',
                'lang = profile["lang"]',
                'xp = profile("xp")',
                'print(lang, xp)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Dictionary bukan fungsi; akses kuncinya memakai kurung siku [].',
                en: 'A dictionary is not callable; key lookups require square brackets [].',
              },
              explanation: {
                id: 'Baris 3 menulis profile("xp") yang memicu TypeError. Gunakan profile["xp"].',
                en: 'Line 3 calls profile("xp") causing a TypeError. Use profile["xp"] instead.',
              },
            },
            {
              id: 'py_u3_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi bawaan Python untuk menjumlahkan seluruh angka di list scores.',
                en: 'Use the built-in Python function to total all numbers in scores.',
              },
              codeBefore: 'total = ',
              codeAfter: '(scores)',
              options: ['sum', 'total', 'add_all', 'reduce'],
              correctAnswer: 'sum',
              conceptHint: {
                id: 'Nama fungsi penjumlahan koleksi ini hanya tiga huruf.',
                en: 'This built-in collection aggregation function is just three letters.',
              },
              explanation: {
                id: 'sum(scores) langsung menjumlahkan seluruh elemen numerik di dalam list.',
                en: 'sum(scores) directly adds up all numeric items in an iterable.',
              },
            },
            {
              id: 'py_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas Python dengan hasil kerjanya.',
                en: 'Match each Python utility with what it produces.',
              },
              pairs: [
                { id: 'm1', left: 'sorted(nums)', right: { id: 'Mengembalikan list baru terurut', en: 'Returns a new sorted list' } },
                { id: 'm2', left: 'dict.keys()', right: { id: 'Daftar seluruh kunci dictionary', en: 'View of all dictionary keys' } },
                { id: 'm3', left: 'set([1, 1, 2])', right: { id: 'Menyimpan elemen unik {1, 2}', en: 'Keeps unique items {1, 2}' } },
                { id: 'm4', left: 'max(nums)', right: { id: 'Mencari nilai terbesar', en: 'Finds the largest value' } },
              ],
              conceptHint: {
                id: 'set secara otomatis menghilangkan data duplikat.',
                en: 'A set automatically removes duplicate elements.',
              },
              explanation: {
                id: 'sorted() mengurutkan tanpa mengubah sumber, keys() mengambil kunci, set() menyaring duplikat, dan max() mencari nilai maksimum.',
                en: 'sorted() returns a sorted copy, keys() lists keys, set() deduplicates, and max() finds the highest value.',
              },
            },
            {
              id: 'py_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk mengecek apakah kunci "theme" ada di dalam dict config.',
                en: 'Complete the condition to check whether key "theme" exists in config.',
              },
              codeBefore: 'if "theme" ',
              codeAfter: ' config:\n    print(config["theme"])',
              options: ['in', 'has', 'exists', 'inside'],
              correctAnswer: 'in',
              conceptHint: {
                id: 'Operator keanggotaan Python bekerja pada list, string, dan kunci dictionary.',
                en: 'Python membership checks use the same 2-letter keyword across lists, strings, and dicts.',
              },
              explanation: {
                id: 'Operator in memeriksa apakah suatu kunci terdaftar di dalam dictionary.',
                en: 'The in operator checks whether a key exists in a dictionary.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u4',
      title: { id: 'String, Input & List Comprehension', en: 'Strings, Input & List Comprehensions' },
      description: {
        id: 'Olah teks dengan f-string, slicing, metode string, input pengguna, dan list comprehension.',
        en: 'Process text with f-strings, slicing, string methods, user input, and list comprehensions.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 4: String & Comprehension',
          en: 'Python Unit 4 Cheat Sheet: Strings & Comprehensions',
        },
        rules: [
          {
            title: { id: 'Slicing & Metode String', en: 'Slicing & String Methods' },
            description: {
              id: 'Potong string dengan s[awal:akhir] dan bersihkan spasi memakai strip(), lower(), atau split().',
              en: 'Slice text with s[start:end] and normalize it using strip(), lower(), or split().',
            },
            syntax: 'word = "  Bitloop  ".strip().lower()\nprint(word[:3])',
          },
          {
            title: { id: 'Konversi Input', en: 'Converting Input' },
            description: {
              id: 'input() selalu mengembalikan string; bungkus dengan int() atau float() untuk berhitung.',
              en: 'input() always returns a string; wrap it with int() or float() before arithmetic.',
            },
            syntax: 'age = int(input("Usia: "))',
          },
          {
            title: { id: 'List Comprehension Tersaring', en: 'Filtered List Comprehension' },
            description: {
              id: 'Gabungkan transformasi dan penyaringan if dalam satu ekspresi list yang bersih.',
              en: 'Combine transformation and an if filter inside one concise list expression.',
            },
            syntax: 'evens = [n for n in nums if n % 2 == 0]',
          },
        ],
        exampleTitle: { id: 'Contoh Pengolahan Teks & Comprehension', en: 'Text Processing & Comprehension Example' },
        exampleCode: 'raw = "py,js,sql"\nlangs = [item.upper() for item in raw.split(",")]\nprint(langs)',
      },
      lessons: [
        {
          id: 'py_u4_l1',
          title: { id: 'Metode String & Slicing', en: 'String Methods & Slicing' },
          subtitle: {
            id: 'Memotong teks, membersihkan spasi, dan memecah kalimat menjadi list.',
            en: 'Slice substrings, strip whitespace, and split sentences into lists.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'py_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk mengubah teks "  bitloop  " menjadi "BITLOOP" tanpa spasi tepi.',
                en: 'Arrange the code to clean and uppercase "  bitloop  " into "BITLOOP".',
              },
              blocks: ['.upper()', '"  bitloop  "', '.strip()'],
              correctOrder: ['"  bitloop  "', '.strip()', '.upper()'],
              conceptHint: {
                id: 'Metode string dapat dirangkai secara berurutan setelah literal string.',
                en: 'String methods can be chained directly after the string literal.',
              },
              explanation: {
                id: '"  bitloop  ".strip().upper() menghapus spasi di kedua ujung lalu mengubah semua huruf menjadi kapital.',
                en: '"  bitloop  ".strip().upper() trims outer spaces first, then converts all letters to uppercase.',
              },
              mistake_diagnosis: {
                id: 'Urutan pemanggilan metode harus dimulai dari nilai string sumbernya terlebih dahulu, diikuti .strip() lalu .upper().',
                en: 'Method chaining must start with the string value itself, followed by .strip() and then .upper().',
              },
            },
            {
              id: 'py_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pecah string "py,cpp,sql" menjadi list berdasarkan tanda koma.',
                en: 'Split the string "py,cpp,sql" into a list using the comma separator.',
              },
              codeBefore: 'tags = "py,cpp,sql".',
              codeAfter: '(",")',
              options: ['split', 'join', 'slice', 'cut'],
              correctAnswer: 'split',
              conceptHint: {
                id: 'join() menggabungkan list menjadi string; metode ini melakukan kebalikannya.',
                en: 'join() merges a list into a string; this method performs the opposite.',
              },
              explanation: {
                id: 'split(",") memisahkan string pada setiap koma menjadi ["py", "cpp", "sql"].',
                en: 'split(",") breaks the string at each comma into ["py", "cpp", "sql"].',
              },
              mistake_diagnosis: {
                id: 'Python memakai .split(",") untuk memecah string menjadi list, bukan slice atau join.',
                en: 'Python uses .split(",") to break a string into a list, not slice or join.',
              },
            },
            {
              id: 'py_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mencoba mengubah huruf string secara langsung (TypeError).',
                en: 'Find the line attempting to mutate a string character in place (TypeError).',
              },
              codeLines: [
                'name = "bitloop"',
                'first = name[0]',
                'name[0] = "B"',
                'print(first)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'String di Python bersifat immutable sehingga karakter di indeks tertentu tidak dapat ditimpa.',
                en: 'Strings in Python are immutable, so individual indices cannot be reassigned.',
              },
              explanation: {
                id: 'Baris 3 menulis name[0] = "B" yang memicu TypeError. Buat string baru seperti "B" + name[1:].',
                en: 'Line 3 assigns name[0] = "B", raising TypeError. Build a new string like "B" + name[1:] instead.',
              },
              mistake_diagnosis: {
                id: 'Membaca name[0] diperbolehkan, tetapi menugaskan nilai baru ke name[0] melanggar sifat immutable string di Python.',
                en: 'Reading name[0] is valid, but assigning to name[0] violates Python string immutability.',
              },
            },
            {
              id: 'py_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi string Python dengan hasilnya.',
                en: 'Match each Python string expression with its result.',
              },
              pairs: [
                { id: 'm1', left: '"python"[0:2]', right: { id: '"py" (indeks 0 dan 1)', en: '"py" (indices 0 and 1)' } },
                { id: 'm2', left: '"-".join(["a", "b"])', right: { id: '"a-b"', en: '"a-b"' } },
                { id: 'm3', left: '"code".upper()', right: { id: '"CODE"', en: '"CODE"' } },
                { id: 'm4', left: '"hi".replace("i", "o")', right: { id: '"ho"', en: '"ho"' } },
              ],
              conceptHint: {
                id: 'Batas akhir slicing [0:2] bersifat eksklusif, jadi indeks 2 tidak ikut diambil.',
                en: 'The stop index in slicing [0:2] is exclusive, so index 2 is not included.',
              },
              explanation: {
                id: 'Slicing [0:2] mengambil 2 karakter awal, join menggabung list, upper membesarkan huruf, dan replace menukar teks.',
                en: '[0:2] slices the first two chars, join merges lists, upper capitalizes, and replace swaps substrings.',
              },
              mistake_diagnosis: {
                id: 'Perhatikan bahwa slicing berhenti satu indeks sebelum batas kanan, dan pemisah join ditulis di depan .join().',
                en: 'Remember slicing stops one index before the end bound, and the separator comes before .join().',
              },
            },
            {
              id: 'py_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil 4 karakter pertama dari string word memakai slicing Python.',
                en: 'Extract the first 4 characters of word using Python slicing.',
              },
              codeBefore: 'prefix = word[0',
              codeAfter: '4]',
              options: [':', '..', ',', '-'],
              correctAnswer: ':',
              conceptHint: {
                id: 'Operator slicing Python selalu menggunakan satu tanda titik dua.',
                en: 'Python slicing always separates start and stop with a single colon.',
              },
              explanation: {
                id: 'word[0:4] mengambil karakter pada indeks 0, 1, 2, dan 3.',
                en: 'word[0:4] returns characters at indices 0, 1, 2, and 3.',
              },
              mistake_diagnosis: {
                id: 'Python memakai titik dua (:) untuk rentang slicing, bukan .. atau koma.',
                en: 'Python uses a colon (:) for slice ranges rather than .. or commas.',
              },
            },
          ],
        },
        {
          id: 'py_u4_l2',
          title: { id: 'Input Pengguna & Comprehension', en: 'User Input & Comprehensions' },
          subtitle: {
            id: 'Mengonversi input() dan menyaring koleksi dengan list comprehension.',
            en: 'Convert input() values and filter collections with list comprehensions.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'py_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun list comprehension untuk mengambil angka genap dari nums.',
                en: 'Arrange a list comprehension that keeps only even numbers from nums.',
              },
              blocks: ['if n % 2 == 0', '[n', 'for n in nums', ']'],
              correctOrder: ['[n', 'for n in nums', 'if n % 2 == 0', ']'],
              conceptHint: {
                id: 'Klausa penyaring if diletakkan setelah for n in nums sebelum kurung tutup.',
                en: 'The filtering if clause goes after for n in nums right before the closing bracket.',
              },
              explanation: {
                id: '[n for n in nums if n % 2 == 0] hanya menyimpan angka yang habis dibagi 2.',
                en: '[n for n in nums if n % 2 == 0] keeps only values divisible by 2.',
              },
              mistake_diagnosis: {
                id: 'Dalam list comprehension dengan filter, urutan wajibnya adalah [ekspresi for item in sumber if syarat].',
                en: 'A filtered list comprehension must follow [expression for item in iterable if condition].',
              },
            },
            {
              id: 'py_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Ubah hasil input() menjadi bilangan bulat agar dapat ditambah 1.',
                en: 'Convert the result of input() into an integer so you can add 1.',
              },
              codeBefore: 'next_level = ',
              codeAfter: '(input("Level: ")) + 1',
              options: ['int', 'str', 'bool', 'len'],
              correctAnswer: 'int',
              conceptHint: {
                id: 'Fungsi bawaan tiga huruf ini mengubah teks angka seperti "5" menjadi 5.',
                en: 'This three-letter built-in parses numeric strings like "5" into integer 5.',
              },
              explanation: {
                id: 'int() mengonversi string dari input() menjadi angka bulat sehingga operasi + 1 berhasil.',
                en: 'int() converts the string returned by input() into an integer so + 1 works.',
              },
              mistake_diagnosis: {
                id: 'input() selalu menghasilkan str; tanpa int(), menambahkan 1 akan memicu TypeError.',
                en: 'input() always returns str; without int(), adding 1 triggers a TypeError.',
              },
            },
            {
              id: 'py_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menjumlahkan hasil input() string langsung dengan angka 10.',
                en: 'Tap the line that adds a raw input() string directly to integer 10.',
              },
              codeLines: [
                'raw = input("Skor: ")',
                'bonus = 10',
                'total = raw + bonus',
                'print(total)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Variabel raw masih berupa string karena belum dikonversi dengan int().',
                en: 'raw is still a string because it has not been converted with int().',
              },
              explanation: {
                id: 'Baris 3 menggabungkan str dan int dengan operator + yang memicu TypeError. Gunakan int(raw) + bonus.',
                en: 'Line 3 adds a str and an int, raising TypeError. Convert with int(raw) + bonus.',
              },
              mistake_diagnosis: {
                id: 'Python tidak mengubah string menjadi angka secara otomatis saat dijumlahkan dengan int.',
                en: 'Python does not auto-coerce strings to integers during addition.',
              },
            },
            {
              id: 'py_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi comprehension dan bawaan Python dengan hasilnya.',
                en: 'Match each Python comprehension or built-in with its output.',
              },
              pairs: [
                { id: 'm1', left: '[x for x in range(3)]', right: { id: '[0, 1, 2]', en: '[0, 1, 2]' } },
                { id: 'm2', left: 'enumerate(["a", "b"])', right: { id: 'Pasangan (indeks, nilai)', en: 'Pairs of (index, value)' } },
                { id: 'm3', left: 'zip(keys, vals)', right: { id: 'Memasangkan dua list sejajar', en: 'Pairs two lists element-by-element' } },
                { id: 'm4', left: 'any([False, True])', right: { id: 'True (minimal satu benar)', en: 'True (at least one holds)' } },
              ],
              conceptHint: {
                id: 'enumerate() memberi nomor indeks sekaligus item saat perulangan.',
                en: 'enumerate() yields both the index and the item during iteration.',
              },
              explanation: {
                id: 'enumerate, zip, any, dan list comprehension membuat pengolahan koleksi Python sangat ekspresif.',
                en: 'enumerate, zip, any, and comprehensions make Python collection pipelines concise.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali peran enumerate (indeks+nilai) dan zip (menggabung dua koleksi secara berpasangan).',
                en: 'Review the difference between enumerate (index+value) and zip (pairing two iterables).',
              },
            },
            {
              id: 'py_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi bawaan agar loop for mendapat indeks sekaligus nama item.',
                en: 'Use the built-in function so the for loop yields both index and item.',
              },
              codeBefore: 'for idx, item in ',
              codeAfter: '(courses):\n    print(idx, item)',
              options: ['enumerate', 'range', 'indexed', 'items'],
              correctAnswer: 'enumerate',
              conceptHint: {
                id: 'Fungsi ini membungkus iterable dan menghasilkan pasangan (0, item0), (1, item1).',
                en: 'This built-in wraps an iterable to yield (0, item0), (1, item1).',
              },
              explanation: {
                id: 'enumerate(courses) adalah cara Pythonic untuk melacak indeks tanpa variabel penghitung manual.',
                en: 'enumerate(courses) is the idiomatic way to track indices without a manual counter.',
              },
              mistake_diagnosis: {
                id: 'range() hanya menghasilkan angka, sedangkan enumerate() memberikan pasangan (indeks, elemen).',
                en: 'range() only yields numbers, while enumerate() yields (index, element) pairs.',
              },
            },
          ],
        },
        {
          id: 'py_u4_l3',
          title: { id: 'Ujian Unit 4: String & Comprehension', en: 'Unit 4 Checkpoint: Strings & Comprehensions' },
          subtitle: {
            id: 'Uji penguasaan f-string, slicing, split/join, dan list comprehension.',
            en: 'Test your mastery of f-strings, slicing, split/join, and list comprehensions.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun f-string untuk mencetak "Skor: 95".',
                en: 'Arrange an f-string to print "Skor: 95".',
              },
              blocks: ['{score}"', 'print(', 'f"Skor: ', ')'],
              correctOrder: ['print(', 'f"Skor: ', '{score}"', ')'],
              conceptHint: {
                id: 'Huruf f ditulis tepat sebelum tanda kutip pembuka f"...".',
                en: 'The prefix f sits immediately before the opening quote f"...".',
              },
              explanation: {
                id: 'print(f"Skor: {score}") menyisipkan nilai variabel score langsung ke dalam teks.',
                en: 'print(f"Skor: {score}") interpolates the score variable cleanly into text.',
              },
              mistake_diagnosis: {
                id: 'Pastikan f"..." berada di dalam tanda kurung print() dengan ekspresi {score} sebelum kutip penutup.',
                en: 'Ensure f"..." sits inside print() with {score} before the closing quote.',
              },
            },
            {
              id: 'py_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Balikkan urutan karakter string text memakai langkah slicing negatif.',
                en: 'Reverse the characters of string text using a negative slice step.',
              },
              codeBefore: 'rev = text[::',
              codeAfter: ']',
              options: ['-1', '0', '1', '-2'],
              correctAnswer: '-1',
              conceptHint: {
                id: 'Langkah -1 membaca string dari karakter terakhir mundur ke awal.',
                en: 'A step of -1 walks backward from the last character to the first.',
              },
              explanation: {
                id: 'text[::-1] menghasilkan salinan string terbalik secara ringkas.',
                en: 'text[::-1] returns a reversed copy of the string concisely.',
              },
              mistake_diagnosis: {
                id: 'Langkah -1 membalik seluruh karakter satu per satu, sedangkan -2 melompati karakter dan 0 memicu ValueError.',
                en: 'Step -1 reverses every character, while -2 skips every other character and 0 raises ValueError.',
              },
            },
            {
              id: 'py_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa huruf f sehingga {name} tercetak apa adanya.',
                en: 'Tap the line missing the f prefix so {name} prints literally.',
              },
              codeLines: [
                'name = "Dina"',
                'xp = 120',
                'msg = "Halo {name}"',
                'print(f"XP: {xp}")',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Bandingkan baris 3 dan baris 4 di depan tanda kutip.',
                en: 'Compare line 3 and line 4 right before the opening quote.',
              },
              explanation: {
                id: 'Baris 3 menulis "Halo {name}" tanpa awalan f sehingga kurung kurawal tidak dievaluasi.',
                en: 'Line 3 writes "Halo {name}" without the f prefix, so {name} is not interpolated.',
              },
              mistake_diagnosis: {
                id: 'Tanpa huruf f di depan tanda kutip, Python memperlakukan {name} sebagai teks biasa.',
                en: 'Without the leading f before the quote, Python treats {name} as plain text.',
              },
            },
            {
              id: 'py_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode teks Python dengan kegunaannya.',
                en: 'Match each Python text method to its purpose.',
              },
              pairs: [
                { id: 'm1', left: '.strip()', right: { id: 'Hapus spasi di awal & akhir', en: 'Removes leading & trailing spaces' } },
                { id: 'm2', left: '.startswith("py")', right: { id: 'Cek awalan string (bool)', en: 'Checks string prefix (bool)' } },
                { id: 'm3', left: '.split()', right: { id: 'Pecah kalimat jadi list kata', en: 'Splits text into a list of words' } },
                { id: 'm4', left: '.isdigit()', right: { id: 'True jika semua karakter angka', en: 'True if all characters are digits' } },
              ],
              conceptHint: {
                id: 'Metode berawalan is... atau starts... selalu mengembalikan True atau False.',
                en: 'Methods like isdigit() and startswith() always return a boolean.',
              },
              explanation: {
                id: 'Metode bawaan string menyederhanakan validasi dan pembersihan data tanpa regex rumit.',
                en: 'Built-in string methods handle validation and cleanup cleanly without regex.',
              },
              mistake_diagnosis: {
                id: 'Bedakan metode pengubah teks (.strip, .split) dari metode pengecek boolean (.startswith, .isdigit).',
                en: 'Distinguish transform methods (.strip, .split) from boolean predicates (.startswith, .isdigit).',
              },
            },
            {
              id: 'py_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gabungkan list kata menjadi satu kalimat dipisahkan spasi.',
                en: 'Join a list of words into a single space-separated sentence.',
              },
              codeBefore: 'sentence = " ".',
              codeAfter: '(words)',
              options: ['join', 'merge', 'concat', 'split'],
              correctAnswer: 'join',
              conceptHint: {
                id: 'Metode string pemisah yang menerima list string sebagai argumen.',
                en: 'The separator string method that takes a list of strings as its argument.',
              },
              explanation: {
                id: '" ".join(words) menggabungkan seluruh kata di list words dengan satu spasi di antaranya.',
                en: '" ".join(words) concatenates all strings in words separated by a single space.',
              },
              mistake_diagnosis: {
                id: 'Di Python, penggabungan list memakai separator.join(list), bukan merge atau concat.',
                en: 'Python joins lists via separator.join(list), not merge or concat.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u5',
      title: { id: 'Tuple, Set, Error & Debugging', en: 'Tuples, Sets, Errors & Debugging' },
      description: {
        id: 'Gunakan tuple dan set untuk data aman, tangani kesalahan dengan try/except, serta kuasai debugging.',
        en: 'Use tuples and sets for clean data, handle errors with try/except, and master debugging.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Python Unit 5: Tuple, Set & Exception',
          en: 'Python Unit 5 Cheat Sheet: Tuples, Sets & Exceptions',
        },
        rules: [
          {
            title: { id: 'Tuple & Unpacking', en: 'Tuples & Unpacking' },
            description: {
              id: 'Tuple memakai kurung () dan bersifat immutable; nilainya bisa langsung dibongkar ke variabel.',
              en: 'Tuples use () and are immutable; unpack their items directly into variables.',
            },
            syntax: 'point = (10, 20)\nx, y = point',
          },
          {
            title: { id: 'Set Unik & Operasi Himpunan', en: 'Unique Sets & Set Operations' },
            description: {
              id: 'Set otomatis menghapus duplikat dan mendukung irisan (&) serta gabungan (|).',
              en: 'Sets deduplicate items automatically and support intersection (&) and union (|).',
            },
            syntax: 'a = {"py", "sql"}\nb = {"sql", "cpp"}\nprint(a & b)',
          },
          {
            title: { id: 'Penanganan Error try/except', en: 'try/except Error Handling' },
            description: {
              id: 'Tangkap tipe exception spesifik seperti ValueError atau ZeroDivisionError agar program tidak crash.',
              en: 'Catch specific exceptions like ValueError or ZeroDivisionError to prevent crashes.',
            },
            syntax: 'try:\n    n = int(raw)\nexcept ValueError:\n    n = 0',
          },
        ],
        exampleTitle: { id: 'Contoh Safe Parser & Set', en: 'Safe Parser & Set Example' },
        exampleCode: 'def parse_xp(raw):\n    try:\n        return int(raw)\n    except ValueError:\n        return 0',
      },
      lessons: [
        {
          id: 'py_u5_l1',
          title: { id: 'Tuple, Unpacking & Set', en: 'Tuples, Unpacking & Sets' },
          subtitle: {
            id: 'Memilih koleksi immutable, membongkar pasangan nilai, dan menyaring duplikat.',
            en: 'Use immutable tuples, unpack pairs, and deduplicate values with sets.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'py_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tuple unpacking untuk memindahkan koordinat (4, 8) ke variabel x dan y.',
                en: 'Arrange tuple unpacking to bind (4, 8) into variables x and y.',
              },
              blocks: ['=', '(4, 8)', 'x, y'],
              correctOrder: ['x, y', '=', '(4, 8)'],
              conceptHint: {
                id: 'Daftar nama variabel tujuan diletakkan di sebelah kiri tanda =.',
                en: 'Target variable names go on the left side of =.',
              },
              explanation: {
                id: 'x, y = (4, 8) otomatis menetapkan x = 4 dan y = 8 dalam satu baris.',
                en: 'x, y = (4, 8) assigns x = 4 and y = 8 cleanly in one statement.',
              },
              mistake_diagnosis: {
                id: 'Pada unpacking Python, target variabel (x, y) harus berada di sisi kiri tanda = dan tuple sumber di sisi kanan.',
                en: 'In Python unpacking, the target variables (x, y) go on the left of = and the tuple value on the right.',
              },
            },
            {
              id: 'py_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Buat set kosong yang valid di Python (bukan dictionary kosong).',
                en: 'Create a valid empty set in Python (not an empty dictionary).',
              },
              codeBefore: 'visited = ',
              codeAfter: '()',
              options: ['set', 'dict', 'list', 'tuple'],
              correctAnswer: 'set',
              conceptHint: {
                id: 'Literal {} di Python membuat dict kosong, sehingga set kosong wajib memakai konstruktornya.',
                en: '{} creates an empty dict in Python, so an empty set requires calling its constructor.',
              },
              explanation: {
                id: 'set() membuat himpunan kosong yang siap menerima elemen unik lewat .add().',
                en: 'set() creates an empty set ready to collect unique items via .add().',
              },
              mistake_diagnosis: {
                id: 'Gunakan set() untuk himpunan kosong; {} menghasilkan dictionary kosong, bukan set.',
                en: 'Use set() for an empty set; {} produces an empty dict instead.',
              },
            },
            {
              id: 'py_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar sifat immutable tuple sehingga memicu TypeError.',
                en: 'Tap the line that mutates a tuple and triggers a TypeError.',
              },
              codeLines: [
                'coords = (10, 20)',
                'x = coords[0]',
                'coords[1] = 30',
                'print(x)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Tuple memakai kurung () dan elemennya tidak bisa diubah setelah dibuat.',
                en: 'Tuples use () and cannot have elements reassigned after creation.',
              },
              explanation: {
                id: 'Baris 3 mencoba menimpa coords[1] pada tuple. Gunakan list jika data perlu diubah.',
                en: 'Line 3 tries to reassign coords[1] on a tuple. Use a list when mutation is needed.',
              },
              mistake_diagnosis: {
                id: 'Tuple tidak mendukung item assignment (coords[1] = 30); baca nilai aman, tetapi ubah nilai memicu TypeError.',
                en: 'Tuples do not support item assignment (coords[1] = 30); reading is valid, writing raises TypeError.',
              },
            },
            {
              id: 'py_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operasi tuple dan set Python dengan fungsinya.',
                en: 'Match each Python tuple or set operation with its effect.',
              },
              pairs: [
                { id: 'm1', left: 'a & b', right: { id: 'Irisan dua set (elemen sama)', en: 'Intersection of two sets' } },
                { id: 'm2', left: 'a | b', right: { id: 'Gabungan dua set tanpa duplikat', en: 'Union of two sets without duplicates' } },
                { id: 'm3', left: 's.add("py")', right: { id: 'Menambah item unik ke set', en: 'Adds a unique item to a set' } },
                { id: 'm4', left: '(5,)', right: { id: 'Tuple berisi satu elemen', en: 'Single-element tuple' } },
              ],
              conceptHint: {
                id: 'Tuple satu elemen membutuhkan koma di belakang nilainya: (5,).',
                en: 'A 1-element tuple requires a trailing comma: (5,).',
              },
              explanation: {
                id: 'Set mendukung operator himpunan & dan |, sementara koma menandakan tuple tunggal.',
                en: 'Sets support & and | set math, while a trailing comma forms a single-item tuple.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa & mencari irisan (yang ada di keduanya) dan | menggabungkan semua elemen unik dari kedua set.',
                en: 'Remember & computes intersection (common items) while | computes union (all unique items).',
              },
            },
            {
              id: 'py_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan elemen "rust" ke dalam set langs.',
                en: 'Insert the element "rust" into the set langs.',
              },
              codeBefore: 'langs.',
              codeAfter: '("rust")',
              options: ['add', 'append', 'push', 'insert'],
              correctAnswer: 'add',
              conceptHint: {
                id: 'List memakai append(), sedangkan set memakai metode tiga huruf.',
                en: 'Lists use append(), whereas sets use a three-letter method.',
              },
              explanation: {
                id: 'langs.add("rust") memasukkan elemen ke set jika belum ada.',
                en: 'langs.add("rust") inserts the element into the set if not already present.',
              },
              mistake_diagnosis: {
                id: 'Objek set tidak memiliki metode .append() atau .push(); gunakan .add() untuk menambah elemen.',
                en: 'Python sets have no .append() or .push() method; call .add() instead.',
              },
            },
          ],
        },
        {
          id: 'py_u5_l2',
          title: { id: 'Penanganan Error try & except', en: 'try & except Error Handling' },
          subtitle: {
            id: 'Menangkap exception spesifik dan membersihkan sumber daya dengan finally.',
            en: 'Catch specific exceptions cleanly and run cleanup logic with finally.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'py_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header penangkap error ValueError di Python.',
                en: 'Arrange the Python handler header for catching ValueError.',
              },
              blocks: ['ValueError', 'except', ':'],
              correctOrder: ['except', 'ValueError', ':'],
              conceptHint: {
                id: 'Python memakai kata kunci except (bukan catch) diikuti nama exception dan titik dua.',
                en: 'Python uses except (not catch) followed by the exception class and a colon.',
              },
              explanation: {
                id: 'except ValueError: menangkap kesalahan konversi nilai tanpa menyembunyikan bug lain.',
                en: 'except ValueError: catches conversion errors specifically without hiding unrelated bugs.',
              },
              mistake_diagnosis: {
                id: 'Urutan sintaks Python adalah except NamaError: (kata kunci except di depan dan titik dua di akhir).',
                en: 'Python syntax requires except ErrorType: with except first and a trailing colon.',
              },
            },
            {
              id: 'py_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci blok yang selalu dijalankan baik terjadi error maupun tidak.',
                en: 'Complete the block keyword that always runs whether an error occurred or not.',
              },
              codeBefore: 'try:\n    run()\nexcept Exception:\n    recover()\n',
              codeAfter: ':\n    close_file()',
              options: ['finally', 'always', 'done', 'after'],
              correctAnswer: 'finally',
              conceptHint: {
                id: 'Kata kunci ini dipakai untuk menutup berkas atau koneksi di akhir blok try.',
                en: 'This keyword guarantees cleanup like closing a file at the end of a try block.',
              },
              explanation: {
                id: 'Blok finally selalu dieksekusi setelah try/except selesai.',
                en: 'A finally block always executes after try and except finish.',
              },
              mistake_diagnosis: {
                id: 'Python menggunakan kata kunci finally: (bukan always atau after) untuk aksi pembersihan wajib.',
                en: 'Python uses finally: (not always or after) for guaranteed cleanup code.',
              },
            },
            {
              id: 'py_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang salah memakai kata kunci catch milik JavaScript di dalam Python.',
                en: 'Tap the line mistakenly using JavaScript catch instead of Python except.',
              },
              codeLines: [
                'try:',
                '    ratio = 100 / count',
                'catch ZeroDivisionError:',
                '    ratio = 0',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Python tidak memiliki kata kunci catch untuk menangani exception.',
                en: 'Python does not have a catch keyword for exceptions.',
              },
              explanation: {
                id: 'Baris 3 seharusnya ditulis except ZeroDivisionError:.',
                en: 'Line 3 must be except ZeroDivisionError:.',
              },
              mistake_diagnosis: {
                id: 'Di Python, pasangan dari try: adalah except:, bukan catch:.',
                en: 'In Python, try: pairs with except:, never catch:.',
              },
            },
            {
              id: 'py_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe exception Python dengan penyebabnya.',
                en: 'Match each Python exception type with its cause.',
              },
              pairs: [
                { id: 'm1', left: 'ZeroDivisionError', right: { id: 'Membagi bilangan dengan 0', en: 'Dividing a number by zero' } },
                { id: 'm2', left: 'KeyError', right: { id: 'Kunci tidak ada di dictionary', en: 'Missing key in a dictionary' } },
                { id: 'm3', left: 'IndexError', right: { id: 'Indeks melewati batas list', en: 'Index out of list bounds' } },
                { id: 'm4', left: 'ValueError', right: { id: 'Nilai argumen tidak valid, misal int("abc")', en: 'Invalid value such as int("abc")' } },
              ],
              conceptHint: {
                id: 'KeyError berkaitan dengan dictionary, sedangkan IndexError berkaitan dengan list.',
                en: 'KeyError comes from dicts, while IndexError comes from lists.',
              },
              explanation: {
                id: 'Mengenali nama exception Python mempercepat proses debugging saat membaca traceback.',
                en: 'Knowing exact Python exception types makes reading tracebacks fast and reliable.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan setiap error dengan struktur datanya: KeyError pada dict, IndexError pada list, ValueError pada konversi nilai.',
                en: 'Map each error to its source: KeyError on dicts, IndexError on lists, ValueError on bad conversions.',
              },
            },
            {
              id: 'py_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lemparkan ValueError secara sengaja ketika usia bernilai negatif.',
                en: 'Explicitly throw a ValueError when age is negative.',
              },
              codeBefore: 'if age < 0:\n    ',
              codeAfter: ' ValueError("Usia tidak valid")',
              options: ['raise', 'throw', 'error', 'panic'],
              correctAnswer: 'raise',
              conceptHint: {
                id: 'Python memakai kata kunci raise (bukan throw) untuk memicu exception.',
                en: 'Python uses raise (not throw) to trigger an exception.',
              },
              explanation: {
                id: 'raise ValueError(...) menghentikan alur fungsi dan memberi sinyal kesalahan jelas kepada pemanggil.',
                en: 'raise ValueError(...) halts execution and signals an explicit validation error.',
              },
              mistake_diagnosis: {
                id: 'JavaScript dan Java memakai throw, tetapi Python mewajibkan kata kunci raise.',
                en: 'JavaScript and Java use throw, whereas Python requires raise.',
              },
            },
          ],
        },
        {
          id: 'py_u5_l3',
          title: { id: 'Ujian Akhir Python: Koleksi & Debugging', en: 'Python Final Checkpoint: Data & Debugging' },
          subtitle: {
            id: 'Selesaikan ujian puncak Unit 5 untuk menuntaskan seluruh jalur kursus Python.',
            en: 'Complete the Unit 5 final checkpoint to master the full Python track.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun dictionary comprehension yang memetakan setiap n di nums ke n * n.',
                en: 'Arrange a dict comprehension mapping each n in nums to n * n.',
              },
              blocks: ['for n in nums', '{n: n * n', '}'],
              correctOrder: ['{n: n * n', 'for n in nums', '}'],
              conceptHint: {
                id: 'Dictionary comprehension memakai {} dengan pasangan kunci: nilai di awal.',
                en: 'Dict comprehensions wrap key: value before the for clause inside {}.',
              },
              explanation: {
                id: '{n: n * n for n in nums} membangun kamus kuadrat secara ringkas dalam satu baris.',
                en: '{n: n * n for n in nums} builds a dictionary of squares cleanly in one line.',
              },
              mistake_diagnosis: {
                id: 'Mulai dengan {n: n * n, diikuti for n in nums, lalu tutup dengan }.',
                en: 'Start with {n: n * n, follow with for n in nums, and close with }.',
              },
            },
            {
              id: 'py_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan blok context manager Python agar berkas otomatis tertutup setelah dibaca.',
                en: 'Use the Python context manager keyword so a file closes automatically.',
              },
              codeBefore: '',
              codeAfter: ' open("notes.txt") as f:\n    data = f.read()',
              options: ['with', 'using', 'open_as', 'try'],
              correctAnswer: 'with',
              conceptHint: {
                id: 'Kata kunci empat huruf ini berpasangan dengan as f: untuk mengelola resource aman.',
                en: 'This four-letter keyword pairs with as f: for safe resource management.',
              },
              explanation: {
                id: 'with open(...) as f: memastikan berkas selalu ditutup bahkan jika terjadi error di dalamnya.',
                en: 'with open(...) as f: guarantees the file closes even if an exception occurs.',
              },
              mistake_diagnosis: {
                id: 'Context manager di Python selalu diawali kata kunci with, bukan using.',
                en: 'Python context managers always begin with with, not using.',
              },
            },
            {
              id: 'py_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru menggunakan default argumen list mutable pada definisi fungsi.',
                en: 'Tap the line with the classic mutable default list argument bug.',
              },
              codeLines: [
                'def add_tag(tag, bucket=[]):',
                '    bucket.append(tag)',
                '    return bucket',
                'print(add_tag("py"))',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Default list [] hanya dibuat sekali saat fungsi didefinisikan sehingga datanya terbawa terus.',
                en: 'A default [] list is evaluated once at definition time and shared across every call.',
              },
              explanation: {
                id: 'Baris 1 memakai bucket=[] yang berbagi list antar pemanggilan. Gunakan bucket=None lalu buat list baru di dalam fungsi.',
                en: 'Line 1 uses bucket=[] which shares state across calls. Use bucket=None and initialize inside.',
              },
              mistake_diagnosis: {
                id: 'Jangan pernah menulis parameter default mutable seperti [] atau {}; gunakan None sebagai default aman.',
                en: 'Never use mutable defaults like [] or {}; default to None and create a fresh list inside.',
              },
            },
            {
              id: 'py_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola Python modern dengan kegunaannya.',
                en: 'Match each modern Python pattern with its role.',
              },
              pairs: [
                { id: 'm1', left: 'with open(...) as f:', right: { id: 'Tutup berkas otomatis setelah blok', en: 'Auto-closes file after block' } },
                { id: 'm2', left: 'lambda x: x + 1', right: { id: 'Fungsi anonim satu baris', en: 'Single-expression anonymous function' } },
                { id: 'm3', left: 'isinstance(x, int)', right: { id: 'Mengecek tipe objek saat runtime', en: 'Checks object type at runtime' } },
                { id: 'm4', left: 'assert x > 0', right: { id: 'Memvalidasi asumsi saat debugging', en: 'Verifies an invariant while debugging' } },
              ],
              conceptHint: {
                id: 'lambda membuat fungsi kecil tanpa nama, sedangkan assert memicu AssertionError jika kondisi salah.',
                en: 'lambda defines a tiny anonymous function, while assert checks invariants.',
              },
              explanation: {
                id: 'Menggabungkan with, lambda, isinstance, dan assert melengkapi perangkat kerja Python harian kamu.',
                en: 'Combining with, lambda, isinstance, and assert completes your everyday Python toolkit.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali peran assert (validasi kondisi), isinstance (cek tipe), dan lambda (fungsi anonim).',
                en: 'Review assert (condition check), isinstance (type check), and lambda (anonymous function).',
              },
            },
            {
              id: 'py_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi bawaan Python untuk mengimpor hanya fungsi sqrt dari modul math.',
                en: 'Complete the statement importing only sqrt from the math module.',
              },
              codeBefore: 'from math ',
              codeAfter: ' sqrt',
              options: ['import', 'include', 'require', 'use'],
              correctAnswer: 'import',
              conceptHint: {
                id: 'Pola baku modul Python adalah from <modul> import <simbol>.',
                en: 'The standard Python module syntax is from <module> import <symbol>.',
              },
              explanation: {
                id: 'from math import sqrt memuat fungsi akar kuadrat langsung ke ruang nama lokal.',
                en: 'from math import sqrt imports the square root function directly into local scope.',
              },
              mistake_diagnosis: {
                id: 'Python memakai kata kunci import setelah from <modul>, bukan include atau require.',
                en: 'Python pairs from <module> with import, not include or require.',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const pythonCourse: Course = composeExpandedCourse(
  basePythonCourse,
  pythonExpansion,
  pythonAdvanced,
  pythonMastery,
  pythonCapstone
);

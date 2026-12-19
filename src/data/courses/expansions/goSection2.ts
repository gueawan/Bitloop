import { Unit } from '../../../models/types';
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

export const goSection2Units: Unit[] = [
  buildUnit({
    id: 'go_u5',
    title: t('Fungsi & Multiple Return', 'Functions & Multiple Returns'),
    description: t(
      'Rancang fungsi Go modular dengan parameter bertipe sama, multiple return values, named returns, dan fungsi variadic (...int).',
      'Build modular Go functions with shared parameter types, multiple return values, named returns, and variadic (...int) args.'
    ),
    cheatTitle: t('Ringkasan Go Unit 5: Fungsi', 'Go Unit 5 Cheat Sheet: Functions'),
    rules: [
      {
        title: t('Sintaks func & Parameter Bertipe Sama', 'func Syntax & Shared Parameter Types'),
        description: t(
          'Jika dua parameter berurutan bertipe sama, cukup tulis tipe sekali di akhir daftar parameter tersebut.',
          'When consecutive parameters share a type, write the type once after the last name.'
        ),
        syntax: 'func add(a, b int) int {\n    return a + b\n}',
      },
      {
        title: t('Multiple Return Values', 'Multiple Return Values'),
        description: t(
          'Fungsi Go dapat mengembalikan lebih dari satu nilai (sangat umum untuk hasil dan error).',
          'Go functions can return multiple values, commonly a result paired with an error or bool.'
        ),
        syntax: 'func swap(a, b string) (string, string) {\n    return b, a\n}',
      },
      {
        title: t('Named Return Values', 'Named Return Values'),
        description: t(
          'Nilai kembali bisa diberi nama di signature; return kosong (naked return) mengembalikan variabel tersebut.',
          'Return values can be named in the signature; a naked return returns their current values.'
        ),
        syntax: 'func rect(w, h int) (area int) {\n    area = w * h\n    return\n}',
      },
      {
        title: t('Parameter Variadic (...T)', 'Variadic Parameters (...T)'),
        description: t(
          'Tambahkan ... sebelum tipe di parameter terakhir untuk menerima 0 atau banyak argumen sebagai slice.',
          'Prefix the final parameter type with ... to accept zero or more arguments as a slice.'
        ),
        syntax: 'func sum(nums ...int) int {\n    total := 0\n    for _, n := range nums { total += n }\n    return total\n}',
      },
    ],
    exampleTitle: t('Pembagian Aman & Variadic Sum', 'Safe Division & Variadic Sum'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc divide(a, b int) (int, bool) {\n    if b == 0 {\n        return 0, false\n    }\n    return a / b, true\n}\n\nfunc main() {\n    q, ok := divide(10, 2)\n    fmt.Println(q, ok)\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u5_l1',
        title: t('Deklarasi func & Parameter Ringkas', 'func Declarations & Shared Types'),
        subtitle: t(
          'Menulis fungsi Go, menyederhanakan parameter bertipe sama, dan mengembalikan nilai.',
          'Write Go functions, shorten consecutive same-typed parameters, and return results.'
        ),
        questions: [
          qArrange(
            'go_u5_l1_q1',
            t(
              'Susun signature fungsi Go bernama mul yang menerima dua int (a, b) dan mengembalikan int.',
              'Arrange a Go function signature named mul taking two ints (a, b) and returning int.'
            ),
            ['func', 'mul', '(a, b int)', 'int', '{'],
            t(
              'Mulai dengan func, nama fungsi, daftar parameter dalam kurung, tipe return, lalu {.',
              'Start with func, function name, parenthesized parameters, return type, then {.'
            ),
            t(
              'func mul(a, b int) int { menggabungkan tipe parameter a dan b menjadi satu penulisan int.',
              'func mul(a, b int) int { shares a single int type across both a and b.'
            ),
            t(
              'Pastikan tipe kembalian int berada setelah (a, b int) dan sebelum tanda {.',
              'Place the return type int after (a, b int) and before {.'
            )
          ),
          qFill(
            'go_u5_l1_q2',
            t(
              'Lengkapi tipe kembalian fungsi isEven yang menghasilkan nilai true atau false.',
              'Complete the return type of isEven which returns true or false.'
            ),
            'func isEven(n int) ',
            ' {\n    return n%2 == 0\n}',
            ['bool', 'boolean', 'int', 'void'],
            'bool',
            t(
              'Tipe logika di Go ditulis singkat empat huruf: bool.',
              'Go spells its boolean type with four letters: bool.'
            ),
            t(
              'n%2 == 0 menghasilkan nilai bertipe bool sehingga signature fungsi memakai bool.',
              'n%2 == 0 evaluates to bool, matching the bool return type.'
            ),
            t(
              'Go tidak mengenal tipe boolean atau void; fungsi tanpa return cukup tidak menulis tipe kembalian.',
              'Go has no boolean or void keyword; functions with no return simply omit the return type.'
            )
          ),
          qType(
            'go_u5_l1_q3',
            'go',
            t(
              'Ketik baris pembuka fungsi bernama add yang menerima a dan b bertipe int serta mengembalikan int.',
              'Type the header line for function add accepting a and b as int and returning int.'
            ),
            ['func add(a, b int) int {', 'func add(a int, b int) int {'],
            t(
              'Gunakan func add(a, b int) int { (atau tulis int di kedua parameter).',
              'Use func add(a, b int) int { (or specify int on both parameters).'
            ),
            t(
              'Kedua bentuk valid di Go, dengan func add(a, b int) int { sebagai gaya paling ringkas.',
              'Both forms compile in Go, with func add(a, b int) int { being the idiomatic shorthand.'
            ),
            t(
              'Pastikan menulis kata kunci func (bukan function atau def) dan menaruh tipe return sebelum {.',
              'Use func (not function or def) and place the return type before {.'
            )
          ),
          qPredict(
            'go_u5_l1_q4',
            t(
              'Apa output dari pemanggilan fungsi double berikut?',
              'What output does calling this double function print?'
            ),
            'func double(x int) int {\n    return x * 2\n}\nfunc main() {\n    fmt.Println(double(6) + 1)\n}',
            ['13', '12', '14', '6'],
            '13',
            t(
              'Evaluasi double(6) terlebih dahulu lalu tambahkan 1.',
              'Evaluate double(6) first and then add 1.'
            ),
            t(
              'double(6) mengembalikan 12, lalu 12 + 1 menghasilkan 13.',
              'double(6) returns 12, and 12 + 1 produces 13.'
            ),
            t(
              'Nilai 1 ditambahkan ke hasil return double(6), bukan ke argumen 6 sebelum dikali 2.',
              '1 is added after double(6) returns 12, not before multiplying by 2.'
            )
          ),
          qBool(
            'go_u5_l1_q5',
            t(
              'Tentukan apakah pernyataan tentang parameter fungsi di Go ini Benar atau Salah.',
              'Decide whether this statement about Go function parameters is True or False.'
            ),
            t(
              'Pada func greet(first, last string), baik first maupun last sama-sama bertipe string.',
              'In func greet(first, last string), both first and last have type string.'
            ),
            true,
            t(
              'Go membolehkan penghilangan tipe pada parameter sebelumnya bila tipenya sama dengan parameter berikutnya.',
              'Go lets you omit the type on earlier parameters when they share the following parameter type.'
            ),
            t(
              'Benar. first dan last berbagi tipe string, setara dengan func greet(first string, last string).',
              'True. Both first and last share type string, equivalent to func greet(first string, last string).'
            ),
            t(
              'Tipe yang ditulis di akhir grup parameter berlaku untuk semua nama yang dipisah koma di depannya.',
              'The trailing type applies to every comma-separated parameter name preceding it.'
            )
          ),
        ],
      },
      {
        id: 'go_u5_l2',
        title: t('Multiple Return & Blank Identifier', 'Multiple Returns & Blank Identifier'),
        subtitle: t(
          'Mengembalikan dua nilai sekaligus dan mengabaikan nilai tak terpakai memakai blank identifier _.',
          'Return multiple values at once and discard unneeded returns with the blank identifier _.'
        ),
        questions: [
          qFill(
            'go_u5_l2_q1',
            t(
              'Pilih simbol blank identifier Go untuk mengabaikan nilai kembalian kedua agar tidak memicu error unused variable.',
              'Choose the Go blank identifier to discard the second return value without an unused variable error.'
            ),
            'quot, ',
            ' := divide(9, 3)',
            ['_', 'nil', 'void', 'skip'],
            '_',
            t(
              'Go memakai karakter garis bawah tunggal untuk membuang nilai secara eksplisit.',
              'Go uses a single underscore to explicitly discard an unwanted value.'
            ),
            t(
              'Blank identifier _ membuang nilai kedua sehingga compiler tidak memprotes variabel tak terpakai.',
              'The blank identifier _ discards the second return value cleanly with no compiler error.'
            ),
            t(
              'nil bukan nama variabel dan skip/void bukan kata kunci Go; gunakan _.',
              'nil is not a variable name and skip/void are not Go keywords; use _.'
            )
          ),
          qBug(
            'go_u5_l2_q2',
            t(
              'Temukan baris yang salah sintaks karena lupa membungkus beberapa tipe kembalian dengan tanda kurung.',
              'Find the syntax error caused by forgetting parentheses around multiple return types.'
            ),
            [
              'func minMax(a, b int) int, int {',
              '    if a < b {',
              '        return a, b',
              '    }',
              '    return b, a',
              '}',
            ],
            0,
            t(
              'Bila sebuah fungsi mengembalikan lebih dari satu nilai, daftar tipe return wajib dibungkus ().',
              'When a function returns more than one value, its return types must be wrapped in ().'
            ),
            t(
              'Baris 1 salah karena menulis int, int tanpa kurung; seharusnya func minMax(a, b int) (int, int) {.',
              'Line 1 fails because int, int lacks parentheses; it must be func minMax(a, b int) (int, int) {.'
            ),
            t(
              'Satu tipe return tidak butuh kurung, tetapi dua atau lebih tipe return selalu wajib memakai ().',
              'A single return type needs no parentheses, but two or more always require ().'
            )
          ),
          qMatch(
            'go_u5_l2_q3',
            t(
              'Pasangkan pola fungsi Go dengan cara kerja atau kegunaannya.',
              'Match each Go function pattern with its behavior or purpose.'
            ),
            [
              ['(int, bool)', 'Signature untuk dua nilai kembalian sekaligus', 'Signature returning two values at once'],
              ['res, _ := f()', 'Menyimpan hasil pertama dan membuang hasil kedua', 'Keeps the first return and discards the second'],
              ['(total int)', 'Named return yang otomatis menjadi variabel lokal', 'Named return that acts as a pre-declared local variable'],
              ['return', 'Naked return yang mengembalikan named return values', 'Naked return returning the named return variables'],
            ],
            t(
              'Bedakan signature multi-return, blank identifier _, named return, dan naked return.',
              'Distinguish multi-return signatures, blank identifier _, named returns, and naked returns.'
            ),
            t(
              'Pola multiple return adalah fondasi penanganan error idiomatis (hasil, err) di seluruh ekosistem Go.',
              'Multiple returns power Go idiomatic (result, err) error handling across the entire ecosystem.'
            ),
            t(
              'Perhatikan bahwa named return juga wajib dibungkus tanda kurung meski hanya satu nilai: (total int).',
              'Note that a named return must be wrapped in parentheses even when there is only one: (total int).'
            )
          ),
          qType(
            'go_u5_l2_q4',
            'go',
            t(
              'Ketik pernyataan return untuk mengembalikan dua variabel b lalu a secara berurutan.',
              'Type a return statement that returns variable b followed by variable a.'
            ),
            ['return b, a'],
            t(
              'Pisahkan beberapa nilai return menggunakan koma setelah kata kunci return.',
              'Separate multiple returned values with a comma after the return keyword.'
            ),
            t(
              'return b, a mengembalikan dua nilai langsung tanpa perlu membungkusnya ke dalam struct atau tuple.',
              'return b, a returns both values directly without wrapping them in a struct or tuple.'
            ),
            t(
              'Jangan bungkus (b, a) dengan tanda kurung pada statement return; cukup return b, a.',
              'Do not wrap (b, a) in parentheses on the return line; write return b, a.'
            )
          ),
          qPredict(
            'go_u5_l2_q5',
            t(
              'Apa output dari pemanggilan fungsi swap dengan multiple return ini?',
              'What does calling this multiple-return swap function output?'
            ),
            'func swap(x, y string) (string, string) {\n    return y, x\n}\nfunc main() {\n    a, b := swap("Go", "Hi")\n    fmt.Println(a, b)\n}',
            ['Hi Go', 'Go Hi', 'Hi, Go', 'Go'],
            'Hi Go',
            t(
              'swap menerima x="Go", y="Hi" dan mengembalikan y terlebih dahulu lalu x.',
              'swap receives x="Go", y="Hi" and returns y first, then x.'
            ),
            t(
              'a menerima "Hi" dan b menerima "Go", sehingga fmt.Println(a, b) mencetak Hi Go.',
              'a receives "Hi" and b receives "Go", so fmt.Println(a, b) prints Hi Go.'
            ),
            t(
              'Urutan return y, x membalik posisi kedua argumen saat diterima oleh a dan b.',
              'Returning y, x reverses the order when unpacked into a and b.'
            )
          ),
        ],
      },
      {
        id: 'go_u5_l3',
        title: t('Named Returns & Fungsi Variadic', 'Named Returns & Variadic Functions'),
        subtitle: t(
          'Memahami named return values serta menulis fungsi fleksibel dengan parameter variadic ...T.',
          'Understand named return values and write flexible functions using variadic ...T parameters.'
        ),
        questions: [
          qArrange(
            'go_u5_l3_q1',
            t(
              'Susun fungsi Go variadic bernama sumAll yang menerima berapa saja nilai int.',
              'Arrange a variadic Go function header named sumAll accepting any number of int values.'
            ),
            ['func', 'sumAll', '(nums ...int)', 'int', '{'],
            t(
              'Tiga titik (...) selalu ditulis tepat sebelum tipe data parameter variadic, bukan sesudahnya.',
              'The ellipsis (...) always goes right before the parameter type, not after.'
            ),
            t(
              'func sumAll(nums ...int) int { menerima argumen seperti sumAll(1, 2, 3) atau bahkan sumAll().',
              'func sumAll(nums ...int) int { accepts calls like sumAll(1, 2, 3) or even sumAll().'
            ),
            t(
              'Pastikan bentuknya (nums ...int), bukan (nums int...) atau (...nums int).',
              'Make sure the parameter is (nums ...int), not (nums int...) or (...nums int).'
            )
          ),
          qBug(
            'go_u5_l3_q2',
            t(
              'Temukan baris yang melanggar aturan posisi parameter variadic di Go.',
              'Find the line that breaks Go placement rules for variadic parameters.'
            ),
            [
              'func logTag(items ...string, prefix string) {',
              '    for _, s := range items {',
              '        fmt.Println(prefix, s)',
              '    }',
              '}',
            ],
            0,
            t(
              'Parameter variadic (...T) hanya boleh diletakkan di posisi paling akhir daftar parameter.',
              'A variadic parameter (...T) can only appear as the very last parameter.'
            ),
            t(
              'Baris 1 gagal kompilasi karena items ...string tidak berada di akhir; seharusnya (prefix string, items ...string).',
              'Line 1 fails compilation because items ...string is not last; it should be (prefix string, items ...string).'
            ),
            t(
              'Compiler tidak bisa menentukan batas argumen variadic bila masih ada parameter biasa sesudahnya.',
              'The compiler cannot tell where variadic args end if another parameter follows.'
            )
          ),
          qMulti(
            'go_u5_l3_q3',
            t(
              'Pilih semua cara pemanggilan yang VALID untuk fungsi func total(nums ...int) int.',
              'Select all VALID ways to call func total(nums ...int) int.'
            ),
            [
              ['a', 'total()', 'total()'],
              ['b', 'total(4, 8, 12)', 'total(4, 8, 12)'],
              ['c', 'total(sliceNums...)', 'total(sliceNums...)'],
              ['d', 'total(sliceNums)', 'total(sliceNums)'],
            ],
            ['a', 'b', 'c'],
            t(
              'Fungsi variadic menerima 0 argumen, banyak argumen terpisah koma, atau slice yang diurai dengan ... di belakang.',
              'Variadic functions accept 0 args, comma-separated args, or an unpacked slice with trailing ....'
            ),
            t(
              'total(), total(4, 8, 12), dan total(sliceNums...) valid. Mengirim slice tanpa ... akan gagal tipe.',
              'total(), total(4, 8, 12), and total(sliceNums...) compile. Passing a slice without ... fails type-checking.'
            ),
            t(
              'Saat mengirim slice []int ke parameter ...int, wajib menambahkan ... setelah nama slice.',
              'When forwarding a []int slice to ...int, you must append ... after the slice name.'
            )
          ),
          qBool(
            'go_u5_l3_q4',
            t(
              'Evaluasi pernyataan mengenai tipe data parameter variadic di dalam tubuh fungsi.',
              'Evaluate this statement about the type of a variadic parameter inside the function body.'
            ),
            t(
              'Di dalam func sum(nums ...int) int, variabel nums berperilaku sebagai slice bertipe []int.',
              'Inside func sum(nums ...int) int, the variable nums behaves as a slice of type []int.'
            ),
            true,
            t(
              'Kamu dapat memakai len(nums), indeks nums[0], dan for range pada parameter variadic.',
              'You can use len(nums), indexing nums[0], and for range on a variadic parameter.'
            ),
            t(
              'Benar. Compiler Go mengemas argumen variadic ke dalam sebuah []int (atau nil slice bila 0 argumen).',
              'True. The Go compiler packs variadic arguments into a []int slice (or nil slice if 0 args).'
            ),
            t(
              'Karena bertipe []int, semua operasi slice seperti len(nums) langsung bekerja di dalamnya.',
              'Because nums has type []int, all standard slice operations like len(nums) work on it.'
            )
          ),
          qType(
            'go_u5_l3_q5',
            'go',
            t(
              'Ketik pemanggilan fungsi sum dengan mengurai (unpack) slice bernama vals ke parameter variadic.',
              'Type the call to sum unpacking a slice named vals into its variadic parameter.'
            ),
            ['sum(vals...)'],
            t(
              'Tambahkan tiga titik (...) tepat di belakang nama slice saat memanggil fungsi variadic.',
              'Append three dots (...) immediately after the slice name when calling a variadic function.'
            ),
            t(
              'sum(vals...) mengurai elemen-elemen slice vals menjadi argumen variadic bagi sum.',
              'sum(vals...) unpacks the elements of vals as variadic arguments to sum.'
            ),
            t(
              'Jangan menaruh ... di depan vals (...vals); di pemanggilan fungsi Go, titik tiga ditaruh di belakang.',
              'Do not put ... before vals (...vals); at the call site Go puts the ellipsis after the slice.'
            )
          ),
        ],
      },
      {
        id: 'go_u5_l4',
        title: t('Ujian Unit 5: Fungsi Go', 'Unit 5 Checkpoint: Go Functions'),
        subtitle: t(
          'Uji penguasaan deklarasi func, multiple return, named return, blank identifier, dan variadic.',
          'Test your mastery of func declarations, multiple returns, named returns, _, and variadics.'
        ),
        questions: [
          qPredict(
            'go_u5_l4_q1',
            t(
              'Apa output dari fungsi dengan named return dan naked return berikut?',
              'What does this function with named returns and a naked return output?'
            ),
            'func calc(n int) (sq, cube int) {\n    sq = n * n\n    cube = sq * n\n    return\n}\nfunc main() {\n    fmt.Println(calc(2))\n}',
            ['4 8', '2 4', '0 0', '8 4'],
            '4 8',
            t(
              'Named return sq dan cube sudah dideklarasikan otomatis dan dikembalikan oleh return kosong.',
              'Named returns sq and cube are pre-declared and returned by the naked return.'
            ),
            t(
              'Untuk n = 2, sq = 4 dan cube = 8, lalu naked return mengembalikan 4 dan 8.',
              'For n = 2, sq = 4 and cube = 8, and the naked return returns 4 and 8.'
            ),
            t(
              'Perhatikan bahwa fmt.Println dapat langsung menerima kedua nilai hasil calc(2).',
              'Note that fmt.Println can directly forward both return values from calc(2).'
            )
          ),
          qBug(
            'go_u5_l4_q2',
            t(
              'Temukan baris yang gagal kompilasi karena variabel hasil return kedua tidak digunakan.',
              'Find the line that fails compilation because the second return value is declared but unused.'
            ),
            [
              'func pair() (int, int) {',
              '    return 3, 7',
              '}',
              'func main() {',
              '    first, second := pair()',
              '    fmt.Println(first)',
              '}',
            ],
            4,
            t(
              'Cek apakah semua variabel yang dideklarasikan pada pemanggilan pair() benar-benar dipakai.',
              'Check whether every variable declared from pair() is actually used.'
            ),
            t(
              'Baris 5 mendeklarasikan second yang tidak pernah dibaca; ganti menjadi first, _ := pair().',
              'Line 5 declares second without reading it; replace it with first, _ := pair().'
            ),
            t(
              'Gunakan blank identifier _ bila memang hanya membutuhkan nilai pertama.',
              'Use the blank identifier _ whenever you only need the first return value.'
            )
          ),
          qMatch(
            'go_u5_l4_q3',
            t(
              'Cocokkan signature fungsi Go dengan cara pemanggilan yang sesuai.',
              'Match each Go function signature with its matching call site.'
            ),
            [
              ['func hi()', 'hi()', 'hi()'],
              ['func add(a, b int) int', 's := add(2, 3)', 's := add(2, 3)'],
              ['func div(a, b int) (int, bool)', 'q, ok := div(8, 2)', 'q, ok := div(8, 2)'],
              ['func join(xs ...string) string', 'join("a", "b", "c")', 'join("a", "b", "c")'],
            ],
            t(
              'Cocokkan jumlah argumen dan jumlah nilai kembalian setiap fungsi.',
              'Match the argument count and return value count for each function.'
            ),
            t(
              'Memeriksa signature fungsi langsung menunjukkan berapa argumen yang dikirim dan berapa nilai yang diterima.',
              'Reading a function signature immediately reveals both its input shape and return count.'
            ),
            t(
              'Perhatikan fungsi div yang mengembalikan dua nilai sehingga penerima memakai q, ok :=.',
              'Notice div returns two values, so the caller unpacks it with q, ok :=.'
            )
          ),
          qMulti(
            'go_u5_l4_q4',
            t(
              'Pilih semua pernyataan yang BENAR mengenai fungsi di Go.',
              'Select all statements that are TRUE about Go functions.'
            ),
            [
              ['a', 'Fungsi Go dapat mengembalikan lebih dari satu nilai tanpa struct', 'Go functions can return multiple values without a struct'],
              ['b', 'Parameter variadic (...T) hanya boleh di posisi paling akhir', 'Variadic parameters (...T) must be the final parameter'],
              ['c', 'Go mendukung default parameter value seperti func f(x int = 5)', 'Go supports default parameter values like func f(x int = 5)'],
              ['d', 'Named return otomatis terinisialisasi ke zero value masing-masing', 'Named returns start initialized to their respective zero values'],
            ],
            ['a', 'b', 'd'],
            t(
              'Ingat bahwa Go sengaja tidak menyediakan default parameter value maupun function overloading.',
              'Remember Go intentionally omits default parameter values and function overloading.'
            ),
            t(
              'Multiple return, variadic di akhir, dan zero-valued named returns semuanya fitur resmi Go; default parameter tidak ada.',
              'Multiple returns, trailing variadics, and zero-valued named returns are real Go features; default params are not.'
            ),
            t(
              'Sintaks x int = 5 di header fungsi tidak valid di Go.',
              'Syntax like x int = 5 in a function header is invalid in Go.'
            )
          ),
          qPredict(
            'go_u5_l4_q5',
            t(
              'Apa output dari pemanggilan fungsi variadic countArgs berikut?',
              'What does calling this variadic countArgs function print?'
            ),
            'func countArgs(xs ...int) int {\n    return len(xs)\n}\nfunc main() {\n    fmt.Println(countArgs(), countArgs(5, 9))\n}',
            ['0 2', '1 2', 'nil 2', '0 14'],
            '0 2',
            t(
              'len(xs) menghitung jumlah argumen yang dikirim, termasuk 0 jika dipanggil tanpa argumen.',
              'len(xs) counts how many arguments were passed, including 0 when called empty.'
            ),
            t(
              'countArgs() mengembalikan 0 dan countArgs(5, 9) mengembalikan 2, sehingga tercetak 0 2.',
              'countArgs() returns 0 and countArgs(5, 9) returns 2, printing 0 2.'
            ),
            t(
              'len dari nil slice tetap 0 (tidak panic), sehingga pemanggilan tanpa argumen sangat aman.',
              'len of a nil slice is safely 0 (no panic), so calling with zero arguments works cleanly.'
            )
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u6',
    title: t('Array & Slice', 'Arrays & Slices'),
    description: t(
      'Bedakan array berukuran tetap [3]int dengan slice dinamis []int, lalu kuasai append, make, len/cap, dan slicing s[1:3].',
      'Distinguish fixed arrays [3]int from dynamic slices []int, and master append, make, len/cap, and s[1:3].'
    ),
    cheatTitle: t('Ringkasan Go Unit 6: Array & Slice', 'Go Unit 6 Cheat Sheet: Arrays & Slices'),
    rules: [
      {
        title: t('Array Tetap [N]T vs Slice []T', 'Fixed Array [N]T vs Dynamic Slice []T'),
        description: t(
          'Ukuran array merupakan bagian dari tipenya ([3]int != [4]int), sedangkan slice []int bersifat dinamis.',
          'An array size is part of its type ([3]int != [4]int), whereas a slice []int grows dynamically.'
        ),
        syntax: 'arr := [3]int{1, 2, 3}\nslc := []int{1, 2, 3}',
      },
      {
        title: t('Menambah Elemen dengan append', 'Growing Slices with append'),
        description: t(
          'append mengembalikan slice baru; selalu simpan hasilnya kembali ke variabel slice.',
          'append returns a new slice header; always assign its result back to the slice variable.'
        ),
        syntax: 'nums := []int{10, 20}\nnums = append(nums, 30)',
      },
      {
        title: t('make, len & cap', 'make, len & cap'),
        description: t(
          'make([]int, len, cap) mengalokasikan slice awal; len adalah jumlah elemen, cap adalah kapasitas backing array.',
          'make([]int, len, cap) pre-allocates a slice; len is element count, cap is backing capacity.'
        ),
        syntax: 'buf := make([]int, 2, 5)\n// len(buf) == 2, cap(buf) == 5',
      },
      {
        title: t('Slicing s[low:high]', 'Slicing s[low:high]'),
        description: t(
          's[1:3] mengambil indeks 1 hingga 2 (high eksklusif) dan berbagi backing array yang sama.',
          's[1:3] takes indices 1 up to 2 (high exclusive) and shares the same underlying array.'
        ),
        syntax: 's := []int{10, 20, 30, 40}\nsub := s[1:3] // [20 30]',
      },
    ],
    exampleTitle: t('Operasi Slice & Slicing', 'Slice Operations & Slicing'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n    s := make([]int, 0, 4)\n    s = append(s, 10, 20, 30, 40)\n    mid := s[1:3]\n    fmt.Println(mid, len(s), cap(s))\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u6_l1',
        title: t('Array Tetap vs Slice Dinamis', 'Fixed Arrays vs Dynamic Slices'),
        subtitle: t(
          'Memahami perbedaan [3]int dan []int serta alasan kode Go lebih sering memakai slice.',
          'Compare [3]int and []int and learn why idiomatic Go prefers slices.'
        ),
        questions: [
          qArrange(
            'go_u6_l1_q1',
            t(
              'Susun literal slice bertipe []int bernama scores dengan elemen 10, 20, 30.',
              'Arrange a []int slice literal named scores holding elements 10, 20, 30.'
            ),
            ['scores', ':=', '[]int', '{10, 20, 30}'],
            t(
              'Slice tidak mencantumkan angka panjang di dalam kurung siku []: cukup []int.',
              'A slice omits any length inside []: simply write []int.'
            ),
            t(
              'scores := []int{10, 20, 30} membuat slice berpanjang 3 yang dapat dikembangkan dengan append.',
              'scores := []int{10, 20, 30} creates a 3-element slice that can grow via append.'
            ),
            t(
              'Pastikan []int berada tepat sebelum {10, 20, 30} dan setelah operator :=.',
              'Place []int right before {10, 20, 30} and after :=.'
            )
          ),
          qFill(
            'go_u6_l1_q2',
            t(
              'Pilih sintaks tipe untuk array berukuran tetap 3 elemen bertipe int di Go.',
              'Choose the type syntax for a fixed-size array of 3 integers in Go.'
            ),
            'var grid ',
            ' = [3]int{1, 2, 3}',
            ['[3]int', 'int[3]', '[]int', 'array<int,3>'],
            '[3]int',
            t(
              'Di Go, kurung siku panjang [3] diletakkan sebelum nama tipe int.',
              'In Go, the bracketed length [3] comes before the element type int.'
            ),
            t(
              '[3]int adalah tipe array tetap sepanjang 3 elemen di Go.',
              '[3]int is the fixed-length array type of 3 integers in Go.'
            ),
            t(
              'int[3] adalah gaya C/Java, sedangkan []int adalah slice tanpa ukuran tetap.',
              'int[3] is C/Java syntax, while []int is a dynamic slice.'
            )
          ),
          qType(
            'go_u6_l1_q3',
            'go',
            t(
              'Ketik deklarasi singkat slice string bernama tags berisi "go" dan "dev".',
              'Type a short declaration of a string slice named tags containing "go" and "dev".'
            ),
            ['tags := []string{"go", "dev"}'],
            t(
              'Gunakan tipe []string diikuti kurung kurawal berisi kedua string dipisah koma.',
              'Use type []string followed by curly braces holding both strings separated by a comma.'
            ),
            t(
              'tags := []string{"go", "dev"} membuat slice string dengan panjang 2.',
              'tags := []string{"go", "dev"} creates a string slice of length 2.'
            ),
            t(
              'Pastikan [] berada sebelum string dan elemen dibungkus {} bukan [].',
              'Ensure [] precedes string and elements are inside {}, not [].'
            )
          ),
          qPredict(
            'go_u6_l1_q4',
            t(
              'Apa output saat array Go disalin ke variabel lain lalu diubah?',
              'What happens when a Go array is copied to another variable and modified?'
            ),
            'a := [2]int{1, 2}\nb := a\nb[0] = 9\nfmt.Println(a[0], b[0])',
            ['1 9', '9 9', '1 2', '9 1'],
            '1 9',
            t(
              'Array di Go adalah value type: menyalin array menduplikasi seluruh elemennya.',
              'Go arrays are value types: assigning an array copies all of its elements.'
            ),
            t(
              'Mengubah b[0] menjadi 9 tidak memengaruhi a[0] yang tetap bernilai 1, sehingga tercetak 1 9.',
              'Changing b[0] to 9 leaves a[0] untouched at 1, printing 1 9.'
            ),
            t(
              'Berbeda dari slice yang berbagi backing array, menyalin array selalu membuat salinan terpisah.',
              'Unlike slices which share a backing array, assigning an array makes an independent copy.'
            )
          ),
          qBool(
            'go_u6_l1_q5',
            t(
              'Tentukan apakah pernyataan mengenai kompatibilitas tipe array di Go ini Benar atau Salah.',
              'Decide whether this statement about Go array type compatibility is True or False.'
            ),
            t(
              'Di Go, [3]int dan [4]int adalah dua tipe data yang berbeda dan tidak bisa saling ditugaskan.',
              'In Go, [3]int and [4]int are distinct types and cannot be assigned to each other.'
            ),
            true,
            t(
              'Panjang array merupakan bagian integral dari definisi tipe array di Go.',
              'An array length is an integral part of its type in Go.'
            ),
            t(
              'Benar. Karena panjang melekat pada tipe, fungsi yang menerima [3]int menolak [4]int; gunakan []int agar fleksibel.',
              'True. Because length is part of the type, [3]int rejects [4]int; use []int for flexibility.'
            ),
            t(
              'Itulah alasan utama hampir seluruh API standar Go memakai slice []T daripada array [N]T.',
              'That is the main reason Go standard libraries accept slices []T instead of fixed arrays [N]T.'
            )
          ),
        ],
      },
      {
        id: 'go_u6_l2',
        title: t('append, make, len & cap', 'append, make, len & cap'),
        subtitle: t(
          'Menambah elemen secara dinamis dengan append serta mengatur kapasitas awal lewat make.',
          'Grow slices with append and pre-allocate length and capacity using make.'
        ),
        questions: [
          qFill(
            'go_u6_l2_q1',
            t(
              'Lengkapi fungsi bawaan Go untuk mengalokasikan slice []int dengan panjang 3 dan kapasitas 5.',
              'Complete the built-in Go function to allocate a []int slice with length 3 and capacity 5.'
            ),
            'buf := ',
            '([]int, 3, 5)',
            ['make', 'new', 'alloc', 'slice'],
            'make',
            t(
              'Go menyediakan fungsi bawaan make untuk menginisialisasi slice, map, dan channel.',
              'Go provides built-in make to initialize slices, maps, and channels.'
            ),
            t(
              'make([]int, 3, 5) membuat slice berisi tiga angka 0 dengan kapasitas backing array 5.',
              'make([]int, 3, 5) creates a slice of three zeros backed by an array of capacity 5.'
            ),
            t(
              'new hanya mengembalikan pointer ke zero value dan tidak menerima argumen panjang atau kapasitas.',
              'new only returns a zeroed pointer and does not take length or capacity arguments.'
            )
          ),
          qBug(
            'go_u6_l2_q2',
            t(
              'Temukan baris yang menyebabkan error kompilasi karena hasil append tidak disimpan kembali.',
              'Spot the line that causes a compile error because the return value of append is discarded.'
            ),
            [
              'nums := []int{1, 2}',
              'append(nums, 3)',
              'fmt.Println(nums)',
            ],
            1,
            t(
              'append tidak mengubah header slice secara langsung; nilainya wajib ditugaskan kembali.',
              'append does not mutate the caller slice header in place; its result must be assigned.'
            ),
            t(
              'Baris 2 error karena append(nums, 3) tidak digunakan; ubah menjadi nums = append(nums, 3).',
              'Line 2 fails because append(nums, 3) is unused; write nums = append(nums, 3).'
            ),
            t(
              'Selalu tulis s = append(s, item) agar perubahan panjang maupun realokasi kapasitas tersimpan.',
              'Always write s = append(s, item) so length changes and backing reallocations are captured.'
            )
          ),
          qMatch(
            'go_u6_l2_q3',
            t(
              'Cocokkan fungsi bawaan slice Go dengan artinya.',
              'Match each Go slice built-in with its meaning.'
            ),
            [
              ['len(s)', 'Jumlah elemen yang saat ini ada di dalam slice', 'Number of elements currently in the slice'],
              ['cap(s)', 'Kapasitas maksimum backing array sebelum realokasi', 'Maximum backing array capacity before reallocation'],
              ['append(s, x)', 'Menambahkan elemen x dan mengembalikan slice terbaru', 'Appends x and returns the updated slice'],
              ['make([]int, 0, 8)', 'Slice kosong dengan kapasitas awal yang sudah dipesan', 'Empty slice with pre-allocated capacity of 8'],
            ],
            t(
              'Bedakan panjang aktif (len), ruang cadangan (cap), penambahan (append), dan pra-alokasi (make).',
              'Distinguish active length (len), backing space (cap), growth (append), and pre-allocation (make).'
            ),
            t(
              'Memahami len dan cap membantu menulis kode Go yang hemat alokasi memori.',
              'Understanding len and cap helps you write allocation-efficient Go code.'
            ),
            t(
              'make([]int, 0, 8) memiliki len = 0 (belum ada elemen) tetapi cap = 8 (siap menampung 8 elemen).',
              'make([]int, 0, 8) has len = 0 (no elements yet) but cap = 8 (room for 8 elements).'
            )
          ),
          qType(
            'go_u6_l2_q4',
            'go',
            t(
              'Ketik perintah Go untuk menambahkan angka 99 ke slice bernama nums.',
              'Type the Go statement to append 99 to a slice named nums.'
            ),
            ['nums = append(nums, 99)'],
            t(
              'Tugaskan hasil append(nums, 99) kembali ke variabel nums.',
              'Assign the result of append(nums, 99) back to nums.'
            ),
            t(
              'nums = append(nums, 99) memperbarui slice nums agar mencakup elemen baru 99 di akhir.',
              'nums = append(nums, 99) updates nums to include 99 at the end.'
            ),
            t(
              'Jangan lupa menulis nums = di sebelah kiri append(nums, 99).',
              'Do not forget nums = on the left of append(nums, 99).'
            )
          ),
          qPredict(
            'go_u6_l2_q5',
            t(
              'Apa output dari len dan cap pada slice yang dibuat dengan make berikut?',
              'What do len and cap print for this slice created with make?'
            ),
            's := make([]int, 2, 6)\ns = append(s, 7)\nfmt.Println(len(s), cap(s))',
            ['3 6', '2 6', '3 3', '3 12'],
            '3 6',
            t(
              'Panjang awal 2 bertambah 1 menjadi 3; karena 3 masih muat di kapasitas 6, cap tetap 6.',
              'Initial length 2 increases by 1 to 3; since 3 fits inside capacity 6, cap stays 6.'
            ),
            t(
              'append tidak perlu realokasi karena kapasitas masih cukup, sehingga len(s) = 3 dan cap(s) = 6.',
              'append avoids reallocation because capacity suffices, leaving len(s) = 3 and cap(s) = 6.'
            ),
            t(
              'Kapasitas baru bertambah hanya jika len melampaui cap saat append dipanggil.',
              'Capacity only grows when append pushes len past the current cap.'
            )
          ),
        ],
      },
      {
        id: 'go_u6_l3',
        title: t('Slicing s[low:high] & Shared Backing Array', 'Slicing s[low:high] & Backing Arrays'),
        subtitle: t(
          'Memotong sub-slice dengan indeks setengah terbuka [low:high] dan memahami efek berbagi backing array.',
          'Slice sub-ranges with half-open [low:high] bounds and understand shared backing arrays.'
        ),
        questions: [
          qArrange(
            'go_u6_l3_q1',
            t(
              'Susun perintah untuk mengambil elemen indeks 1 dan 2 dari slice s ke variabel part.',
              'Arrange the statement to take elements at indices 1 and 2 from slice s into part.'
            ),
            ['part', ':=', 's', '[1:3]'],
            t(
              'Batas atas slicing bersifat eksklusif, jadi untuk indeks 1 dan 2 batas atasnya adalah 3.',
              'The upper bound of slicing is exclusive, so indices 1 and 2 require upper bound 3.'
            ),
            t(
              'part := s[1:3] mengambil elemen pada indeks 1 dan 2 (total 3 - 1 = 2 elemen).',
              'part := s[1:3] selects elements at index 1 and 2 (3 - 1 = 2 elements total).'
            ),
            t(
              'Ingat bahwa s[low:high] tidak menyertakan elemen di indeks high.',
              'Remember that s[low:high] excludes the element at index high.'
            )
          ),
          qBug(
            'go_u6_l3_q2',
            t(
              'Temukan baris yang menyebabkan runtime panic (index out of range) pada slice berikut.',
              'Find the line that triggers a runtime panic (index out of range) on this slice.'
            ),
            [
              'items := []string{"a", "b", "c"}',
              'first := items[0]',
              'last := items[3]',
              'fmt.Println(first, last)',
            ],
            2,
            t(
              'Indeks slice berpanjang 3 dimulai dari 0 sampai 2, bukan 1 sampai 3.',
              'A 3-element slice is indexed from 0 through 2, not 1 through 3.'
            ),
            t(
              'Baris 3 mengakses items[3] padahal indeks valid terakhir adalah items[2] (len(items)-1).',
              'Line 3 accesses items[3] when the last valid index is items[2] (len(items)-1).'
            ),
            t(
              'Mengakses indeks >= len(items) selalu memicu runtime panic di Go.',
              'Indexing at >= len(items) always panics at runtime in Go.'
            )
          ),
          qMulti(
            'go_u6_l3_q3',
            t(
              'Diberikan s := []int{10, 20, 30, 40}. Pilih semua ekspresi slicing yang menghasilkan [10 20].',
              'Given s := []int{10, 20, 30, 40}, select all slicing expressions that yield [10 20].'
            ),
            [
              ['a', 's[0:2]', 's[0:2]'],
              ['b', 's[:2]', 's[:2]'],
              ['c', 's[0:1]', 's[0:1]'],
              ['d', 's[:2:2]', 's[:2:2]'],
            ],
            ['a', 'b', 'd'],
            t(
              'Batas bawah default adalah 0, batas atas 2 mengambil indeks 0 dan 1, dan full slice [:2:2] juga membatasi cap.',
              'Default low is 0, high 2 takes indices 0 and 1, and full slice [:2:2] also caps capacity.'
            ),
            t(
              's[0:2], s[:2], dan s[:2:2] semuanya berisi [10 20]; s[0:1] hanya berisi [10].',
              's[0:2], s[:2], and s[:2:2] all contain [10 20]; s[0:1] only contains [10].'
            ),
            t(
              'Ingat high bersifat eksklusif, sehingga s[0:1] hanya mengambil 1 elemen saja.',
              'Since high is exclusive, s[0:1] returns only one element.'
            )
          ),
          qBool(
            'go_u6_l3_q4',
            t(
              'Tentukan apakah pernyataan mengenai shared backing array pada sub-slice ini Benar atau Salah.',
              'Decide whether this statement about shared backing arrays in sub-slices is True or False.'
            ),
            t(
              'Jika sub := s[1:3] lalu sub[0] = 99, maka s[1] juga ikut berubah menjadi 99.',
              'If sub := s[1:3] and then sub[0] = 99, then s[1] also changes to 99.'
            ),
            true,
            t(
              'Slicing tidak menyalin elemen; sub-slice hanya membuat view ke backing array milik s.',
              'Slicing does not copy elements; a sub-slice views the same backing array as s.'
            ),
            t(
              'Benar. sub[0] menunjuk lokasi memori yang sama dengan s[1], sehingga mutasi terlihat di keduanya.',
              'True. sub[0] points to the exact same memory slot as s[1], so the write is visible in both.'
            ),
            t(
              'Jika ingin salinan independen, buat slice tujuan lalu gunakan fungsi bawaan copy(dst, src).',
              'If you need an independent copy, allocate a target slice and call built-in copy(dst, src).'
            ),
            's := []int{10, 20, 30, 40}\nsub := s[1:3]\nsub[0] = 99'
          ),
          qType(
            'go_u6_l3_q5',
            'go',
            t(
              'Ketik ekspresi slicing untuk mengambil elemen dari indeks 2 sampai akhir slice s.',
              'Type the slicing expression that takes elements from index 2 to the end of slice s.'
            ),
            ['s[2:]', 's[2:len(s)]'],
            t(
              'Kosongkan batas atas setelah tanda titik dua untuk mengambil sampai elemen terakhir.',
              'Leave the upper bound after the colon blank to slice through the last element.'
            ),
            t(
              's[2:] secara ringkas mengambil semua elemen mulai indeks 2 hingga len(s).',
              's[2:] concisely slices all elements from index 2 through len(s).'
            ),
            t(
              'Go tidak mendukung indeks negatif seperti s[-1]; cukup tulis s[2:] untuk sampai akhir.',
              'Go does not support negative indices like s[-1]; write s[2:] to reach the end.'
            )
          ),
        ],
      },
      {
        id: 'go_u6_l4',
        title: t('Ujian Unit 6: Array & Slice', 'Unit 6 Checkpoint: Arrays & Slices'),
        subtitle: t(
          'Evaluasi perbedaan array dan slice, penggunaan append dan make, serta perilaku slicing.',
          'Test arrays vs slices, append and make usage, len/cap tracking, and slicing semantics.'
        ),
        questions: [
          qPredict(
            'go_u6_l4_q1',
            t(
              'Apa output dari modifikasi elemen melalui sub-slice berikut?',
              'What does modifying an element through this sub-slice output?'
            ),
            's := []int{1, 2, 3, 4}\np := s[1:3]\np[1] = 8\nfmt.Println(s)',
            ['[1 2 8 4]', '[1 8 3 4]', '[1 2 3 4]', '[2 8]'],
            '[1 2 8 4]',
            t(
              'p mencakup s[1] dan s[2], jadi p[1] menunjuk tepat ke s[2].',
              'p covers s[1] and s[2], so p[1] aliases s[2].'
            ),
            t(
              'Mengubah p[1] menjadi 8 mengubah s[2] menjadi 8, sehingga s tercetak [1 2 8 4].',
              'Setting p[1] = 8 updates s[2] to 8, so s prints [1 2 8 4].'
            ),
            t(
              'Perhatikan p[0] adalah s[1] (nilai 2) dan p[1] adalah s[2] (nilai 3).',
              'Note that p[0] is s[1] (2) and p[1] is s[2] (3).'
            )
          ),
          qBug(
            'go_u6_l4_q2',
            t(
              'Temukan baris yang gagal kompilasi karena mencoba menggabungkan slice dengan sintaks indeks negatif.',
              'Find the line that fails to compile because Go forbids negative slice indices.'
            ),
            [
              'nums := []int{5, 10, 15}',
              'nums = append(nums, 20)',
              'last := nums[-1]',
              'fmt.Println(last)',
            ],
            2,
            t(
              'Go tidak mendukung indeks negatif ala Python untuk mengambil elemen terakhir.',
              'Go does not support Python-style negative indices to access the last element.'
            ),
            t(
              'Baris 3 gagal kompilasi; gunakan nums[len(nums)-1] untuk mengambil elemen terakhir di Go.',
              'Line 3 fails compilation; use nums[len(nums)-1] to read the last element in Go.'
            ),
            t(
              'Indeks slice di Go harus selalu non-negatif antara 0 dan len(slice)-1.',
              'Slice indices in Go must always be non-negative between 0 and len(slice)-1.'
            )
          ),
          qMatch(
            'go_u6_l4_q3',
            t(
              'Pasangkan potongan kode Go dengan deskripsi yang tepat.',
              'Match each Go snippet with its accurate description.'
            ),
            [
              ['var a [4]int', 'Array berukuran tetap 4 dengan semua nilai awal 0', 'Fixed-size array of 4 zeros'],
              ['var s []int', 'Nil slice dengan len 0 dan cap 0 yang aman di-append', 'Nil slice with len 0 and cap 0, safe to append'],
              ['s = append(s, b...)', 'Menggabungkan seluruh elemen slice b ke akhir slice s', 'Appends all elements of slice b onto slice s'],
              ['s[1:4]', 'Sub-slice berisi indeks 1, 2, dan 3 dari s', 'Sub-slice containing indices 1, 2, and 3 of s'],
            ],
            t(
              'Kenali perbedaan array [4]int, nil slice []int, append dua slice dengan ..., dan slicing.',
              'Distinguish [4]int array, nil slice []int, slice-to-slice append with ..., and slicing.'
            ),
            t(
              'Keempat operasi ini adalah dasar manipulasi koleksi berurutan dalam pemrograman Go.',
              'These four operations are the backbone of sequential collection work in Go.'
            ),
            t(
              'Perhatikan bahwa var s []int menghasilkan nil slice yang langsung siap dipakai bersama append.',
              'Notice that var s []int creates a nil slice that works immediately with append.'
            )
          ),
          qMulti(
            'go_u6_l4_q4',
            t(
              'Pilih semua pernyataan yang BENAR tentang nil slice (var s []int) di Go.',
              'Select all statements that are TRUE about a nil slice (var s []int) in Go.'
            ),
            [
              ['a', 'len(s) bernilai 0 dan cap(s) bernilai 0', 'len(s) is 0 and cap(s) is 0'],
              ['b', 's = append(s, 10) aman dijalankan tanpa make terlebih dahulu', 's = append(s, 10) works safely without calling make first'],
              ['c', 's[0] = 10 aman dijalankan tanpa panic', 's[0] = 10 runs safely without panicking'],
              ['d', 's == nil bernilai true', 's == nil evaluates to true'],
            ],
            ['a', 'b', 'd'],
            t(
              'Nil slice siap dipakai dengan len, cap, dan append, tetapi belum memiliki indeks elemen 0.',
              'A nil slice supports len, cap, and append, but has no index 0 yet.'
            ),
            t(
              'len(s) dan cap(s) bernilai 0, s == nil benar, dan append aman; mengakses s[0] akan panic karena panjang 0.',
              'len(s) and cap(s) are 0, s == nil is true, and append works; s[0] panics because length is 0.'
            ),
            t(
              'Jangan pernah mengindeks s[0] ketika len(s) == 0; tambahkan elemen dulu dengan append.',
              'Never index s[0] when len(s) == 0; add an element with append first.'
            )
          ),
          qFill(
            'go_u6_l4_q5',
            t(
              'Lengkapi panggilan append untuk menggabungkan semua elemen slice b ke akhir slice a.',
              'Complete the append call to concatenate all elements of slice b onto slice a.'
            ),
            'a = append(a, b',
            ')',
            ['...', '[]', '*', '&'],
            '...',
            t(
              'append adalah fungsi variadic sehingga slice kedua perlu diurai memakai tiga titik.',
              'append is variadic, so the second slice must be unpacked with an ellipsis.'
            ),
            t(
              'a = append(a, b...) menyalin seluruh elemen slice b ke akhir slice a.',
              'a = append(a, b...) appends every element of b to the end of a.'
            ),
            t(
              'Tanpa ..., compiler mengira kamu mengirim []int sebagai satu elemen int dan menolak kompilasi.',
              'Without ..., the compiler thinks you are passing a []int as a single int element and fails.'
            )
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u7',
    title: t('Map & Range', 'Maps & Range'),
    description: t(
      'Kelola pasangan key-value dengan map[string]int, make(map...), idiom comma-ok, delete, dan iterasi for k, v := range.',
      'Work with key-value maps using map[string]int, make(map...), the comma-ok idiom, delete, and for k, v := range.'
    ),
    cheatTitle: t('Ringkasan Go Unit 7: Map & Range', 'Go Unit 7 Cheat Sheet: Maps & Range'),
    rules: [
      {
        title: t('Membuat Map dengan make atau Literal', 'Creating Maps with make or Literals'),
        description: t(
          'Inisialisasi map sebelum menulis data agar tidak panic pada nil map.',
          'Always initialize a map before writing keys to avoid a runtime panic on a nil map.'
        ),
        syntax: 'scores := make(map[string]int)\nages := map[string]int{"Ayu": 21}',
      },
      {
        title: t('Idiom Comma-OK (v, ok := m[k])', 'The Comma-OK Idiom (v, ok := m[k])'),
        description: t(
          'Membaca key yang tidak ada mengembalikan zero value; gunakan ok (bool) untuk membedakan key ada vs tidak ada.',
          'Reading a missing key returns the zero value; use ok (bool) to tell present vs missing keys apart.'
        ),
        syntax: 'v, ok := scores["Go"]\nif ok {\n    fmt.Println(v)\n}',
      },
      {
        title: t('Menghapus Key dengan delete', 'Removing Keys with delete'),
        description: t(
          'delete(m, key) menghapus entri dari map dan aman dipanggil meski key tidak ditemukan.',
          'delete(m, key) removes an entry and is a safe no-op if the key does not exist.'
        ),
        syntax: 'delete(scores, "oldKey")',
      },
      {
        title: t('Iterasi dengan for k, v := range', 'Iterating with for k, v := range'),
        description: t(
          'for range bekerja pada slice (indeks, nilai) maupun map (key, nilai); urutan iterasi map bersifat acak.',
          'for range iterates slices (index, value) and maps (key, value); map iteration order is randomized.'
        ),
        syntax: 'for k, v := range ages {\n    fmt.Println(k, v)\n}',
      },
    ],
    exampleTitle: t('Penghitung Frekuensi Kata', 'Word Frequency Counter'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n    counts := make(map[string]int)\n    words := []string{"go", "code", "go"}\n    for _, w := range words {\n        counts[w]++\n    }\n    if n, ok := counts["go"]; ok {\n        fmt.Println("go:", n)\n    }\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u7_l1',
        title: t('Inisialisasi & Akses Map', 'Map Creation & Lookup'),
        subtitle: t(
          'Membuat map[K]V memakai literal atau make, menyimpan pasangan key-value, dan memahami zero value lookup.',
          'Create map[K]V with literals or make, store key-value pairs, and understand missing-key zero values.'
        ),
        questions: [
          qArrange(
            'go_u7_l1_q1',
            t(
              'Susun perintah Go untuk menginisialisasi map kosong dari string ke int bernama stock memakai make.',
              'Arrange the Go statement to initialize an empty string-to-int map named stock using make.'
            ),
            ['stock', ':=', 'make(', 'map[string]int', ')'],
            t(
              'Bentuk tipe map adalah map[TipeKey]TipeValue dan dilewatkan sebagai argumen make(...).',
              'A map type is written map[KeyType]ValueType and passed into make(...).'
            ),
            t(
              'stock := make(map[string]int) membuat map aktif yang langsung siap diisi pasangan key-value.',
              'stock := make(map[string]int) creates an initialized map ready for key-value writes.'
            ),
            t(
              'Pastikan map[string]int berada di dalam tanda kurung make(...).',
              'Make sure map[string]int is placed inside the make(...) parentheses.'
            )
          ),
          qFill(
            'go_u7_l1_q2',
            t(
              'Pilih deklarasi tipe map Go yang memetakan nama kota (string) ke jumlah penduduk (int).',
              'Choose the Go map type mapping city names (string) to populations (int).'
            ),
            'pop := ',
            '{"Jakarta": 10}',
            ['map[string]int', 'map<string, int>', 'dict[string]int', 'map(string)int'],
            'map[string]int',
            t(
              'Go menuliskan tipe key di dalam kurung siku [] tepat setelah map, lalu diikuti tipe value.',
              'Go places the key type in square brackets [] right after map, followed by the value type.'
            ),
            t(
              'map[string]int{"Jakarta": 10} adalah map literal valid dengan key string dan value int.',
              'map[string]int{"Jakarta": 10} is a valid map literal with string keys and int values.'
            ),
            t(
              'Go tidak memakai angle brackets <> atau dict; selalu gunakan map[Key]Value.',
              'Go does not use angle brackets <> or dict; always write map[Key]Value.'
            )
          ),
          qType(
            'go_u7_l1_q3',
            'go',
            t(
              'Ketik perintah Go untuk menyimpan nilai 100 pada key "go" di dalam map bernama scores.',
              'Type the Go statement to store 100 under key "go" in a map named scores.'
            ),
            ['scores["go"] = 100'],
            t(
              'Gunakan sintaks indeks map[key] = value dengan tanda kutip ganda pada key string.',
              'Use map[key] = value indexing syntax with double quotes around the string key.'
            ),
            t(
              'scores["go"] = 100 menambahkan entri baru atau memperbarui nilai lama jika key "go" sudah ada.',
              'scores["go"] = 100 inserts a new entry or overwrites the existing value for key "go".'
            ),
            t(
              'Pastikan memakai tanda kurung siku [] dan tanda = biasa, bukan :=.',
              'Use square brackets [] and plain = assignment, not :=.'
            )
          ),
          qPredict(
            'go_u7_l1_q4',
            t(
              'Apa output saat membaca key yang tidak ada dari map[string]int di Go?',
              'What is printed when reading a missing key from a map[string]int in Go?'
            ),
            'm := map[string]int{"a": 5}\nfmt.Println(m["z"])',
            ['0', 'nil', 'panic', '-1'],
            '0',
            t(
              'Membaca key yang belum ada dari map Go tidak menimbulkan error, melainkan mengembalikan zero value.',
              'Looking up a missing key in a Go map never panics; it returns the value type zero value.'
            ),
            t(
              'Karena tipe value adalah int, m["z"] mengembalikan zero value int yaitu 0.',
              'Because the value type is int, m["z"] returns the int zero value 0.'
            ),
            t(
              'Inilah alasan mengapa idiom comma-ok penting untuk membedakan key bernilai 0 dengan key yang tidak ada.',
              'This is why the comma-ok idiom matters when telling a stored 0 apart from a missing key.'
            )
          ),
          qBool(
            'go_u7_l1_q5',
            t(
              'Evaluasi pernyataan mengenai penulisan data ke nil map di Go.',
              'Evaluate this statement about writing entries into a nil map in Go.'
            ),
            t(
              'Menulis ke map yang hanya dideklarasikan dengan var m map[string]int (tanpa make atau literal) akan menyebabkan runtime panic.',
              'Writing to a map declared only as var m map[string]int (without make or literal) causes a runtime panic.'
            ),
            true,
            t(
              'Berbeda dengan nil slice yang bisa di-append, nil map tidak memiliki struktur hash yang teralokasi.',
              'Unlike a nil slice that supports append, a nil map has no allocated hash table.'
            ),
            t(
              'Benar. Membaca nil map mengembalikan zero value, tetapi menulis m["a"] = 1 memicu panic: assignment to entry in nil map.',
              'True. Reading a nil map returns the zero value, but writing m["a"] = 1 panics with assignment to entry in nil map.'
            ),
            t(
              'Selalu inisialisasi dengan make(map[K]V) atau map[K]V{} sebelum memasukkan data.',
              'Always initialize with make(map[K]V) or map[K]V{} before inserting keys.'
            )
          ),
        ],
      },
      {
        id: 'go_u7_l2',
        title: t('Idiom Comma-OK & delete', 'Comma-OK Idiom & delete'),
        subtitle: t(
          'Memastikan keberadaan key secara akurat memakai v, ok := m[k] serta menghapus entri dengan delete.',
          'Check key presence reliably with v, ok := m[k] and remove entries with delete.'
        ),
        questions: [
          qFill(
            'go_u7_l2_q1',
            t(
              'Lengkapi fungsi bawaan Go untuk menghapus key "temp" dari map bernama cache.',
              'Complete the built-in Go function to remove key "temp" from map cache.'
            ),
            '',
            '(cache, "temp")',
            ['delete', 'remove', 'del', 'pop'],
            'delete',
            t(
              'Go menyediakan satu fungsi bawaan bernama delete(map, key).',
              'Go provides a single built-in function named delete(map, key).'
            ),
            t(
              'delete(cache, "temp") menghapus pasangan key "temp" dari map cache tanpa mengembalikan nilai.',
              'delete(cache, "temp") removes the "temp" entry from cache and returns nothing.'
            ),
            t(
              'Go tidak mempunyai method cache.remove() atau cache.pop(); selalu gunakan delete(m, k).',
              'Go has no cache.remove() or cache.pop() method; always call delete(m, k).'
            )
          ),
          qBug(
            'go_u7_l2_q2',
            t(
              'Temukan baris yang akan memicu runtime panic karena menulis ke nil map.',
              'Find the line that triggers a runtime panic by writing to a nil map.'
            ),
            [
              'var ages map[string]int',
              'fmt.Println(len(ages))',
              'ages["Budi"] = 24',
              'fmt.Println(ages)',
            ],
            2,
            t(
              'Periksa apakah ages sudah diinisialisasi memakai make atau literal sebelum baris penugasan key.',
              'Check whether ages was initialized with make or a literal before assigning a key.'
            ),
            t(
              'Baris 3 memicu panic karena ages masih nil; inisialisasi dulu dengan ages := make(map[string]int).',
              'Line 3 panics because ages is nil; initialize it first with ages := make(map[string]int).'
            ),
            t(
              'len(ages) pada baris 2 tetap aman mengembalikan 0, tetapi penulisan di baris 3 menyebabkan panic.',
              'len(ages) on line 2 safely returns 0, while the write on line 3 panics.'
            )
          ),
          qMatch(
            'go_u7_l2_q3',
            t(
              'Cocokkan operasi map Go dengan perilakunya.',
              'Match each Go map operation with its exact behavior.'
            ),
            [
              ['v, ok := m[k]', 'Mengambil nilai v sekaligus bool ok penanda key ada', 'Retrieves value v plus bool ok indicating presence'],
              ['delete(m, k)', 'Menghapus key k (aman walau k tidak ada)', 'Deletes key k (safe no-op if k is absent)'],
              ['len(m)', 'Menghitung jumlah pasangan key-value di map', 'Returns the number of key-value pairs in m'],
              ['m[k]++', 'Menaikkan nilai int pada key k (dimulai dari 0 bila baru)', 'Increments int value at key k (starting from 0 if new)'],
            ],
            t(
              'Ingat fungsi comma-ok, delete, len, dan kemudahan m[k]++ berkat zero value int.',
              'Recall comma-ok, delete, len, and how m[k]++ leverages the int zero value.'
            ),
            t(
              'Pola m[k]++ sangat populer di Go untuk menghitung frekuensi tanpa perlu mengecek apakah key sudah ada.',
              'The m[k]++ idiom is popular in Go for frequency counting without checking key existence first.'
            ),
            t(
              'Jika k belum ada di map[string]int, m[k]++ membaca zero value 0 lalu menyimpannya sebagai 1.',
              'If k is missing in map[string]int, m[k]++ reads zero value 0 and stores 1.'
            )
          ),
          qType(
            'go_u7_l2_q4',
            'go',
            t(
              'Ketik pernyataan comma-ok untuk membaca key "id" dari map data ke variabel v dan ok.',
              'Type the comma-ok lookup reading key "id" from map data into variables v and ok.'
            ),
            ['v, ok := data["id"]'],
            t(
              'Tulis dua variabel dipisah koma di kiri operator := lalu data["id"] di kanan.',
              'Write two comma-separated variables left of := and data["id"] on the right.'
            ),
            t(
              'v, ok := data["id"] mengisi ok dengan true jika key "id" ditemukan dan false jika tidak.',
              'v, ok := data["id"] sets ok to true if key "id" exists and false otherwise.'
            ),
            t(
              'Pastikan memakai := (deklarasi baru) dan kurung siku ["id"].',
              'Use := for declaring v and ok and square brackets ["id"].'
            )
          ),
          qPredict(
            'go_u7_l2_q5',
            t(
              'Apa output dari pengecekan comma-ok berikut setelah key dihapus dengan delete?',
              'What does this comma-ok check output after deleting the key?'
            ),
            'm := map[string]int{"x": 0}\ndelete(m, "x")\nv, ok := m["x"]\nfmt.Println(v, ok)',
            ['0 false', '0 true', 'nil false', 'panic'],
            '0 false',
            t(
              'Setelah delete(m, "x"), key "x" sudah tidak ada lagi di map m.',
              'After delete(m, "x"), key "x" is no longer present in map m.'
            ),
            t(
              'v menerima zero value 0 dan ok bernilai false karena key sudah dihapus, mencetak 0 false.',
              'v gets zero value 0 and ok is false because the key was deleted, printing 0 false.'
            ),
            t(
              'Sebelum delete, v, ok bernilai 0 true; sesudah delete, nilainya berubah menjadi 0 false.',
              'Before delete, v, ok would be 0 true; after delete it becomes 0 false.'
            )
          ),
        ],
      },
      {
        id: 'go_u7_l3',
        title: t('Iterasi for range pada Slice & Map', 'for range over Slices & Maps'),
        subtitle: t(
          'Menelusuri koleksi secara idiomatis memakai for k, v := range dan memahami sifat urutan map.',
          'Iterate collections idiomatically using for k, v := range and understand map iteration order.'
        ),
        questions: [
          qArrange(
            'go_u7_l3_q1',
            t(
              'Susun header perulangan for range untuk membaca key k dan value v dari map scores.',
              'Arrange the for range loop header reading key k and value v from map scores.'
            ),
            ['for', 'k, v', ':=', 'range', 'scores', '{'],
            t(
              'Pola baku range adalah for k, v := range koleksi {.',
              'The standard range header is for k, v := range collection {.'
            ),
            t(
              'for k, v := range scores { mengunjungi setiap entri pasangan key-value di dalam scores.',
              'for k, v := range scores { visits every key-value pair inside scores.'
            ),
            t(
              'Pastikan kata kunci range berada tepat setelah := dan sebelum nama map scores.',
              'Keep range directly after := and right before the map name scores.'
            )
          ),
          qBug(
            'go_u7_l3_q2',
            t(
              'Temukan baris yang gagal kompilasi karena variabel indeks i dari range tidak pernah digunakan.',
              'Find the line that fails to compile because the index variable i from range is unused.'
            ),
            [
              'nums := []int{2, 4, 6}',
              'sum := 0',
              'for i, v := range nums {',
              '    sum += v',
              '}',
              'fmt.Println(sum)',
            ],
            2,
            t(
              'Jika kamu hanya butuh nilai v tanpa indeks, gunakan blank identifier _ pada posisi pertama.',
              'When you only need the value v without the index, put blank identifier _ in the first slot.'
            ),
            t(
              'Baris 3 error karena i dideklarasikan tetapi tidak dipakai; ubah menjadi for _, v := range nums {.',
              'Line 3 fails because i is declared and unused; change it to for _, v := range nums {.'
            ),
            t(
              'Aturan unused variable Go juga berlaku pada variabel loop for range.',
              'Go unused-variable rules apply equally to for range loop variables.'
            )
          ),
          qMulti(
            'go_u7_l3_q3',
            t(
              'Pilih semua bentuk for range yang VALID untuk map m := map[string]int{"a": 1, "b": 2}.',
              'Select all VALID for range headers for map m := map[string]int{"a": 1, "b": 2}.'
            ),
            [
              ['a', 'for k, v := range m {', 'for k, v := range m {'],
              ['b', 'for k := range m {', 'for k := range m {'],
              ['c', 'for _, v := range m {', 'for _, v := range m {'],
              ['d', 'for k in m {', 'for k in m {'],
            ],
            ['a', 'b', 'c'],
            t(
              'Go membolehkan membaca key+value, hanya key (satu variabel), atau hanya value (memakai _).',
              'Go supports reading key+value, key only (one variable), or value only (using _).'
            ),
            t(
              'Tiga bentuk range pertama semuanya valid di Go; kata kunci in bukan sintaks Go.',
              'The first three range headers are all valid Go; the in keyword does not exist in Go.'
            ),
            t(
              'Untuk hanya mengambil key, cukup for k := range m { tanpa perlu menulis for k, _ := range m {.',
              'To iterate keys only, for k := range m { is sufficient and idiomatic.'
            )
          ),
          qBool(
            'go_u7_l3_q4',
            t(
              'Tentukan apakah pernyataan mengenai urutan iterasi map di Go ini Benar atau Salah.',
              'Decide whether this statement about map iteration order in Go is True or False.'
            ),
            t(
              'Iterasi for k, v := range pada map Go selalu menjamin urutan sesuai urutan saat key dimasukkan.',
              'Iterating a Go map with for k, v := range always guarantees insertion order.'
            ),
            false,
            t(
              'Runtime Go secara sengaja mengacak titik mulai iterasi map.',
              'The Go runtime intentionally randomizes map iteration starting order.'
            ),
            t(
              'Salah. Urutan iterasi map tidak dijamin; bila butuh urutan pasti, ekstrak key ke slice lalu urutkan.',
              'False. Map iteration order is unspecified and randomized; extract and sort keys when order matters.'
            ),
            t(
              'Jangan pernah mengandalkan urutan tetap saat melakukan range pada map di Go.',
              'Never depend on deterministic ordering when ranging over a Go map.'
            )
          ),
          qType(
            'go_u7_l3_q5',
            'go',
            t(
              'Ketik baris pembuka for range untuk hanya mengambil nilai v dari slice nums (abaikan indeksnya).',
              'Type the for range header reading only value v from slice nums while discarding the index.'
            ),
            ['for _, v := range nums {'],
            t(
              'Letakkan _ di posisi indeks dan v di posisi nilai sebelum := range nums {.',
              'Place _ in the index position and v in the value position before := range nums {.'
            ),
            t(
              'for _, v := range nums { mengabaikan indeks secara bersih sehingga compiler tidak memprotes.',
              'for _, v := range nums { cleanly discards the index so the compiler stays happy.'
            ),
            t(
              'Ingat bahwa pada for x := range nums {, satu variabel saja justru berisi indeks, bukan nilai.',
              'Remember that a single variable in for x := range nums { receives the index, not the value.'
            )
          ),
        ],
      },
      {
        id: 'go_u7_l4',
        title: t('Ujian Unit 7: Map & Range', 'Unit 7 Checkpoint: Maps & Range'),
        subtitle: t(
          'Uji pemahaman map literal, make, comma-ok, delete, nil map safety, dan for range.',
          'Verify your mastery of map literals, make, comma-ok, delete, nil map safety, and for range.'
        ),
        questions: [
          qPredict(
            'go_u7_l4_q1',
            t(
              'Apa output dari program penghitung frekuensi dengan map dan range berikut?',
              'What does this frequency-counting snippet with map and range output?'
            ),
            'm := make(map[string]int)\nfor _, k := range []string{"a", "b", "a"} {\n    m[k]++\n}\nfmt.Println(m["a"], len(m))',
            ['2 2', '1 2', '2 3', '3 2'],
            '2 2',
            t(
              'Key "a" muncul 2 kali dan key "b" muncul 1 kali, sehingga ada 2 key unik di map m.',
              'Key "a" appears twice and key "b" once, giving 2 distinct keys in map m.'
            ),
            t(
              'm["a"] bernilai 2 dan len(m) bernilai 2 (key "a" dan "b"), sehingga tercetak 2 2.',
              'm["a"] is 2 and len(m) is 2 ("a" and "b"), printing 2 2.'
            ),
            t(
              'len(m) menghitung jumlah key unik dalam map, bukan jumlah elemen slice input.',
              'len(m) counts unique keys in the map, not the length of the input slice.'
            )
          ),
          qBug(
            'go_u7_l4_q2',
            t(
              'Temukan baris yang salah logika karena mengira satu variabel pada range slice berisi nilai elemen.',
              'Spot the logical bug caused by assuming a single range variable on a slice holds the element value.'
            ),
            [
              'prices := []int{10, 20, 30}',
              'total := 0',
              'for p := range prices {',
              '    total += p',
              '}',
              'fmt.Println(total)',
            ],
            2,
            t(
              'Pada slice, variabel pertama yang dihasilkan range adalah indeks (0, 1, 2), bukan nilainya.',
              'On a slice, the first variable yielded by range is the index (0, 1, 2), not the element value.'
            ),
            t(
              'Baris 3 membuat p bernilai 0, 1, 2 (total = 3); seharusnya for _, p := range prices { agar total = 60.',
              'Line 3 binds p to 0, 1, 2 (total = 3); write for _, p := range prices { so total = 60.'
            ),
            t(
              'Gunakan for _, p := range prices { kapan pun kamu ingin menjumlahkan nilai elemen slice.',
              'Use for _, p := range prices { whenever you want to sum slice values.'
            )
          ),
          qMatch(
            'go_u7_l4_q3',
            t(
              'Cocokkan cuplikan map/range Go dengan hasil yang dihasilkan.',
              'Match each Go map or range expression with what it yields.'
            ),
            [
              ['for i := range slice', 'Variabel i berisi indeks elemen (0, 1, 2, ...)', 'Variable i holds element indices (0, 1, 2, ...)'],
              ['for _, v := range slice', 'Variabel v berisi salinan nilai setiap elemen', 'Variable v holds a copy of each element value'],
              ['for k := range m', 'Variabel k berisi setiap key dari map m', 'Variable k holds each key of map m'],
              ['v, ok := m["k"]', 'Mengecek apakah key "k" benar-benar ada di map', 'Checks whether key "k" actually exists in the map'],
            ],
            t(
              'Bandingkan arti variabel pertama range pada slice (indeks) vs pada map (key).',
              'Compare the first range variable on a slice (index) vs on a map (key).'
            ),
            t(
              'Menguasai perbedaan range satu-variabel dan dua-variabel mencegah bug subtil pada slice dan map.',
              'Mastering single- vs two-variable range prevents subtle bugs across slices and maps.'
            ),
            t(
              'Pada slice, range satu variabel memberi indeks; tambahkan _ untuk mengambil nilainya.',
              'On a slice, single-variable range yields the index; add _ to capture the value.'
            )
          ),
          qMulti(
            'go_u7_l4_q4',
            t(
              'Pilih semua pernyataan yang BENAR tentang map di Go.',
              'Select all statements that are TRUE about maps in Go.'
            ),
            [
              ['a', 'Map adalah reference type: menyalin variabel map berbagi data yang sama', 'Maps are reference types: copying a map variable shares the same data'],
              ['b', 'delete(m, "missing") aman dipanggil meski key tidak ada', 'delete(m, "missing") is safe even when the key is absent'],
              ['c', 'Slice []int dapat dipakai langsung sebagai key map', 'A slice []int can be used directly as a map key'],
              ['d', 'Membaca nil map mengembalikan zero value tanpa panic', 'Reading from a nil map returns the zero value without panicking'],
            ],
            ['a', 'b', 'd'],
            t(
              'Key map di Go harus bertipe comparable (mendukung ==), sedangkan slice tidak bisa dibandingkan dengan ==.',
              'Go map keys must be comparable (support ==), whereas slices are not comparable.'
            ),
            t(
              'Map berbagi referensi, delete aman untuk key absen, dan baca nil map tidak panic. Slice tidak boleh jadi key map.',
              'Maps share references, delete is safe on missing keys, and nil-map reads never panic. Slices cannot be map keys.'
            ),
            t(
              'Hanya tipe comparable seperti string, int, bool, atau array yang bisa menjadi key map.',
              'Only comparable types like string, int, bool, or arrays can be map keys.'
            )
          ),
          qFill(
            'go_u7_l4_q5',
            t(
              'Lengkapi kondisi if dengan short statement comma-ok untuk mencetak harga hanya jika item ditemukan.',
              'Complete the comma-ok if short statement to print price only when the item exists.'
            ),
            'if price, ok := menu["kopi"]; ',
            ' {\n    fmt.Println(price)\n}',
            ['ok', 'price', 'menu', 'ok == nil'],
            'ok',
            t(
              'Variabel kedua (ok) bertipe bool dan langsung bisa dipakai sebagai kondisi if.',
              'The second variable (ok) is a bool and can be used directly as the if condition.'
            ),
            t(
              'if price, ok := menu["kopi"]; ok { adalah pola paling idiomatis di Go untuk memeriksa keberadaan key map.',
              'if price, ok := menu["kopi"]; ok { is the most idiomatic Go pattern for checking map keys.'
            ),
            t(
              'price bertipe int bukan bool, dan bool di Go tidak pernah dibandingkan dengan nil.',
              'price is an int rather than bool, and booleans in Go are never compared to nil.'
            )
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u8',
    title: t('Pointer Dasar', 'Basic Pointers'),
    description: t(
      'Pahami alamat memori dengan operator & (address-of), * (dereference), pass by pointer *int, dan pencegahan nil pointer panic.',
      'Understand memory addresses with & (address-of), * (dereference), pass by pointer *int, and nil pointer safety.'
    ),
    cheatTitle: t('Ringkasan Go Unit 8: Pointer Dasar', 'Go Unit 8 Cheat Sheet: Basic Pointers'),
    rules: [
      {
        title: t('Operator & (Address-Of) & Tipe *T', '& (Address-Of) & Pointer Type *T'),
        description: t(
          '&x menghasilkan alamat memori variabel x dengan tipe pointer *T (misalnya *int).',
          '&x yields the memory address of variable x with pointer type *T (for example *int).'
        ),
        syntax: 'x := 42\nvar p *int = &x',
      },
      {
        title: t('Operator * (Dereference)', '* (Dereference Operator)'),
        description: t(
          '*p membaca atau mengubah nilai asli yang ditunjuk oleh pointer p.',
          '*p reads or modifies the underlying value stored at the address held by p.'
        ),
        syntax: 'fmt.Println(*p) // 42\n*p = 99         // x ikut jadi 99',
      },
      {
        title: t('Pass by Pointer ke Fungsi', 'Pass by Pointer to Functions'),
        description: t(
          'Go selalu pass-by-value; kirim pointer (*int) agar fungsi dapat mengubah variabel asli milik pemanggil.',
          'Go always passes by value; pass a pointer (*int) so a function can mutate the caller variable.'
        ),
        syntax: 'func inc(n *int) {\n    *n++\n}\n// panggil: inc(&count)',
      },
      {
        title: t('Keamanan nil Pointer', 'nil Pointer Safety'),
        description: t(
          'Zero value pointer adalah nil; selalu cek p != nil sebelum melakukan dereference *p agar tidak panic.',
          'The zero value of a pointer is nil; always check p != nil before dereferencing *p to avoid panics.'
        ),
        syntax: 'var p *int // nil\nif p != nil {\n    fmt.Println(*p)\n}',
      },
    ],
    exampleTitle: t('Mengubah Nilai Lewat Pointer', 'Mutating Values via Pointers'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc reset(n *int) {\n    if n == nil {\n        return\n    }\n    *n = 0\n}\n\nfunc main() {\n    hp := 100\n    reset(&hp)\n    fmt.Println(hp) // 0\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u8_l1',
        title: t('Operator & (Address-Of) & * (Dereference)', '& (Address-Of) & * (Dereference)'),
        subtitle: t(
          'Mengambil alamat variabel memakai & dan membaca atau mengubah nilainya memakai *.',
          'Take a variable address with & and read or update its value through *.'
        ),
        questions: [
          qArrange(
            'go_u8_l1_q1',
            t(
              'Susun perintah Go untuk menyimpan alamat variabel x ke pointer p lalu mengubah nilainya menjadi 20.',
              'Arrange the Go lines to store x address in pointer p and update the value to 20.'
            ),
            ['x := 10', 'p := &x', '*p = 20', 'fmt.Println(x)'],
            t(
              'Deklarasikan x dahulu, ambil alamatnya dengan &x, dereference *p = 20, lalu cetak x.',
              'Declare x first, take its address with &x, dereference *p = 20, then print x.'
            ),
            t(
              'p menyimpan alamat x, sehingga *p = 20 mengubah nilai x langsung menjadi 20.',
              'p holds the address of x, so *p = 20 updates x directly to 20.'
            ),
            t(
              'Pastikan p := &x berada sebelum *p = 20 agar p sudah menunjuk ke x.',
              'Make sure p := &x runs before *p = 20 so p already points to x.'
            )
          ),
          qFill(
            'go_u8_l1_q2',
            t(
              'Pilih operator untuk mengambil alamat memori variabel score agar bisa disimpan ke pointer ptr.',
              'Choose the operator that takes the memory address of score to store in pointer ptr.'
            ),
            'ptr := ',
            'score',
            ['&', '*', '@', '->'],
            '&',
            t(
              'Operator address-of di Go adalah ampersand (&).',
              'The address-of operator in Go is the ampersand (&).'
            ),
            t(
              '&score menghasilkan pointer bertipe *int yang menunjuk ke lokasi memori score.',
              '&score produces a *int pointer pointing to score memory location.'
            ),
            t(
              'Tanda * dipakai untuk dereference atau tipe pointer, bukan untuk mengambil alamat variabel.',
              '* is used for dereferencing or pointer types, not for taking a variable address.'
            )
          ),
          qType(
            'go_u8_l1_q3',
            'go',
            t(
              'Ketik perintah Go untuk mengubah nilai yang ditunjuk pointer p menjadi 50 melalui dereference.',
              'Type the Go statement to set the value pointed to by pointer p to 50 via dereference.'
            ),
            ['*p = 50'],
            t(
              'Taruh tanda bintang (*) di depan p pada sisi kiri penugasan.',
              'Place an asterisk (*) before p on the left side of the assignment.'
            ),
            t(
              '*p = 50 menulis angka 50 langsung ke alamat memori yang disimpan di p.',
              '*p = 50 writes 50 directly into the memory address stored inside p.'
            ),
            t(
              'Jangan menulis p = 50 karena p bertipe *int (alamat), bukan int.',
              'Do not write p = 50 because p has type *int (an address), not int.'
            )
          ),
          qPredict(
            'go_u8_l1_q4',
            t(
              'Apa output dari modifikasi melalui pointer p berikut?',
              'What output is printed after mutating through pointer p?'
            ),
            'a := 5\np := &a\n*p = *p + 3\nfmt.Println(a)',
            ['8', '5', '3', '53'],
            '8',
            t(
              '*p membaca nilai a saat ini (5), menambah 3, lalu menyimpannya kembali ke a.',
              '*p reads the current value of a (5), adds 3, and writes it back into a.'
            ),
            t(
              'Karena p menunjuk ke a, *p = *p + 3 mengubah a dari 5 menjadi 8.',
              'Since p points to a, *p = *p + 3 updates a from 5 to 8.'
            ),
            t(
              'Perubahan lewat *p selalu memengaruhi variabel asli a yang alamatnya diambil oleh &a.',
              'Writes through *p always modify the original variable a whose address &a was taken.'
            )
          ),
          qBool(
            'go_u8_l1_q5',
            t(
              'Tentukan apakah pernyataan tentang pointer arithmetic di Go ini Benar atau Salah.',
              'Decide whether this statement about pointer arithmetic in Go is True or False.'
            ),
            t(
              'Seperti bahasa C, Go mengizinkan aritmetika pointer langsung seperti p++ atau p = p + 1 pada *int.',
              'Like C, Go allows direct pointer arithmetic such as p++ or p = p + 1 on a *int.'
            ),
            false,
            t(
              'Go sengaja membatasi operasi pointer demi keamanan memori dan kesederhanaan garbage collector.',
              'Go intentionally disallows pointer arithmetic for memory safety and garbage-collector simplicity.'
            ),
            t(
              'Salah. Go tidak mendukung pointer arithmetic pada pointer biasa (*T); gunakan *p++ untuk menaikkan nilainya.',
              'False. Go forbids pointer arithmetic on normal pointers (*T); use *p++ to increment the pointed value.'
            ),
            t(
              'Menulis p++ pada *int akan ditolak compiler Go.',
              'Writing p++ on a *int is rejected by the Go compiler.'
            )
          ),
        ],
      },
      {
        id: 'go_u8_l2',
        title: t('Pass by Value vs Pass by Pointer', 'Pass by Value vs Pass by Pointer'),
        subtitle: t(
          'Mengirim pointer *T ke fungsi agar perubahan di dalam fungsi memengaruhi variabel pemanggil.',
          'Pass *T pointers to functions so updates inside the function persist in the caller.'
        ),
        questions: [
          qFill(
            'go_u8_l2_q1',
            t(
              'Lengkapi tipe parameter fungsi doubleInPlace agar dapat mengubah variabel int milik pemanggil.',
              'Complete the parameter type of doubleInPlace so it mutates the caller int variable.'
            ),
            'func doubleInPlace(n ',
            ') {\n    *n *= 2\n}',
            ['*int', 'int', '&int', 'ref int'],
            '*int',
            t(
              'Tipe pointer menuju int di Go ditulis dengan bintang di depan tipe: *int.',
              'A pointer to int in Go is written with an asterisk before the type: *int.'
            ),
            t(
              'n *int menerima alamat int sehingga *n *= 2 langsung menggandakan nilai variabel asli.',
              'n *int accepts an int address so *n *= 2 directly doubles the original variable.'
            ),
            t(
              'Jika hanya memakai int biasa, fungsi hanya mengubah salinan lokal dan variabel asli tetap sama.',
              'With plain int, the function only modifies a local copy and leaves the caller unchanged.'
            )
          ),
          qBug(
            'go_u8_l2_q2',
            t(
              'Temukan baris yang gagal kompilasi karena mengirim nilai int langsung ke parameter *int.',
              'Find the line that fails to compile because it passes an int value to a *int parameter.'
            ),
            [
              'func addOne(n *int) {',
              '    *n++',
              '}',
              'func main() {',
              '    x := 4',
              '    addOne(x)',
              '    fmt.Println(x)',
              '}',
            ],
            5,
            t(
              'Parameter addOne bertipe *int, sehingga pemanggil wajib mengirim alamat variabel x.',
              'addOne expects a *int parameter, so the caller must pass the address of x.'
            ),
            t(
              'Baris 6 salah karena mengirim x (int); ubah menjadi addOne(&x) agar mengirim *int.',
              'Line 6 fails because it passes x (int); change it to addOne(&x) to pass *int.'
            ),
            t(
              'Go tidak pernah otomatis mengonversi int menjadi *int saat pemanggilan fungsi.',
              'Go never implicitly converts an int into a *int at a function call site.'
            )
          ),
          qMatch(
            'go_u8_l2_q3',
            t(
              'Cocokkan sintaks pointer Go dengan maknanya yang tepat.',
              'Match each Go pointer syntax with its exact meaning.'
            ),
            [
              ['*int', 'Tipe data pointer yang menunjuk ke sebuah int', 'Type of a pointer pointing to an int'],
              ['&x', 'Mengambil alamat memori dari variabel x', 'Takes the memory address of variable x'],
              ['*p', 'Mengakses nilai int yang berada di alamat p', 'Dereferences p to access the underlying int'],
              ['inc(&count)', 'Mengirim alamat count agar fungsi bisa mengubahnya', 'Passes count address so the function can mutate it'],
            ],
            t(
              'Perhatikan peran ganda *: di tipe (*int) berarti pointer, di ekspresi (*p) berarti dereference.',
              'Notice the dual role of *: in a type (*int) it means pointer; in an expression (*p) it dereferences.'
            ),
            t(
              'Membedakan * pada tipe dan * pada ekspresi adalah kunci agar tidak bingung membaca kode pointer Go.',
              'Separating * in types from * in expressions makes reading Go pointer code effortless.'
            ),
            t(
              '& selalu berarti mengambil alamat memori suatu variabel yang addressable.',
              '& always means taking the memory address of an addressable variable.'
            )
          ),
          qType(
            'go_u8_l2_q4',
            'go',
            t(
              'Ketik pemanggilan fungsi reset(n *int) dengan mengirimkan alamat variabel score.',
              'Type the call to reset(n *int) passing the address of variable score.'
            ),
            ['reset(&score)'],
            t(
              'Gunakan operator & di depan nama variabel score di dalam tanda kurung.',
              'Put the & operator before score inside the function call parentheses.'
            ),
            t(
              'reset(&score) mengirim pointer *int milik score agar reset dapat mengubah nilainya.',
              'reset(&score) passes a *int pointer to score so reset can modify it.'
            ),
            t(
              'Jangan menulis reset(*score) atau reset(score) ketika parameter meminta *int.',
              'Do not write reset(*score) or reset(score) when the parameter expects *int.'
            )
          ),
          qPredict(
            'go_u8_l2_q5',
            t(
              'Apa output dari program yang membandingkan fungsi pass-by-value dan pass-by-pointer ini?',
              'What does this program comparing value vs pointer parameters output?'
            ),
            'func setVal(n int) { n = 99 }\nfunc setPtr(n *int) { *n = 50 }\nfunc main() {\n    x := 10\n    setVal(x)\n    setPtr(&x)\n    fmt.Println(x)\n}',
            ['50', '99', '10', '149'],
            '50',
            t(
              'setVal hanya mengubah salinan lokal, sedangkan setPtr mengubah x asli melalui alamatnya.',
              'setVal modifies only a local copy, whereas setPtr updates the real x via its address.'
            ),
            t(
              'x tetap 10 setelah setVal(x), lalu berubah menjadi 50 setelah setPtr(&x).',
              'x stays 10 after setVal(x), then becomes 50 after setPtr(&x).'
            ),
            t(
              'Semua argumen di Go dikirim secara copy: menyalin int tidak mengubah x, menyalin alamat &x memberi akses ke x.',
              'All Go arguments are copied: copying int leaves x alone, copying &x still points to x.'
            )
          ),
        ],
      },
      {
        id: 'go_u8_l3',
        title: t('Keamanan nil Pointer', 'nil Pointer Safety'),
        subtitle: t(
          'Mengenali zero value pointer (nil), mencegah nil pointer dereference panic, dan menulis guard clause.',
          'Recognize nil pointer zero values, avoid nil dereference panics, and write safe guard clauses.'
        ),
        questions: [
          qArrange(
            'go_u8_l3_q1',
            t(
              'Susun fungsi aman yang mengecek p == nil sebelum melakukan dereference *p.',
              'Arrange a safe function that checks p == nil before dereferencing *p.'
            ),
            ['func safePrint(p *int) {', '    if p == nil {', '        return', '    }', '    fmt.Println(*p)', '}'],
            t(
              'Guard clause if p == nil { return } harus selalu dijalankan sebelum baris *p.',
              'The guard clause if p == nil { return } must always run before accessing *p.'
            ),
            t(
              'Mengembalikan kontrol lebih awal ketika p == nil mencegah runtime panic akibat nil pointer dereference.',
              'Returning early when p == nil prevents a runtime panic from dereferencing nil.'
            ),
            t(
              'Jika fmt.Println(*p) diletakkan sebelum pengecekan nil, program tetap akan panic saat p bernilai nil.',
              'If fmt.Println(*p) comes before the nil check, the program will still panic on nil.'
            )
          ),
          qBug(
            'go_u8_l3_q2',
            t(
              'Temukan baris yang menyebabkan runtime panic (invalid memory address or nil pointer dereference).',
              'Find the line that causes a runtime panic (nil pointer dereference).'
            ),
            [
              'var p *int',
              'fmt.Println(p)',
              '*p = 15',
              'fmt.Println(*p)',
            ],
            2,
            t(
              'var p *int memiliki zero value nil dan belum menunjuk ke alamat variabel mana pun.',
              'var p *int starts with zero value nil and points to no variable yet.'
            ),
            t(
              'Baris 3 melakukan dereference *p = 15 saat p masih nil, sehingga langsung panic saat runtime.',
              'Line 3 dereferences *p = 15 while p is still nil, causing an immediate runtime panic.'
            ),
            t(
              'Mencetak p pada baris 2 hanya menampilkan <nil> (aman), tetapi *p pada baris 3 memicu panic.',
              'Printing p on line 2 safely prints <nil>, whereas *p on line 3 panics.'
            )
          ),
          qMulti(
            'go_u8_l3_q3',
            t(
              'Pilih semua cara yang AMAN untuk membuat pointer *int yang tidak nil sebelum melakukan *p = 10.',
              'Select all SAFE ways to create a non-nil *int pointer before writing *p = 10.'
            ),
            [
              ['a', 'v := 0; p := &v', 'v := 0; p := &v'],
              ['b', 'p := new(int)', 'p := new(int)'],
              ['c', 'var p *int', 'var p *int'],
              ['d', 'var x int; var p *int = &x', 'var x int; var p *int = &x'],
            ],
            ['a', 'b', 'd'],
            t(
              'Pointer aman dipakai setelah menunjuk ke variabel nyata (&v, &x) atau dialokasikan dengan new(int).',
              'A pointer is safe once it points to a real variable (&v, &x) or is allocated with new(int).'
            ),
            t(
              '&v, new(int), dan &x semuanya menghasilkan *int valid non-nil; var p *int saja tetap nil.',
              '&v, new(int), and &x all produce valid non-nil *int pointers; bare var p *int stays nil.'
            ),
            t(
              'new(int) mengalokasikan memori int bernilai 0 dan langsung mengembalikan pointer *int ke sana.',
              'new(int) allocates a zeroed int and returns a non-nil *int pointing to it.'
            )
          ),
          qBool(
            'go_u8_l3_q4',
            t(
              'Tentukan apakah pernyataan mengenai zero value pointer di Go ini Benar atau Salah.',
              'Decide whether this statement about the zero value of a pointer in Go is True or False.'
            ),
            t(
              'Zero value dari segala tipe pointer (*int, *string, *bool) di Go adalah nil.',
              'The zero value of every pointer type (*int, *string, *bool) in Go is nil.'
            ),
            true,
            t(
              'Pointer yang dideklarasikan tanpa nilai awal tidak menunjuk ke alamat memori mana pun.',
              'A pointer declared without an initializer points to no memory address.'
            ),
            t(
              'Benar. Semua tipe pointer di Go memiliki zero value nil sehingga selalu bisa dicek dengan p == nil.',
              'True. Every pointer type in Go defaults to nil and can always be tested with p == nil.'
            ),
            t(
              'Selalu pastikan pointer tidak nil sebelum membaca atau menulis nilai melalui *p.',
              'Always verify a pointer is non-nil before reading or writing through *p.'
            )
          ),
          qType(
            'go_u8_l3_q5',
            'go',
            t(
              'Ketik baris pembuka if Go untuk mengecek apakah pointer p tidak bernilai nil.',
              'Type the Go if header checking that pointer p is not nil.'
            ),
            ['if p != nil {'],
            t(
              'Bandingkan p dengan nil memakai operator != tanpa tanda kurung.',
              'Compare p against nil using != with no parentheses.'
            ),
            t(
              'if p != nil { memastikan dereference *p di dalam blok berjalan aman tanpa panic.',
              'if p != nil { guards dereferencing *p inside the block so it cannot panic.'
            ),
            t(
              'Di Go tidak ada null atau nullptr; gunakan kata kunci nil.',
              'Go does not use null or nullptr; always use nil.'
            )
          ),
        ],
      },
      {
        id: 'go_u8_l4',
        title: t('Ujian Unit 8: Pointer Dasar', 'Unit 8 Checkpoint: Basic Pointers'),
        subtitle: t(
          'Evaluasi seluruh konsep pointer: &, *, pass by pointer, new(T), dan perlindungan nil pointer.',
          'Evaluate all pointer fundamentals: &, *, pass by pointer, new(T), and nil pointer guards.'
        ),
        questions: [
          qPredict(
            'go_u8_l4_q1',
            t(
              'Apa output dari program yang menukar dua bilangan memakai pointer ini?',
              'What does this pointer-based swap program print?'
            ),
            'func swapPtr(a, b *int) {\n    *a, *b = *b, *a\n}\nfunc main() {\n    x, y := 3, 9\n    swapPtr(&x, &y)\n    fmt.Println(x, y)\n}',
            ['9 3', '3 9', '3 3', '9 9'],
            '9 3',
            t(
              'swapPtr menukar nilai di alamat x dan y secara langsung menggunakan assignment paralel Go.',
              'swapPtr swaps the values at the addresses of x and y in place using Go tuple assignment.'
            ),
            t(
              '*a, *b = *b, *a menukar isi memori x dan y sehingga fmt.Println(x, y) mencetak 9 3.',
              '*a, *b = *b, *a swaps the values in x and y so fmt.Println(x, y) prints 9 3.'
            ),
            t(
              'Karena yang dikirim adalah &x dan &y, pertukaran di dalam swapPtr bertahan di main().',
              'Because &x and &y were passed, the swap inside swapPtr persists in main().'
            )
          ),
          qBug(
            'go_u8_l4_q2',
            t(
              'Temukan baris yang gagal kompilasi karena tidak boleh mengambil alamat dari konstanta literal langsung.',
              'Find the line that fails to compile because you cannot take the address of an integer literal.'
            ),
            [
              'x := 10',
              'p1 := &x',
              'p2 := &10',
              'fmt.Println(*p1, p2)',
            ],
            2,
            t(
              'Operator & hanya dapat digunakan pada variabel atau ekspresi yang memiliki lokasi memori (addressable).',
              'The & operator can only be applied to addressable variables, not numeric literals.'
            ),
            t(
              'Baris 3 error karena 10 adalah literal tanpa alamat memori; simpan ke variabel dulu sebelum memakai &.',
              'Line 3 fails because 10 is an unaddressable literal; store it in a variable first before taking &.'
            ),
            t(
              '&x valid karena x adalah variabel, sedangkan &10 selalu ditolak compiler Go.',
              '&x is valid because x is a variable, whereas &10 is always rejected by Go.'
            )
          ),
          qMatch(
            'go_u8_l4_q3',
            t(
              'Pasangkan ekspresi pointer Go dengan efek atau nilainya.',
              'Match each Go pointer expression with its effect or value.'
            ),
            [
              ['p := new(int)', 'Mengalokasikan int bernilai 0 dan mengembalikan *int', 'Allocates a zeroed int and returns its *int'],
              ['var p *int', 'Membuat pointer bernilai nil (belum menunjuk apa pun)', 'Declares a nil pointer pointing nowhere'],
              ['if p != nil', 'Penjaga keamanan sebelum melakukan dereference *p', 'Safety guard before dereferencing *p'],
              ['*p = 7', 'Mengubah nilai variabel yang ditunjuk oleh p menjadi 7', 'Sets the value pointed to by p to 7'],
            ],
            t(
              'Hubungkan alokasi new(int), zero value nil, guard clause, dan operasi dereference tulis.',
              'Connect new(int) allocation, nil zero value, safety guard, and dereference write.'
            ),
            t(
              'Keempat pola ini memastikan kamu bisa memakai pointer Go dengan aman tanpa panic.',
              'These four patterns let you use Go pointers confidently without nil panics.'
            ),
            t(
              'Ingat bahwa var p *int bernilai nil, sedangkan new(int) mengembalikan pointer valid ke angka 0.',
              'Remember var p *int is nil, whereas new(int) returns a valid pointer to 0.'
            )
          ),
          qMulti(
            'go_u8_l4_q4',
            t(
              'Pilih semua pernyataan yang BENAR tentang pointer di Go.',
              'Select all statements that are TRUE about pointers in Go.'
            ),
            [
              ['a', 'Melakukan dereference *p saat p == nil memicu runtime panic', 'Dereferencing *p when p == nil triggers a runtime panic'],
              ['b', 'Pointer dipakai agar fungsi bisa mengubah variabel asli pemanggil', 'Pointers allow a function to mutate the caller variable'],
              ['c', 'Go mengizinkan aritmetika pointer seperti p = p + 4 pada *int', 'Go allows pointer arithmetic like p = p + 4 on *int'],
              ['d', 'Dua pointer berbeda dapat menunjuk ke variabel yang sama', 'Two different pointers can point to the same variable'],
            ],
            ['a', 'b', 'd'],
            t(
              'Ingat tiga sifat utama pointer Go: nil panic saat dereference, mutasi via parameter, dan tanpa aritmetika pointer.',
              'Recall Go pointer rules: nil dereference panics, pointers enable mutation, and no pointer arithmetic.'
            ),
            t(
              'Dereference nil memicu panic, pointer memungkinkan mutasi dan aliasing, sedangkan aritmetika pointer dilarang di Go.',
              'Nil dereference panics, pointers allow mutation and aliasing, and pointer arithmetic is disallowed in Go.'
            ),
            t(
              'p = p + 4 tidak valid pada *int karena Go melarang aritmetika pointer langsung.',
              'p = p + 4 is invalid on *int because Go forbids direct pointer arithmetic.'
            )
          ),
          qPredict(
            'go_u8_l4_q5',
            t(
              'Apa output ketika dua pointer p1 dan p2 menunjuk ke variabel v yang sama?',
              'What does this print when two pointers p1 and p2 point to the same variable v?'
            ),
            'v := 4\np1 := &v\np2 := &v\n*p1 = 12\nfmt.Println(*p2)',
            ['12', '4', '0', 'panic'],
            '12',
            t(
              'Baik p1 maupun p2 menyimpan alamat memori yang sama milik variabel v.',
              'Both p1 and p2 hold the exact same memory address of variable v.'
            ),
            t(
              'Mengubah *p1 menjadi 12 mengubah nilai v, sehingga membaca *p2 juga menghasilkan 12.',
              'Writing 12 through *p1 updates v, so reading through *p2 also yields 12.'
            ),
            t(
              'Pointer tidak menyalin nilai v; keduanya membaca dan menulis lokasi memori yang sama.',
              'Pointers do not copy v; both read and write the exact same memory slot.'
            )
          ),
        ],
      },
    ],
  }),
];

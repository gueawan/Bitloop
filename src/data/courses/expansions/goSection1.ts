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

export const goSection1Units: Unit[] = [
  buildUnit({
    id: 'go_u1',
    title: t('fmt.Println & Dasar Go', 'fmt.Println & Go Basics'),
    description: t(
      'Pahami struktur program Go mulai dari package main, import "fmt", func main(), cetak output, dan komentar.',
      'Learn the anatomy of a Go program: package main, import "fmt", func main(), formatted output, and comments.'
    ),
    cheatTitle: t('Ringkasan Go Unit 1: Dasar Program', 'Go Unit 1 Cheat Sheet: Program Basics'),
    rules: [
      {
        title: t('Titik Masuk package main & func main', 'Entry Point: package main & func main'),
        description: t(
          'Program Go yang bisa dieksekusi wajib mendeklarasikan package main dan fungsi main().',
          'Every executable Go program must declare package main and a main() function.'
        ),
        syntax: 'package main\n\nfunc main() {\n    // kode mulai di sini\n}',
      },
      {
        title: t('Import Paket Standar "fmt"', 'Importing Standard Package "fmt"'),
        description: t(
          'Paket fmt menyediakan fungsi cetak seperti Println, Print, dan Printf. Paket yang diimpor wajib dipakai.',
          'Package fmt provides Println, Print, and Printf. Every imported package must be used.'
        ),
        syntax: 'import "fmt"\n\nfmt.Println("Halo Go")',
      },
      {
        title: t('Format Output dengan Printf', 'Formatted Output with Printf'),
        description: t(
          'Printf memakai verb seperti %s (string), %d (int), dan \\n untuk baris baru manual.',
          'Printf uses format verbs such as %s (string), %d (int), and explicit \\n newlines.'
        ),
        syntax: 'fmt.Printf("Skor: %d\\n", 95)\nfmt.Printf("Halo %s\\n", "Go")',
      },
      {
        title: t('Komentar Satu Baris & Blok', 'Single-Line & Block Comments'),
        description: t(
          'Gunakan // untuk komentar satu baris dan /* ... */ untuk komentar beberapa baris.',
          'Use // for single-line comments and /* ... */ for multi-line block comments.'
        ),
        syntax: '// komentar satu baris\n/* komentar\n   banyak baris */',
      },
    ],
    exampleTitle: t('Program Halo Go Lengkap', 'Complete Hello Go Program'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n    // Cetak pesan dengan baris baru\n    fmt.Println("Halo, Bitloop!")\n    fmt.Printf("Versi %d.%d\\n", 1, 22)\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u1_l1',
        title: t('Anatomi Program Go', 'Anatomy of a Go Program'),
        subtitle: t(
          'Mengenal package main, import "fmt", dan fungsi main() sebagai titik awal eksekusi.',
          'Understand package main, import "fmt", and func main() as the program entry point.'
        ),
        questions: [
          qArrange(
            'go_u1_l1_q1',
            t(
              'Susun blok kode Go dari atas ke bawah agar menjadi program Halo Go yang valid.',
              'Arrange the Go code blocks from top to bottom into a valid Hello Go program.'
            ),
            ['package main', 'import "fmt"', 'func main() {', '    fmt.Println("Halo Go")', '}'],
            t(
              'Program Go selalu diawali deklarasi package, diikuti import, lalu blok func main().',
              'A Go file starts with package declaration, followed by import, then func main().'
            ),
            t(
              'Urutan resmi file Go adalah package main, import "fmt", lalu definisi func main() beserta isinya.',
              'The required top-down order in Go is package main, import "fmt", and func main() with its body.'
            ),
            t(
              'Pastikan package main di baris paling atas sebelum import dan func main().',
              'Ensure package main is on the very first line before import and func main().'
            )
          ),
          qFill(
            'go_u1_l1_q2',
            t(
              'Pilih nama paket wajib agar file Go dapat dikompilasi menjadi program yang bisa dijalankan.',
              'Choose the required package name so a Go file compiles into an executable program.'
            ),
            'package ',
            '\n\nimport "fmt"',
            ['main', 'app', 'start', 'root'],
            'main',
            t(
              'Compiler Go mencari paket khusus bernama sama dengan fungsi titik masuk program.',
              'The Go compiler looks for a special package sharing the entry function name.'
            ),
            t(
              'Hanya package main yang menghasilkan binary eksekusi saat menjalankan go run atau go build.',
              'Only package main produces an executable binary when running go run or go build.'
            ),
            t(
              'Nama paket lain seperti app atau root dianggap library, bukan program eksekusi.',
              'Other package names like app or root are treated as libraries rather than executables.'
            )
          ),
          qType(
            'go_u1_l1_q3',
            'go',
            t(
              'Ketik perintah Go untuk mencetak teks "Halo Go" diikuti baris baru menggunakan paket fmt.',
              'Type the Go statement to print "Halo Go" with a trailing newline using fmt.'
            ),
            ['fmt.Println("Halo Go")'],
            t(
              'Nama fungsi yang diekspor dari paket fmt selalu diawali huruf kapital, yaitu Println.',
              'Exported functions from fmt start with an uppercase letter: Println.'
            ),
            t(
              'fmt.Println("Halo Go") mencetak teks lalu menambahkan karakter baris baru secara otomatis.',
              'fmt.Println("Halo Go") prints the text and automatically appends a newline.'
            ),
            t(
              'Periksa huruf kapital P pada Println dan gunakan tanda kutip ganda untuk string Go.',
              'Check the capital P in Println and use double quotes for Go strings.'
            )
          ),
          qPredict(
            'go_u1_l1_q4',
            t(
              'Apa output yang tercetak di konsol dari cuplikan Go berikut?',
              'What output is printed to the console by this Go snippet?'
            ),
            'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Go", "Lang")\n}',
            ['Go Lang', 'GoLang', 'Go, Lang', '"Go" "Lang"'],
            'Go Lang',
            t(
              'fmt.Println otomatis menyisipkan satu spasi di antara beberapa argumen.',
              'fmt.Println automatically inserts a single space between multiple arguments.'
            ),
            t(
              'Ketika menerima dua argumen string, fmt.Println mencetaknya dipisahkan satu spasi: Go Lang.',
              'When given two string arguments, fmt.Println prints them separated by one space: Go Lang.'
            ),
            t(
              'Println tidak menampilkan tanda koma atau tanda kutip; ia menambahkan spasi antar argumen.',
              'Println does not print commas or quotes; it adds a space between arguments.'
            )
          ),
          qBool(
            'go_u1_l1_q5',
            t(
              'Tentukan apakah pernyataan mengenai aturan kurung kurawal di Go ini Benar atau Salah.',
              'Decide whether this statement about Go curly brace placement is True or False.'
            ),
            t(
              'Di Go, kurung kurawal pembuka { pada func main() harus berada di baris yang sama dengan deklarasi fungsi.',
              'In Go, the opening brace { of func main() must sit on the same line as the function declaration.'
            ),
            true,
            t(
              'Go menyisipkan titik koma otomatis di akhir baris tertentu saat kompilasi.',
              'Go inserts automatic semicolons at the end of specific lines during lexing.'
            ),
            t(
              'Benar. Meletakkan { di baris baru memicu penyisipan titik koma otomatis dan menyebabkan error sintaks.',
              'True. Putting { on a new line triggers automatic semicolon insertion and causes a syntax error.'
            ),
            t(
              'Berbeda dari C atau C#, Go mewajibkan gaya K&R di mana { tidak boleh turun ke baris baru.',
              'Unlike C or C#, Go enforces K&R style where { cannot move to the next line.'
            ),
            'func main() {\n    fmt.Println("OK")\n}'
          ),
        ],
      },
      {
        id: 'go_u1_l2',
        title: t('fmt.Print, Println & Printf', 'fmt.Print, Println & Printf'),
        subtitle: t(
          'Membedakan cetak tanpa baris baru, cetak otomatis baris baru, dan format verb Printf.',
          'Compare inline printing, automatic newlines, and Printf format verbs.'
        ),
        questions: [
          qFill(
            'go_u1_l2_q1',
            t(
              'Lengkapi format verb untuk mencetak bilangan bulat (int) di dalam fmt.Printf.',
              'Complete the format verb to print a base-10 integer inside fmt.Printf.'
            ),
            'fmt.Printf("Level: ',
            '\\n", 7)',
            ['%d', '%s', '%t', '%f'],
            '%d',
            t(
              'Verb %d dipakai untuk angka desimal bulat (integer), sedangkan %s untuk string.',
              'Verb %d formats base-10 integers, whereas %s formats strings.'
            ),
            t(
              '%d mencetak integer 7 sehingga outputnya menjadi Level: 7 diikuti baris baru.',
              '%d formats integer 7 so the output becomes Level: 7 followed by a newline.'
            ),
            t(
              'Ingat: %s untuk string, %t untuk boolean, %f untuk float, dan %d untuk integer.',
              'Remember: %s is string, %t is bool, %f is float, and %d is integer.'
            )
          ),
          qBug(
            'go_u1_l2_q2',
            t(
              'Temukan baris yang menyebabkan error kompilasi karena aturan kapitalisasi ekspor Go.',
              'Find the line that causes a compile error due to Go export capitalization rules.'
            ),
            [
              'package main',
              'import "fmt"',
              'func main() {',
              '    fmt.println("Belajar Go")',
              '}',
            ],
            3,
            t(
              'Fungsi publik dari paket lain di Go wajib diawali huruf besar.',
              'Exported functions from another package in Go must start with a capital letter.'
            ),
            t(
              'Baris 4 salah karena menulis fmt.println huruf kecil; seharusnya fmt.Println dengan P kapital.',
              'Line 4 is wrong because fmt.println is lowercase; it must be fmt.Println with a capital P.'
            ),
            t(
              'Periksa nama fungsi di dalam tubuh main(): Go membedakan huruf besar dan kecil secara ketat.',
              'Inspect the function call inside main(): Go is strictly case-sensitive for exported names.'
            )
          ),
          qMatch(
            'go_u1_l2_q3',
            t(
              'Pasangkan fungsi paket fmt dan format verb dengan fungsinya masing-masing.',
              'Match each fmt function or format verb with what it does.'
            ),
            [
              ['fmt.Println', 'Mencetak lalu otomatis menambah baris baru', 'Prints and appends a newline automatically'],
              ['fmt.Print', 'Mencetak tanpa menambah baris baru', 'Prints without adding a trailing newline'],
              ['%s', 'Placeholder format untuk teks (string)', 'Format verb for string values'],
              ['%v', 'Placeholder format bawaan untuk tipe apa pun', 'Default format verb for any value type'],
            ],
            t(
              'Perhatikan akhiran ln (line) pada Println dan huruf awal s (string) serta v (value).',
              'Notice the ln (line) suffix in Println and the letters s (string) and v (value).'
            ),
            t(
              'Memilih fungsi fmt yang tepat membuat output CLI rapi tanpa spasi atau baris baru berlebih.',
              'Choosing the right fmt function keeps CLI output clean without stray spaces or newlines.'
            ),
            t(
              'Cocokkan Println dengan baris baru otomatis, Print tanpa baris baru, %s untuk string, dan %v umum.',
              'Pair Println with newline, Print without newline, %s with strings, and %v with default values.'
            )
          ),
          qType(
            'go_u1_l2_q4',
            'go',
            t(
              'Ketik baris import yang benar untuk memakai paket standar fmt di Go.',
              'Type the valid Go import statement for the standard fmt package.'
            ),
            ['import "fmt"'],
            t(
              'Nama paket di Go selalu ditulis di dalam tanda kutip ganda setelah kata kunci import.',
              'Package names in Go are always wrapped in double quotes after the import keyword.'
            ),
            t(
              'import "fmt" mengimpor paket formatting standar tanpa memerlukan titik koma di akhir baris.',
              'import "fmt" imports the standard formatting package with no trailing semicolon.'
            ),
            t(
              'Pastikan memakai tanda kutip ganda ("fmt"), bukan kutip tunggal atau tanpa kutip.',
              'Make sure to use double quotes ("fmt"), not single quotes or bare identifiers.'
            )
          ),
          qPredict(
            'go_u1_l2_q5',
            t(
              'Apa output tepat dari dua pemanggilan fmt.Print berikut?',
              'What is the exact output of these two fmt.Print calls?'
            ),
            'fmt.Print("Bit")\nfmt.Print("loop")',
            ['Bitloop', 'Bit loop', 'Bit\\nloop', 'Bit,loop'],
            'Bitloop',
            t(
              'fmt.Print tidak menambah baris baru maupun spasi di antara dua pemanggilan terpisah.',
              'fmt.Print adds neither a newline nor a space between separate calls.'
            ),
            t(
              'Kedua string dicetak menempel pada baris yang sama sehingga menghasilkan Bitloop.',
              'Both strings print side by side on the same line, producing Bitloop.'
            ),
            t(
              'Berbeda dengan Println, fmt.Print tidak memindahkan kursor ke baris berikutnya.',
              'Unlike Println, fmt.Print does not advance to the next line.'
            )
          ),
        ],
      },
      {
        id: 'go_u1_l3',
        title: t('Komentar & Aturan Kompilasi Go', 'Comments & Go Compiler Rules'),
        subtitle: t(
          'Menulis komentar bersih serta memahami ketatnya compiler Go terhadap import tak terpakai.',
          'Write clean comments and understand how Go enforces zero unused imports.'
        ),
        questions: [
          qArrange(
            'go_u1_l3_q1',
            t(
              'Susun potongan fmt.Printf untuk mencetak "Go v1" dengan verb %s dan %d.',
              'Arrange the pieces of fmt.Printf to print "Go v1" using %s and %d.'
            ),
            ['fmt.Printf(', '"%s v%d\\n",', '"Go",', '1', ')'],
            t(
              'Argumen pertama Printf adalah string format, lalu diikuti nilai sesuai urutan verb.',
              'The first argument to Printf is the format string, followed by values matching each verb.'
            ),
            t(
              'fmt.Printf("%s v%d\\n", "Go", 1) mengganti %s dengan "Go" dan %d dengan 1.',
              'fmt.Printf("%s v%d\\n", "Go", 1) substitutes "Go" for %s and 1 for %d.'
            ),
            t(
              'Pastikan string format berada tepat setelah fmt.Printf( sebelum nilai "Go" dan 1.',
              'Place the format string right after fmt.Printf( before the arguments "Go" and 1.'
            )
          ),
          qBug(
            'go_u1_l3_q2',
            t(
              'Temukan baris yang menyebabkan gagal kompilasi karena paket diimpor tetapi tidak dipakai.',
              'Spot the line that breaks compilation because an imported package is never used.'
            ),
            [
              'package main',
              'import "fmt"',
              'import "math"',
              'func main() {',
              '    fmt.Println("Siap")',
              '}',
            ],
            2,
            t(
              'Compiler Go menolak file yang memiliki import tidak terpakai sebagai error, bukan sekadar peringatan.',
              'The Go compiler treats unused imports as compile-time errors, not mere warnings.'
            ),
            t(
              'Baris 3 mengimpor "math" tetapi tidak memanggil apa pun darinya, sehingga kompilasi gagal.',
              'Line 3 imports "math" without using anything from it, causing compilation to fail.'
            ),
            t(
              'Bandingkan semua paket pada bagian import dengan fungsi yang benar-benar dipanggil di main().',
              'Compare all imported packages against the packages actually called inside main().'
            )
          ),
          qMulti(
            'go_u1_l3_q3',
            t(
              'Pilih semua sintaks komentar yang valid di bahasa Go.',
              'Select all valid comment syntaxes in Go.'
            ),
            [
              ['a', '// Komentar satu baris', '// Single-line comment'],
              ['b', '/* Komentar blok multi baris */', '/* Multi-line block comment */'],
              ['c', '# Komentar pagar gaya Python', '# Hash comment Python-style'],
              ['d', '<!-- Komentar gaya HTML -->', '<!-- HTML-style comment -->'],
            ],
            ['a', 'b'],
            t(
              'Go menggunakan gaya komentar keluarga C (garis miring ganda dan garis miring bintang).',
              'Go uses C-family comments: double slash and slash-star blocks.'
            ),
            t(
              'Go hanya mendukung // untuk komentar sebaris dan /* ... */ untuk komentar blok.',
              'Go supports only // for single-line comments and /* ... */ for block comments.'
            ),
            t(
              'Tanda # dan <!-- bukan komentar yang valid di Go dan akan menimbulkan error kompilasi.',
              '# and <!-- are invalid in Go and will cause compile errors.'
            )
          ),
          qBool(
            'go_u1_l3_q4',
            t(
              'Evaluasi pernyataan berikut mengenai penggunaan titik koma (;) di Go.',
              'Evaluate this statement about semicolons (;) in Go.'
            ),
            t(
              'Di Go, programmer wajib menulis titik koma (;) di setiap akhir perintah seperti fmt.Println("Hi");.',
              'In Go, developers must write a semicolon (;) at the end of every statement like fmt.Println("Hi");.'
            ),
            false,
            t(
              'Lexer Go secara otomatis menyisipkan titik koma di akhir baris pernyataan.',
              'The Go lexer automatically inserts semicolons at the end of statements.'
            ),
            t(
              'Salah. Kode Go idiomatis tidak menulis titik koma di akhir baris; gofmt akan menghapusnya.',
              'False. Idiomatic Go omits trailing semicolons; gofmt removes unnecessary semicolons.'
            ),
            t(
              'Meski lexer memakai titik koma di balik layar, kamu tidak perlu mengetiknya di akhir baris biasa.',
              'Even though the lexer inserts semicolons internally, you do not type them on normal lines.'
            )
          ),
          qType(
            'go_u1_l3_q5',
            'go',
            t(
              'Ketik komentar satu baris Go berisi teks: Mulai program',
              'Type a single-line Go comment containing the text: Mulai program'
            ),
            ['// Mulai program', '//Mulai program'],
            t(
              'Awali komentar satu baris Go dengan dua garis miring.',
              'Start a single-line Go comment with two forward slashes.'
            ),
            t(
              '// Mulai program diabaikan oleh compiler dan membantu dokumentasi kode.',
              '// Mulai program is ignored by the compiler and documents intent for readers.'
            ),
            t(
              'Gunakan // diikuti teks Mulai program, bukan tanda # atau /* tanpa penutup.',
              'Use // followed by Mulai program, not # or an unclosed /*.'
            )
          ),
        ],
      },
      {
        id: 'go_u1_l4',
        title: t('Ujian Unit 1: Dasar Go', 'Unit 1 Checkpoint: Go Basics'),
        subtitle: t(
          'Uji penguasaan struktur program Go, paket fmt, format verb, dan aturan compiler.',
          'Test your mastery of Go program structure, fmt output, format verbs, and compiler rules.'
        ),
        questions: [
          qPredict(
            'go_u1_l4_q1',
            t(
              'Apa output tepat dari perintah fmt.Printf berikut?',
              'What is the exact output of this fmt.Printf statement?'
            ),
            'fmt.Printf("%s=%d", "XP", 50)',
            ['XP=50', 'XP = 50', '%s=%d', '50=XP'],
            'XP=50',
            t(
              'Printf menyisipkan argumen tepat pada posisi verb tanpa menambahkan spasi tambahan.',
              'Printf substitutes each argument directly at its verb with no extra spaces.'
            ),
            t(
              '%s diganti dengan "XP" dan %d diganti dengan 50 sehingga hasil tepatnya adalah XP=50.',
              '%s is replaced by "XP" and %d by 50, yielding XP=50.'
            ),
            t(
              'Perhatikan bahwa tidak ada spasi di sekitar tanda = di dalam string format "%s=%d".',
              'Notice there are no spaces around = inside the format string "%s=%d".'
            )
          ),
          qBug(
            'go_u1_l4_q2',
            t(
              'Temukan baris yang salah secara sintaks pada program Go ini.',
              'Find the syntactically invalid line in this Go program.'
            ),
            [
              'package main',
              'import "fmt"',
              'func main()',
              '{',
              '    fmt.Println("Go")',
              '}',
            ],
            3,
            t(
              'Periksa posisi kurung kurawal pembuka { terhadap header func main().',
              'Check where the opening curly brace { sits relative to func main().'
            ),
            t(
              'Baris 4 salah karena meletakkan { di baris baru; di Go harus ditulis func main() {.',
              'Line 4 is invalid because { is on a new line; Go requires func main() {.'
            ),
            t(
              'Lexer Go menyisipkan titik koma setelah func main() jika { dipindah ke baris bawah.',
              'Go inserts a semicolon after func main() when { is placed on the next line.'
            )
          ),
          qMatch(
            'go_u1_l4_q3',
            t(
              'Cocokkan elemen dasar program Go dengan perannya.',
              'Match each core Go program element with its role.'
            ),
            [
              ['package main', 'Menandai file sebagai program yang dapat dieksekusi', 'Marks the file as an executable program'],
              ['import "fmt"', 'Memuat paket standar untuk input dan output teks', 'Loads the standard formatting and I/O package'],
              ['func main()', 'Fungsi pertama yang dijalankan saat program dimulai', 'First function executed when the program starts'],
              ['fmt.Printf', 'Mencetak teks berformat dengan verb seperti %s dan %d', 'Prints formatted text using verbs like %s and %d'],
            ],
            t(
              'Hubungkan deklarasi paket, impor, fungsi titik masuk, dan fungsi cetak berformat.',
              'Connect package declaration, imports, entry function, and formatted printing.'
            ),
            t(
              'Keempat blok ini membentuk kerangka wajib hampir setiap program CLI Go.',
              'These four building blocks form the skeleton of nearly every Go CLI program.'
            ),
            t(
              'Ingat: package main untuk binary, func main() untuk titik mulai, dan fmt.Printf untuk verb format.',
              'Remember: package main for executables, func main() for startup, and fmt.Printf for format verbs.'
            )
          ),
          qMulti(
            'go_u1_l4_q4',
            t(
              'Pilih semua pernyataan yang BENAR tentang aturan compiler Go.',
              'Select all statements that are TRUE about Go compiler rules.'
            ),
            [
              ['a', 'Import yang tidak dipakai menyebabkan error kompilasi', 'Unused imports cause a compile error'],
              ['b', 'Fungsi publik paket lain diawali huruf kapital', 'Exported functions from other packages start uppercase'],
              ['c', 'String Go boleh memakai kutip tunggal seperti \'halo\'', 'Go strings can use single quotes like \'halo\''],
              ['d', 'fmt.Printf otomatis menambahkan baris baru di akhir', 'fmt.Printf automatically adds a trailing newline'],
            ],
            ['a', 'b'],
            t(
              'Ingat cara kerja kutip tunggal di Go (untuk rune) dan perilaku baris baru pada Printf.',
              'Recall what single quotes mean in Go (runes) and whether Printf appends a newline.'
            ),
            t(
              'Go menolak import tak terpakai dan memakai huruf kapital untuk simbol ekspor. Kutip tunggal hanya untuk rune dan Printf butuh \\n.',
              'Go rejects unused imports and exports capitalized names. Single quotes are for runes and Printf needs \\n.'
            ),
            t(
              'Kutip tunggal bukan untuk string di Go, dan Printf tidak pernah menambah \\n secara otomatis.',
              'Single quotes are not strings in Go, and Printf never appends \\n automatically.'
            )
          ),
          qFill(
            'go_u1_l4_q5',
            t(
              'Lengkapi karakter escape agar fmt.Printf berpindah ke baris baru setelah mencetak skor.',
              'Complete the escape sequence so fmt.Printf moves to a new line after printing the score.'
            ),
            'fmt.Printf("Skor: %d',
            '", 100)',
            ['\\n', '/n', '%n', '\\br'],
            '\\n',
            t(
              'Gunakan backslash diikuti huruf n untuk karakter newline.',
              'Use a backslash followed by the letter n for a newline character.'
            ),
            t(
              '\\n menyisipkan baris baru pada string format fmt.Printf.',
              '\\n inserts a newline inside the fmt.Printf format string.'
            ),
            t(
              'Garis miring maju /n dicetak apa adanya, bukan baris baru; gunakan \\n.',
              'Forward slash /n prints literally instead of breaking the line; use \\n.'
            )
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u2',
    title: t('Variabel (:=) & Tipe Data', 'Variables (:=) & Data Types'),
    description: t(
      'Deklarasikan data dengan var dan short declaration :=, kenali tipe dasar, zero values, serta konstanta const.',
      'Declare data using var and :=, understand primitive types, zero values, and typed/untyped constants.'
    ),
    cheatTitle: t('Ringkasan Go Unit 2: Variabel & Tipe', 'Go Unit 2 Cheat Sheet: Variables & Types'),
    rules: [
      {
        title: t('Deklarasi var vs Short Declaration :=', 'var Declaration vs Short := Declaration'),
        description: t(
          'Gunakan var di mana saja (termasuk level paket) dan := khusus di dalam fungsi untuk inferensi tipe cepat.',
          'Use var anywhere (including package scope) and := inside functions for concise type inference.'
        ),
        syntax: 'var age int = 20\nname := "Awan" // hanya di dalam func',
      },
      {
        title: t('Tipe Data Primitif Go', 'Core Primitive Types'),
        description: t(
          'Tipe paling umum di Go adalah int, float64, string, dan bool. Go tidak melakukan konversi implisit.',
          'The most common Go types are int, float64, string, and bool. Go forbids implicit conversions.'
        ),
        syntax: 'var n int = 42\nvar pi float64 = 3.14\nvar ok bool = true',
      },
      {
        title: t('Zero Values (Nilai Bawaan)', 'Zero Values (Default Initialization)'),
        description: t(
          'Variabel tanpa nilai awal otomatis bernilai 0 (numerik), "" (string), atau false (bool).',
          'Uninitialized variables automatically receive 0 (numeric), "" (string), or false (bool).'
        ),
        syntax: 'var count int    // 0\nvar label string // ""\nvar ready bool   // false',
      },
      {
        title: t('Konstanta dengan const', 'Constants with const'),
        description: t(
          'const menyimpan nilai tetap saat kompilasi dan tidak dapat diubah lagi.',
          'const declares compile-time constants that cannot be reassigned.'
        ),
        syntax: 'const MaxUsers = 100\nconst AppName = "Bitloop"',
      },
    ],
    exampleTitle: t('Variabel, Zero Value & Konversi', 'Variables, Zero Values & Conversion'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nconst TaxRate = 0.1\n\nfunc main() {\n    var bonus int // zero value: 0\n    price := 50\n    total := float64(price) * (1 + TaxRate)\n    fmt.Println(bonus, total)\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u2_l1',
        title: t('Deklarasi var & Operator :=', 'var Declarations & := Operator'),
        subtitle: t(
          'Membuat variabel secara eksplisit memakai var maupun ringkas memakai := di dalam fungsi.',
          'Create variables explicitly with var or concisely with := inside functions.'
        ),
        questions: [
          qArrange(
            'go_u2_l1_q1',
            t(
              'Susun deklarasi variabel eksplisit bertipe int dengan nama score dan nilai 90.',
              'Arrange an explicit int variable declaration named score initialized to 90.'
            ),
            ['var', 'score', 'int', '=', '90'],
            t(
              'Di Go, nama variabel ditulis sebelum tipe datanya: var nama tipe = nilai.',
              'In Go, the variable name comes before the type: var name type = value.'
            ),
            t(
              'var score int = 90 mengikuti urutan Go yang menempatkan tipe data setelah nama variabel.',
              'var score int = 90 follows Go syntax where the type comes after the variable name.'
            ),
            t(
              'Jangan tertukar dengan C/Java: Go menaruh int setelah score, bukan sebelum score.',
              'Do not mix with C/Java: Go puts int after score, not before score.'
            )
          ),
          qFill(
            'go_u2_l1_q2',
            t(
              'Pilih operator short variable declaration di Go untuk membuat sekaligus mengisi variabel city.',
              'Choose the Go short variable declaration operator to declare and assign city.'
            ),
            'city ',
            ' "Bandung"',
            [':=', '=', '==', '::'],
            ':=',
            t(
              'Operator pendek di Go menggabungkan titik dua dan sama dengan.',
              'Go short declaration combines a colon and an equals sign.'
            ),
            t(
              'city := "Bandung" otomatis menyimpulkan tipe string dan hanya bisa dipakai di dalam fungsi.',
              'city := "Bandung" infers the string type and is valid inside functions.'
            ),
            t(
              'Tanda = hanya mengubah variabel yang sudah ada, sedangkan := mendeklarasikan variabel baru.',
              '= only reassigns an existing variable, while := declares a new one.'
            )
          ),
          qType(
            'go_u2_l1_q3',
            'go',
            t(
              'Ketik short declaration Go untuk membuat variabel bernama level bernilai 3.',
              'Type a Go short variable declaration named level with value 3.'
            ),
            ['level := 3'],
            t(
              'Gunakan format nama := nilai tanpa kata kunci var atau tipe int.',
              'Use the form name := value without the var keyword or explicit type.'
            ),
            t(
              'level := 3 membuat variabel lokal bertipe int dengan nilai awal 3.',
              'level := 3 creates a local int variable initialized to 3.'
            ),
            t(
              'Pastikan memakai operator := (bukan = saja) agar variabel baru dideklarasikan.',
              'Make sure to use := (not plain =) so a new variable is declared.'
            )
          ),
          qPredict(
            'go_u2_l1_q4',
            t(
              'Apa output yang dicetak saat variabel lokal diperbarui nilainya?',
              'What output is printed when a local variable is reassigned?'
            ),
            'points := 10\npoints = points + 5\nfmt.Println(points)',
            ['15', '10', '5', '105'],
            '15',
            t(
              'Setelah dideklarasikan dengan :=, variabel diubah nilainya memakai = biasa.',
              'Once declared with :=, a variable is updated with plain =.'
            ),
            t(
              'points dimulai dari 10 lalu ditambah 5 menjadi 15 dan dicetak oleh fmt.Println.',
              'points starts at 10, adds 5 to become 15, and is printed by fmt.Println.'
            ),
            t(
              'Operator + pada dua int melakukan penjumlahan aritmetika, bukan penggabungan teks.',
              'The + operator on two ints performs arithmetic addition, not text concatenation.'
            )
          ),
          qBool(
            'go_u2_l1_q5',
            t(
              'Tentukan apakah pernyataan tentang variabel lokal tak terpakai di Go ini Benar atau Salah.',
              'Decide whether this statement about unused local variables in Go is True or False.'
            ),
            t(
              'Mendeklarasikan variabel lokal di dalam func main() tanpa pernah memakainya akan menyebabkan compile error di Go.',
              'Declaring a local variable inside func main() without ever using it causes a compile error in Go.'
            ),
            true,
            t(
              'Go menerapkan aturan ketat terhadap kode mati seperti import dan variabel lokal tak terpakai.',
              'Go strictly forbids dead code such as unused imports and unused local variables.'
            ),
            t(
              'Benar. Compiler Go melaporkan "declared and not used" bila ada variabel lokal yang tidak pernah dibaca.',
              'True. The Go compiler reports "declared and not used" when a local variable is never read.'
            ),
            t(
              'Aturan ini hanya berlaku untuk variabel lokal di dalam fungsi; variabel level paket tidak memicu error ini.',
              'This rule applies to local variables inside functions; package-level variables are exempt.'
            )
          ),
        ],
      },
      {
        id: 'go_u2_l2',
        title: t('Tipe Data Dasar & Konversi', 'Primitive Types & Type Conversion'),
        subtitle: t(
          'Mengenal int, float64, string, bool, dan keharusan konversi tipe eksplisit di Go.',
          'Explore int, float64, string, bool, and why Go requires explicit type conversions.'
        ),
        questions: [
          qFill(
            'go_u2_l2_q1',
            t(
              'Lengkapi konversi eksplisit agar bilangan bulat count bisa dijumlahkan dengan float64 bonus.',
              'Complete the explicit conversion so integer count can be added to float64 bonus.'
            ),
            'total := ',
            '(count) + bonus',
            ['float64', 'float', 'double', 'number'],
            'float64',
            t(
              'Go menggunakan tipe pecahan 64-bit standar bernama float64.',
              'Go names its standard 64-bit floating-point type float64.'
            ),
            t(
              'float64(count) mengubah int menjadi float64 sehingga penjumlahan dengan bonus valid.',
              'float64(count) converts int to float64 so adding bonus compiles cleanly.'
            ),
            t(
              'Go tidak mengenal kata kunci float atau double; hanya float32 dan float64.',
              'Go does not have float or double keywords; only float32 and float64 exist.'
            )
          ),
          qBug(
            'go_u2_l2_q2',
            t(
              'Temukan baris yang gagal kompilasi karena mencampur tipe int dan float64 tanpa konversi.',
              'Spot the line that fails to compile because it mixes int and float64 without casting.'
            ),
            [
              'var a int = 4',
              'var b float64 = 2.5',
              'sum := a + b',
              'fmt.Println(sum)',
            ],
            2,
            t(
              'Go melarang operasi aritmetika langsung antara dua tipe numerik berbeda.',
              'Go forbids direct arithmetic between two different numeric types.'
            ),
            t(
              'Baris 3 gagal karena a bertipe int dan b bertipe float64; harus ditulis float64(a) + b.',
              'Line 3 fails because a is int and b is float64; it must be float64(a) + b.'
            ),
            t(
              'Periksa baris operasi penjumlahan yang menggabungkan variabel bertipe berbeda.',
              'Check the addition line combining variables of two distinct types.'
            )
          ),
          qMatch(
            'go_u2_l2_q3',
            t(
              'Cocokkan literal nilai di Go dengan tipe data bawaannya.',
              'Match each Go literal value with its default inferred type.'
            ),
            [
              ['42', 'int (bilangan bulat)', 'int (integer number)'],
              ['3.14', 'float64 (bilangan desimal)', 'float64 (floating-point number)'],
              ['"Bitloop"', 'string (teks UTF-8)', 'string (UTF-8 text)'],
              ['true', 'bool (nilai logika benar/salah)', 'bool (logical true/false)'],
            ],
            t(
              'Saat memakai :=, Go otomatis menyimpulkan int untuk angka bulat dan float64 untuk desimal.',
              'With :=, Go infers int for whole numbers and float64 for decimals.'
            ),
            t(
              'Keempat tipe dasar ini mencakup mayoritas data yang diproses dalam program Go sehari-hari.',
              'These four primitive types cover the majority of values in everyday Go programs.'
            ),
            t(
              'Ingat: desimal default di Go adalah float64, dan tipe boolean ditulis bool (bukan boolean).',
              'Remember: Go decimals default to float64, and booleans are spelled bool (not boolean).'
            )
          ),
          qType(
            'go_u2_l2_q4',
            'go',
            t(
              'Ketik deklarasi var bernama active bertipe bool dengan nilai awal true.',
              'Type a var declaration named active of type bool initialized to true.'
            ),
            ['var active bool = true'],
            t(
              'Ikuti pola var <nama> <tipe> = <nilai> dengan tipe boolean Go yaitu bool.',
              'Follow the pattern var <name> <type> = <value> using Go bool type.'
            ),
            t(
              'var active bool = true mendeklarasikan variabel boolean secara eksplisit.',
              'var active bool = true explicitly declares a boolean variable.'
            ),
            t(
              'Gunakan bool (bukan boolean) dan pastikan tipe ditulis setelah nama variabel active.',
              'Use bool (not boolean) and place the type after the variable name active.'
            )
          ),
          qPredict(
            'go_u2_l2_q5',
            t(
              'Apa output yang dihasilkan saat mengonversi float64 ke int di Go?',
              'What output is produced when converting a float64 to int in Go?'
            ),
            'val := 9.8\nfmt.Println(int(val))',
            ['9', '10', '9.8', '0'],
            '9',
            t(
              'Konversi float64 ke int di Go memotong bagian desimal, bukan membulatkan ke atas.',
              'Converting float64 to int in Go truncates the decimal part rather than rounding.'
            ),
            t(
              'int(9.8) membuang .8 secara langsung sehingga menghasilkan bilangan bulat 9.',
              'int(9.8) drops .8 directly and produces integer 9.'
            ),
            t(
              'Jangan mengira int() membulatkan ke 10; untuk pembulatan gunakan math.Round.',
              'Do not assume int() rounds to 10; use math.Round for rounding.'
            )
          ),
        ],
      },
      {
        id: 'go_u2_l3',
        title: t('Zero Values & Konstanta const', 'Zero Values & const Constants'),
        subtitle: t(
          'Memahami nilai awal otomatis (zero value) serta aturan konstanta dengan const.',
          'Understand automatic zero values and immutable compile-time constants with const.'
        ),
        questions: [
          qArrange(
            'go_u2_l3_q1',
            t(
              'Susun deklarasi konstanta Go bernama Pi dengan nilai 3.14.',
              'Arrange a Go constant declaration named Pi with value 3.14.'
            ),
            ['const', 'Pi', '=', '3.14'],
            t(
              'Deklarasi konstanta memakai kata kunci const diikuti nama, tanda =, dan nilai.',
              'Constant declarations use the const keyword followed by name, =, and value.'
            ),
            t(
              'const Pi = 3.14 membuat untyped floating-point constant yang fleksibel di Go.',
              'const Pi = 3.14 creates a flexible untyped floating-point constant in Go.'
            ),
            t(
              'Konstanta tidak boleh menggunakan operator :=, harus memakai =.',
              'Constants cannot use :=; they must use =.'
            )
          ),
          qBug(
            'go_u2_l3_q2',
            t(
              'Temukan baris yang menyebabkan compile error karena mencoba mengubah nilai const.',
              'Find the line that causes a compile error by trying to reassign a const.'
            ),
            [
              'const maxRetry = 3',
              'tries := 1',
              'tries = 2',
              'maxRetry = 5',
              'fmt.Println(tries, maxRetry)',
            ],
            3,
            t(
              'Nilai yang dideklarasikan dengan const bersifat tetap dan tidak bisa ditimpa.',
              'Values declared with const are immutable and cannot be overwritten.'
            ),
            t(
              'Baris 4 gagal kompilasi karena maxRetry adalah konstanta, bukan variabel.',
              'Line 4 fails compilation because maxRetry is a constant, not a variable.'
            ),
            t(
              'Variabel tries boleh diubah dengan =, tetapi maxRetry yang memakai const tidak boleh diubah.',
              'Variable tries can be reassigned with =, while const maxRetry cannot.'
            )
          ),
          qMulti(
            'go_u2_l3_q3',
            t(
              'Pilih semua pasangan tipe dan zero value yang BENAR di Go.',
              'Select all CORRECT type and zero-value pairs in Go.'
            ),
            [
              ['a', 'int -> 0', 'int -> 0'],
              ['b', 'bool -> false', 'bool -> false'],
              ['c', 'string -> "" (string kosong)', 'string -> "" (empty string)'],
              ['d', 'int -> nil', 'int -> nil'],
            ],
            ['a', 'b', 'c'],
            t(
              'Tipe nilai primitif seperti int, bool, dan string tidak pernah bernilai nil di Go.',
              'Primitive value types like int, bool, and string can never be nil in Go.'
            ),
            t(
              'Zero value int adalah 0, bool adalah false, dan string adalah "". Hanya pointer/slice/map/interface yang bisa nil.',
              'Zero values are 0 for int, false for bool, and "" for string. Only reference types can be nil.'
            ),
            t(
              'Ingat bahwa int adalah tipe nilai sehingga zero value-nya adalah 0, bukan nil.',
              'Remember int is a value type whose zero value is 0, never nil.'
            )
          ),
          qBool(
            'go_u2_l3_q4',
            t(
              'Tentukan apakah operator := boleh digunakan di luar fungsi (level paket) di Go.',
              'Determine whether the := operator is allowed outside functions (package scope) in Go.'
            ),
            t(
              'Di Go, kamu dapat menulis port := 8080 di luar func main() pada level paket.',
              'In Go, you can write port := 8080 outside func main() at package level.'
            ),
            false,
            t(
              'Setiap deklarasi di level paket Go wajib diawali kata kunci seperti var, const, func, atau type.',
              'Every package-level declaration in Go must start with a keyword like var, const, func, or type.'
            ),
            t(
              'Salah. Operator := hanya diizinkan di dalam tubuh fungsi; di level paket wajib memakai var atau const.',
              'False. Short declaration := is only valid inside functions; package scope requires var or const.'
            ),
            t(
              'Gunakan var port = 8080 atau const port = 8080 jika ingin mendeklarasikannya di level paket.',
              'Use var port = 8080 or const port = 8080 when declaring at package level.'
            )
          ),
          qType(
            'go_u2_l3_q5',
            'go',
            t(
              'Ketik deklarasi var tanpa nilai awal bernama count bertipe int agar mendapat zero value 0.',
              'Type an uninitialized var declaration named count of type int so it gets zero value 0.'
            ),
            ['var count int'],
            t(
              'Tulis var diikuti nama variabel lalu tipe datanya tanpa tanda =.',
              'Write var followed by the variable name and its type without =.'
            ),
            t(
              'var count int secara otomatis menginisialisasi count ke zero value 0 di Go.',
              'var count int automatically initializes count to its zero value 0 in Go.'
            ),
            t(
              'Pastikan tidak menulis = 0 atau membalik urutan menjadi var int count.',
              'Do not add = 0 or reverse the order to var int count.'
            )
          ),
        ],
      },
      {
        id: 'go_u2_l4',
        title: t('Ujian Unit 2: Variabel & Tipe Data', 'Unit 2 Checkpoint: Variables & Types'),
        subtitle: t(
          'Evaluasi pemahaman var, :=, tipe primitif, konversi eksplisit, zero values, dan const.',
          'Verify your grasp of var, :=, primitive types, explicit conversions, zero values, and const.'
        ),
        questions: [
          qPredict(
            'go_u2_l4_q1',
            t(
              'Apa output dari cuplikan Go yang mencetak dua variabel zero value ini?',
              'What does this Go snippet output when printing two zero-value variables?'
            ),
            'var n int\nvar ok bool\nfmt.Println(n, ok)',
            ['0 false', 'nil false', '0 nil', 'undefined false'],
            '0 false',
            t(
              'Variabel tanpa nilai awal di Go selalu punya zero value yang pasti.',
              'Uninitialized variables in Go always receive deterministic zero values.'
            ),
            t(
              'Zero value int adalah 0 dan zero value bool adalah false, sehingga tercetak 0 false.',
              'The zero value of int is 0 and of bool is false, printing 0 false.'
            ),
            t(
              'Go tidak memiliki undefined; angka selalu dimulai dari 0 dan bool dari false.',
              'Go has no undefined value; numbers default to 0 and booleans to false.'
            )
          ),
          qBug(
            'go_u2_l4_q2',
            t(
              'Temukan baris yang menyebabkan error karena deklarasi ulang dengan := tanpa variabel baru.',
              'Find the line that causes an error by redeclaring with := without any new variable.'
            ),
            [
              'func main() {',
              '    x := 10',
              '    x := 20',
              '    fmt.Println(x)',
              '}',
            ],
            2,
            t(
              'Operator := membutuhkan minimal satu variabel baru di sisi kiri.',
              'The := operator requires at least one new variable on the left side.'
            ),
            t(
              'Baris 3 gagal karena x sudah dideklarasikan di scope yang sama; gunakan x = 20 untuk mengubah nilainya.',
              'Line 3 fails because x is already declared in the same scope; use x = 20 to reassign it.'
            ),
            t(
              'Untuk mengganti nilai variabel yang sudah ada, pakai = biasa bukan :=.',
              'To update an existing variable, use plain = instead of :=.'
            )
          ),
          qMatch(
            'go_u2_l4_q3',
            t(
              'Pasangkan bentuk deklarasi Go dengan perilakunya.',
              'Match each Go declaration form with its behavior.'
            ),
            [
              ['var x int', 'Deklarasi bertipe int dengan zero value 0', 'Declares an int with zero value 0'],
              ['x := 5', 'Deklarasi singkat di dalam fungsi bertipe int', 'Short declaration inside a function as int'],
              ['const Max = 9', 'Nilai tetap kompilasi yang tidak bisa diubah', 'Immutable compile-time constant'],
              ['float64(x)', 'Konversi eksplisit nilai x menjadi float64', 'Explicitly converts x to float64'],
            ],
            t(
              'Bedakan deklarasi tanpa inisialisasi, short declaration, konstanta, dan type conversion.',
              'Distinguish zero-value var, short declaration, constant, and type conversion.'
            ),
            t(
              'Memahami keempat bentuk ini menjaga kode Go tetap aman tipe dan ringkas.',
              'Knowing all four forms keeps Go code type-safe and concise.'
            ),
            t(
              'Perhatikan kata kunci var, operator :=, kata kunci const, dan pemanggilan tipe float64(...).',
              'Look closely at var, :=, const, and the float64(...) conversion call.'
            )
          ),
          qMulti(
            'go_u2_l4_q4',
            t(
              'Pilih semua deklarasi Go yang VALID di dalam func main().',
              'Select all Go declarations that are VALID inside func main().'
            ),
            [
              ['a', 'name := "Go"', 'name := "Go"'],
              ['b', 'var total int = 12', 'var total int = 12'],
              ['c', 'const pi := 3.14', 'const pi := 3.14'],
              ['d', 'var ready bool', 'var ready bool'],
            ],
            ['a', 'b', 'd'],
            t(
              'Periksa apakah const boleh digabungkan dengan operator :=.',
              'Check whether const can ever be combined with the := operator.'
            ),
            t(
              'name := "Go", var total int = 12, dan var ready bool semuanya valid. const wajib memakai = bukan :=.',
              'name := "Go", var total int = 12, and var ready bool are valid. const must use =, not :=.'
            ),
            t(
              'const pi := 3.14 salah sintaks karena konstanta tidak memakai operator :=.',
              'const pi := 3.14 is a syntax error because constants never use :=.'
            )
          ),
          qFill(
            'go_u2_l4_q5',
            t(
              'Lengkapi deklarasi beberapa variabel sebaris untuk menukar atau mengisi dua nilai sekaligus.',
              'Complete the multi-variable short declaration assigning two values on one line.'
            ),
            'a, b ',
            ' 3, 7',
            [':=', '==', '<-', '::'],
            ':=',
            t(
              'Go mendukung deklarasi multi-variabel sekaligus dengan operator short declaration.',
              'Go supports declaring multiple variables at once using short declaration.'
            ),
            t(
              'a, b := 3, 7 mendeklarasikan a = 3 dan b = 7 secara ringkas dalam satu baris.',
              'a, b := 3, 7 declares both a = 3 and b = 7 cleanly on a single line.'
            ),
            t(
              'Gunakan := untuk mendeklarasikan variabel baru a dan b secara bersamaan.',
              'Use := to declare new variables a and b simultaneously.'
            )
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u3',
    title: t('Percabangan (if / switch)', 'Conditionals (if / switch)'),
    description: t(
      'Tulis alur keputusan idiomatis Go dengan if tanpa tanda kurung, short statement if, serta switch yang otomatis berhenti.',
      'Write idiomatic Go branching with parenthesis-free if, if short statements, and auto-breaking switch.'
    ),
    cheatTitle: t('Ringkasan Go Unit 3: if & switch', 'Go Unit 3 Cheat Sheet: if & switch'),
    rules: [
      {
        title: t('if / else Tanpa Tanda Kurung', 'Parenthesis-Free if / else'),
        description: t(
          'Kondisi if di Go tidak memakai tanda kurung (), tetapi blok kurung kurawal {} selalu wajib.',
          'Go if conditions omit parentheses (), while curly braces {} are always required.'
        ),
        syntax: 'if score >= 80 {\n    fmt.Println("Lulus")\n} else {\n    fmt.Println("Ulang")\n}',
      },
      {
        title: t('if dengan Short Statement', 'if with a Short Statement'),
        description: t(
          'Kamu bisa mendeklarasikan variabel sementara tepat sebelum kondisi; cakupannya hanya di blok if/else.',
          'Declare a scoped variable right before the condition; it lives only inside the if/else block.'
        ),
        syntax: 'if n := len(s); n > 0 {\n    fmt.Println(n)\n}',
      },
      {
        title: t('switch Tanpa break Otomatis', 'switch with Automatic Break'),
        description: t(
          'Setiap case di switch Go otomatis berhenti tanpa perlu break, dan satu case bisa berisi banyak nilai.',
          'Each Go switch case breaks automatically without break, and a case can list multiple values.'
        ),
        syntax: 'switch day {\ncase "Sabtu", "Minggu":\n    fmt.Println("Libur")\ndefault:\n    fmt.Println("Kerja")\n}',
      },
      {
        title: t('switch Tanpa Kondisi (Tagless)', 'Tagless switch (Condition-less)'),
        description: t(
          'switch tanpa ekspresi bekerja seperti rantai if-else if yang lebih rapi dibaca.',
          'A switch with no expression acts as a cleaner replacement for long if-else if chains.'
        ),
        syntax: 'switch {\ncase temp < 0:\n    fmt.Println("Beku")\ndefault:\n    fmt.Println("Cair")\n}',
      },
    ],
    exampleTitle: t('Penilaian Skor dengan if & switch', 'Score Grading with if & switch'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n    if bonus := 10; bonus > 5 {\n        fmt.Println("Bonus aktif")\n    }\n    score := 88\n    switch {\n    case score >= 90:\n        fmt.Println("A")\n    case score >= 80:\n        fmt.Println("B")\n    default:\n        fmt.Println("C")\n    }\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u3_l1',
        title: t('if, else if & Short Statement', 'if, else if & Short Statements'),
        subtitle: t(
          'Menulis kondisi Go tanpa kurung serta membatasi cakupan variabel lewat if short statement.',
          'Write clean Go conditions without parentheses and scope variables via if short statements.'
        ),
        questions: [
          qArrange(
            'go_u3_l1_q1',
            t(
              'Susun blok if Go dengan short statement untuk mengecek apakah n := 7 lebih besar dari 5.',
              'Arrange a Go if block with a short statement checking whether n := 7 is greater than 5.'
            ),
            ['if', 'n := 7;', 'n > 5', '{', 'fmt.Println(n)', '}'],
            t(
              'Short statement diletakkan setelah if lalu dipisahkan tanda titik koma sebelum kondisi.',
              'Place the short statement after if, separated by a semicolon before the condition.'
            ),
            t(
              'if n := 7; n > 5 { fmt.Println(n) } membatasi variabel n hanya pada blok if tersebut.',
              'if n := 7; n > 5 { fmt.Println(n) } scopes variable n strictly to that if block.'
            ),
            t(
              'Pastikan titik koma (;) memisahkan n := 7 dan kondisi n > 5 sebelum tanda {.',
              'Make sure a semicolon (;) separates n := 7 from the condition n > 5 before {.'
            )
          ),
          qFill(
            'go_u3_l1_q2',
            t(
              'Lengkapi pemisah antara short statement dan kondisi boolean di dalam pernyataan if Go.',
              'Complete the separator between the short statement and boolean condition in a Go if.'
            ),
            'if v := calc()',
            ' v > 10 {',
            [';', ',', ':', '&&'],
            ';',
            t(
              'Go memisahkan inisialisasi singkat dan kondisi if menggunakan tanda titik koma.',
              'Go separates the short initialization and the if condition with a semicolon.'
            ),
            t(
              'Tanda ; memisahkan deklarasi v := calc() dari ekspresi kondisi v > 10.',
              'The ; separates the declaration v := calc() from the boolean condition v > 10.'
            ),
            t(
              'Koma hanya untuk banyak variabel; pemisah statement dan kondisi if wajib memakai ;.',
              'Commas separate multiple variables; separating the init statement and condition requires ;.'
            )
          ),
          qType(
            'go_u3_l1_q3',
            'go',
            t(
              'Ketik baris pembuka if Go (tanpa tanda kurung) untuk mengecek apakah age >= 18.',
              'Type the Go if header (without parentheses) checking whether age >= 18.'
            ),
            ['if age >= 18 {'],
            t(
              'Tulis kata kunci if, kondisi age >= 18 tanpa kurung, lalu akhiri dengan {.',
              'Write if, the condition age >= 18 with no parentheses, and end with {.'
            ),
            t(
              'if age >= 18 { adalah gaya idiomatis Go yang rapi dan sesuai standar gofmt.',
              'if age >= 18 { is clean idiomatic Go matching gofmt formatting.'
            ),
            t(
              'Jangan bungkus age >= 18 dengan () dan pastikan kurung kurawal { ada di baris yang sama.',
              'Do not wrap age >= 18 in () and keep the opening { on the same line.'
            )
          ),
          qPredict(
            'go_u3_l1_q4',
            t(
              'Apa output dari percabangan if/else dengan short statement berikut?',
              'What output does this if/else with a short statement produce?'
            ),
            'if x := 4; x%2 == 0 {\n    fmt.Println("Genap", x)\n} else {\n    fmt.Println("Ganjil", x)\n}',
            ['Genap 4', 'Ganjil 4', 'Genap', 'Error'],
            'Genap 4',
            t(
              'Hitung sisa bagi 4 % 2 terlebih dahulu; hasilnya 0 sehingga kondisi if terpenuhi.',
              'Evaluate the remainder 4 % 2 first; it equals 0 so the if branch runs.'
            ),
            t(
              'Karena 4%2 == 0 bernilai true, blok if berjalan dan mencetak Genap 4.',
              'Since 4%2 == 0 is true, the if branch executes and prints Genap 4.'
            ),
            t(
              'Variabel x yang dibuat di short statement dapat diakses di dalam blok if maupun else.',
              'Variable x from the short statement is accessible inside both the if and else blocks.'
            )
          ),
          qBool(
            'go_u3_l1_q5',
            t(
              'Evaluasi pernyataan mengenai cakupan variabel dari if short statement di Go.',
              'Evaluate this statement about variable scope from a Go if short statement.'
            ),
            t(
              'Variabel yang dibuat di if x := 5; x > 0 { ... } masih bisa dipakai setelah blok if/else berakhir.',
              'A variable created in if x := 5; x > 0 { ... } remains accessible after the if/else ends.'
            ),
            false,
            t(
              'Short statement sengaja dirancang agar variabel sementara tidak bocor keluar blok percabangan.',
              'Short statements are designed specifically to keep temporary variables from leaking out.'
            ),
            t(
              'Salah. Cakupan x hanya hidup di dalam if dan else terkait; mengakses x sesudahnya menyebabkan compile error.',
              'False. Scope of x is limited to that if and its else blocks; using x afterward causes a compile error.'
            ),
            t(
              'Jika variabel dibutuhkan setelah blok if, deklarasikan terlebih dahulu sebelum if.',
              'If you need the variable after the if block, declare it before the if statement.'
            )
          ),
        ],
      },
      {
        id: 'go_u3_l2',
        title: t('switch Otomatis Berhenti', 'Auto-Breaking switch'),
        subtitle: t(
          'Memanfaatkan switch Go yang tidak membutuhkan break serta mendukung banyak nilai dalam satu case.',
          'Use Go switch statements that auto-break and support comma-separated case lists.'
        ),
        questions: [
          qFill(
            'go_u3_l2_q1',
            t(
              'Lengkapi kata kunci cadangan pada switch ketika tidak ada case yang cocok.',
              'Complete the fallback keyword in switch when no case matches.'
            ),
            'switch role {\ncase "admin":\n    fmt.Println("Penuh")\n',
            ':\n    fmt.Println("Tamu")\n}',
            ['default', 'else', 'other', 'otherwise'],
            'default',
            t(
              'Sama seperti keluarga C, Go memakai kata kunci default di dalam switch.',
              'Like C-family languages, Go uses the default keyword inside switch.'
            ),
            t(
              'Cabang default dijalankan saat nilai role tidak cocok dengan case mana pun.',
              'The default branch runs whenever role matches none of the listed cases.'
            ),
            t(
              'Jangan gunakan else di dalam switch; gunakan default diikuti tanda titik dua.',
              'Do not use else inside switch; use default followed by a colon.'
            )
          ),
          qBug(
            'go_u3_l2_q2',
            t(
              'Temukan baris yang menyebabkan error sintaks karena penempatan else yang melanggar aturan Go.',
              'Find the line causing a syntax error because else is placed incorrectly in Go.'
            ),
            [
              'if ok {',
              '    fmt.Println("Ya")',
              '}',
              'else {',
              '    fmt.Println("Tidak")',
              '}',
            ],
            3,
            t(
              'Perhatikan posisi else terhadap kurung kurawal penutup } dari blok if.',
              'Check where else sits relative to the closing brace } of the if block.'
            ),
            t(
              'Baris 4 salah karena else berada di baris baru; di Go harus ditulis } else { pada baris yang sama.',
              'Line 4 fails because else is on a new line; Go requires } else { on the same line.'
            ),
            t(
              'Penyisipan titik koma otomatis setelah } memutus hubungan if dan else bila else turun baris.',
              'Automatic semicolon insertion after } detaches else if it moves to the next line.'
            )
          ),
          qMatch(
            'go_u3_l2_q3',
            t(
              'Pasangkan fitur switch di Go dengan contoh atau perilakunya.',
              'Match each Go switch feature with its behavior or syntax.'
            ),
            [
              ['case "a", "b":', 'Satu case cocok untuk beberapa nilai sekaligus', 'Single case matching multiple values'],
              ['tanpa break', 'Go otomatis keluar dari switch setelah satu case cocok', 'Go exits switch automatically after a match'],
              ['fallthrough', 'Memaksa eksekusi lanjut ke case tepat di bawahnya', 'Forces execution into the immediately following case'],
              ['default:', 'Cabang cadangan bila semua case tidak cocok', 'Fallback branch when no case matches'],
            ],
            t(
              'Di Go, berhenti setelah case cocok adalah perilaku bawaan, sedangkan fallthrough bersifat eksplisit.',
              'In Go, stopping after a matching case is the default, while fallthrough is explicit.'
            ),
            t(
              'Keempat fitur ini membuat switch Go lebih aman terhadap bug lupa break dibanding C atau Java.',
              'These four features make Go switch safer against missing-break bugs than C or Java.'
            ),
            t(
              'Cocokkan koma pada case untuk multi-nilai dan fallthrough untuk lanjut ke case berikutnya.',
              'Pair comma-separated case with multiple values and fallthrough with continuing to the next case.'
            )
          ),
          qType(
            'go_u3_l2_q4',
            'go',
            t(
              'Ketik baris case Go yang cocok jika nilai bernilai 1 atau 2 dalam satu baris.',
              'Type a Go case line that matches either 1 or 2 on a single line.'
            ),
            ['case 1, 2:'],
            t(
              'Pisahkan beberapa nilai dalam satu case menggunakan tanda koma lalu akhiri titik dua.',
              'Separate multiple values in one case with a comma and end with a colon.'
            ),
            t(
              'case 1, 2: menangani kedua nilai secara ringkas tanpa perlu menumpuk dua blok case.',
              'case 1, 2: handles both values cleanly without stacking separate case lines.'
            ),
            t(
              'Pastikan ada koma antara 1 dan 2 serta tanda titik dua (:) di akhir baris.',
              'Ensure there is a comma between 1 and 2 and a colon (:) at the end.'
            )
          ),
          qPredict(
            'go_u3_l2_q5',
            t(
              'Apa output dari switch Go ini (ingat perilaku otomatis break di Go)?',
              'What does this Go switch output (remember Go auto-breaks each case)?'
            ),
            'n := 2\nswitch n {\ncase 1:\n    fmt.Println("Satu")\ncase 2:\n    fmt.Println("Dua")\ncase 3:\n    fmt.Println("Tiga")\n}',
            ['Dua', 'Dua Tiga', 'Satu Dua', 'Tidak ada output'],
            'Dua',
            t(
              'Go berhenti otomatis setelah menjalankan case yang pertama cocok.',
              'Go automatically exits the switch after executing the first matching case.'
            ),
            t(
              'Nilai n adalah 2 sehingga hanya case 2 yang berjalan dan mencetak Dua.',
              'n equals 2 so only case 2 runs, printing Dua and exiting immediately.'
            ),
            t(
              'Tidak seperti C, case 3 tidak ikut dijalankan meski tidak ada kata kunci break.',
              'Unlike C, case 3 does not run even without a break keyword.'
            )
          ),
        ],
      },
      {
        id: 'go_u3_l3',
        title: t('switch Tanpa Kondisi & Logika Boolean', 'Tagless switch & Boolean Logic'),
        subtitle: t(
          'Mengganti rantai if-else if panjang memakai switch tanpa kondisi serta operator && dan ||.',
          'Replace long if-else if chains with tagless switch and combine checks using && and ||.'
        ),
        questions: [
          qArrange(
            'go_u3_l3_q1',
            t(
              'Susun switch tanpa kondisi untuk mengecek apakah n < 0 atau lainnya.',
              'Arrange a tagless switch checking whether n < 0 or falling back to default.'
            ),
            ['switch {', 'case n < 0:', '    fmt.Println("Negatif")', 'default:', '    fmt.Println("Non-negatif")', '}'],
            t(
              'switch tanpa kondisi langsung diikuti kurung kurawal {, lalu setiap case berisi ekspresi boolean.',
              'A tagless switch opens immediately with {, and each case holds a boolean expression.'
            ),
            t(
              'switch { ... } mengevaluasi setiap case dari atas ke bawah dan menjalankan cabang pertama yang true.',
              'switch { ... } evaluates cases top to bottom and runs the first branch that evaluates to true.'
            ),
            t(
              'Pastikan switch { di paling atas dan default: sebelum cabang Non-negatif.',
              'Keep switch { at the top and default: before the Non-negatif branch.'
            )
          ),
          qBug(
            'go_u3_l3_q2',
            t(
              'Temukan baris yang gagal kompilasi karena Go tidak mengizinkan integer sebagai kondisi boolean.',
              'Find the line that fails to compile because Go does not treat integers as booleans.'
            ),
            [
              'count := 3',
              'if count {',
              '    fmt.Println("Ada isi")',
              '}',
            ],
            1,
            t(
              'Kondisi if di Go harus bertipe bool murni (true atau false), bukan angka.',
              'A Go if condition must be strictly bool (true or false), never a number.'
            ),
            t(
              'Baris 2 error karena count bertipe int; seharusnya ditulis if count > 0 { atau if count != 0 {.',
              'Line 2 fails because count is int; write if count > 0 { or if count != 0 {.'
            ),
            t(
              'Berbeda dari C atau Python, Go tidak memiliki konsep truthy/falsy untuk angka.',
              'Unlike C or Python, Go has no numeric truthiness or falsiness.'
            )
          ),
          qMulti(
            'go_u3_l3_q3',
            t(
              'Pilih semua ekspresi yang bertipe bool dan valid sebagai kondisi if di Go (asumsi x bertipe int).',
              'Select all boolean expressions valid as a Go if condition (assuming x is int).'
            ),
            [
              ['a', 'x > 0 && x < 10', 'x > 0 && x < 10'],
              ['b', 'x == 5 || x == 9', 'x == 5 || x == 9'],
              ['c', 'x', 'x'],
              ['d', '!(x == 0)', '!(x == 0)'],
            ],
            ['a', 'b', 'd'],
            t(
              'Operator perbandingan (>, <, ==) dan logika (&&, ||, !) menghasilkan nilai bool.',
              'Comparison (>, <, ==) and logical (&&, ||, !) operators produce bool values.'
            ),
            t(
              'Hanya ekspresi bertipe bool yang diterima if di Go; variabel int x sendirian akan ditolak compiler.',
              'Only bool expressions are accepted by Go if; bare integer x is rejected by the compiler.'
            ),
            t(
              'Ingat bahwa x adalah int, bukan bool, sehingga tidak bisa dipakai langsung di if x {.',
              'Remember x is an int, not a bool, so if x { will not compile.'
            )
          ),
          qBool(
            'go_u3_l3_q4',
            t(
              'Tentukan apakah pernyataan tentang switch tanpa kondisi di Go ini Benar atau Salah.',
              'Determine whether this statement about tagless switch in Go is True or False.'
            ),
            t(
              'switch { ... } tanpa ekspresi di Go setara dengan switch true { ... }.',
              'A tagless switch { ... } in Go is equivalent to switch true { ... }.'
            ),
            true,
            t(
              'Saat ekspresi switch dikosongkan, Go menganggap nilainya adalah true.',
              'When the switch expression is omitted, Go treats it as true.'
            ),
            t(
              'Benar. Setiap case boolean dicocokkan terhadap true dari atas ke bawah sampai satu cabang cocok.',
              'True. Each boolean case is matched against true top to bottom until one matches.'
            ),
            t(
              'Itulah mengapa switch { case x > 0: ... } dapat menggantikan rantai if-else if dengan bersih.',
              'That is why switch { case x > 0: ... } cleanly replaces long if-else if chains.'
            )
          ),
          qType(
            'go_u3_l3_q5',
            'go',
            t(
              'Ketik baris pembuka switch tanpa kondisi di Go.',
              'Type the opening header line of a tagless switch in Go.'
            ),
            ['switch {'],
            t(
              'Cukup tulis kata kunci switch diikuti kurung kurawal pembuka tanpa variabel di tengah.',
              'Simply write the switch keyword followed by an opening curly brace with no expression.'
            ),
            t(
              'switch { membuka blok percabangan tanpa kondisi yang mengevaluasi ekspresi boolean di setiap case.',
              'switch { opens a tagless switch that evaluates boolean conditions in each case.'
            ),
            t(
              'Jangan tambahkan kondisi di antara switch dan { untuk bentuk tagless.',
              'Do not put a value between switch and { for the tagless form.'
            )
          ),
        ],
      },
      {
        id: 'go_u3_l4',
        title: t('Ujian Unit 3: Percabangan Go', 'Unit 3 Checkpoint: Go Conditionals'),
        subtitle: t(
          'Uji kemampuan menulis if short statement, switch multi-nilai, tagless switch, dan logika boolean.',
          'Test your skills with if short statements, multi-value cases, tagless switch, and boolean logic.'
        ),
        questions: [
          qPredict(
            'go_u3_l4_q1',
            t(
              'Apa output dari tagless switch berikut ketika score bernilai 75?',
              'What does this tagless switch print when score is 75?'
            ),
            'score := 75\nswitch {\ncase score >= 90:\n    fmt.Println("A")\ncase score >= 70:\n    fmt.Println("B")\ncase score >= 50:\n    fmt.Println("C")\n}',
            ['B', 'B C', 'C', 'A'],
            'B',
            t(
              'Evaluasi kondisi dari atas ke bawah; cabang pertama yang bernilai true akan menang dan langsung berhenti.',
              'Evaluate conditions top to bottom; the first true branch executes and exits immediately.'
            ),
            t(
              '75 >= 90 salah, lalu 75 >= 70 benar sehingga B dicetak dan switch langsung selesai.',
              '75 >= 90 is false, then 75 >= 70 is true so B is printed and the switch stops.'
            ),
            t(
              'Meskipun 75 >= 50 juga benar, case ketiga tidak dijalankan karena switch Go berhenti otomatis.',
              'Even though 75 >= 50 is also true, the third case is skipped because Go auto-breaks.'
            )
          ),
          qBug(
            'go_u3_l4_q2',
            t(
              'Temukan baris yang gagal kompilasi karena variabel short statement diakses di luar cakupannya.',
              'Find the line that fails compilation because a short-statement variable is used out of scope.'
            ),
            [
              'if limit := 10; limit > 5 {',
              '    fmt.Println(limit)',
              '}',
              'fmt.Println(limit)',
            ],
            3,
            t(
              'Ingat batas hidup variabel yang dibuat pada bagian inisialisasi if.',
              'Recall the lifetime of a variable declared in an if initialization clause.'
            ),
            t(
              'Baris 4 error karena limit hanya hidup di dalam blok if (baris 1 sampai 3).',
              'Line 4 fails because limit only exists inside the if block (lines 1 through 3).'
            ),
            t(
              'Variabel limit sudah tidak dikenal lagi tepat setelah tanda } pada baris 3.',
              'Variable limit goes out of scope immediately after the closing brace on line 3.'
            )
          ),
          qMatch(
            'go_u3_l4_q3',
            t(
              'Cocokkan sintaks percabangan Go dengan skenario penggunaan terbaiknya.',
              'Match each Go conditional construct with its best use case.'
            ),
            [
              ['if err := run(); err != nil', 'Mengecek hasil sementara dengan cakupan ketat', 'Checking a temporary result with tight scope'],
              ['switch day { case "Sat", "Sun": }', 'Mencocokkan satu nilai terhadap daftar pilihan', 'Matching one value against multiple choices'],
              ['switch { case x < 0: }', 'Menggantikan rantai if-else if yang panjang', 'Replacing a long if-else if chain'],
              ['} else {', 'Cabang alternatif tepat sebaris dengan penutup if', 'Alternative branch on the same line as closing brace'],
            ],
            t(
              'Hubungkan bentuk if short statement, switch berlabel, switch tagless, dan aturan else.',
              'Connect if short statement, tagged switch, tagless switch, and the else placement rule.'
            ),
            t(
              'Pola-pola ini adalah kebiasaan sehari-hari developer Go agar percabangan mudah dibaca.',
              'These patterns are everyday Go idioms that keep branching clean and readable.'
            ),
            t(
              'Perhatikan keberadaan short statement pada if dan ketiadaan ekspresi pada switch {.',
              'Note the short statement in if and the missing expression in switch {.'
            )
          ),
          qMulti(
            'go_u3_l4_q4',
            t(
              'Pilih semua pernyataan yang BENAR mengenai switch di Go.',
              'Select all statements that are TRUE about Go switch statements.'
            ),
            [
              ['a', 'Satu case boleh mencantumkan beberapa nilai dipisah koma', 'A single case can list multiple comma-separated values'],
              ['b', 'Tidak perlu menulis break di akhir tiap case', 'You do not need break at the end of each case'],
              ['c', 'switch di Go hanya menerima tipe int saja', 'Go switch only accepts int values'],
              ['d', 'switch dapat memiliki short statement seperti switch x := f(); x', 'switch supports a short statement like switch x := f(); x'],
            ],
            ['a', 'b', 'd'],
            t(
              'Di Go, switch bekerja pada string, bool, int, bahkan tanpa ekspresi, serta mendukung short statement.',
              'In Go, switch works with strings, bools, ints, tagless forms, and short statements.'
            ),
            t(
              'switch Go sangat fleksibel: mendukung multi-nilai, auto-break, string/tipe lain, dan short statement.',
              'Go switch is flexible: it supports multi-value cases, auto-break, any comparable type, and short statements.'
            ),
            t(
              'switch Go tidak terbatas pada int; kamu bisa langsung melakukan switch pada string.',
              'Go switch is not limited to ints; you can switch directly on strings.'
            )
          ),
          qFill(
            'go_u3_l4_q5',
            t(
              'Lengkapi kondisi untuk mengecek apakah status bukan "paused".',
              'Complete the operator to check whether status is not equal to "paused".'
            ),
            'if status ',
            ' "paused" {\n    fmt.Println("Jalan")\n}',
            ['!=', '==', '<>', 'not'],
            '!=',
            t(
              'Operator ketidaksamaan di Go menggunakan tanda seru diikuti sama dengan.',
              'The inequality operator in Go is an exclamation mark followed by equals.'
            ),
            t(
              'status != "paused" bernilai true ketika isi string status berbeda dari "paused".',
              'status != "paused" evaluates to true whenever status differs from "paused".'
            ),
            t(
              'Go tidak memakai <> maupun kata kunci not untuk perbandingan tidak sama.',
              'Go does not use <> or a not keyword for inequality comparisons.'
            )
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u4',
    title: t('Perulangan (for)', 'Loops (for)'),
    description: t(
      'Kuasai satu-satunya kata kunci perulangan di Go: classic 3-part for, gaya while, infinite loop, break/continue, dan nested loop.',
      'Master Go single loop keyword: 3-part for, while-style for, infinite loops, break/continue, and nested loops.'
    ),
    cheatTitle: t('Ringkasan Go Unit 4: Perulangan for', 'Go Unit 4 Cheat Sheet: for Loops'),
    rules: [
      {
        title: t('Classic 3-Part for', 'Classic 3-Part for Loop'),
        description: t(
          'Terdiri dari init, kondisi, dan post statement tanpa tanda kurung; Go hanya punya i++ (statement, bukan ekspresi).',
          'Has init, condition, and post parts with no parentheses; i++ is a statement, not an expression.'
        ),
        syntax: 'for i := 0; i < 5; i++ {\n    fmt.Println(i)\n}',
      },
      {
        title: t('for Gaya while', 'While-Style for Loop'),
        description: t(
          'Go tidak memiliki kata kunci while; cukup tulis for diikuti satu kondisi boolean.',
          'Go has no while keyword; write for with just a boolean condition.'
        ),
        syntax: 'n := 1\nfor n < 10 {\n    n *= 2\n}',
      },
      {
        title: t('Infinite Loop + break & continue', 'Infinite Loop + break & continue'),
        description: t(
          'for { ... } berjalan tanpa henti sampai break; continue melompati sisa iterasi saat ini.',
          'for { ... } repeats forever until break; continue skips the rest of the current iteration.'
        ),
        syntax: 'for {\n    if done {\n        break\n    }\n}',
      },
      {
        title: t('Nested Loop (Loop Bersarang)', 'Nested Loops'),
        description: t(
          'Loop di dalam loop berguna untuk tabel, grid, atau kombinasi pasangan nilai.',
          'A loop inside another loop iterates grids, tables, or value pairs.'
        ),
        syntax: 'for r := 0; r < 2; r++ {\n    for c := 0; c < 3; c++ {\n        fmt.Print("*")\n    }\n}',
      },
    ],
    exampleTitle: t('Menjumlahkan Bilangan Ganjil', 'Summing Odd Numbers'),
    exampleCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n    sum := 0\n    for i := 1; i <= 7; i++ {\n        if i%2 == 0 {\n            continue\n        }\n        sum += i\n    }\n    fmt.Println(sum) // 16\n}',
    isFinalBossUnit: false,
    lessons: [
      {
        id: 'go_u4_l1',
        title: t('Classic 3-Part for Loop', 'Classic 3-Part for Loop'),
        subtitle: t(
          'Mengulang kode dengan hitungan pasti memakai bagian init, kondisi, dan post pada for.',
          'Repeat code a fixed number of times with init, condition, and post clauses in for.'
        ),
        questions: [
          qArrange(
            'go_u4_l1_q1',
            t(
              'Susun header perulangan for klasik untuk mengulang i dari 0 hingga 3.',
              'Arrange a classic for loop header to iterate i from 0 up to 3.'
            ),
            ['for', 'i := 0;', 'i < 4;', 'i++', '{'],
            t(
              'Urutan 3 bagian for adalah inisialisasi, kondisi berhenti, lalu perubahan penghitung tanpa tanda kurung.',
              'The 3 parts of for are init, condition, and post increment with no parentheses.'
            ),
            t(
              'for i := 0; i < 4; i++ { menjalankan tubuh loop untuk i bernilai 0, 1, 2, dan 3.',
              'for i := 0; i < 4; i++ { runs the loop body for i values 0, 1, 2, and 3.'
            ),
            t(
              'Pastikan titik koma hanya memisahkan bagian pertama dan kedua, tidak ada titik koma setelah i++.',
              'Keep semicolons after init and condition only, with no semicolon after i++.'
            )
          ),
          qFill(
            'go_u4_l1_q2',
            t(
              'Lengkapi bagian post statement agar i bertambah 2 di setiap iterasi.',
              'Complete the post statement so i increases by 2 on each iteration.'
            ),
            'for i := 0; i < 10; ',
            ' {\n    fmt.Println(i)\n}',
            ['i += 2', 'i + 2', 'i =+ 2', '++i'],
            'i += 2',
            t(
              'Gunakan operator assignment tambah (+=) untuk menaikkan nilai variabel sebesar 2.',
              'Use the addition assignment operator (+=) to increment a variable by 2.'
            ),
            t(
              'i += 2 menambahkan 2 ke i pada akhir setiap putaran loop sehingga mencetak 0, 2, 4, 6, 8.',
              'i += 2 adds 2 to i after each pass, printing 0, 2, 4, 6, 8.'
            ),
            t(
              'i + 2 saja tidak mengubah nilai i, dan Go tidak memiliki prefix ++i.',
              'Plain i + 2 does not modify i, and Go has no prefix ++i operator.'
            )
          ),
          qType(
            'go_u4_l1_q3',
            'go',
            t(
              'Ketik baris pembuka for klasik Go untuk mengulang i dari 1 sampai 3 (termasuk 3).',
              'Type the Go classic for header to loop i from 1 through 3 (inclusive).'
            ),
            ['for i := 1; i <= 3; i++ {', 'for i := 1; i < 4; i++ {'],
            t(
              'Mulai dari i := 1, gunakan kondisi i <= 3 (atau i < 4), lalu i++ dan {.',
              'Start at i := 1, check i <= 3 (or i < 4), increment with i++, and open {.'
            ),
            t(
              'for i := 1; i <= 3; i++ { mengeksekusi blok loop tepat tiga kali untuk nilai 1, 2, dan 3.',
              'for i := 1; i <= 3; i++ { executes the loop body three times for 1, 2, and 3.'
            ),
            t(
              'Jangan bungkus kondisi for dengan tanda kurung () dan pastikan memakai := pada init.',
              'Do not wrap the for clauses in () and make sure to use := in the init clause.'
            )
          ),
          qPredict(
            'go_u4_l1_q4',
            t(
              'Berapa hasil akhir sum yang dicetak oleh loop for berikut?',
              'What final sum value is printed by this for loop?'
            ),
            'sum := 0\nfor i := 1; i <= 4; i++ {\n    sum += i\n}\nfmt.Println(sum)',
            ['10', '6', '15', '4'],
            '10',
            t(
              'Jumlahkan nilai i dari 1 sampai 4 secara bertahap: 1 + 2 + 3 + 4.',
              'Add each value of i from 1 through 4 step by step: 1 + 2 + 3 + 4.'
            ),
            t(
              'sum mengakumulasi 1 + 2 + 3 + 4 = 10 sebelum dicetak.',
              'sum accumulates 1 + 2 + 3 + 4 = 10 before printing.'
            ),
            t(
              'Perhatikan tanda <= 4 sehingga angka 4 ikut dimasukkan ke dalam penjumlahan.',
              'Notice <= 4 includes 4 in the total sum.'
            )
          ),
          qBool(
            'go_u4_l1_q5',
            t(
              'Tentukan apakah pernyataan mengenai operator ++ di Go ini Benar atau Salah.',
              'Decide whether this statement about the ++ operator in Go is True or False.'
            ),
            t(
              'Di Go, kamu boleh menulis ++i di depan variabel maupun j := i++ dalam satu ekspresi.',
              'In Go, you can write prefix ++i as well as j := i++ inside an expression.'
            ),
            false,
            t(
              'Di Go, i++ dan i-- hanya merupakan statement postfix berdiri sendiri, bukan ekspresi.',
              'In Go, i++ and i-- are standalone postfix statements, never expressions.'
            ),
            t(
              'Salah. Go hanya mengizinkan i++ dan i-- sebagai baris perintah terpisah untuk mencegah ambiguitas.',
              'False. Go only permits postfix i++ and i-- as standalone statements to avoid ambiguity.'
            ),
            t(
              'Gunakan i++ pada baris sendiri atau di post clause for, bukan di dalam assignment.',
              'Use i++ on its own statement or in a for post clause, never inside an assignment.'
            )
          ),
        ],
      },
      {
        id: 'go_u4_l2',
        title: t('for Gaya while & Infinite Loop', 'While-Style for & Infinite Loops'),
        subtitle: t(
          'Menulis loop berbasis kondisi tanpa kata kunci while dan mengendalikan infinite loop dengan break.',
          'Write condition-only loops without a while keyword and control infinite loops with break.'
        ),
        questions: [
          qFill(
            'go_u4_l2_q1',
            t(
              'Pilih kata kunci perulangan Go yang digunakan untuk membuat loop bergaya while.',
              'Choose the Go loop keyword used to write a while-style loop.'
            ),
            'n := 1\n',
            ' n < 8 {\n    n *= 2\n}',
            ['for', 'while', 'loop', 'until'],
            'for',
            t(
              'Go sengaja hanya menyediakan satu kata kunci untuk semua jenis perulangan.',
              'Go intentionally provides just one keyword for every kind of loop.'
            ),
            t(
              'for n < 8 { ... } berjalan selama kondisi n < 8 bernilai true, persis seperti while di bahasa lain.',
              'for n < 8 { ... } repeats while n < 8 is true, just like while in other languages.'
            ),
            t(
              'Go tidak mempunyai kata kunci while, loop, atau until.',
              'Go has no while, loop, or until keyword.'
            )
          ),
          qBug(
            'go_u4_l2_q2',
            t(
              'Temukan baris yang menyebabkan compile error karena memakai kata kunci yang tidak ada di Go.',
              'Spot the line that fails to compile because it uses a keyword that does not exist in Go.'
            ),
            [
              'energy := 3',
              'while energy > 0 {',
              '    fmt.Println(energy)',
              '    energy--',
              '}',
            ],
            1,
            t(
              'Ingat kata kunci perulangan tunggal milik Go.',
              'Recall Go single looping keyword.'
            ),
            t(
              'Baris 2 salah karena Go tidak mengenal while; ubah menjadi for energy > 0 {.',
              'Line 2 is invalid because Go has no while keyword; change it to for energy > 0 {.'
            ),
            t(
              'Periksa kata pertama pada baris pembuka loop.',
              'Inspect the first keyword on the loop header line.'
            )
          ),
          qMatch(
            'go_u4_l2_q3',
            t(
              'Cocokkan variasi penulisan for di Go dengan kegunaannya.',
              'Match each Go for loop form with its purpose.'
            ),
            [
              ['for i := 0; i < 5; i++', 'Loop berhitung dengan init, kondisi, dan langkah', 'Counting loop with init, condition, and step'],
              ['for n < 100', 'Loop bergaya while selama kondisi benar', 'While-style loop repeating while condition is true'],
              ['for {', 'Infinite loop yang berjalan hingga break atau return', 'Infinite loop running until break or return'],
              ['break', 'Menghentikan dan keluar dari loop terdekat seketika', 'Immediately terminates the innermost loop'],
            ],
            t(
              'Bandingkan jumlah klausa setelah kata kunci for untuk membedakan tiap pola.',
              'Compare how many clauses follow for to distinguish each loop pattern.'
            ),
            t(
              'Satu kata kunci for di Go mencakup seluruh pola perulangan secara konsisten.',
              'A single for keyword in Go covers every loop pattern consistently.'
            ),
            t(
              'for { tanpa kondisi adalah infinite loop, sedangkan break menghentikannya.',
              'Bare for { is an infinite loop, while break exits it.'
            )
          ),
          qType(
            'go_u4_l2_q4',
            'go',
            t(
              'Ketik baris pembuka infinite loop (loop tak terbatas) yang idiomatis di Go.',
              'Type the idiomatic Go opening line for an infinite loop.'
            ),
            ['for {'],
            t(
              'Cukup hilangkan semua kondisi di antara kata kunci for dan kurung kurawal {.',
              'Omit every clause between the for keyword and the opening brace {.'
            ),
            t(
              'for { adalah cara idiomatis Go menulis infinite loop tanpa perlu menulis for true {.',
              'for { is the idiomatic Go infinite loop without writing for true {.'
            ),
            t(
              'Tidak perlu kondisi atau tanda titik koma; cukup for {.',
              'No condition or semicolons are needed; simply write for {.'
            )
          ),
          qPredict(
            'go_u4_l2_q5',
            t(
              'Berapa nilai akhir n yang dicetak oleh loop gaya while ini?',
              'What final value of n is printed by this while-style loop?'
            ),
            'n := 1\nfor n < 10 {\n    n *= 2\n}\nfmt.Println(n)',
            ['16', '8', '10', '32'],
            '16',
            t(
              'Lacak perkalian n oleh 2: 1 -> 2 -> 4 -> 8 -> 16, lalu cek kondisi n < 10.',
              'Trace doubling n: 1 -> 2 -> 4 -> 8 -> 16, checking n < 10 each round.'
            ),
            t(
              'Saat n = 8 kondisi 8 < 10 masih benar sehingga dikali 2 menjadi 16, lalu loop berhenti.',
              'At n = 8, 8 < 10 is still true so n doubles to 16, and then the loop exits.'
            ),
            t(
              'Loop tidak berhenti di 8 karena 8 masih lebih kecil dari 10.',
              'The loop does not stop at 8 because 8 is still less than 10.'
            )
          ),
        ],
      },
      {
        id: 'go_u4_l3',
        title: t('break, continue & Nested Loop', 'break, continue & Nested Loops'),
        subtitle: t(
          'Melewati iterasi tertentu dengan continue, berhenti dini dengan break, dan menyusun nested loop.',
          'Skip iterations with continue, stop early with break, and build nested loops.'
        ),
        questions: [
          qArrange(
            'go_u4_l3_q1',
            t(
              'Susun kode di dalam loop agar melewatkan bilangan genap memakai continue.',
              'Arrange the code inside a loop to skip even numbers using continue.'
            ),
            ['if i%2 == 0 {', '    continue', '}', 'fmt.Println(i)'],
            t(
              'Pengecekan continue harus berada sebelum fmt.Println(i) agar bilangan genap tidak dicetak.',
              'The continue check must come before fmt.Println(i) so even numbers are skipped.'
            ),
            t(
              'Saat i%2 == 0 bernilai true, continue melompat ke iterasi berikutnya sehingga fmt.Println(i) dilewati.',
              'When i%2 == 0 is true, continue jumps to the next iteration and skips fmt.Println(i).'
            ),
            t(
              'Jika fmt.Println(i) ditaruh di atas if, angka genap tetap tercetak sebelum dilewati.',
              'If fmt.Println(i) sits above the if, even numbers print before being skipped.'
            )
          ),
          qBug(
            'go_u4_l3_q2',
            t(
              'Temukan baris yang menyebabkan infinite loop karena lupa memperbarui variabel kondisi.',
              'Find the line that causes an infinite loop due to updating the counter in the wrong direction.'
            ),
            [
              'i := 5',
              'for i > 0 {',
              '    fmt.Println(i)',
              '    i++',
              '}',
            ],
            3,
            t(
              'Perhatikan kondisi i > 0 dan arah perubahan i agar suatu saat mencapai 0.',
              'Compare the condition i > 0 with the direction i changes so it eventually reaches 0.'
            ),
            t(
              'Baris 4 memakai i++ yang membuat i makin besar terus-menerus; seharusnya i-- agar berhenti di 0.',
              'Line 4 uses i++ which grows i forever; it should be i-- so the loop reaches 0 and stops.'
            ),
            t(
              'Karena i dimulai dari 5 dan terus ditambah, kondisi i > 0 selalu benar selamanya.',
              'Starting at 5 and incrementing keeps i > 0 true forever.'
            )
          ),
          qMulti(
            'go_u4_l3_q3',
            t(
              'Pilih semua pernyataan yang BENAR mengenai break dan continue di Go.',
              'Select all statements that are TRUE about break and continue in Go.'
            ),
            [
              ['a', 'break langsung keluar dari loop terdalam yang membungkusnya', 'break immediately exits the innermost enclosing loop'],
              ['b', 'continue melompat ke iterasi berikutnya dari loop terdalam', 'continue jumps to the next iteration of the innermost loop'],
              ['c', 'break dengan label bisa keluar langsung dari outer nested loop', 'A labeled break can exit an outer nested loop directly'],
              ['d', 'continue menghentikan seluruh program Go secara langsung', 'continue immediately terminates the entire Go program'],
            ],
            ['a', 'b', 'c'],
            t(
              'Ingat fungsi break, continue, serta fitur labeled break di Go untuk nested loop.',
              'Recall break, continue, and Go labeled break support for nested loops.'
            ),
            t(
              'break menghentikan loop (dan mendukung label untuk outer loop), sedangkan continue hanya melewati sisa satu iterasi.',
              'break exits a loop (and supports labels for outer loops), while continue skips only the rest of one iteration.'
            ),
            t(
              'continue tidak pernah mematikan program; ia hanya melanjutkan putaran loop berikutnya.',
              'continue never terminates the program; it simply proceeds to the next loop pass.'
            )
          ),
          qBool(
            'go_u4_l3_q4',
            t(
              'Tentukan apakah pernyataan mengenai nested loop berikut Benar atau Salah.',
              'Decide whether this statement about nested loops is True or False.'
            ),
            t(
              'Jika outer loop berjalan 3 kali dan inner loop berjalan 4 kali tanpa break, tubuh inner loop dieksekusi tepat 12 kali.',
              'If an outer loop runs 3 times and an inner loop runs 4 times without break, the inner body executes exactly 12 times.'
            ),
            true,
            t(
              'Untuk setiap 1 iterasi outer loop, inner loop menyelesaikan seluruh putarannya.',
              'For each single outer iteration, the inner loop completes all of its passes.'
            ),
            t(
              'Benar. 3 iterasi luar dikali 4 iterasi dalam menghasilkan 3 x 4 = 12 eksekusi.',
              'True. 3 outer passes multiplied by 4 inner passes yield 3 x 4 = 12 executions.'
            ),
            t(
              'Total eksekusi nested loop independen adalah hasil perkalian, bukan penjumlahan (3 + 4).',
              'Total executions of independent nested loops are multiplied, not added (3 + 4).'
            )
          ),
          qType(
            'go_u4_l3_q5',
            'go',
            t(
              'Ketik kata kunci Go untuk menghentikan perulangan seketika saat target sudah ditemukan.',
              'Type the Go keyword to stop a loop immediately once a target is found.'
            ),
            ['break'],
            t(
              'Kata kunci ini keluar dari blok for secara langsung.',
              'This keyword exits the for block right away.'
            ),
            t(
              'break menghentikan loop segera sehingga iterasi tersisa tidak perlu dijalankan.',
              'break terminates the loop immediately so remaining iterations are skipped.'
            ),
            t(
              'Gunakan break untuk berhenti total dari loop, bukan continue yang hanya melompati satu putaran.',
              'Use break to leave the loop completely, not continue which only skips one pass.'
            )
          ),
        ],
      },
      {
        id: 'go_u4_l4',
        title: t('Ujian Unit 4: Perulangan for', 'Unit 4 Checkpoint: for Loops'),
        subtitle: t(
          'Evaluasi seluruh bentuk loop for, pengendalian break/continue, dan perilaku nested loop.',
          'Evaluate all for loop styles, break/continue control flow, and nested loop tracing.'
        ),
        questions: [
          qPredict(
            'go_u4_l4_q1',
            t(
              'Apa output dari loop berikut yang memakai continue dan break?',
              'What does this loop output using both continue and break?'
            ),
            'for i := 1; i <= 5; i++ {\n    if i == 2 {\n        continue\n    }\n    if i == 4 {\n        break\n    }\n    fmt.Print(i)\n}',
            ['13', '123', '134', '135'],
            '13',
            t(
              'Lacak nilai i satu per satu: 1 dicetak, 2 dilewati, 3 dicetak, lalu 4 menghentikan loop.',
              'Trace i one by one: 1 prints, 2 is skipped, 3 prints, and 4 stops the loop.'
            ),
            t(
              'Hanya 1 dan 3 yang mencapai fmt.Print(i) sehingga tercetak 13 tanpa spasi.',
              'Only 1 and 3 reach fmt.Print(i), printing 13 with no spaces.'
            ),
            t(
              'continue melewatkan 2, sedangkan break pada 4 menghentikan loop sebelum 4 atau 5 dicetak.',
              'continue skips 2, while break at 4 stops the loop before 4 or 5 can print.'
            )
          ),
          qBug(
            'go_u4_l4_q2',
            t(
              'Temukan baris yang menyebabkan compile error karena menambahkan tanda kurung pada header for.',
              'Find the line causing a compile error from wrapping a Go for header in parentheses.'
            ),
            [
              'total := 0',
              'for (i := 0; i < 3; i++) {',
              '    total += i',
              '}',
              'fmt.Println(total)',
            ],
            1,
            t(
              'Go melarang tanda kurung pembungkus di sekitar tiga bagian header for.',
              'Go forbids wrapping parentheses around the three clauses of a for header.'
            ),
            t(
              'Baris 2 gagal kompilasi; hapus tanda kurung menjadi for i := 0; i < 3; i++ {.',
              'Line 2 fails compilation; remove the parentheses to write for i := 0; i < 3; i++ {.'
            ),
            t(
              'Periksa baris header for yang masih bergaya C/Java dengan tanda kurung ().',
              'Check the for header line that still uses C/Java-style parentheses ().'
            )
          ),
          qMatch(
            'go_u4_l4_q3',
            t(
              'Pasangkan cuplikan perulangan Go dengan jumlah iterasinya.',
              'Match each Go loop header with how many times its body executes.'
            ),
            [
              ['for i := 0; i < 3; i++', '3 kali (i = 0, 1, 2)', '3 times (i = 0, 1, 2)'],
              ['for i := 1; i <= 4; i++', '4 kali (i = 1, 2, 3, 4)', '4 times (i = 1, 2, 3, 4)'],
              ['for i := 0; i < 6; i += 2', '3 kali (i = 0, 2, 4)', '3 times (i = 0, 2, 4)'],
              ['for i := 5; i < 5; i++', '0 kali (kondisi awal sudah salah)', '0 times (initial condition is false)'],
            ],
            t(
              'Perhatikan nilai awal, batas < vs <=, serta ukuran langkah i++ vs i += 2.',
              'Check the start value, < vs <= bound, and step size i++ vs i += 2.'
            ),
            t(
              'Membaca batas loop secara teliti mencegah bug off-by-one yang sering terjadi.',
              'Reading loop bounds carefully prevents classic off-by-one bugs.'
            ),
            t(
              'Ketika i := 5 dan kondisinya i < 5, kondisi langsung false sehingga tubuh loop tidak pernah jalan.',
              'When i := 5 and the condition is i < 5, the condition is immediately false so it runs 0 times.'
            )
          ),
          qMulti(
            'go_u4_l4_q4',
            t(
              'Pilih semua header loop for yang VALID di bahasa Go.',
              'Select all VALID for loop headers in Go.'
            ),
            [
              ['a', 'for i := 0; i < 5; i++ {', 'for i := 0; i < 5; i++ {'],
              ['b', 'for ready {', 'for ready {'],
              ['c', 'for {', 'for {'],
              ['d', 'while ready {', 'while ready {'],
            ],
            ['a', 'b', 'c'],
            t(
              'Semua bentuk perulangan di Go memakai kata kunci for (3-part, kondisi tunggal, atau kosong).',
              'Every loop form in Go uses the for keyword (3-part, single condition, or infinite).'
            ),
            t(
              'Tiga bentuk for pertama semuanya valid; while tidak ada dalam spesifikasi bahasa Go.',
              'The first three for forms are all valid; while does not exist in the Go language spec.'
            ),
            t(
              'Jangan memilih while karena compiler Go akan langsung menolaknya.',
              'Do not choose while because the Go compiler rejects it.'
            )
          ),
          qPredict(
            'go_u4_l4_q5',
            t(
              'Berapa nilai count yang dicetak oleh nested loop berikut?',
              'What value of count is printed by this nested loop?'
            ),
            'count := 0\nfor i := 0; i < 2; i++ {\n    for j := 0; j < 3; j++ {\n        count++\n    }\n}\nfmt.Println(count)',
            ['6', '5', '9', '3'],
            '6',
            t(
              'Hitung jumlah iterasi loop luar (2) dikalikan jumlah iterasi loop dalam (3).',
              'Multiply the outer loop iterations (2) by the inner loop iterations (3).'
            ),
            t(
              'count++ berjalan 2 x 3 = 6 kali sehingga hasil akhirnya adalah 6.',
              'count++ runs 2 x 3 = 6 times, producing a final value of 6.'
            ),
            t(
              'Loop dalam mengulang 3 kali penuh untuk masing-masing dari 2 iterasi loop luar.',
              'The inner loop completes all 3 passes for each of the 2 outer passes.'
            )
          ),
        ],
      },
    ],
  }),
];

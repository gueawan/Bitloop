import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { javaExpansion } from './expansions/javaExpansion';
import { javaAdvanced } from './expansions/javaAdvanced';
import { javaMastery } from './expansions/javaMastery';
import { javaCapstone } from './expansions/javaCapstone';

const baseJavaCourse: Course = {
  id: 'java_basics',
  languageKey: 'java',
  title: { id: 'Java', en: 'Java' },
  subtitle: {
    id: 'Dasar kelas & tipe statis, kontrol alur, metode, OOP, dan koleksi ArrayList.',
    en: 'Classes & static types, control flow, methods, OOP fundamentals, and ArrayList.',
  },
  units: [
    {
      id: 'java_u1',
      title: { id: 'Dasar Sintaks & Tipe Data', en: 'Basics & Data Types' },
      description: {
        id: 'Pahami struktur class, main(), System.out.println(), variabel primitif, dan String.',
        en: 'Understand class structure, main(), System.out.println(), primitives, and String.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 1: Dasar & Tipe Data',
          en: 'Java Unit 1 Cheat Sheet: Basics & Types',
        },
        rules: [
          {
            title: { id: 'Metode Utama main()', en: 'Entry Point main()' },
            description: {
              id: 'Setiap aplikasi Java dimulai dari public static void main(String[] args).',
              en: 'Every standalone Java application starts at public static void main(String[] args).',
            },
            syntax: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Halo Java");\n  }\n}',
          },
          {
            title: { id: 'Variabel & Konstanta final', en: 'Variables & final Constants' },
            description: {
              id: 'Tulis tipe sebelum nama variabel dan gunakan final untuk nilai tetap.',
              en: 'Declare the type before the name and add final for immutable constants.',
            },
            syntax: 'int xp = 50;\ndouble gpa = 3.85;\nfinal int MAX_LEVEL = 10;',
          },
          {
            title: { id: 'Membandingkan String', en: 'Comparing Strings' },
            description: {
              id: 'Gunakan .equals() untuk membandingkan isi teks String, bukan ==.',
              en: 'Use .equals() to compare String text contents rather than ==.',
            },
            syntax: 'if (role.equals("admin")) {\n  System.out.println("Akses");\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode:
          'String name = "Rani";\nint units = 3;\nboolean ready = true;\nSystem.out.println(name + " - " + units + " (" + ready + ")");',
      },
      lessons: [
        {
          id: 'java_u1_l1',
          title: { id: 'Output & Kelas Utama', en: 'Output & Main Class' },
          subtitle: {
            id: 'Mencetak output ke konsol dan mengenali struktur program Java.',
            en: 'Print console output and understand Java program structure.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'java_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun baris Java untuk mencetak teks "Halo Java" ke konsol.',
                en: 'Arrange the Java statement to print "Halo Java" to the console.',
              },
              blocks: ['("Halo Java");', 'System.out', '.println'],
              correctOrder: ['System.out', '.println', '("Halo Java");'],
              conceptHint: {
                id: 'Panggil metode .println pada objek System.out.',
                en: 'Call .println on System.out.',
              },
              explanation: {
                id: 'System.out.println("Halo Java"); mencetak string lalu berpindah ke baris baru.',
                en: 'System.out.println("Halo Java"); prints the string followed by a newline.',
              },
            },
            {
              id: 'java_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci tipe teks standar di Java (huruf besar di awal).',
                en: 'Complete the standard Java text class name (capitalized).',
              },
              codeBefore: '',
              codeAfter: ' city = "Surabaya";',
              options: ['String', 'string', 'str', 'Text'],
              correctAnswer: 'String',
              conceptHint: {
                id: 'String di Java adalah kelas sehingga diawali huruf kapital S.',
                en: 'String is a Java class, so it starts with a capital S.',
              },
              explanation: {
                id: 'Di Java, tipe teks selalu ditulis String dengan huruf S kapital.',
                en: 'Java is case-sensitive and names its text class String with a capital S.',
              },
            },
            {
              id: 'java_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menghasilkan error kompilasi karena penulisan huruf kapital salah.',
                en: 'Tap the line that fails compilation due to incorrect capitalization.',
              },
              codeLines: [
                'public class App {',
                '  public static void main(String[] args) {',
                '    system.out.println("Siap");',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Nama kelas standar System di Java wajib diawali huruf besar.',
                en: 'The standard System class in Java must begin with a capital S.',
              },
              explanation: {
                id: 'Baris 3 menulis system.out alih-alih System.out.',
                en: 'Line 3 writes lowercase system.out instead of System.out.',
              },
            },
            {
              id: 'java_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe data Java dengan contoh nilainya.',
                en: 'Match each Java data type with its sample value.',
              },
              pairs: [
                { id: 'p1', left: 'int', right: { id: 'Bilangan bulat seperti 120', en: 'Whole integer like 120' } },
                { id: 'p2', left: 'double', right: { id: 'Bilangan desimal seperti 3.5', en: 'Decimal number like 3.5' } },
                { id: 'p3', left: 'boolean', right: { id: 'Nilai logika true atau false', en: 'Logical true or false' } },
                { id: 'p4', left: 'char', right: { id: "Satu karakter seperti 'J'", en: "Single character like 'J'" } },
              ],
              conceptHint: {
                id: 'Java memakai boolean (bukan bool) untuk tipe logika.',
                en: 'Java spells its boolean primitive fully as boolean, not bool.',
              },
              explanation: {
                id: 'Mengenal tipe primitif int, double, boolean, dan char adalah langkah awal Java.',
                en: 'Knowing Java primitives int, double, boolean, and char builds a solid start.',
              },
            },
            {
              id: 'java_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih kata kunci Java untuk mendeklarasikan konstanta yang tidak dapat diubah.',
                en: 'Select the Java keyword that declares an unchangeable constant.',
              },
              codeBefore: '',
              codeAfter: ' int MAX_TRY = 3;',
              options: ['final', 'const', 'readonly', 'let'],
              correctAnswer: 'final',
              conceptHint: {
                id: 'Java memakai kata kunci lima huruf (bukan const) untuk nilai tetap.',
                en: 'Java uses a five-letter keyword instead of const for immutable variables.',
              },
              explanation: {
                id: 'final int MAX_TRY = 3; melarang penugasan ulang pada MAX_TRY.',
                en: 'final int MAX_TRY = 3; prevents MAX_TRY from being reassigned.',
              },
            },
          ],
        },
        {
          id: 'java_u1_l2',
          title: { id: 'String & Operator Java', en: 'Strings & Java Operators' },
          subtitle: {
            id: 'Membandingkan String dengan .equals(), panjang teks, dan konversi tipe.',
            en: 'Compare Strings with .equals(), read lengths, and cast values cleanly.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'java_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi konstanta final String APP = "Bitloop";',
                en: 'Arrange the constant declaration final String APP = "Bitloop";',
              },
              blocks: ['String', '=', 'final', '"Bitloop";', 'APP'],
              correctOrder: ['final', 'String', 'APP', '=', '"Bitloop";'],
              conceptHint: {
                id: 'Urutannya: modifier final, tipe String, nama konstanta, =, lalu nilai.',
                en: 'Order: final modifier, String type, constant name, =, then value.',
              },
              explanation: {
                id: 'final String APP = "Bitloop"; membuat referensi string tetap yang aman.',
                en: 'final String APP = "Bitloop"; declares a constant String reference.',
              },
            },
            {
              id: 'java_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan metode yang benar untuk membandingkan isi dua String di Java.',
                en: 'Use the proper method to compare the text content of two Strings in Java.',
              },
              codeBefore: 'boolean same = input.',
              codeAfter: '("yes");',
              options: ['equals', 'sameAs', 'compare', 'match'],
              correctAnswer: 'equals',
              conceptHint: {
                id: 'Operator == hanya membandingkan alamat referensi objek, bukan isi teks.',
                en: '== only checks object reference identity; use the value-equality method.',
              },
              explanation: {
                id: 'input.equals("yes") memeriksa kesamaan karakter demi karakter dengan tepat.',
                en: 'input.equals("yes") checks character-by-character text equality reliably.',
              },
            },
            {
              id: 'java_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa menambahkan tanda kurung () pada metode panjang String.',
                en: 'Tap the line missing parentheses () on the String length method.',
              },
              codeLines: [
                'String lang = "Java";',
                'int size = lang.length;',
                'System.out.println(size);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Di Java, array memakai .length (properti), tetapi String memakai .length() (metode).',
                en: 'Arrays use .length, while String requires calling the .length() method.',
              },
              explanation: {
                id: 'Baris 2 seharusnya lang.length() karena length pada String adalah metode.',
                en: 'Line 2 must be lang.length() because length is a method on String.',
              },
            },
            {
              id: 'java_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode String Java dengan hasilnya.',
                en: 'Match each Java String method with its result.',
              },
              pairs: [
                { id: 'p1', left: 's.length()', right: { id: 'Jumlah karakter dalam String', en: 'Number of characters in String' } },
                { id: 'p2', left: 's.toUpperCase()', right: { id: 'Mengubah semua huruf jadi kapital', en: 'Converts text to uppercase' } },
                { id: 'p3', left: 's.trim()', right: { id: 'Menghapus spasi di awal dan akhir', en: 'Removes leading and trailing spaces' } },
                { id: 'p4', left: 's.equals(t)', right: { id: 'Membandingkan kesamaan isi teks', en: 'Compares text content equality' } },
              ],
              conceptHint: {
                id: 'String di Java bersifat immutable sehingga metode ini mengembalikan String baru.',
                en: 'Java Strings are immutable, so these methods return new Strings.',
              },
              explanation: {
                id: 'Metode bawaan String memudahkan pengolahan teks secara aman dan bersih.',
                en: 'Built-in String methods keep text processing clean and safe.',
              },
            },
            {
              id: 'java_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara mengonversi String "42" menjadi bilangan bulat int.',
                en: 'Complete the call converting String "42" into a primitive int.',
              },
              codeBefore: 'int n = Integer.',
              codeAfter: '("42");',
              options: ['parseInt', 'toInt', 'fromString', 'castInt'],
              correctAnswer: 'parseInt',
              conceptHint: {
                id: 'Metode statis pada kelas pembungkus Integer untuk parsing string.',
                en: 'The static parsing method on the Integer wrapper class.',
              },
              explanation: {
                id: 'Integer.parseInt("42") mengubah teks angka menjadi nilai int 42.',
                en: 'Integer.parseInt("42") parses numeric text into the primitive int 42.',
              },
            },
          ],
        },
        {
          id: 'java_u1_l3',
          title: { id: 'Ujian Unit 1: Dasar Java', en: 'Unit 1 Checkpoint: Java Basics' },
          subtitle: {
            id: 'Uji pemahaman tipe data, final, System.out.println, dan String Java.',
            en: 'Verify your mastery of Java types, final constants, println, and Strings.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi variabel boolean passed bernilai true.',
                en: 'Arrange a boolean variable declaration passed set to true.',
              },
              blocks: ['passed', 'true;', '=', 'boolean'],
              correctOrder: ['boolean', 'passed', '=', 'true;'],
              conceptHint: {
                id: 'Mulai dengan tipe boolean lalu nama, tanda =, dan nilai.',
                en: 'Start with boolean, then variable name, =, and literal.',
              },
              explanation: {
                id: 'boolean passed = true; mendeklarasikan variabel logika primitif di Java.',
                en: 'boolean passed = true; declares a primitive boolean variable in Java.',
              },
            },
            {
              id: 'java_u1_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan konversi casting eksplisit agar double 9.7 menjadi int 9.',
                en: 'Use an explicit cast to convert double 9.7 into int 9.',
              },
              codeBefore: 'int whole = ',
              codeAfter: ' 9.7;',
              options: ['(int)', 'int()', 'as int', '<int>'],
              correctAnswer: '(int)',
              conceptHint: {
                id: 'Type casting di Java menuliskan tipe tujuan di dalam tanda kurung ().',
                en: 'Java casts place the target type inside parentheses ().',
              },
              explanation: {
                id: '(int) 9.7 memangkas bagian desimal dan menghasilkan bilangan bulat 9.',
                en: '(int) 9.7 truncates the fractional part and produces 9.',
              },
            },
            {
              id: 'java_u1_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar aturan tipe karena memasukkan teks ke int.',
                en: 'Tap the line causing a type mismatch by assigning text to an int.',
              },
              codeLines: [
                'String course = "Java";',
                'double rating = 4.9;',
                'int score = "95";',
                'System.out.println(course);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Tanda kutip ganda menjadikan "95" sebuah String, bukan int.',
                en: 'Double quotes turn "95" into a String instead of an int.',
              },
              explanation: {
                id: 'Baris 3 menugaskan String "95" ke variabel bertipe int.',
                en: 'Line 3 assigns the String "95" to an int variable.',
              },
            },
            {
              id: 'java_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan elemen struktur Java dengan fungsinya.',
                en: 'Match each Java keyword or helper with its role.',
              },
              pairs: [
                { id: 'p1', left: 'public', right: { id: 'Dapat diakses dari kelas mana pun', en: 'Accessible from any class' } },
                { id: 'p2', left: 'final', right: { id: 'Nilai tetap tidak bisa diubah', en: 'Constant value cannot change' } },
                { id: 'p3', left: 'String[] args', right: { id: 'Argumen baris perintah di main()', en: 'Command-line arguments in main()' } },
                { id: 'p4', left: 'System.out.println', right: { id: 'Mencetak teks plus baris baru', en: 'Prints text plus a newline' } },
              ],
              conceptHint: {
                id: 'args adalah array String yang diterima fungsi main saat program dijalankan.',
                en: 'args is the String array passed into main at startup.',
              },
              explanation: {
                id: 'Memahami kata kunci dasar memudahkan membaca seluruh berkas sumber Java.',
                en: 'Understanding these core elements makes every Java source file readable.',
              },
            },
            {
              id: 'java_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe primitif Java untuk bilangan bulat 64-bit yang sangat besar.',
                en: 'Choose the 64-bit primitive integer type in Java for very large whole numbers.',
              },
              codeBefore: '',
              codeAfter: ' timestamp = 1700000000000L;',
              options: ['long', 'int', 'short', 'byte'],
              correctAnswer: 'long',
              conceptHint: {
                id: 'Akhiran huruf L pada literal angka menandakan tipe bulat 64-bit.',
                en: 'The trailing L suffix on the literal matches the 64-bit integer type.',
              },
              explanation: {
                id: 'long menampung bilangan bulat jauh lebih besar daripada int (hingga 2^63 - 1).',
                en: 'long holds far larger whole numbers than int, ideal for timestamps.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u2',
      title: { id: 'Percabangan & Perulangan', en: 'Control Flow & Loops' },
      description: {
        id: 'Atur keputusan dengan if/else, switch modern, for biasa, enhanced for-each, dan while.',
        en: 'Control execution with if/else, switch, indexed for, enhanced for-each, and while.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 2: Alur Kontrol',
          en: 'Java Unit 2 Cheat Sheet: Control Flow',
        },
        rules: [
          {
            title: { id: 'Percabangan if / else', en: 'if / else Branching' },
            description: {
              id: 'Kondisi if di Java wajib menghasilkan boolean murni (bukan angka 0 atau 1).',
              en: 'Java if conditions must strictly evaluate to a boolean (never integers).',
            },
            syntax: 'if (xp >= 100) {\n  System.out.println("Naik Level");\n}',
          },
          {
            title: { id: 'Enhanced for-each Loop', en: 'Enhanced for-each Loop' },
            description: {
              id: 'Gunakan for (T item : collection) untuk membaca setiap elemen array atau List.',
              en: 'Use for (T item : collection) to visit every element of an array or List.',
            },
            syntax: 'for (String tag : tags) {\n  System.out.println(tag);\n}',
          },
          {
            title: { id: 'switch Ekspresi Modern', en: 'Modern switch Arrows' },
            description: {
              id: 'Java modern mendukung tanda panah -> pada switch tanpa risiko fall-through.',
              en: 'Modern Java supports arrow switch cases (->) with zero fall-through.',
            },
            syntax: 'switch (day) {\n  case 1 -> System.out.println("Senin");\n  default -> System.out.println("Lainnya");\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 2', en: 'Unit 2 Complete Example' },
        exampleCode:
          'int[] nums = {2, 4, 6};\nint sum = 0;\nfor (int n : nums) {\n  sum += n;\n}\nSystem.out.println(sum);',
      },
      lessons: [
        {
          id: 'java_u2_l1',
          title: { id: 'Kondisi if & switch', en: 'if & switch Conditions' },
          subtitle: {
            id: 'Menulis cabang boolean ketat dan memilih kasus dengan switch.',
            en: 'Write strict boolean branches and select cases cleanly with switch.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'java_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kondisi if untuk memeriksa apakah String role bernilai "mentor".',
                en: 'Arrange the if condition checking whether String role equals "mentor".',
              },
              blocks: ['(role', 'if', '.equals("mentor"))'],
              correctOrder: ['if', '(role', '.equals("mentor"))'],
              conceptHint: {
                id: 'Panggil .equals("mentor") pada variabel role di dalam tanda kurung if.',
                en: 'Call .equals("mentor") on role inside the if parentheses.',
              },
              explanation: {
                id: 'if (role.equals("mentor")) membandingkan nilai teks secara akurat di Java.',
                en: 'if (role.equals("mentor")) accurately compares String values in Java.',
              },
            },
            {
              id: 'java_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Isi operator logika ATAU agar diskon berlaku jika member atau pelajar.',
                en: 'Fill the logical OR operator so discount applies for members or students.',
              },
              codeBefore: 'if (isMember ',
              codeAfter: ' isStudent) { applyDiscount(); }',
              options: ['||', '&&', 'or', '|='],
              correctAnswer: '||',
              conceptHint: {
                id: 'Dua garis vertikal mewakili ATAU logika di Java.',
                en: 'Two vertical bars represent short-circuit logical OR in Java.',
              },
              explanation: {
                id: '|| bernilai true jika minimal salah satu kondisi di kiri atau kanan true.',
                en: '|| evaluates to true whenever at least one condition is true.',
              },
            },
            {
              id: 'java_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang ditolak kompiler Java karena kondisi if bukan boolean.',
                en: 'Tap the line rejected by Java because the if condition is not a boolean.',
              },
              codeLines: [
                'int count = 3;',
                'if (count) {',
                '  System.out.println("Ada item");',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Tidak seperti C++, Java tidak mengonversi int menjadi boolean secara otomatis.',
                en: 'Unlike C++, Java never implicitly converts an int to a boolean.',
              },
              explanation: {
                id: 'Baris 2 harus ditulis if (count > 0) karena kondisi if di Java wajib bertipe boolean.',
                en: 'Line 2 must be if (count > 0) because Java requires a strict boolean condition.',
              },
            },
            {
              id: 'java_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan sintaks alur kontrol Java dengan fungsinya.',
                en: 'Match each Java control-flow syntax with its role.',
              },
              pairs: [
                { id: 'p1', left: 'else if', right: { id: 'Cabang syarat alternatif berikutnya', en: 'Checks an additional condition branch' } },
                { id: 'p2', left: 'case 1 ->', right: { id: 'Switch panah tanpa fall-through', en: 'Arrow switch case with no fall-through' } },
                { id: 'p3', left: 'default ->', right: { id: 'Cabang saat tidak ada case cocok', en: 'Fallback when no case matches' } },
                { id: 'p4', left: 'a != b', right: { id: 'True bila dua primitif berbeda', en: 'True when two primitives differ' } },
              ],
              conceptHint: {
                id: 'Sintaks panah -> pada switch Java modern otomatis mencegah eksekusi case di bawahnya.',
                en: 'Modern Java switch arrows -> automatically prevent fall-through.',
              },
              explanation: {
                id: 'Menggunakan if/else if yang tegas dan switch modern membuat logika sangat terbaca.',
                en: 'Using crisp if/else if and arrow switch keeps Java branching readable.',
              },
            },
            {
              id: 'java_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cabang panah switch modern untuk nilai level 1.',
                en: 'Complete the modern arrow switch branch for level 1.',
              },
              codeBefore: 'case 1 ',
              codeAfter: ' System.out.println("Pemula");',
              options: ['->', '=>', '::', '=='],
              correctAnswer: '->',
              conceptHint: {
                id: 'Java menggunakan tanda hubung dan panah kanan (->), bukan =>.',
                en: 'Java uses a hyphen arrow (->), not =>.',
              },
              explanation: {
                id: 'case 1 -> menjalankan pernyataan secara langsung tanpa membutuhkan break.',
                en: 'case 1 -> executes its target cleanly without needing a break statement.',
              },
            },
          ],
        },
        {
          id: 'java_u2_l2',
          title: { id: 'Perulangan for, for-each & while', en: 'for, for-each & while Loops' },
          subtitle: {
            id: 'Mengiterasi array dan mengontrol iterasi memakai break serta continue.',
            en: 'Iterate arrays and control execution with break and continue.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'java_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun loop enhanced for-each untuk membaca setiap String nama di array names.',
                en: 'Arrange an enhanced for-each loop reading each String name in names.',
              },
              blocks: ['names)', 'for', ':', '(String name'],
              correctOrder: ['for', '(String name', ':', 'names)'],
              conceptHint: {
                id: 'Loop for-each Java memakai titik dua (:) di antara deklarasi elemen dan koleksi.',
                en: 'Java for-each places a colon (:) between the element variable and collection.',
              },
              explanation: {
                id: 'for (String name : names) mengunjungi setiap item pada array secara aman tanpa risiko salah indeks.',
                en: 'for (String name : names) visits every array item safely with no index errors.',
              },
            },
            {
              id: 'java_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi batas loop agar mengakses seluruh indeks valid array scores.',
                en: 'Complete the loop bound to access every valid index of array scores.',
              },
              codeBefore: 'for (int i = 0; i < scores.',
              codeAfter: '; i++) { sum += scores[i]; }',
              options: ['length', 'length()', 'size()', 'count'],
              correctAnswer: 'length',
              conceptHint: {
                id: 'Array Java memiliki field final .length tanpa tanda kurung.',
                en: 'Java arrays expose a .length field with no parentheses.',
              },
              explanation: {
                id: 'Array di Java memakai scores.length (properti), berbeda dari String.length() dan List.size().',
                en: 'Java arrays use .length (a field), whereas Strings use .length() and Lists use .size().',
              },
            },
            {
              id: 'java_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan ArrayIndexOutOfBoundsException.',
                en: 'Tap the line that throws ArrayIndexOutOfBoundsException.',
              },
              codeLines: [
                'int[] arr = {10, 20, 30};',
                'for (int i = 0; i <= arr.length; i++) {',
                '  System.out.println(arr[i]);',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Indeks valid untuk panjang 3 hanyalah 0, 1, dan 2 (harus ketat < arr.length).',
                en: 'Valid indices for length 3 are 0, 1, and 2, so use strict < arr.length.',
              },
              explanation: {
                id: 'Baris 2 memakai i <= arr.length sehingga i mencapai 3 dan melebihi batas array.',
                en: 'Line 2 uses i <= arr.length, reaching index 3 which is out of bounds.',
              },
            },
            {
              id: 'java_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti/metode ukuran di Java dengan tipenya.',
                en: 'Match each Java size lookup with its matching type.',
              },
              pairs: [
                { id: 'p1', left: 'arr.length', right: { id: 'Array bawaan (int[])', en: 'Built-in array (int[])' } },
                { id: 'p2', left: 'str.length()', right: { id: 'Objek String', en: 'String object' } },
                { id: 'p3', left: 'list.size()', right: { id: 'Koleksi ArrayList', en: 'ArrayList collection' } },
                { id: 'p4', left: 'list.isEmpty()', right: { id: 'Cek apakah list kosong', en: 'Checks whether list is empty' } },
              ],
              conceptHint: {
                id: 'Hafalkan perbedaan .length, .length(), dan .size() di Java.',
                en: 'Remember the trio: array .length, String .length(), and List .size().',
              },
              explanation: {
                id: 'Membedakan ketiga cara membaca ukuran ini mencegah error kompilasi paling umum di Java.',
                en: 'Keeping .length, .length(), and .size() straight avoids the most common Java typo.',
              },
            },
            {
              id: 'java_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan kata kunci untuk segera menghentikan perulangan begitu target ditemukan.',
                en: 'Use the keyword to exit the loop immediately once the target is found.',
              },
              codeBefore: 'if (item == target) { found = true; ',
              codeAfter: '; }',
              options: ['break', 'continue', 'stop', 'exit'],
              correctAnswer: 'break',
              conceptHint: {
                id: 'Kata kunci ini langsung memutus eksekusi loop.',
                en: 'This keyword terminates the loop immediately.',
              },
              explanation: {
                id: 'break menghentikan sisa iterasi sehingga pencarian selesai lebih cepat.',
                en: 'break exits the loop early once the search succeeds.',
              },
            },
          ],
        },
        {
          id: 'java_u2_l3',
          title: { id: 'Ujian Unit 2: Alur Kontrol Java', en: 'Unit 2 Checkpoint: Java Control Flow' },
          subtitle: {
            id: 'Selesaikan ujian percabangan if, switch panah, array, dan loop Java.',
            en: 'Complete the checkpoint on Java branching, arrow switch, arrays, and loops.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun loop for standar dari i = 1 sampai i <= 3.',
                en: 'Arrange a standard for loop running from i = 1 through i <= 3.',
              },
              blocks: ['i <= 3;', 'for', '(int i = 1;', 'i++)'],
              correctOrder: ['for', '(int i = 1;', 'i <= 3;', 'i++)'],
              conceptHint: {
                id: 'Mulai dengan for lalu (inisialisasi; kondisi; increment).',
                en: 'Start with for, then (init; condition; increment).',
              },
              explanation: {
                id: 'for (int i = 1; i <= 3; i++) menjalankan blok tepat untuk 1, 2, dan 3.',
                en: 'for (int i = 1; i <= 3; i++) runs for 1, 2, and 3.',
              },
            },
            {
              id: 'java_u2_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator negasi agar blok berjalan saat list TIDAK kosong.',
                en: 'Complete the negation operator so the block runs when list is NOT empty.',
              },
              codeBefore: 'if (',
              codeAfter: 'list.isEmpty()) { process(list); }',
              options: ['!', '~', 'not ', '!='],
              correctAnswer: '!',
              conceptHint: {
                id: 'Operator satu karakter untuk membalik boolean true menjadi false.',
                en: 'A single-character operator inverting a boolean value.',
              },
              explanation: {
                id: '!list.isEmpty() bernilai true jika daftar memiliki minimal satu elemen.',
                en: '!list.isEmpty() evaluates to true whenever the list contains at least one element.',
              },
            },
            {
              id: 'java_u2_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru memakai == saat membandingkan dua objek String baru.',
                en: 'Tap the line wrongly using == to compare two distinct String objects.',
              },
              codeLines: [
                'String a = new String("ok");',
                'String b = new String("ok");',
                'if (a == b) {',
                '  System.out.println("Sama");',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'new String() membuat dua objek terpisah di memori sehingga == bernilai false.',
                en: 'new String() creates two separate instances, making == evaluate to false.',
              },
              explanation: {
                id: 'Baris 3 seharusnya memakai a.equals(b) agar membandingkan isi teks, bukan referensi.',
                en: 'Line 3 should use a.equals(b) to compare text content instead of object references.',
              },
            },
            {
              id: 'java_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kata kunci kontrol Java dengan fungsinya.',
                en: 'Match each Java flow keyword with its effect.',
              },
              pairs: [
                { id: 'p1', left: 'break', right: { id: 'Menghentikan loop sekarang juga', en: 'Exits the current loop immediately' } },
                { id: 'p2', left: 'continue', right: { id: 'Melompat ke iterasi selanjutnya', en: 'Jumps to the next iteration' } },
                { id: 'p3', left: 'return', right: { id: 'Keluar dari metode saat ini', en: 'Exits the enclosing method' } },
                { id: 'p4', left: 'while', right: { id: 'Ulangi selama kondisi boolean benar', en: 'Repeats while boolean condition holds' } },
              ],
              conceptHint: {
                id: 'return keluar dari seluruh metode, sedangkan break hanya keluar dari loop.',
                en: 'return exits the whole method, while break only exits the loop.',
              },
              explanation: {
                id: 'Pemilihan break, continue, dan return yang tepat menjaga struktur metode tetap bersih.',
                en: 'Choosing break, continue, or return accurately keeps method flow crisp.',
              },
            },
            {
              id: 'java_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi array bilangan bulat berisi tiga nilai.',
                en: 'Complete the integer array declaration holding three values.',
              },
              codeBefore: 'int',
              codeAfter: ' scores = {80, 90, 95};',
              options: ['[]', '<>', '()', '{}'],
              correctAnswer: '[]',
              conceptHint: {
                id: 'Array di Java ditandai dengan sepasang kurung siku setelah tipe elemen.',
                en: 'Java array types place square brackets after the element type.',
              },
              explanation: {
                id: 'int[] scores = {80, 90, 95}; adalah sintaks baku untuk mendeklarasikan array int.',
                en: 'int[] scores = {80, 90, 95}; is the idiomatic Java integer array declaration.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u3',
      title: { id: 'Metode, Kelas OOP & ArrayList', en: 'Methods, OOP Classes & ArrayList' },
      description: {
        id: 'Bangun kelas dengan konstruktor, enkapsulasi private, metode, serta koleksi ArrayList.',
        en: 'Build classes with constructors, private encapsulation, methods, and ArrayList collections.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 3: OOP & ArrayList',
          en: 'Java Unit 3 Cheat Sheet: OOP & ArrayList',
        },
        rules: [
          {
            title: { id: 'Kelas & Konstruktor', en: 'Classes & Constructors' },
            description: {
              id: 'Konstruktor memiliki nama persis sama dengan nama kelas dan tidak memiliki tipe kembalian.',
              en: 'Constructors match the class name exactly and declare no return type.',
            },
            syntax: 'class Learner {\n  private String name;\n  Learner(String name) { this.name = name; }\n}',
          },
          {
            title: { id: 'ArrayList Dinamis', en: 'Dynamic ArrayList' },
            description: {
              id: 'Gunakan ArrayList<T> dengan tipe kelas pembungkus seperti Integer atau String.',
              en: 'Use ArrayList<T> with object types such as Integer or String.',
            },
            syntax: 'ArrayList<String> list = new ArrayList<>();\nlist.add("Java");\nlist.get(0);',
          },
          {
            title: { id: 'Pewarisan extends & @Override', en: 'extends & @Override' },
            description: {
              id: 'Subkelas mewarisi kelas induk dengan extends dan menandai metode timpaan dengan @Override.',
              en: 'Subclasses inherit with extends and mark overridden methods with @Override.',
            },
            syntax: 'class Dog extends Animal {\n  @Override void speak() {}\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 3', en: 'Unit 3 Complete Example' },
        exampleCode:
          'ArrayList<Integer> xpList = new ArrayList<>();\nxpList.add(25);\nxpList.add(50);\nSystem.out.println(xpList.size());',
      },
      lessons: [
        {
          id: 'java_u3_l1',
          title: { id: 'Metode, Kelas & Konstruktor', en: 'Methods, Classes & Constructors' },
          subtitle: {
            id: 'Membuat kelas dengan field private, kata kunci this, dan metode getter.',
            en: 'Create classes with private fields, the this keyword, and getter methods.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'java_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun metode publik getXp yang mengembalikan field xp bertipe int.',
                en: 'Arrange a public getter getXp returning the int field xp.',
              },
              blocks: ['int', 'public', '{ return xp; }', 'getXp()'],
              correctOrder: ['public', 'int', 'getXp()', '{ return xp; }'],
              conceptHint: {
                id: 'Urutan tanda tangan metode Java: modifier akses, tipe kembalian, nama().',
                en: 'Java method signature order: access modifier, return type, name().',
              },
              explanation: {
                id: 'public int getXp() { return xp; } memberi akses baca aman terhadap field private xp.',
                en: 'public int getXp() { return xp; } safely exposes a private field.',
              },
            },
            {
              id: 'java_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan kata kunci untuk merujuk pada field objek saat ini di dalam konstruktor.',
                en: 'Use the keyword referencing the current object field inside a constructor.',
              },
              codeBefore: 'Course(String title) { ',
              codeAfter: '.title = title; }',
              options: ['this', 'self', 'super', 'me'],
              correctAnswer: 'this',
              conceptHint: {
                id: 'Java memakai kata kunci empat huruf untuk merujuk instance aktif.',
                en: 'Java uses a four-letter keyword to reference the active instance.',
              },
              explanation: {
                id: 'this.title membedakan field milik objek dari parameter konstruktor bernama sama.',
                en: 'this.title distinguishes the instance field from the identically named parameter.',
              },
            },
            {
              id: 'java_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar enkapsulasi karena mengakses field private dari luar kelas.',
                en: 'Tap the line violating encapsulation by accessing a private field from outside.',
              },
              codeLines: [
                'class Bank { private int balance = 100; public int getBalance() { return balance; } }',
                'Bank b = new Bank();',
                'int ok = b.getBalance();',
                'int err = b.balance;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Field private hanya boleh diakses oleh metode di dalam kelas Bank sendiri.',
                en: 'A private field is only visible inside the declaring Bank class.',
              },
              explanation: {
                id: 'Baris 4 membaca b.balance langsung padahal balance bertipe private.',
                en: 'Line 4 directly reads b.balance even though balance is private.',
              },
            },
            {
              id: 'java_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep OOP Java dengan kegunaannya.',
                en: 'Match each Java OOP concept with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'private', right: { id: 'Menyembunyikan field di dalam kelas', en: 'Hides a field inside its class' } },
                { id: 'p2', left: 'new User()', right: { id: 'Membuat instance objek baru', en: 'Instantiates a new object' } },
                { id: 'p3', left: 'extends', right: { id: 'Mewarisi kelas induk', en: 'Inherits from a superclass' } },
                { id: 'p4', left: '@Override', right: { id: 'Menandai metode yang menimpa induk', en: 'Marks an overridden superclass method' } },
              ],
              conceptHint: {
                id: 'Operator new memanggil konstruktor untuk mengalokasikan objek baru.',
                en: 'The new operator invokes the constructor to create an instance.',
              },
              explanation: {
                id: 'Enkapsulasi, konstruktor, dan pewarisan membentuk tulang punggung OOP di Java.',
                en: 'Encapsulation, constructors, and inheritance form the backbone of Java OOP.',
              },
            },
            {
              id: 'java_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Buat objek baru dari kelas Lesson memakai operator instansiasi Java.',
                en: 'Instantiate a Lesson object with the Java creation operator.',
              },
              codeBefore: 'Lesson l = ',
              codeAfter: ' Lesson("OOP");',
              options: ['new', 'create', 'make', 'alloc'],
              correctAnswer: 'new',
              conceptHint: {
                id: 'Kata kunci tiga huruf sebelum pemanggilan konstruktor.',
                en: 'The three-letter keyword placed before a constructor call.',
              },
              explanation: {
                id: 'new Lesson("OOP") mengalokasikan objek Lesson dan menjalankan konstruktornya.',
                en: 'new Lesson("OOP") allocates a Lesson object and runs its constructor.',
              },
            },
          ],
        },
        {
          id: 'java_u3_l2',
          title: { id: 'Koleksi ArrayList & HashMap', en: 'ArrayList & HashMap' },
          subtitle: {
            id: 'Mengelola daftar dinamis ArrayList dan pasangan kunci-nilai HashMap.',
            en: 'Manage dynamic lists with ArrayList and key-value pairs with HashMap.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'java_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi ArrayList kosong bertipe String bernama tags.',
                en: 'Arrange an empty String ArrayList declaration named tags.',
              },
              blocks: ['=', 'tags', 'new ArrayList<>();', 'ArrayList<String>'],
              correctOrder: ['ArrayList<String>', 'tags', '=', 'new ArrayList<>();'],
              conceptHint: {
                id: 'Diamond operator <> di sisi kanan otomatis menyimpulkan tipe String.',
                en: 'The diamond operator <> on the right infers String automatically.',
              },
              explanation: {
                id: 'ArrayList<String> tags = new ArrayList<>(); membuat daftar String dinamis.',
                en: 'ArrayList<String> tags = new ArrayList<>(); creates a resizable String list.',
              },
            },
            {
              id: 'java_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe generik yang sah untuk ArrayList penyimpan angka bulat di Java.',
                en: 'Select the valid generic type argument for an integer ArrayList in Java.',
              },
              codeBefore: 'ArrayList<',
              codeAfter: '> scores = new ArrayList<>();',
              options: ['Integer', 'int', 'NumberInt', 'Int32'],
              correctAnswer: 'Integer',
              conceptHint: {
                id: 'Generics Java tidak menerima tipe primitif; gunakan kelas pembungkus (wrapper).',
                en: 'Java generics require wrapper classes rather than primitive types.',
              },
              explanation: {
                id: 'ArrayList<Integer> menggunakan wrapper class Integer karena generics Java hanya menerima objek.',
                en: 'ArrayList<Integer> uses the Integer wrapper since Java generics do not accept primitives.',
              },
            },
            {
              id: 'java_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru mengakses elemen ArrayList memakai indeks siku [].',
                en: 'Tap the line wrongly indexing an ArrayList with square brackets [].',
              },
              codeLines: [
                'ArrayList<String> items = new ArrayList<>();',
                'items.add("Python");',
                'String first = items[0];',
                'System.out.println(first);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'ArrayList diakses menggunakan metode .get(0), bukan tanda kurung siku.',
                en: 'ArrayList elements are read via .get(0), not square brackets.',
              },
              explanation: {
                id: 'Baris 3 seharusnya items.get(0) karena operator [] hanya berlaku untuk array bawaan.',
                en: 'Line 3 must be items.get(0) because [] only works on built-in arrays.',
              },
            },
            {
              id: 'java_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode ArrayList & HashMap dengan tugasnya.',
                en: 'Match each ArrayList or HashMap method with its job.',
              },
              pairs: [
                { id: 'p1', left: 'list.add(x)', right: { id: 'Menambah elemen ke ArrayList', en: 'Appends an element to ArrayList' } },
                { id: 'p2', left: 'list.get(0)', right: { id: 'Membaca elemen indeks 0', en: 'Reads element at index 0' } },
                { id: 'p3', left: 'map.put(k, v)', right: { id: 'Menyimpan pasangan kunci-nilai', en: 'Stores a key-value entry' } },
                { id: 'p4', left: 'map.containsKey(k)', right: { id: 'Cek apakah kunci ada di peta', en: 'Checks whether a key exists' } },
              ],
              conceptHint: {
                id: 'HashMap menggunakan put() untuk menambah dan get() untuk membaca nilai.',
                en: 'HashMap uses put() to store entries and get() to retrieve them.',
              },
              explanation: {
                id: 'ArrayList dan HashMap adalah dua struktur data paling sering digunakan di Java.',
                en: 'ArrayList and HashMap are the two workhorse collections in Java.',
              },
            },
            {
              id: 'java_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode HashMap untuk menyimpan pasangan "java" -> 100.',
                en: 'Complete the HashMap method storing the pair "java" -> 100.',
              },
              codeBefore: 'xpMap.',
              codeAfter: '("java", 100);',
              options: ['put', 'add', 'set', 'push'],
              correctAnswer: 'put',
              conceptHint: {
                id: 'Metode tiga huruf standar Map di Java untuk memasukkan pasangan kunci dan nilai.',
                en: 'The standard three-letter Map method in Java for inserting key-value pairs.',
              },
              explanation: {
                id: 'xpMap.put("java", 100) menambah entri baru atau memperbarui nilai bila kunci sudah ada.',
                en: 'xpMap.put("java", 100) inserts a new entry or updates the existing key.',
              },
            },
          ],
        },
        {
          id: 'java_u3_l3',
          title: { id: 'Ujian Unit 3: OOP & Koleksi', en: 'Unit 3 Checkpoint: OOP & Collections' },
          subtitle: {
            id: 'Selesaikan ujian akhir Java meliputi kelas, interface, ArrayList, dan HashMap.',
            en: 'Complete the final Java checkpoint on classes, interfaces, ArrayList, and HashMap.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi kelas Card yang mengimplementasikan interface Printable.',
                en: 'Arrange a class Card declaration implementing the Printable interface.',
              },
              blocks: ['Printable', 'class', 'implements', 'Card', '{}'],
              correctOrder: ['class', 'Card', 'implements', 'Printable', '{}'],
              conceptHint: {
                id: 'Kelas memakai kata kunci implements (bukan extends) untuk menerapkan interface.',
                en: 'Classes use implements rather than extends to adopt an interface.',
              },
              explanation: {
                id: 'class Card implements Printable mewajibkan Card menyediakan seluruh metode Printable.',
                en: 'class Card implements Printable commits Card to implement Printable methods.',
              },
            },
            {
              id: 'java_u3_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode untuk mengganti nilai pada indeks 1 di ArrayList.',
                en: 'Complete the ArrayList method replacing the element at index 1.',
              },
              codeBefore: 'names.',
              codeAfter: '(1, "Siti");',
              options: ['set', 'put', 'replaceAt', 'update'],
              correctAnswer: 'set',
              conceptHint: {
                id: 'Pasangan dari get(index) adalah metode tiga huruf set(index, value).',
                en: 'The counterpart to get(index) is the three-letter method set(index, value).',
              },
              explanation: {
                id: 'names.set(1, "Siti") mengganti elemen di indeks 1 secara langsung.',
                en: 'names.set(1, "Siti") replaces the element at index 1 in place.',
              },
            },
            {
              id: 'java_u3_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris konstruktor yang keliru menambahkan tipe kembalian void.',
                en: 'Tap the constructor line mistakenly given a void return type.',
              },
              codeLines: [
                'class Badge {',
                '  String label;',
                '  public void Badge(String label) {',
                '    this.label = label;',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Konstruktor tidak pernah menuliskan void atau tipe kembalian apa pun.',
                en: 'Constructors must never declare void or any return type.',
              },
              explanation: {
                id: 'Menambahkan void mengubah Badge(...) menjadi metode biasa, bukan konstruktor.',
                en: 'Adding void turns Badge(...) into a regular method instead of a constructor.',
              },
            },
            {
              id: 'java_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kata kunci OOP Java dengan definisinya.',
                en: 'Match each Java OOP keyword with its definition.',
              },
              pairs: [
                { id: 'p1', left: 'implements', right: { id: 'Kelas menerapkan kontrak interface', en: 'Class adopts an interface contract' } },
                { id: 'p2', left: 'super()', right: { id: 'Memanggil konstruktor kelas induk', en: 'Calls the superclass constructor' } },
                { id: 'p3', left: 'static', right: { id: 'Milik kelas, bukan per objek', en: 'Belongs to the class, not an instance' } },
                { id: 'p4', left: 'interface', right: { id: 'Kontrak metode tanpa state objek', en: 'Method contract without instance state' } },
              ],
              conceptHint: {
                id: 'super() dipakai di baris pertama konstruktor subkelas untuk memanggil induk.',
                en: 'super() runs at the start of a subclass constructor to initialize the parent.',
              },
              explanation: {
                id: 'Menguasai implements, super, static, dan interface melengkapi dasar Java OOP.',
                en: 'Mastering implements, super, static, and interface completes Java OOP foundations.',
              },
            },
            {
              id: 'java_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih metode HashMap untuk membaca nilai dengan fallback 0 jika kunci tidak ada.',
                en: 'Choose the HashMap method returning fallback 0 when a key is absent.',
              },
              codeBefore: 'int xp = xpMap.',
              codeAfter: '("sql", 0);',
              options: ['getOrDefault', 'getSafe', 'findOr', 'fetchDefault'],
              correctAnswer: 'getOrDefault',
              conceptHint: {
                id: 'Nama metodenya secara harfiah berarti "ambil atau pakai bawaan".',
                en: 'The method name literally means get or use default.',
              },
              explanation: {
                id: 'getOrDefault("sql", 0) menghindari NullPointerException saat kunci belum tersimpan.',
                en: 'getOrDefault("sql", 0) avoids null checks when a key is missing.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u4',
      title: { id: 'Exception, Try-Catch & Keamanan Resource', en: 'Exceptions, Try-Catch & Resource Safety' },
      description: {
        id: 'Tangkap exception spesifik, bedakan checked dan unchecked exception, serta tutup berkas aman dengan try-with-resources.',
        en: 'Catch specific exceptions, distinguish checked vs unchecked exceptions, and close resources safely with try-with-resources.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 4: Exception & Resource',
          en: 'Java Unit 4 Cheat Sheet: Exceptions & Resources',
        },
        rules: [
          {
            title: { id: 'Blok try / catch / finally', en: 'try / catch / finally Blocks' },
            description: {
              id: 'Tangkap tipe exception spesifik terlebih dahulu; finally selalu berjalan untuk pembersihan.',
              en: 'Catch specific exception types first; finally always executes for cleanup.',
            },
            syntax: 'try {\n  int n = Integer.parseInt(raw);\n} catch (NumberFormatException e) {\n  n = 0;\n}',
          },
          {
            title: { id: 'Melempar Exception (throw vs throws)', en: 'throw vs throws' },
            description: {
              id: 'throw dipakai di dalam metode untuk melempar objek exception; throws dipakai di tanda tangan metode.',
              en: 'throw throws an exception instance inside a method; throws declares checked exceptions on the signature.',
            },
            syntax: 'void validate(int xp) {\n  if (xp < 0) throw new IllegalArgumentException("Negatif");\n}',
          },
          {
            title: { id: 'Try-With-Resources', en: 'Try-With-Resources' },
            description: {
              id: 'Resource AutoCloseable di dalam try (...) otomatis ditutup saat blok selesai.',
              en: 'AutoCloseable resources declared inside try (...) close automatically on block exit.',
            },
            syntax: 'try (Scanner sc = new Scanner(file)) {\n  System.out.println(sc.nextLine());\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Safe Integer Parser', en: 'Safe Integer Parser Example' },
        exampleCode: 'int safeParse(String s) {\n  try { return Integer.parseInt(s); }\n  catch (NumberFormatException e) { return 0; }\n}',
      },
      lessons: [
        {
          id: 'java_u4_l1',
          title: { id: 'Try, Catch & Finally', en: 'Try, Catch & Finally' },
          subtitle: {
            id: 'Menangkap kesalahan runtime spesifik tanpa mematikan aplikasi.',
            en: 'Catch specific runtime exceptions cleanly without crashing the app.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'java_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun klausa catch untuk menangkap kesalahan parsing angka NumberFormatException.',
                en: 'Arrange a catch clause handling NumberFormatException.',
              },
              blocks: ['(NumberFormatException e)', 'catch', '{ return 0; }'],
              correctOrder: ['catch', '(NumberFormatException e)', '{ return 0; }'],
              conceptHint: {
                id: 'Kata kunci catch diikuti parameter exception bertipe dalam tanda kurung lalu blok {}.',
                en: 'catch is followed by the typed exception parameter in parentheses and a {} block.',
              },
              explanation: {
                id: 'catch (NumberFormatException e) menangani teks angka tidak valid secara presisi.',
                en: 'catch (NumberFormatException e) cleanly handles invalid numeric strings.',
              },
              mistake_diagnosis: {
                id: 'Urutan sintaks Java adalah catch diikuti (NumberFormatException e) lalu blok { return 0; }.',
                en: 'Java requires catch, then (NumberFormatException e), then the { return 0; } handler block.',
              },
            },
            {
              id: 'java_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci blok yang selalu berjalan di akhir try/catch.',
                en: 'Complete the block keyword that always executes after try/catch.',
              },
              codeBefore: 'try {\n  open();\n} catch (Exception e) {\n  log(e);\n} ',
              codeAfter: ' {\n  cleanup();\n}',
              options: ['finally', 'always', 'end', 'done'],
              correctAnswer: 'finally',
              conceptHint: {
                id: 'Blok tujuh huruf standar Java untuk pembersihan pasti.',
                en: 'The standard seven-letter Java keyword for guaranteed cleanup.',
              },
              explanation: {
                id: 'finally selalu dieksekusi bahkan jika blok try mengembalikan nilai atau melempar error.',
                en: 'finally always runs even when try returns early or throws an exception.',
              },
              mistake_diagnosis: {
                id: 'Java menggunakan kata kunci finally (bukan always atau end) untuk blok pembersihan wajib.',
                en: 'Java uses finally (not always or end) for guaranteed cleanup blocks.',
              },
            },
            {
              id: 'java_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menempatkan catch(Exception e) terlalu umum sebelum catch spesifik sehingga kode bawahnya unreachable.',
                en: 'Tap the broad catch(Exception e) line placed before a more specific subclass catch.',
              },
              codeLines: [
                'try {',
                '  int x = Integer.parseInt("abc");',
                '} catch (Exception e) {',
                '  System.out.println("Umum");',
                '} catch (NumberFormatException e) {',
                '  System.out.println("Format");',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Exception adalah kelas induk dari NumberFormatException, jadi catch spesifik harus lebih dulu.',
                en: 'Exception is a superclass of NumberFormatException, so the specific catch must come first.',
              },
              explanation: {
                id: 'Baris 3 sudah menangkap semua Exception sehingga NumberFormatException di baris 5 tidak pernah terjangkau dan gagal dikompilasi.',
                en: 'Line 3 already catches every Exception, making line 5 unreachable and a compile error.',
              },
              mistake_diagnosis: {
                id: 'Selalu urutkan blok catch dari tipe exception paling spesifik (anak) ke paling umum (induk).',
                en: 'Always order catch blocks from most specific subclass to most general superclass.',
              },
            },
            {
              id: 'java_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tipe exception Java dengan penyebabnya.',
                en: 'Match each Java exception type with its cause.',
              },
              pairs: [
                { id: 'm1', left: 'NullPointerException', right: { id: 'Memanggil metode pada referensi null', en: 'Calling a method on a null reference' } },
                { id: 'm2', left: 'NumberFormatException', right: { id: 'Gagal parse string jadi angka', en: 'Failed to parse string into number' } },
                { id: 'm3', left: 'ArithmeticException', right: { id: 'Pembagian bilangan bulat dengan 0', en: 'Integer division by zero' } },
                { id: 'm4', left: 'IndexOutOfBoundsException', right: { id: 'Indeks melewati batas ArrayList', en: 'Index outside ArrayList bounds' } },
              ],
              conceptHint: {
                id: 'NullPointerException adalah error paling sering saat lupa memeriksa null sebelum memanggil metode.',
                en: 'NullPointerException happens whenever a method is called on a null reference.',
              },
              explanation: {
                id: 'Memahami hierarki exception membantu kamu menulis penanganan kesalahan yang presisi.',
                en: 'Understanding Java exception types makes error handling and debugging crisp.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan setiap exception dengan pemicunya: NPE untuk null, NumberFormat untuk parse teks, Arithmetic untuk bagi nol.',
                en: 'Match each exception to its trigger: NPE on null, NumberFormat on parsing, Arithmetic on divide-by-zero.',
              },
            },
            {
              id: 'java_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tangkap dua tipe exception sekaligus dalam satu blok multi-catch Java.',
                en: 'Catch two exception types in a single Java multi-catch block.',
              },
              codeBefore: '} catch (IOException ',
              codeAfter: ' NumberFormatException e) {',
              options: ['|', '||', ',', '&'],
              correctAnswer: '|',
              conceptHint: {
                id: 'Multi-catch Java memisahkan nama kelas exception memakai satu garis vertikal.',
                en: 'Java multi-catch separates exception classes with a single vertical bar.',
              },
              explanation: {
                id: 'catch (IOException | NumberFormatException e) menghindari duplikasi kode penanganan error.',
                en: 'catch (IOException | NumberFormatException e) avoids duplicating identical error handlers.',
              },
              mistake_diagnosis: {
                id: 'Multi-catch Java memakai satu simbol pipe (|), bukan || atau koma.',
                en: 'Java multi-catch requires a single pipe (|), not || or a comma.',
              },
            },
          ],
        },
        {
          id: 'java_u4_l2',
          title: { id: 'Throw, Throws & Try-With-Resources', en: 'Throw, Throws & Try-With-Resources' },
          subtitle: {
            id: 'Memvalidasi argumen dengan throw dan menutup resource otomatis.',
            en: 'Validate arguments with throw and auto-close files with try-with-resources.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'java_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah untuk melempar IllegalArgumentException saat skor negatif.',
                en: 'Arrange the statement throwing IllegalArgumentException for a negative score.',
              },
              blocks: ['new', 'IllegalArgumentException("Negatif");', 'throw'],
              correctOrder: ['throw', 'new', 'IllegalArgumentException("Negatif");'],
              conceptHint: {
                id: 'Kata kunci throw (tanpa s) diikuti pembuatan objek exception dengan new.',
                en: 'throw (singular) is followed by instantiating the exception with new.',
              },
              explanation: {
                id: 'throw new IllegalArgumentException(...) langsung menghentikan metode dengan pesan validasi jelas.',
                en: 'throw new IllegalArgumentException(...) halts the method with a clear validation message.',
              },
              mistake_diagnosis: {
                id: 'Untuk melempar objek exception di dalam metode, gunakan throw new NamaException(...);.',
                en: 'Inside a method body, always throw an instance with throw new ExceptionType(...);.',
              },
            },
            {
              id: 'java_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Deklarasikan pada tanda tangan metode bahwa metode ini dapat meneruskan IOException.',
                en: 'Declare in the method signature that it may propagate IOException.',
              },
              codeBefore: 'String readNotes() ',
              codeAfter: ' IOException {\n  return Files.readString(path);\n}',
              options: ['throws', 'throw', 'raises', 'catches'],
              correctAnswer: 'throws',
              conceptHint: {
                id: 'Bentuk jamak berakhiran s yang diletakkan di header metode sebelum kurung kurawal {.',
                en: 'The plural s-ending keyword placed on the method signature before {.',
              },
              explanation: {
                id: 'throws IOException memberi tahu pemanggil agar menangani atau meneruskan checked exception tersebut.',
                en: 'throws IOException informs callers that they must catch or declare the checked exception.',
              },
              mistake_diagnosis: {
                id: 'Bedakan throw (melempar di dalam badan metode) dari throws (mendeklarasikan di tanda tangan metode).',
                en: 'Distinguish throw (executes inside body) from throws (declares on method signature).',
              },
            },
            {
              id: 'java_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru menuliskan throws alih-alih throw saat melempar exception.',
                en: 'Tap the line mistakenly writing throws instead of throw inside the method body.',
              },
              codeLines: [
                'void setAge(int age) {',
                '  if (age < 0) {',
                '    throws new IllegalArgumentException("Invalid");',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Di dalam badan metode, kata kunci pelempar exception tidak memakai huruf s.',
                en: 'Inside a method body, the exception-throwing keyword has no trailing s.',
              },
              explanation: {
                id: 'Baris 3 seharusnya throw new IllegalArgumentException("Invalid");.',
                en: 'Line 3 must be throw new IllegalArgumentException("Invalid");.',
              },
              mistake_diagnosis: {
                id: 'throws hanya boleh dipakai di header metode; di dalam badan metode selalu gunakan throw.',
                en: 'throws belongs only on the method signature; inside the body always write throw.',
              },
            },
            {
              id: 'java_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep exception & resource Java dengan perannya.',
                en: 'Match each Java exception or resource tool with its role.',
              },
              pairs: [
                { id: 'm1', left: 'Checked Exception', right: { id: 'Wajib di-catch atau ditulis di throws', en: 'Must be caught or declared with throws' } },
                { id: 'm2', left: 'RuntimeException', right: { id: 'Unchecked exception seperti NPE', en: 'Unchecked exception such as NPE' } },
                { id: 'm3', left: 'try (Scanner s = ...)', right: { id: 'Menutup resource otomatis saat keluar', en: 'Auto-closes resource on block exit' } },
                { id: 'm4', left: 'AutoCloseable', right: { id: 'Interface syarat try-with-resources', en: 'Interface enabling try-with-resources' } },
              ],
              conceptHint: {
                id: 'Objek yang mengimplementasikan AutoCloseable bisa diletakkan di dalam tanda kurung try (...).',
                en: 'Any class implementing AutoCloseable can be managed by try-with-resources.',
              },
              explanation: {
                id: 'Try-with-resources bersama AutoCloseable mencegah kebocoran berkas dan stream secara otomatis.',
                en: 'Try-with-resources and AutoCloseable prevent leaked file handles automatically.',
              },
              mistake_diagnosis: {
                id: 'Bedakan Checked Exception (wajib ditangani) dari RuntimeException (unchecked) serta AutoCloseable untuk try-with-resources.',
                en: 'Distinguish Checked Exceptions from unchecked RuntimeExceptions, and AutoCloseable for try-with-resources.',
              },
            },
            {
              id: 'java_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan try-with-resources agar BufferedReader otomatis tertutup setelah selesai membaca.',
                en: 'Complete try-with-resources so BufferedReader closes automatically.',
              },
              codeBefore: '',
              codeAfter: ' (BufferedReader br = new BufferedReader(reader)) {\n  line = br.readLine();\n}',
              options: ['try', 'with', 'using', 'open'],
              correctAnswer: 'try',
              conceptHint: {
                id: 'Java menambahkan deklarasi resource langsung di dalam tanda kurung setelah kata kunci tiga huruf ini.',
                en: 'Java declares managed resources in parentheses right after this three-letter keyword.',
              },
              explanation: {
                id: 'try (BufferedReader br = ...) otomatis memanggil br.close() bahkan jika terjadi IOException.',
                en: 'try (BufferedReader br = ...) automatically calls br.close() even on IOException.',
              },
              mistake_diagnosis: {
                id: 'Python memakai with dan C# memakai using, sedangkan Java memakai try (Resource r = ...).',
                en: 'Python uses with and C# uses using, whereas Java uses try (Resource r = ...).',
              },
            },
          ],
        },
        {
          id: 'java_u4_l3',
          title: { id: 'Ujian Unit 4: Exception & Resource', en: 'Unit 4 Checkpoint: Exceptions & Resources' },
          subtitle: {
            id: 'Uji ketepatan try/catch, throw vs throws, Optional, dan try-with-resources.',
            en: 'Verify mastery of try/catch, throw vs throws, Optional, and try-with-resources.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi Optional untuk membaca nama atau fallback "Tamu" tanpa NullPointerException.',
                en: 'Arrange an Optional chain returning the name or fallback "Tamu" without NullPointerException.',
              },
              blocks: ['.orElse("Tamu");', 'Optional.ofNullable(raw)', 'String name ='],
              correctOrder: ['String name =', 'Optional.ofNullable(raw)', '.orElse("Tamu");'],
              conceptHint: {
                id: 'Bungkus nilai yang mungkin null dengan Optional.ofNullable lalu tutup dengan .orElse().',
                en: 'Wrap a nullable value in Optional.ofNullable then chain .orElse().',
              },
              explanation: {
                id: 'Optional.ofNullable(raw).orElse("Tamu") menangani null secara deklaratif tanpa if panjang.',
                en: 'Optional.ofNullable(raw).orElse("Tamu") handles null declaratively without nested ifs.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah String name = Optional.ofNullable(raw).orElse("Tamu");.',
                en: 'Order as String name = Optional.ofNullable(raw).orElse("Tamu");.',
              },
            },
            {
              id: 'java_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Bungkus nilai yang mungkin null menjadi Optional dengan aman di Java.',
                en: 'Safely wrap a possibly-null value inside a Java Optional.',
              },
              codeBefore: 'Optional<String> opt = Optional.',
              codeAfter: '(maybeNull);',
              options: ['ofNullable', 'of', 'from', 'safe'],
              correctAnswer: 'ofNullable',
              conceptHint: {
                id: 'Optional.of(null) justru melempar NullPointerException; pilih versi yang menerima null.',
                en: 'Optional.of(null) throws NullPointerException; choose the null-tolerant factory.',
              },
              explanation: {
                id: 'Optional.ofNullable(maybeNull) mengembalikan Optional.empty() bila argumen bernilai null.',
                en: 'Optional.ofNullable(maybeNull) cleanly returns Optional.empty() when given null.',
              },
              mistake_diagnosis: {
                id: 'Optional.of() melempar NPE bila diberi null; selalu pakai Optional.ofNullable() untuk nilai yang bisa null.',
                en: 'Optional.of() throws NPE on null; always call Optional.ofNullable() for nullable inputs.',
              },
            },
            {
              id: 'java_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memanggil Optional.of() dengan potensi null sehingga tetap memicu NPE.',
                en: 'Tap the line calling Optional.of() on a null value, triggering NullPointerException.',
              },
              codeLines: [
                'String title = null;',
                'Optional<String> a = Optional.ofNullable(title);',
                'Optional<String> b = Optional.of(title);',
                'System.out.println(a.orElse("Default"));',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Bandingkan baris 2 (ofNullable) dengan baris 3 (of).',
                en: 'Compare line 2 (ofNullable) against line 3 (of).',
              },
              explanation: {
                id: 'Baris 3 memanggil Optional.of(null) yang langsung melempar NullPointerException.',
                en: 'Line 3 passes null to Optional.of(), immediately throwing NullPointerException.',
              },
              mistake_diagnosis: {
                id: 'Optional.of() hanya untuk nilai yang dijamin non-null; gunakan Optional.ofNullable() bila bisa null.',
                en: 'Optional.of() requires a non-null argument; use Optional.ofNullable() when null is possible.',
              },
            },
            {
              id: 'java_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas keselamatan Java dengan fungsinya.',
                en: 'Match each Java safety utility with its purpose.',
              },
              pairs: [
                { id: 'm1', left: 'Objects.requireNonNull(x)', right: { id: 'Validasi cepat parameter tak boleh null', en: 'Fast non-null parameter check' } },
                { id: 'm2', left: 'opt.orElse("N/A")', right: { id: 'Nilai cadangan saat Optional kosong', en: 'Fallback value if Optional is empty' } },
                { id: 'm3', left: 'e.getMessage()', right: { id: 'Membaca pesan deskripsi exception', en: 'Reads the exception message text' } },
                { id: 'm4', left: 'finally', right: { id: 'Selalu berjalan setelah try/catch', en: 'Always runs after try/catch' } },
              ],
              conceptHint: {
                id: 'Objects.requireNonNull() membuat kesalahan null terdeteksi langsung di pintu masuk metode.',
                en: 'Objects.requireNonNull() fails fast right at method entry.',
              },
              explanation: {
                id: 'Optional, requireNonNull, dan try-with-resources membuat aplikasi Java stabil dan mudah dipelihara.',
                en: 'Optional, requireNonNull, and try-with-resources keep Java apps rock-solid.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan e.getMessage() untuk pesan error dan Objects.requireNonNull() untuk validasi parameter non-null.',
                en: 'Match e.getMessage() to error text and Objects.requireNonNull() to non-null guards.',
              },
            },
            {
              id: 'java_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil pesan teks kesalahan dari objek exception e.',
                en: 'Read the human-readable error message from exception e.',
              },
              codeBefore: 'System.err.println(e.',
              codeAfter: '());',
              options: ['getMessage', 'message', 'text', 'reason'],
              correctAnswer: 'getMessage',
              conceptHint: {
                id: 'Java mengikuti konvensi metode getter get...() pada kelas Throwable.',
                en: 'Java follows getter naming (get...()) on Throwable.',
              },
              explanation: {
                id: 'e.getMessage() mengembalikan string pesan yang diberikan saat exception dibuat.',
                en: 'e.getMessage() returns the detail string passed when the exception was constructed.',
              },
              mistake_diagnosis: {
                id: 'Di Java, pesan exception dibaca lewat metode e.getMessage(), bukan properti .message.',
                en: 'In Java, exception messages are read via e.getMessage(), not a .message property.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u5',
      title: { id: 'Stream, Lambda & Record Modern', en: 'Streams, Lambdas & Modern Records' },
      description: {
        id: 'Tulis pipeline fungsional dengan Stream API (filter, map, toList), ekspresi lambda (->), dan Java record imutabel.',
        en: 'Build functional pipelines with Streams (filter, map, toList), -> lambdas, and immutable Java records.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 5: Stream, Lambda & Record',
          en: 'Java Unit 5 Cheat Sheet: Streams, Lambdas & Records',
        },
        rules: [
          {
            title: { id: 'Lambda Java (->)', en: 'Java Lambdas (->)' },
            description: {
              id: 'Java memakai panah tipis -> (bukan =>) untuk ekspresi lambda pada functional interface.',
              en: 'Java uses a thin arrow -> (not =>) for lambda expressions implementing functional interfaces.',
            },
            syntax: 'scores.stream().filter(s -> s >= 80).toList();',
          },
          {
            title: { id: 'Pipeline Stream API', en: 'Stream API Pipelines' },
            description: {
              id: 'Rangkai operasi perantara (filter, map, sorted) lalu akhiri dengan operasi terminal (toList, count, sum).',
              en: 'Chain intermediate ops (filter, map, sorted) and finish with a terminal op (toList, count, sum).',
            },
            syntax: 'List<String> upper = names.stream()\n  .map(String::toUpperCase)\n  .toList();',
          },
          {
            title: { id: 'Java Record Imutabel', en: 'Immutable Java Records' },
            description: {
              id: 'record otomatis menghasilkan field final, konstruktor, equals, hashCode, dan toString dalam satu baris.',
              en: 'record auto-generates final fields, constructor, equals, hashCode, and toString in one line.',
            },
            syntax: 'record LessonScore(String id, int stars) {}',
          },
        ],
        exampleTitle: { id: 'Contoh Record & Stream', en: 'Record & Stream Example' },
        exampleCode: 'record Course(String id, int units) {}\nlong fiveUnit = list.stream().filter(c -> c.units() == 5).count();',
      },
      lessons: [
        {
          id: 'java_u5_l1',
          title: { id: 'Ekspresi Lambda & Stream API', en: 'Lambda Expressions & Stream API' },
          subtitle: {
            id: 'Menyaring, memetakan, dan mengumpulkan koleksi secara deklaratif.',
            en: 'Filter, map, and collect collections declaratively with Streams.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'java_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pipeline Stream untuk menyaring angka >= 80 dari scores lalu mengubahnya menjadi List.',
                en: 'Arrange a Stream pipeline filtering scores >= 80 into a List.',
              },
              blocks: ['.filter(s -> s >= 80)', 'scores.stream()', '.toList();'],
              correctOrder: ['scores.stream()', '.filter(s -> s >= 80)', '.toList();'],
              conceptHint: {
                id: 'Awali dari sumber .stream(), proses dengan .filter(...), lalu akhiri operasi terminal .toList().',
                en: 'Start with .stream(), apply intermediate .filter(...), and finish with terminal .toList().',
              },
              explanation: {
                id: 'scores.stream().filter(s -> s >= 80).toList() menghasilkan daftar baru tanpa memutasi scores.',
                en: 'scores.stream().filter(s -> s >= 80).toList() returns a fresh list without mutating scores.',
              },
              mistake_diagnosis: {
                id: 'Pipeline Stream selalu berurutan: sumber .stream(), operasi perantara .filter(), lalu operasi terminal .toList().',
                en: 'A Stream pipeline always flows: .stream() source, .filter() intermediate, then .toList() terminal.',
              },
            },
            {
              id: 'java_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi token panah yang sah untuk ekspresi lambda di Java.',
                en: 'Complete the valid arrow token for a Java lambda expression.',
              },
              codeBefore: 'names.stream().map(n ',
              codeAfter: ' n.trim()).toList();',
              options: ['->', '=>', ':', '::'],
              correctAnswer: '->',
              conceptHint: {
                id: 'JavaScript memakai =>, sedangkan Java memakai tanda hubung diikuti lebih dari.',
                en: 'JavaScript uses =>, whereas Java uses a hyphen followed by greater-than.',
              },
              explanation: {
                id: 'Simbol -> memisahkan daftar parameter lambda dari ekspresi hasilnya di Java.',
                en: '-> separates lambda parameters from the body expression in Java.',
              },
              mistake_diagnosis: {
                id: 'Java memakai panah tipis -> untuk lambda, bukan => milik JavaScript.',
                en: 'Java lambdas require the thin arrow ->, never JavaScript fat arrow =>.',
              },
            },
            {
              id: 'java_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa operasi terminal pada Stream sehingga penyaringan tidak pernah dijalankan.',
                en: 'Tap the Stream line missing a terminal operation so it never executes lazily.',
              },
              codeLines: [
                'List<Integer> nums = List.of(10, 50, 90);',
                'nums.stream().filter(n -> n > 20);',
                'long passed = nums.stream().filter(n -> n > 20).count();',
                'System.out.println(passed);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Operasi .filter() bersifat lazy dan tidak mengerjakan apa pun tanpa operasi terminal seperti .count() atau .toList().',
                en: '.filter() is lazy and does nothing until a terminal op like .count() or .toList() runs.',
              },
              explanation: {
                id: 'Baris 2 hanya membuat Stream perantara tanpa operasi terminal sehingga hasilnya terbuang sia-sia.',
                en: 'Line 2 builds a lazy Stream with no terminal operation, so nothing runs.',
              },
              mistake_diagnosis: {
                id: 'Stream di Java bersifat lazy; selalu akhiri dengan operasi terminal seperti .toList(), .count(), atau .forEach().',
                en: 'Java Streams are lazy; always close a pipeline with a terminal operation like .toList() or .count().',
              },
            },
            {
              id: 'java_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operasi Stream Java dengan perannya.',
                en: 'Match each Java Stream operation with its role.',
              },
              pairs: [
                { id: 'm1', left: '.filter(p)', right: { id: 'Menyaring elemen sesuai kondisi', en: 'Keeps elements matching predicate' } },
                { id: 'm2', left: '.map(fn)', right: { id: 'Mengubah tiap elemen jadi bentuk baru', en: 'Transforms each element' } },
                { id: 'm3', left: '.count()', right: { id: 'Operasi terminal menghitung jumlah', en: 'Terminal op counting elements' } },
                { id: 'm4', left: 'String::toUpperCase', right: { id: 'Method reference ringkas', en: 'Concise method reference' } },
              ],
              conceptHint: {
                id: 'Simbol dua titik dua (::) merujuk metode yang sudah ada tanpa menulis lambda panjang.',
                en: 'Double colons (::) reference an existing method directly without writing a lambda.',
              },
              explanation: {
                id: 'filter, map, count, dan method reference :: membuat pengolahan koleksi Java ringkas dan jernih.',
                en: 'filter, map, count, and :: method references make Java collection code concise.',
              },
              mistake_diagnosis: {
                id: 'Ingat :: adalah method reference dan .count() adalah operasi terminal yang mengembalikan long.',
                en: 'Remember :: is a method reference and .count() is a terminal operation returning long.',
              },
            },
            {
              id: 'java_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan method reference untuk mengubah setiap string menjadi huruf besar.',
                en: 'Use a method reference to convert every string to uppercase.',
              },
              codeBefore: 'List<String> caps = tags.stream().map(String',
              codeAfter: 'toUpperCase).toList();',
              options: ['::', '.', '->', '#'],
              correctAnswer: '::',
              conceptHint: {
                id: 'Operator method reference Java terdiri dari dua titik dua.',
                en: 'Java method references use double colons.',
              },
              explanation: {
                id: 'String::toUpperCase setara dengan s -> s.toUpperCase() tetapi jauh lebih rapi.',
                en: 'String::toUpperCase is clean shorthand for s -> s.toUpperCase().',
              },
              mistake_diagnosis: {
                id: 'Method reference Java selalu ditulis Kelas::namaMetode, bukan memakai titik atau panah.',
                en: 'Java method references always use Class::methodName, not dot or arrow.',
              },
            },
          ],
        },
        {
          id: 'java_u5_l2',
          title: { id: 'Java Record & Switch Modern', en: 'Java Records & Modern Switch' },
          subtitle: {
            id: 'Membuat data class imutabel dalam 1 baris dengan record dan switch expression ->.',
            en: 'Define immutable data carriers in one line with record and -> switch expressions.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'java_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi Java record bernama StarLog dengan komponen String id dan int stars.',
                en: 'Arrange a Java record StarLog with String id and int stars components.',
              },
              blocks: ['(String id, int stars)', 'record', 'StarLog', '{}'],
              correctOrder: ['record', 'StarLog', '(String id, int stars)', '{}'],
              conceptHint: {
                id: 'Sintaks record dimulai dengan kata kunci record, nama, daftar komponen (), lalu {}.',
                en: 'A record starts with record, its name, component list (), and {}.',
              },
              explanation: {
                id: 'record StarLog(String id, int stars) {} otomatis menghasilkan accessor id(), stars(), equals(), dan toString().',
                en: 'record StarLog(String id, int stars) {} auto-generates id(), stars(), equals(), and toString().',
              },
              mistake_diagnosis: {
                id: 'Urutan deklarasi adalah record, nama StarLog, parameter (String id, int stars), lalu {}.',
                en: 'Order as record, StarLog, (String id, int stars), then {}.',
              },
            },
            {
              id: 'java_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Baca nilai komponen stars dari instance record StarLog bernama log.',
                en: 'Read the stars component from a StarLog record instance named log.',
              },
              codeBefore: 'int count = log.',
              codeAfter: ';',
              options: ['stars()', 'getStars()', 'stars', 'readStars()'],
              correctAnswer: 'stars()',
              conceptHint: {
                id: 'Accessor record Java memakai nama komponen langsung tanpa awalan get.',
                en: 'Java record accessors match the component name directly with no get prefix.',
              },
              explanation: {
                id: 'log.stars() adalah metode accessor otomatis yang dibuat kompiler untuk record.',
                en: 'log.stars() is the compiler-generated accessor for the stars component.',
              },
              mistake_diagnosis: {
                id: 'Java record tidak menghasilkan getStars(); accessor-nya bernama persis sama dengan field: log.stars().',
                en: 'Java records do not generate getStars(); the accessor is simply log.stars().',
              },
            },
            {
              id: 'java_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar sifat imutabel record dengan mencoba mendeklarasikan field non-static.',
                en: 'Tap the line breaking Java record rules by declaring a mutable instance field inside the body.',
              },
              codeLines: [
                'record Badge(String id) {',
                '  int extraPoints = 0;',
                '  static final int MAX = 3;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Record hanya boleh menyimpan data instance melalui daftar komponen header, bukan field tambahan di badan.',
                en: 'Records cannot declare extra instance fields in their body, only static fields.',
              },
              explanation: {
                id: 'Baris 2 mendeklarasikan instance field extraPoints di badan record, yang dilarang Java.',
                en: 'Line 2 declares an instance field inside a record body, which Java forbids.',
              },
              mistake_diagnosis: {
                id: 'Semua data instance record harus berada di header record Nama(...); di dalam badan hanya field static yang diizinkan.',
                en: 'All record instance state belongs in the header; only static fields are allowed in the body.',
              },
            },
            {
              id: 'java_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur Java modern dengan manfaatnya.',
                en: 'Match each modern Java feature with its benefit.',
              },
              pairs: [
                { id: 'm1', left: 'record User(String n) {}', right: { id: 'Data carrier imutabel tanpa boilerplate', en: 'Boilerplate-free immutable data carrier' } },
                { id: 'm2', left: 'case 3 -> "Sempurna"', right: { id: 'Switch expression tanpa risiko fall-through', en: 'Switch expression without fall-through' } },
                { id: 'm3', left: 'List.of("py", "sql")', right: { id: 'Membuat daftar imutabel ringkas', en: 'Creates a concise unmodifiable list' } },
                { id: 'm4', left: 'var count = 5;', right: { id: 'Inferensi tipe variabel lokal', en: 'Local variable type inference' } },
              ],
              conceptHint: {
                id: 'Switch panah (->) tidak pernah jatuh ke case berikutnya sehingga tidak perlu break.',
                en: 'Arrow switch cases (->) never fall through, eliminating break bugs.',
              },
              explanation: {
                id: 'record, switch expression, List.of, dan var menjadikan Java modern jauh lebih ringkas.',
                en: 'record, switch expressions, List.of, and var make modern Java remarkably clean.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan List.of() untuk list imutabel dan case 3 -> untuk switch expression bebas break.',
                en: 'Match List.of() to unmodifiable lists and case 3 -> to break-free switch expressions.',
              },
            },
            {
              id: 'java_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi switch expression Java modern untuk memetakan bintang ke label teks.',
                en: 'Complete the modern Java switch expression mapping star counts to labels.',
              },
              codeBefore: 'String rank = switch (stars) {\n  case 3 ',
              codeAfter: ' "Sempurna";\n  default -> "Selesai";\n};',
              options: ['->', '=>', ':', '='],
              correctAnswer: '->',
              conceptHint: {
                id: 'Switch expression Java 14+ memakai panah yang sama seperti lambda Java.',
                en: 'Java 14+ switch expressions use the same thin arrow as Java lambdas.',
              },
              explanation: {
                id: 'case 3 -> "Sempurna"; mengembalikan nilai langsung dari switch tanpa break.',
                en: 'case 3 -> "Sempurna"; yields the branch value directly with no break statement.',
              },
              mistake_diagnosis: {
                id: 'Switch expression modern Java menggunakan panah ->, bukan => atau =.',
                en: 'Modern Java switch expressions use ->, not => or =.',
              },
            },
          ],
        },
        {
          id: 'java_u5_l3',
          title: { id: 'Ujian Akhir Java: Stream & Java Modern', en: 'Java Final Checkpoint: Streams & Modern Java' },
          subtitle: {
            id: 'Selesaikan ujian puncak Unit 5 untuk menuntaskan seluruh jalur kursus Java.',
            en: 'Finish the Unit 5 final checkpoint to master the full Java track.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun Stream yang menjumlahkan seluruh bintang memakai mapToInt dan sum().',
                en: 'Arrange a Stream summing all stars using mapToInt and sum().',
              },
              blocks: ['.mapToInt(StarLog::stars)', 'logs.stream()', '.sum();'],
              correctOrder: ['logs.stream()', '.mapToInt(StarLog::stars)', '.sum();'],
              conceptHint: {
                id: 'mapToInt mengubah Stream objek menjadi IntStream agar metode .sum() tersedia.',
                en: 'mapToInt converts an object Stream into an IntStream exposing .sum().',
              },
              explanation: {
                id: 'logs.stream().mapToInt(StarLog::stars).sum() menghitung total bintang tanpa boxing berlebih.',
                en: 'logs.stream().mapToInt(StarLog::stars).sum() totals stars efficiently without boxing.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: mulai logs.stream(), ubah ke primitif lewat .mapToInt(StarLog::stars), lalu akhiri .sum();.',
                en: 'Flow: logs.stream(), convert via .mapToInt(StarLog::stars), and finish with .sum();.',
              },
            },
            {
              id: 'java_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Buat daftar imutabel berisi tiga nama bahasa tanpa new ArrayList.',
                en: 'Create an immutable list of three language names without new ArrayList.',
              },
              codeBefore: 'List<String> langs = List.',
              codeAfter: '("Python", "Java", "SQL");',
              options: ['of', 'from', 'new', 'make'],
              correctAnswer: 'of',
              conceptHint: {
                id: 'Metode pabrik dua huruf Java 9+ pada List, Set, dan Map.',
                en: 'The two-letter Java 9+ factory method on List, Set, and Map.',
              },
              explanation: {
                id: 'List.of(...) membuat daftar unmodifiable yang ringkas dan bebas null.',
                en: 'List.of(...) constructs a compact unmodifiable list that disallows null elements.',
              },
              mistake_diagnosis: {
                id: 'Java 9+ menyediakan metode pabrik List.of(...), bukan List.from() atau List.make().',
                en: 'Java 9+ provides the factory List.of(...), not List.from() or List.make().',
              },
            },
            {
              id: 'java_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mencoba memanggil .add() pada daftar imutabel hasil List.of().',
                en: 'Tap the line calling .add() on an unmodifiable List.of() instance (UnsupportedOperationException).',
              },
              codeLines: [
                'List<String> fixed = List.of("py", "java");',
                'System.out.println(fixed.size());',
                'fixed.add("sql");',
                'System.out.println(fixed.get(0));',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Koleksi dari List.of() tidak boleh diubah isinya setelah dibuat.',
                en: 'Collections returned by List.of() cannot be mutated after creation.',
              },
              explanation: {
                id: 'Baris 3 memanggil fixed.add("sql") yang melempar UnsupportedOperationException; gunakan new ArrayList<>(fixed) jika perlu mutasi.',
                en: 'Line 3 calls fixed.add("sql") throwing UnsupportedOperationException; wrap in new ArrayList<> to mutate.',
              },
              mistake_diagnosis: {
                id: 'List.of() menghasilkan list imutabel; memanggil add(), remove(), atau set() akan memicu UnsupportedOperationException.',
                en: 'List.of() returns an unmodifiable list; calling add(), remove(), or set() throws UnsupportedOperationException.',
              },
            },
            {
              id: 'java_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas Java modern dengan deskripsinya.',
                en: 'Match each modern Java feature with its description.',
              },
              pairs: [
                { id: 'm1', left: 'Stream.toList()', right: { id: 'Mengumpulkan hasil stream jadi List imutabel', en: 'Collects stream into an unmodifiable List' } },
                { id: 'm2', left: 'record', right: { id: 'Kelas data final dengan accessor otomatis', en: 'Final data class with auto accessors' } },
                { id: 'm3', left: 'sealed interface', right: { id: 'Membatasi kelas mana yang boleh implements', en: 'Restricts permitted implementing classes' } },
                { id: 'm4', left: 'Map.of("py", 5)', right: { id: 'Peta kunci-nilai imutabel ringkas', en: 'Compact immutable key-value map' } },
              ],
              conceptHint: {
                id: 'sealed interface berpasangan dengan permits untuk mengontrol seluruh subtipe secara eksplisit.',
                en: 'sealed interfaces pair with permits to restrict subtypes explicitly.',
              },
              explanation: {
                id: 'Stream, record, sealed interface, dan Map.of membawa produktivitas Java ke era modern.',
                en: 'Streams, records, sealed interfaces, and Map.of bring Java into the modern era.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan sealed interface untuk membatasi implementasi dan Stream.toList() untuk hasil List imutabel.',
                en: 'Match sealed interface to restricting subtypes and Stream.toList() to collecting an unmodifiable List.',
              },
            },
            {
              id: 'java_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Cek cepat apakah minimal satu pelajaran di Stream berstatus selesai.',
                en: 'Check whether at least one lesson in the Stream is completed.',
              },
              codeBefore: 'boolean started = lessons.stream().',
              codeAfter: '(Lesson::isDone);',
              options: ['anyMatch', 'some', 'hasAny', 'containsMatch'],
              correctAnswer: 'anyMatch',
              conceptHint: {
                id: 'Operasi terminal Stream yang langsung berhenti (short-circuit) begitu menemukan satu kecocokan.',
                en: 'The short-circuiting Stream terminal op returning true on the first match.',
              },
              explanation: {
                id: 'anyMatch(Lesson::isDone) langsung mengembalikan true saat elemen pertama cocok.',
                en: 'anyMatch(Lesson::isDone) short-circuits and returns true on the very first match.',
              },
              mistake_diagnosis: {
                id: 'Java Stream memakai anyMatch, allMatch, dan noneMatch (bukan some dari JavaScript).',
                en: 'Java Streams use anyMatch, allMatch, and noneMatch (not JavaScript some).',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const javaCourse: Course = composeExpandedCourse(
  baseJavaCourse,
  javaExpansion,
  javaAdvanced,
  javaMastery,
  javaCapstone
);

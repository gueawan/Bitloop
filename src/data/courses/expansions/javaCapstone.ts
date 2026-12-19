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

export const javaCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'Sealed Classes, Pattern Matching & Virtual Threads',
    'Sealed Classes, Pattern Matching & Virtual Threads'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari kelas & OOP hingga Streams, Virtual Threads, Records, CompletableFuture, Anotasi JVM, dan Ujian Final.',
    '16 complete units (80 levels): from classes & OOP to Streams, Virtual Threads, Records, CompletableFuture, JVM Annotations, and the Final Exam.'
  ),
  capstoneUnits: [
    // =========================================================================
    // UNIT 13: Records, Text Blocks & Switch Expressions
    // =========================================================================
    buildUnit({
      id: 'java_u13',
      title: t('Records, Text Blocks & Switch Expressions', 'Records, Text Blocks & Switch Expressions'),
      description: t(
        'Tulis model data ringkas dengan record, teks multi-baris via Text Blocks, switch expression (-> & yield), dan Optional.',
        'Write concise data carriers with record, multi-line Text Blocks, switch expressions (-> & yield), and Optional.'
      ),
      cheatTitle: t(
        'Ringkasan Java Unit 13: Records & Switch Modern',
        'Java Unit 13 Cheat Sheet: Records & Modern Switch'
      ),
      rules: [
        {
          title: t('Data Carrier Ringkas dengan record', 'Concise Data Carriers with record'),
          description: t(
            'record otomatis membuat field final, constructor, accessor, equals(), hashCode(), dan toString().',
            'record auto-generates final fields, constructor, accessors, equals(), hashCode(), and toString().'
          ),
          syntax: 'record User(String name, int level) {}',
        },
        {
          title: t('Text Blocks Tiga Kutip (""")', 'Triple-Quote Text Blocks (""")'),
          description: t(
            'Gunakan tiga tanda kutip ganda untuk menulis JSON, SQL, atau HTML multi-baris secara rapi.',
            'Use triple double quotes to write clean multi-line JSON, SQL, or HTML string literals.'
          ),
          syntax: 'String sql = """\n  SELECT id FROM users\n  """;',
        },
        {
          title: t('Switch Expression (-> dan yield)', 'Switch Expressions (-> and yield)'),
          description: t(
            'Switch expression mengembalikan nilai langsung dengan -> dan memakai yield untuk blok multi-baris.',
            'Switch expressions return a value directly via -> and use yield inside multi-statement blocks.'
          ),
          syntax: 'int pts = switch (tier) {\n  case "gold" -> 100;\n  default -> { yield 25; }\n};',
        },
        {
          title: t('Menghindari null dengan Optional', 'Avoiding null with Optional'),
          description: t(
            'Bungkus nilai opsional dalam Optional<T> lalu gunakan orElse() atau map() agar bebas NullPointerException.',
            'Wrap absent values in Optional<T> and use orElse() or map() to prevent NullPointerException.'
          ),
          syntax: 'String name = opt.orElse("Tamu");',
        },
      ],
      exampleTitle: t('Model Record, Switch & Optional Java Modern', 'Modern Java Record, Switch & Optional'),
      exampleCode:
        'record User(String name, String tier) {}\nUser u = new User("Dina", "gold");\nint bonus = switch (u.tier()) {\n  case "gold" -> 50;\n  default -> { yield 10; }\n};\nOptional<String> tag = Optional.of(u.name());\nSystem.out.println(tag.orElse("Anon") + ":" + bonus);',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'java_u13_l1',
          title: t('Java Records & Immutability', 'Java Records & Immutability'),
          subtitle: t(
            'Deklarasikan kelas data immutable dalam satu baris dengan record.',
            'Declare immutable data classes in a single line with record.'
          ),
          questions: [
            qArrange(
              'java_u13_l1_q1',
              t(
                'Susun deklarasi record Java bernama User dengan komponen String name dan int xp.',
                'Arrange a Java record named User with components String name and int xp.'
              ),
              ['record', 'User', '(String name,', 'int xp)', '{}'],
              t(
                'Mulai dengan kata kunci record diikuti nama tipe, daftar komponen dalam kurung, dan blok {}.',
                'Start with the record keyword, followed by the type name, component list, and {} body.'
              ),
              t(
                'record User(String name, int xp) {} otomatis menghasilkan constructor, accessor name() dan xp(), equals, hashCode, serta toString.',
                'record User(String name, int xp) {} auto-generates constructor, name()/xp() accessors, equals, hashCode, and toString.'
              ),
              t(
                'Urutkan mulai dari record, nama User, parameter (String name, int xp), lalu {}.',
                'Order starting with record, User, parameter list (String name, int xp), then {}.'
              )
            ),
            qFill(
              'java_u13_l1_q2',
              t(
                'Lengkapi pemanggilan accessor untuk membaca komponen name dari record User u.',
                'Complete the accessor call to read the name component from record User u.'
              ),
              'record User(String name, int xp) {}\nString n = u.',
              ';',
              ['name()', 'getName()', 'name', 'get("name")'],
              'name()',
              t(
                'Accessor pada Java record memakai nama komponen langsung diikuti () tanpa awalan get.',
                'Java record accessors use the exact component name followed by () without a get prefix.'
              ),
              t(
                'u.name() memanggil metode accessor bawaan record User untuk mengembalikan nilai String name.',
                'u.name() invokes the record generated accessor method to return the String name component.'
              ),
              t(
                'Berbeda dari JavaBean tradisional, record tidak menghasilkan getName() melainkan name().',
                'Unlike classic JavaBeans, records generate name() rather than getName().'
              )
            ),
            qType(
              'java_u13_l1_q3',
              'java',
              t(
                'Ketik deklarasi record Java bernama Point dengan dua komponen int x dan int y.',
                'Type a Java record declaration named Point with two components int x and int y.'
              ),
              ['record Point(int x, int y) {}', 'public record Point(int x, int y) {}'],
              t(
                'Gunakan pola record Nama(tipe1 a, tipe2 b) {}.',
                'Follow the pattern record Name(type1 a, type2 b) {}.'
              ),
              t(
                'record Point(int x, int y) {} menyediakan representasi koordinat immutable yang bersih dan aman.',
                'record Point(int x, int y) {} creates a clean, immutable coordinate value type.'
              ),
              t(
                'Periksa penulisan record Point(int x, int y) {} termasuk kurung kurawal kosong di akhir.',
                'Check the exact syntax record Point(int x, int y) {} including the trailing empty braces.'
              ),
              { placeholder: 'record Point(...)' }
            ),
            qPredict(
              'java_u13_l1_q4',
              t(
                'Apa output yang dicetak ke konsol oleh kode record berikut?',
                'What console output does this Java record snippet print?'
              ),
              'record Tag(String code) {}\nTag a = new Tag("J21");\nTag b = new Tag("J21");\nSystem.out.println(a.equals(b));',
              ['true', 'false', 'J21', 'Compile Error'],
              'true',
              t(
                'Java record secara otomatis menimpa metode equals() untuk membandingkan nilai seluruh komponennya.',
                'Java records automatically override equals() to compare all component values.'
              ),
              t(
                'Karena komponen code pada a dan b sama-sama "J21", a.equals(b) mengembalikan true.',
                'Because both a and b hold code "J21", the generated equals() returns true.'
              ),
              t(
                'Pada kelas biasa tanpa override equals(), hasilnya false, tetapi record otomatis membandingkan berdasarkan nilai.',
                'Plain classes default to reference equality, whereas records implement value-based equals() automatically.'
              )
            ),
            qBool(
              'java_u13_l1_q5',
              t(
                'Evaluasi pernyataan berikut mengenai pewarisan (inheritance) pada Java record.',
                'Evaluate this statement about inheritance with Java records.'
              ),
              t(
                'Sebuah Java record bersifat implisit final sehingga tidak dapat di-extends oleh kelas lain, tetapi tetap boleh mengimplementasikan interface.',
                'A Java record is implicitly final so it cannot be subclassed, yet it can still implement interfaces.'
              ),
              true,
              t(
                'Setiap record secara otomatis mewarisi java.lang.Record dan tidak boleh punya subclass.',
                'Every record implicitly extends java.lang.Record and cannot have subclasses.'
              ),
              t(
                'Benar! Record tidak bisa di-extends atau mewarisi kelas lain, namun sangat cocok mengimplementasikan sealed interface.',
                'True! Records cannot extend classes or be extended, yet pair cleanly with interfaces.'
              ),
              t(
                'Pernyataan ini benar: record selalu final secara implisit dan mendukung implements interface.',
                'This statement is true: records are implicitly final and freely implement interfaces.'
              )
            ),
          ],
        },
        {
          id: 'java_u13_l2',
          title: t('Text Blocks & Switch Expressions', 'Text Blocks & Switch Expressions'),
          subtitle: t(
            'Tulis string multi-baris rapi dan ekspresi switch tanpa fall-through.',
            'Write clean multi-line strings and fall-through-free switch expressions.'
          ),
          questions: [
            qBug(
              'java_u13_l2_q1',
              t(
                'Ketuk baris yang melanggar aturan sintaks pembuka Java Text Block.',
                'Tap the line violating Java Text Block opening delimiter rules.'
              ),
              [
                'String json = """{"app": "Bitloop"}',
                '  """;',
                'System.out.println(json);',
              ],
              0,
              t(
                'Setelah pembuka """ pada Text Block Java, wajib langsung diikuti baris baru (newline).',
                'A Java Text Block opening """ delimiter must be immediately followed by a line break.'
              ),
              t(
                'Baris 1 menempatkan teks langsung di baris yang sama dengan pembuka """; pindahkan isi JSON ke baris berikutnya.',
                'Line 1 puts content on the same line as the opening """; move the JSON content onto the next line.'
              ),
              t(
                'Kompiler Java menolak konten di baris yang sama setelah pembuka """ pada Text Block.',
                'The Java compiler requires a newline right after the opening """ of a Text Block.'
              )
            ),
            qMatch(
              'java_u13_l2_q2',
              t(
                'Cocokkan fitur Java modern berikut dengan kegunaannya.',
                'Match each modern Java syntax feature with its purpose.'
              ),
              [
                ['""" ... """', 'Literal string multi-baris tanpa banyak \\n', 'Multi-line string literal without noisy \\n'],
                ['case 1, 2 ->', 'Cabang switch panah untuk beberapa nilai sekaligus', 'Arrow switch branch matching multiple labels'],
                ['yield nilai;', 'Mengembalikan nilai dari blok cabang switch', 'Returns a value from a switch block branch'],
                ['default ->', 'Cabang cadangan agar switch expression exhaustive', 'Fallback branch keeping switch exhaustive'],
              ],
              t(
                'Switch expression wajib menangani semua kemungkinan nilai dan mengembalikan satu hasil.',
                'A switch expression must handle all possible cases and yield a single result.'
              ),
              t(
                'Text Blocks dan Switch Expressions mengurangi boilerplate serta mencegah bug lupa break.',
                'Text Blocks and Switch Expressions remove boilerplate and eliminate accidental fall-through bugs.'
              ),
              t(
                'Perhatikan perbedaan -> untuk ekspresi tunggal dan yield untuk mengembalikan nilai dari blok kurung kurawal.',
                'Distinguish -> for single expressions from yield for returning values inside braced switch blocks.'
              )
            ),
            qMulti(
              'java_u13_l2_q3',
              t(
                'Pilih semua pernyataan yang benar mengenai switch expression di Java modern.',
                'Select all true statements about switch expressions in modern Java.'
              ),
              [
                ['a', 'Dapat langsung mengembalikan nilai ke sebuah variabel', 'Can return a value directly into a variable'],
                ['b', 'Cabang panah (->) tidak mengalami fall-through ke case berikutnya', 'Arrow (->) branches never fall through to the next case'],
                ['c', 'Membutuhkan break di setiap ujung cabang panah (->)', 'Requires break at the end of every arrow (->) branch'],
                ['d', 'Menggunakan yield saat cabang memakai blok multi-pernyataan {}', 'Uses yield when a branch uses a multi-statement {} block'],
              ],
              ['a', 'b', 'd'],
              t(
                'Cabang panah (->) di Java dirancang agar kita tidak perlu lagi menulis break.',
                'Arrow (->) branches in Java were specifically designed to remove the need for break.'
              ),
              t(
                'Switch expression dapat ditugaskan ke variabel, bebas fall-through dengan ->, dan memakai yield untuk blok {}.',
                'Switch expressions return values, prevent fall-through with ->, and use yield inside {} blocks.'
              ),
              t(
                'Menulis break pada cabang panah tidak diperlukan; pilih tiga keunggulan asli switch expression.',
                'Arrow cases do not need break; pick the three accurate switch expression properties.'
              )
            ),
            qType(
              'java_u13_l2_q4',
              'java',
              t(
                'Ketik pernyataan di dalam blok switch expression untuk mengembalikan nilai 40 memakai yield.',
                'Type the statement inside a switch expression block that returns 40 using yield.'
              ),
              ['yield 40;'],
              t(
                'Gunakan kata kunci yield diikuti angka 40 dan titik koma.',
                'Use the yield keyword followed by 40 and a semicolon.'
              ),
              t(
                'yield 40; menyerahkan hasil 40 keluar dari blok {} di dalam switch expression.',
                'yield 40; produces 40 as the value of a multi-statement switch expression block.'
              ),
              t(
                'Di dalam blok switch expression, gunakan yield (bukan return) dan akhiri dengan titik koma.',
                'Inside a switch expression block, use yield (not return) and end with a semicolon.'
              ),
              { placeholder: 'yield ...;' }
            ),
            qFill(
              'java_u13_l2_q5',
              t(
                'Lengkapi kata kunci untuk mengembalikan hasil dari blok multi-baris di switch expression.',
                'Complete the keyword returning a value from a multi-statement switch expression block.'
              ),
              'int score = switch (grade) {\n  case "A" -> { log("Top"); ',
              ' 100; }\n  default -> 70;\n};',
              ['yield', 'return', 'emit', 'break'],
              'yield',
              t(
                'Kata kunci lima huruf khusus Java 14+ untuk menghasilkan nilai dari blok switch.',
                'The five-letter Java 14+ keyword producing a value from a switch block.'
              ),
              t(
                'yield 100; keluar dari ekspresi switch sambil mengembalikan nilai 100 ke variabel score.',
                'yield 100; exits the switch expression and assigns 100 to score.'
              ),
              t(
                'return akan keluar dari seluruh metode, bukan dari switch expression; gunakan yield.',
                'return would exit the entire enclosing method rather than the switch; use yield.'
              )
            ),
          ],
        },
        {
          id: 'java_u13_l3',
          title: t('Menangani Nilai Kosong dengan Optional', 'Safe Absence with Optional'),
          subtitle: t(
            'Ganti pengecekan null berulang dengan Optional.ofNullable, map, dan orElseGet.',
            'Replace nested null checks with Optional.ofNullable, map, and orElseGet.'
          ),
          questions: [
            qPredict(
              'java_u13_l3_q1',
              t(
                'Apa output yang dicetak oleh potongan kode Optional berikut?',
                'What output does this Optional snippet print?'
              ),
              'Optional<String> nick = Optional.ofNullable(null);\nString out = nick.map(String::toUpperCase).orElse("GUEST");\nSystem.out.println(out);',
              ['GUEST', 'null', 'NullPointerException', '""'],
              'GUEST',
              t(
                'ofNullable(null) menghasilkan Optional kosong, sehingga map() dilewati dan orElse() dipakai.',
                'ofNullable(null) creates an empty Optional, skipping map() and returning the orElse() fallback.'
              ),
              t(
                'Pipeline Optional tetap aman tanpa exception dan mengembalikan nilai cadangan "GUEST".',
                'The Optional pipeline runs safely without throwing and returns the fallback "GUEST".'
              ),
              t(
                'Optional.of(null) memang melempar NullPointerException, tetapi ofNullable(null) aman menghasilkan Optional.empty().',
                'Optional.of(null) throws NullPointerException, whereas ofNullable(null) safely returns Optional.empty().'
              )
            ),
            qBug(
              'java_u13_l3_q2',
              t(
                'Ketuk baris yang berisiko melempar NullPointerException ketika variabel raw bernilai null.',
                'Tap the line that throws NullPointerException when raw is null.'
              ),
              [
                'String raw = findCity(); // bisa null',
                'Optional<String> opt = Optional.of(raw);',
                'String city = opt.orElse("Jakarta");',
                'System.out.println(city);',
              ],
              1,
              t(
                'Bandingkan Optional.of(val) dengan Optional.ofNullable(val) ketika val mungkin null.',
                'Compare Optional.of(val) against Optional.ofNullable(val) when val may be null.'
              ),
              t(
                'Baris 2 memakai Optional.of(raw) yang langsung melempar NullPointerException jika raw null; gunakan Optional.ofNullable(raw).',
                'Line 2 calls Optional.of(raw), which throws immediately on null; use Optional.ofNullable(raw).'
              ),
              t(
                'Gunakan Optional.of() hanya bila nilai dijamin non-null; untuk nilai yang bisa null wajib ofNullable().',
                'Reserve Optional.of() for guaranteed non-null values; use ofNullable() whenever null is possible.'
              )
            ),
            qArrange(
              'java_u13_l3_q3',
              t(
                'Susun rantai Optional untuk mengubah teks ke huruf kecil atau mengembalikan "kosong".',
                'Arrange an Optional chain lowercasing text or falling back to "kosong".'
              ),
              ['Optional.ofNullable(raw)', '.map(String::toLowerCase)', '.orElse("kosong");'],
              t(
                'Awali dengan pembungkus ofNullable, transformasi lewat map, lalu akhiri dengan fallback orElse.',
                'Start with ofNullable, transform with map, and finish with the orElse fallback.'
              ),
              t(
                'Rantai ofNullable -> map -> orElse mengekspresikan alur nilai opsional secara deklaratif dan aman.',
                'Chaining ofNullable -> map -> orElse expresses optional transformations cleanly and safely.'
              ),
              t(
                'Urutkan mulai dari Optional.ofNullable(raw), diikuti .map(...), lalu .orElse("kosong");.',
                'Order from Optional.ofNullable(raw), then .map(...), then .orElse("kosong");.'
              )
            ),
            qBool(
              'java_u13_l3_q4',
              t(
                'Evaluasi pernyataan tentang perbedaan orElse() dan orElseGet() pada Java Optional.',
                'Evaluate this statement contrasting orElse() and orElseGet() on Java Optional.'
              ),
              t(
                'orElseGet(() -> computeDefault()) hanya menjalankan fungsi supplier saat Optional kosong, sedangkan orElse(computeDefault()) selalu mengevaluasi argumennya.',
                'orElseGet(() -> computeDefault()) runs the supplier only when Optional is empty, whereas orElse(computeDefault()) always evaluates its argument.'
              ),
              true,
              t(
                'Parameter metode biasa di Java selalu dievaluasi lebih dulu sebelum metode dipanggil.',
                'Regular method arguments in Java are always eagerly evaluated before the method executes.'
              ),
              t(
                'Benar! Gunakan orElseGet() untuk fallback yang mahal (seperti kueri atau alokasi objek) agar hanya berjalan bila perlu.',
                'True! Use orElseGet() for expensive fallbacks so they run lazily only when the Optional is empty.'
              ),
              t(
                'orElse() mengevaluasi argumen secara eager, sementara orElseGet() menerima Supplier yang dievaluasi lazy.',
                'orElse() evaluates eagerly, while orElseGet() takes a lazy Supplier invoked only on absence.'
              )
            ),
            qMulti(
              'java_u13_l3_q5',
              t(
                'Pilih semua metode aman pada Optional<T> untuk mengambil atau memproses nilai tanpa risiko NoSuchElementException.',
                'Select all safe Optional<T> methods that handle absent values without throwing NoSuchElementException.'
              ),
              [
                ['a', 'orElse("default")', 'orElse("default")'],
                ['b', 'orElseGet(() -> buildDefault())', 'orElseGet(() -> buildDefault())'],
                ['c', 'ifPresent(System.out::println)', 'ifPresent(System.out::println)'],
                ['d', 'get() langsung tanpa pengecekan isPresent()', 'calling get() directly without checking isPresent()'],
              ],
              ['a', 'b', 'c'],
              t(
                'Memanggil .get() pada Optional kosong langsung melempar NoSuchElementException.',
                'Calling .get() on an empty Optional immediately throws NoSuchElementException.'
              ),
              t(
                'orElse, orElseGet, dan ifPresent menangani kasus kosong secara elegan tanpa exception tak terduga.',
                'orElse, orElseGet, and ifPresent handle empty Optionals cleanly without unexpected exceptions.'
              ),
              t(
                'Hindari pemanggilan .get() mentah tanpa jaminan isi; pilih tiga metode aman lainnya.',
                'Avoid bare .get() without checking presence; choose the three safe Optional operations.'
              )
            ),
          ],
        },
        {
          id: 'java_u13_l4',
          title: t('Ujian Unit 13: Records & Switch', 'Unit 13 Checkpoint: Records & Switch'),
          subtitle: t(
            'Uji penguasaan Java Records, Text Blocks, Switch Expressions, dan Optional.',
            'Verify your mastery of Java Records, Text Blocks, Switch Expressions, and Optional.'
          ),
          questions: [
            qMatch(
              'java_u13_l4_q1',
              t(
                'Cocokkan konstruksi Java modern dengan masalah yang diselesaikannya.',
                'Match each modern Java construct with the problem it solves.'
              ),
              [
                ['record Item(String id, int qty) {}', 'DTO immutable bebas boilerplate', 'Boilerplate-free immutable DTO'],
                ['""" ... """', 'String JSON/SQL multi-baris bersih', 'Clean multi-line JSON/SQL strings'],
                ['switch (x) { case 1 -> "A"; ... }', 'Ekspresi cabang aman tanpa fall-through', 'Fall-through-free value-returning switch'],
                ['Optional.ofNullable(v)', 'Membungkus nilai yang mungkin null', 'Safely wraps a potentially null value'],
              ],
              t(
                'Hubungkan setiap sintaks khas di kiri dengan kegunaan intinya di kanan.',
                'Connect each signature syntax on the left with its primary role on the right.'
              ),
              t(
                'Empat fitur ini menjadikan kode Java modern jauh lebih ringkas, ekspresif, dan aman dari bug null.',
                'These four features make modern Java far more concise, expressive, and null-safe.'
              ),
              t(
                'Tinjau kembali: record untuk DTO, """ untuk teks multi-baris, switch panah untuk nilai cabang, Optional untuk null-safety.',
                'Review: record for DTOs, """ for multi-line text, arrow switch for branch values, Optional for null safety.'
              )
            ),
            qType(
              'java_u13_l4_q2',
              'java',
              t(
                'Ketik pemanggilan Optional untuk membungkus variabel raw yang bisa bernilai null.',
                'Type the Optional factory call wrapping a variable raw that may be null.'
              ),
              ['Optional.ofNullable(raw)', 'Optional.ofNullable(raw);'],
              t(
                'Gunakan metode statis ofNullable pada kelas Optional.',
                'Call the static ofNullable factory method on Optional.'
              ),
              t(
                'Optional.ofNullable(raw) mengembalikan Optional.empty() bila raw null, atau Optional berisi nilai bila tidak null.',
                'Optional.ofNullable(raw) returns Optional.empty() for null and a present Optional otherwise.'
              ),
              t(
                'Periksa kapitalisasi Optional.ofNullable(raw) dengan huruf besar O dan N.',
                'Check the casing of Optional.ofNullable(raw) with capital O and N.'
              ),
              { placeholder: 'Optional....(raw)' }
            ),
            qBug(
              'java_u13_l4_q3',
              t(
                'Ketuk baris yang tidak valid karena mencoba mengubah field final milik sebuah Java record.',
                'Tap the invalid line attempting to mutate a final component of a Java record.'
              ),
              [
                'record Score(String player, int points) {}',
                'Score s = new Score("Raka", 80);',
                's.points = 100;',
                'System.out.println(s.points());',
              ],
              2,
              t(
                'Komponen record bersifat private dan final sehingga tidak bisa dimutasi langsung.',
                'Record components are private and final, so they cannot be mutated directly.'
              ),
              t(
                'Baris 3 menulis s.points = 100; padahal record bersifat immutable. Buat instance baru: new Score(s.player(), 100).',
                'Line 3 tries s.points = 100; on an immutable record. Create a new instance instead.'
              ),
              t(
                'Record tidak memiliki setter dan field-nya private final; baca nilainya lewat metode s.points().',
                'Records have private final fields with no setters; read values via accessor methods like s.points().'
              )
            ),
            qPredict(
              'java_u13_l4_q4',
              t(
                'Apa hasil yang dicetak oleh switch expression berikut?',
                'What value does this Java switch expression print?'
              ),
              'int day = 6;\nString kind = switch (day) {\n  case 1, 2, 3, 4, 5 -> "Kerja";\n  case 6, 7 -> "Akhir Pekan";\n  default -> "Invalid";\n};\nSystem.out.println(kind);',
              ['Akhir Pekan', 'Kerja', 'Invalid', 'Compile Error'],
              'Akhir Pekan',
              t(
                'Nilai day adalah 6, cocok dengan label gabungan case 6, 7 ->.',
                'day is 6, matching the combined case 6, 7 -> branch.'
              ),
              t(
                'Cabang case 6, 7 -> langsung mengembalikan "Akhir Pekan" ke variabel kind tanpa perlu break.',
                'case 6, 7 -> directly yields "Akhir Pekan" to kind with no break needed.'
              ),
              t(
                'Java modern mendukung banyak nilai case dipisahkan koma dalam satu cabang panah.',
                'Modern Java supports comma-separated case constants in a single arrow branch.'
              )
            ),
            qMulti(
              'java_u13_l4_q5',
              t(
                'Pilih semua metode yang otomatis dihasilkan kompiler untuk sebuah Java record.',
                'Select all methods automatically generated by the compiler for a Java record.'
              ),
              [
                ['a', 'equals(Object o)', 'equals(Object o)'],
                ['b', 'hashCode()', 'hashCode()'],
                ['c', 'toString()', 'toString()'],
                ['d', 'setName(String v) untuk mengubah field', 'setName(String v) to mutate fields'],
              ],
              ['a', 'b', 'c'],
              t(
                'Record dirancang sebagai wadah data immutable sehingga tidak pernah menghasilkan setter.',
                'Records are immutable data carriers and never generate mutating setters.'
              ),
              t(
                'Kompiler otomatis menyertakan equals(), hashCode(), toString(), canonical constructor, dan accessor untuk tiap komponen.',
                'The compiler auto-generates equals(), hashCode(), toString(), the canonical constructor, and accessors.'
              ),
              t(
                'Setter tidak dibuat oleh record; pilih tiga metode Object standar yang otomatis dibuat.',
                'Records never generate setters; select the three standard Object methods generated automatically.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 14: Konkurensi Modern & CompletableFuture
    // =========================================================================
    buildUnit({
      id: 'java_u14',
      title: t('Konkurensi Modern & CompletableFuture', 'Modern Concurrency & CompletableFuture'),
      description: t(
        'Jalankan tugas paralel non-blocking memakai CompletableFuture, ExecutorService, dan koleksi thread-safe ConcurrentHashMap.',
        'Run non-blocking async pipelines with CompletableFuture, ExecutorService, and thread-safe ConcurrentHashMap.'
      ),
      cheatTitle: t(
        'Ringkasan Java Unit 14: Konkurensi & Async',
        'Java Unit 14 Cheat Sheet: Concurrency & Async'
      ),
      rules: [
        {
          title: t('Pipeline Asinkron CompletableFuture', 'Async Pipelines with CompletableFuture'),
          description: t(
            'Mulai komputasi latar dengan supplyAsync() lalu rangkai transformasi dengan thenApply() dan thenAccept().',
            'Start background work with supplyAsync() and chain transformations via thenApply() and thenAccept().'
          ),
          syntax: 'CompletableFuture.supplyAsync(() -> 21)\n  .thenApply(n -> n * 2);',
        },
        {
          title: t('Penanganan Error Async (exceptionally)', 'Async Error Handling (exceptionally)'),
          description: t(
            'Tangkap kegagalan pada tahap asinkron menggunakan exceptionally() agar pipeline tetap mengembalikan nilai aman.',
            'Recover from async stage failures using exceptionally() so pipelines return a safe fallback.'
          ),
          syntax: 'future.exceptionally(err -> "fallback");',
        },
        {
          title: t('Peta Aman Multi-Thread ConcurrentHashMap', 'Thread-Safe ConcurrentHashMap'),
          description: t(
            'Gunakan ConcurrentHashMap dan metode atomik seperti merge() atau computeIfAbsent() alih-alih HashMap biasa.',
            'Use ConcurrentHashMap with atomic operations like merge() or computeIfAbsent() instead of plain HashMap.'
          ),
          syntax: 'ConcurrentHashMap<String, Integer> map =\n  new ConcurrentHashMap<>();',
        },
        {
          title: t('Kelola Thread Pool dengan ExecutorService', 'Manage Pools with ExecutorService'),
          description: t(
            'Gunakan Executors dalam blok try-with-resources (Java 19+) atau panggil shutdown() agar thread tidak bocor.',
            'Wrap ExecutorService in try-with-resources (Java 19+) or call shutdown() so threads never leak.'
          ),
          syntax: 'try (ExecutorService ex =\n  Executors.newFixedThreadPool(4)) {}',
        },
      ],
      exampleTitle: t('Pipeline CompletableFuture & ConcurrentHashMap', 'CompletableFuture & ConcurrentHashMap'),
      exampleCode:
        'ConcurrentHashMap<String, Integer> hits =\n  new ConcurrentHashMap<>();\nhits.merge("api", 1, Integer::sum);\nCompletableFuture<String> job =\n  CompletableFuture.supplyAsync(() -> "Java")\n    .thenApply(String::toUpperCase)\n    .exceptionally(e -> "ERR");\nSystem.out.println(job.join());',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'java_u14_l1',
          title: t('Dasar CompletableFuture & Chaining', 'CompletableFuture Basics & Chaining'),
          subtitle: t(
            'Susun alur supplyAsync, thenApply, thenCompose, dan join dengan rapi.',
            'Build clean supplyAsync, thenApply, thenCompose, and join pipelines.'
          ),
          questions: [
            qArrange(
              'java_u14_l1_q1',
              t(
                'Susun rantai CompletableFuture yang mengambil angka 10, mengalikannya dengan 3, lalu menunggu hasilnya dengan join().',
                'Arrange a CompletableFuture chain supplying 10, multiplying by 3, and waiting with join().'
              ),
              ['CompletableFuture.supplyAsync(() -> 10)', '.thenApply(n -> n * 3)', '.join();'],
              t(
                'Mulai dengan supplyAsync untuk menghasilkan nilai awal, ubah dengan thenApply, lalu ambil dengan join().',
                'Start with supplyAsync to produce the initial value, transform via thenApply, and collect via join().'
              ),
              t(
                'supplyAsync(() -> 10).thenApply(n -> n * 3).join() menjalankan komputasi asinkron dan menghasilkan 30.',
                'supplyAsync(() -> 10).thenApply(n -> n * 3).join() runs asynchronously and evaluates to 30.'
              ),
              t(
                'Urutkan mulai dari supplyAsync(...), dilanjutkan .thenApply(...), dan ditutup .join();.',
                'Order starting with supplyAsync(...), then .thenApply(...), and ending with .join();.'
              )
            ),
            qFill(
              'java_u14_l1_q2',
              t(
                'Pilih metode CompletableFuture untuk mengubah hasil tahap sebelumnya menjadi nilai baru.',
                'Choose the CompletableFuture method that transforms a stage result into a new value.'
              ),
              'CompletableFuture.supplyAsync(() -> "bitloop").',
              '(String::toUpperCase);',
              ['thenApply', 'thenRun', 'thenWait', 'mapAsync'],
              'thenApply',
              t(
                'Mirip fungsi map() pada Stream: menerima Function<T, R> dan mengembalikan CompletableFuture<R>.',
                'Like Stream.map(): accepts a Function<T, R> and returns CompletableFuture<R>.'
              ),
              t(
                'thenApply(String::toUpperCase) memproses hasil "bitloop" menjadi CompletableFuture<String> bernilai "BITLOOP".',
                'thenApply(String::toUpperCase) maps "bitloop" into a CompletableFuture<String> holding "BITLOOP".'
              ),
              t(
                'thenRun tidak menerima nilai hasil; untuk transformasi nilai gunakan thenApply.',
                'thenRun takes a Runnable with no input value; use thenApply to transform the result.'
              )
            ),
            qType(
              'java_u14_l1_q3',
              'java',
              t(
                'Ketik pemanggilan CompletableFuture untuk memulai tugas asinkron yang mengembalikan teks "OK".',
                'Type the CompletableFuture call starting an async task that returns "OK".'
              ),
              ['CompletableFuture.supplyAsync(() -> "OK")', 'CompletableFuture.supplyAsync(() -> "OK");'],
              t(
                'Gunakan metode statis CompletableFuture.supplyAsync dengan lambda () -> "OK".',
                'Use the static method CompletableFuture.supplyAsync with lambda () -> "OK".'
              ),
              t(
                'CompletableFuture.supplyAsync(() -> "OK") menjalankan Supplier di ForkJoinPool.commonPool secara asinkron.',
                'CompletableFuture.supplyAsync(() -> "OK") runs the Supplier asynchronously on the common pool.'
              ),
              t(
                'Periksa kapitalisasi CompletableFuture.supplyAsync(() -> "OK") beserta tanda panah ->.',
                'Check casing in CompletableFuture.supplyAsync(() -> "OK") and the -> lambda arrow.'
              ),
              { placeholder: 'CompletableFuture.supplyAsync(...)' }
            ),
            qPredict(
              'java_u14_l1_q4',
              t(
                'Apa output yang dicetak oleh rantai CompletableFuture dengan exceptionally() berikut?',
                'What output does this CompletableFuture chain with exceptionally() print?'
              ),
              'String res = CompletableFuture.<String>supplyAsync(() -> {\n  throw new IllegalStateException("fail");\n}).exceptionally(ex -> "recovered").join();\nSystem.out.println(res);',
              ['recovered', 'fail', 'null', 'IllegalStateException'],
              'recovered',
              t(
                'exceptionally() menangkap exception dari tahap sebelumnya dan menggantinya dengan nilai cadangan.',
                'exceptionally() catches the upstream exception and substitutes a fallback value.'
              ),
              t(
                'Karena exceptionally() mengembalikan "recovered", pemanggilan .join() berhasil mencetak "recovered".',
                'Because exceptionally() returns "recovered", calling .join() succeeds and prints "recovered".'
              ),
              t(
                'Tanpa exceptionally(), .join() akan melempar CompletionException; dengan exceptionally(), nilainya pulih.',
                'Without exceptionally(), .join() throws CompletionException; with it, the fallback value is returned.'
              )
            ),
            qBool(
              'java_u14_l1_q5',
              t(
                'Evaluasi pernyataan mengenai perbedaan supplyAsync() dan runAsync() pada CompletableFuture.',
                'Evaluate this statement contrasting supplyAsync() and runAsync() on CompletableFuture.'
              ),
              t(
                'supplyAsync() digunakan untuk tugas asinkron yang mengembalikan nilai hasil, sedangkan runAsync() untuk tugas void (CompletableFuture<Void>).',
                'supplyAsync() is for async tasks returning a result value, while runAsync() is for void tasks (CompletableFuture<Void>).'
              ),
              true,
              t(
                'Supplier<T> memiliki nilai kembali T, sedangkan Runnable bertipe void.',
                'Supplier<T> returns a value T, whereas Runnable has a void return type.'
              ),
              t(
                'Benar! Pilih supplyAsync() saat kamu butuh nilai keluaran dan runAsync() saat hanya menjalankan efek samping.',
                'True! Choose supplyAsync() when you need a computed result and runAsync() for fire-and-forget side effects.'
              ),
              t(
                'Pernyataan ini benar: supplyAsync menerima Supplier<T> dan runAsync menerima Runnable.',
                'This is true: supplyAsync accepts a Supplier<T> while runAsync accepts a Runnable.'
              )
            ),
          ],
        },
        {
          id: 'java_u14_l2',
          title: t('ConcurrentHashMap & Operasi Atomik', 'ConcurrentHashMap & Atomic Operations'),
          subtitle: t(
            'Bagikan data antar thread dengan aman memakai ConcurrentHashMap dan metode atomik.',
            'Share state safely across threads using ConcurrentHashMap and atomic updates.'
          ),
          questions: [
            qBug(
              'java_u14_l2_q1',
              t(
                'Ketuk baris yang menyimpan nilai null ke ConcurrentHashMap sehingga melempar NullPointerException.',
                'Tap the line inserting null into ConcurrentHashMap, which throws NullPointerException.'
              ),
              [
                'ConcurrentHashMap<String, String> cache = new ConcurrentHashMap<>();',
                'cache.put("lang", "Java");',
                'cache.put("theme", null);',
                'System.out.println(cache.size());',
              ],
              2,
              t(
                'Berbeda dari HashMap biasa, ConcurrentHashMap melarang keras key maupun value bernilai null.',
                'Unlike HashMap, ConcurrentHashMap strictly forbids both null keys and null values.'
              ),
              t(
                'Baris 3 memanggil cache.put("theme", null) yang langsung melempar NullPointerException di ConcurrentHashMap.',
                'Line 3 calls cache.put("theme", null), throwing NullPointerException because ConcurrentHashMap disallows nulls.'
              ),
              t(
                'ConcurrentHashMap menolak null agar hasil get() == null selalu berarti key tidak ada, bukan nilai null yang ambigu.',
                'ConcurrentHashMap bans nulls so a null return from get() unambiguously means the key is absent.'
              )
            ),
            qMatch(
              'java_u14_l2_q2',
              t(
                'Cocokkan metode atomik ConcurrentHashMap dengan perilakunya.',
                'Match each atomic ConcurrentHashMap method with its behavior.'
              ),
              [
                ['putIfAbsent(k, v)', 'Simpan hanya jika kunci belum ada', 'Inserts only if the key is missing'],
                ['computeIfAbsent(k, fn)', 'Hitung dan simpan nilai secara lazy bila kosong', 'Lazily computes and stores value if absent'],
                ['merge(k, 1, Integer::sum)', 'Menambah penghitung secara atomik tanpa race condition', 'Atomically increments a counter without races'],
                ['getOrDefault(k, 0)', 'Baca nilai atau kembalikan 0 jika kunci tidak ada', 'Reads value or returns 0 if key is absent'],
              ],
              t(
                'Operasi atomik bawaan ConcurrentHashMap mencegah bug check-then-act antar thread.',
                'Built-in atomic ConcurrentHashMap methods eliminate check-then-act race conditions.'
              ),
              t(
                'Menggunakan putIfAbsent, computeIfAbsent, dan merge menjaga konsistensi data tanpa kunci synchronized manual.',
                'Using putIfAbsent, computeIfAbsent, and merge preserves consistency without manual synchronized locks.'
              ),
              t(
                'Perhatikan perbedaan merge (menggabungkan nilai lama dan baru) dengan computeIfAbsent (hanya berjalan bila kunci belum ada).',
                'Distinguish merge (combines existing and new values) from computeIfAbsent (runs only when key is missing).'
              )
            ),
            qMulti(
              'java_u14_l2_q3',
              t(
                'Pilih semua alasan mengapa ConcurrentHashMap lebih baik daripada HashMap untuk akses multi-thread.',
                'Select all reasons ConcurrentHashMap outperforms plain HashMap for concurrent access.'
              ),
              [
                ['a', 'Aman dibaca dan ditulis bersamaan oleh banyak thread tanpa merusak struktur bucket', 'Safe for concurrent reads and writes without corrupting internal buckets'],
                ['b', 'Menyediakan operasi gabungan atomik seperti merge() dan computeIfAbsent()', 'Provides atomic compound operations like merge() and computeIfAbsent()'],
                ['c', 'Mengizinkan penyimpanan key dan value null secara bebas', 'Allows storing null keys and null values freely'],
                ['d', 'Mengunci secara granular per bucket sehingga throughput tinggi dibanding Hashtable', 'Uses fine-grained locking for higher throughput than legacy Hashtable'],
              ],
              ['a', 'b', 'd'],
              t(
                'Ingat: ConcurrentHashMap secara tegas menolak key dan value null.',
                'Remember: ConcurrentHashMap explicitly forbids null keys and null values.'
              ),
              t(
                'Keamanan thread, metode atomik bawaan, dan penguncian granular menjadikan ConcurrentHashMap standar industri di JVM.',
                'Thread safety, atomic helpers, and fine-grained locking make ConcurrentHashMap the JVM standard.'
              ),
              t(
                'Opsi C salah karena ConcurrentHashMap tidak mengizinkan null; pilih tiga keunggulan sejatinya.',
                'Option C is false because ConcurrentHashMap forbids nulls; pick the three real strengths.'
              )
            ),
            qType(
              'java_u14_l2_q4',
              'java',
              t(
                'Ketik pemanggilan atomik pada ConcurrentHashMap counts untuk menambah nilai kunci "java" sebesar 1.',
                'Type the atomic call on ConcurrentHashMap counts to increment key "java" by 1.'
              ),
              ['counts.merge("java", 1, Integer::sum);', 'counts.merge("java", 1, Integer::sum)'],
              t(
                'Gunakan metode merge dengan tiga argumen: kunci "java", angka 1, dan Integer::sum.',
                'Use merge with three arguments: key "java", value 1, and Integer::sum.'
              ),
              t(
                'counts.merge("java", 1, Integer::sum); menyetel 1 jika belum ada atau menjumlahkan dengan nilai lama secara atomik.',
                'counts.merge("java", 1, Integer::sum); inserts 1 when absent or adds 1 atomically when present.'
              ),
              t(
                'Periksa urutan argumen merge: kunci dulu, nilai awal 1, lalu remapping function Integer::sum.',
                'Check the merge argument order: key first, initial value 1, then remapping function Integer::sum.'
              ),
              { placeholder: 'counts.merge(...);' }
            ),
            qFill(
              'java_u14_l2_q5',
              t(
                'Pilih kelas Map standar Java untuk menyimpan penghitung yang diakses bersamaan oleh banyak thread.',
                'Choose the standard Java Map implementation for counters shared concurrently across threads.'
              ),
              'Map<String, Integer> stats = new ',
              '<>();',
              ['ConcurrentHashMap', 'HashMap', 'TreeMap', 'LinkedHashMap'],
              'ConcurrentHashMap',
              t(
                'Implementasi dari paket java.util.concurrent yang memang dirancang untuk akses paralel.',
                'The java.util.concurrent implementation built specifically for parallel thread access.'
              ),
              t(
                'ConcurrentHashMap menjamin keamanan konkurensi tinggi tanpa perlu membungkus seluruh Map dalam blok synchronized.',
                'ConcurrentHashMap guarantees safe high-throughput concurrency without coarse global synchronization.'
              ),
              t(
                'HashMap, TreeMap, dan LinkedHashMap tidak thread-safe bila dimodifikasi bersamaan dari banyak thread.',
                'HashMap, TreeMap, and LinkedHashMap are not thread-safe under concurrent mutations.'
              )
            ),
          ],
        },
        {
          id: 'java_u14_l3',
          title: t('ExecutorService & Penggabungan Tugas', 'ExecutorService & Combining Futures'),
          subtitle: t(
            'Kelola siklus hidup thread pool dan gabungkan hasil paralel dengan allOf serta thenCombine.',
            'Manage thread pool lifecycles and combine parallel results with allOf and thenCombine.'
          ),
          questions: [
            qPredict(
              'java_u14_l3_q1',
              t(
                'Apa output dari penggabungan dua CompletableFuture menggunakan thenCombine berikut?',
                'What does combining these two CompletableFutures with thenCombine print?'
              ),
              'var a = CompletableFuture.completedFuture(15);\nvar b = CompletableFuture.completedFuture(25);\nint sum = a.thenCombine(b, Integer::sum).join();\nSystem.out.println(sum);',
              ['40', '15', '25', '1525'],
              '40',
              t(
                'thenCombine menunggu kedua future selesai lalu menggabungkan hasilnya memakai BiFunction Integer::sum.',
                'thenCombine waits for both futures and merges their results via BiFunction Integer::sum.'
              ),
              t(
                '15 dan 25 digabungkan oleh Integer::sum menghasilkan 40 setelah kedua future selesai.',
                '15 and 25 are summed by Integer::sum to produce 40 once both futures complete.'
              ),
              t(
                'Integer::sum melakukan penjumlahan aritmetika 15 + 25 = 40, bukan penggabungan string.',
                'Integer::sum performs numeric addition 15 + 25 = 40, not string concatenation.'
              )
            ),
            qBug(
              'java_u14_l3_q2',
              t(
                'Ketuk baris yang lupa menghentikan ExecutorService sehingga JVM bisa terus menggantung (tidak keluar).',
                'Tap the line where missing pool shutdown leaves non-daemon worker threads alive.'
              ),
              [
                'ExecutorService pool = Executors.newFixedThreadPool(2);',
                'Future<Integer> f = pool.submit(() -> 42);',
                'System.out.println(f.get());',
                '// lupa memanggil pool.shutdown() di akhir',
              ],
              3,
              t(
                'Fixed thread pool memakai non-daemon thread; tanpa shutdown() atau try-with-resources, aplikasi tidak berhenti.',
                'Fixed thread pools use non-daemon threads; without shutdown() or try-with-resources, the JVM stays open.'
              ),
              t(
                'Baris 4 menunjukkan tidak adanya pool.shutdown(); bungkus ExecutorService dalam try-with-resources atau panggil shutdown().',
                'Line 4 highlights the missing pool.shutdown(); wrap ExecutorService in try-with-resources or call shutdown().'
              ),
              t(
                'Selalu tutup ExecutorService dengan try-with-resources (Java 19+) atau blok finally { pool.shutdown(); }.',
                'Always close ExecutorService via try-with-resources (Java 19+) or a finally { pool.shutdown(); } block.'
              )
            ),
            qArrange(
              'java_u14_l3_q3',
              t(
                'Susun blok try-with-resources Java 21 yang menjalankan tugas di virtual thread executor.',
                'Arrange a Java 21 try-with-resources block running work on a virtual thread executor.'
              ),
              ['try (var ex =', 'Executors.newVirtualThreadPerTaskExecutor()) {', 'ex.submit(() -> work());', '}'],
              t(
                'Java 19+ menjadikan ExecutorService mengimplementasikan AutoCloseable sehingga langsung tertutup saat keluar dari try.',
                'Java 19+ makes ExecutorService AutoCloseable so it automatically shuts down and awaits tasks on exit.'
              ),
              t(
                'try (var ex = Executors.newVirtualThreadPerTaskExecutor()) otomatis menunggu semua tugas selesai sebelum menutup blok.',
                'try (var ex = Executors.newVirtualThreadPerTaskExecutor()) automatically waits for submitted tasks to finish.'
              ),
              t(
                'Urutkan mulai dari try (var ex =, diikuti Executors.newVirtualThreadPerTaskExecutor()) {, lalu ex.submit(...), dan }.',
                'Order from try (var ex =, then Executors.newVirtualThreadPerTaskExecutor()) {, then ex.submit(...), and }.'
              )
            ),
            qBool(
              'java_u14_l3_q4',
              t(
                'Evaluasi pernyataan mengenai pemanggilan CompletableFuture.allOf(f1, f2).join().',
                'Evaluate this statement about calling CompletableFuture.allOf(f1, f2).join().'
              ),
              t(
                'CompletableFuture.allOf(f1, f2).join() menunggu seluruh future di dalamnya selesai tanpa memblokir eksekusi paralel antara f1 dan f2.',
                'CompletableFuture.allOf(f1, f2).join() waits for every supplied future to finish while letting f1 and f2 run concurrently.'
              ),
              true,
              t(
                'allOf menggabungkan titik tunggu (barrier) setelah semua tugas asinkron diluncurkan bersamaan.',
                'allOf acts as a completion barrier after all async tasks have been launched in parallel.'
              ),
              t(
                'Benar! f1 dan f2 berjalan paralel, dan allOf().join() memastikan keduanya selesai sebelum kita membaca masing-masing nilainya.',
                'True! f1 and f2 execute in parallel, and allOf().join() waits until both complete.'
              ),
              t(
                'allOf sangat ideal untuk menjalankan beberapa panggilan independen secara paralel lalu mengumpulkan hasilnya.',
                'allOf is ideal for fanning out independent tasks in parallel and collecting results afterward.'
              )
            ),
            qMulti(
              'java_u14_l3_q5',
              t(
                'Pilih semua praktik terbaik dalam menulis kode konkurensi modern di Java.',
                'Select all best practices for writing modern concurrent Java code.'
              ),
              [
                ['a', 'Gunakan ExecutorService di dalam try-with-resources agar bersih saat selesai', 'Use ExecutorService inside try-with-resources for automatic cleanup'],
                ['b', 'Hindari memodifikasi HashMap bersama dari banyak thread tanpa sinkronisasi', 'Avoid mutating a shared plain HashMap from multiple threads'],
                ['c', 'Tangani kegagalan tahap async dengan exceptionally() atau handle()', 'Handle async stage errors with exceptionally() or handle()'],
                ['d', 'Buat ribuan thread OS baru secara manual dengan new Thread().start() tanpa batas', 'Spawn thousands of unbounded OS threads manually with new Thread().start()'],
              ],
              ['a', 'b', 'c'],
              t(
                'Membuat ribuan OS thread tanpa batas menghabiskan memori stack dengan cepat; gunakan pool atau virtual threads.',
                'Spawning unbounded OS threads exhausts stack memory fast; use thread pools or virtual threads.'
              ),
              t(
                'Auto-close ExecutorService, koleksi thread-safe, dan penanganan error async adalah fondasi konkurensi andal.',
                'Auto-closed executors, thread-safe collections, and async error handling are pillars of reliable concurrency.'
              ),
              t(
                'Hindari new Thread() tanpa batas; pilih tiga praktik konkurensi terstruktur lainnya.',
                'Avoid unbounded manual OS threads; choose the three structured concurrency practices.'
              )
            ),
          ],
        },
        {
          id: 'java_u14_l4',
          title: t('Ujian Unit 14: Konkurensi Modern', 'Unit 14 Checkpoint: Modern Concurrency'),
          subtitle: t(
            'Uji penguasaan CompletableFuture, ConcurrentHashMap, dan ExecutorService.',
            'Test your command of CompletableFuture, ConcurrentHashMap, and ExecutorService.'
          ),
          questions: [
            qMatch(
              'java_u14_l4_q1',
              t(
                'Cocokkan API konkurensi Java dengan peran utamanya.',
                'Match each Java concurrency API with its primary role.'
              ),
              [
                ['CompletableFuture.supplyAsync', 'Menjalankan tugas asinkron yang mengembalikan nilai', 'Runs an async task returning a value'],
                ['thenCombine', 'Menggabungkan hasil dua future paralel', 'Combines results of two parallel futures'],
                ['ConcurrentHashMap', 'Peta kunci-nilai aman untuk banyak thread', 'Thread-safe key-value map for concurrency'],
                ['ExecutorService', 'Mengelola antrean tugas dan siklus hidup thread', 'Manages task queues and thread lifecycle'],
              ],
              t(
                'Hubungkan masing-masing kelas atau metode java.util.concurrent dengan tanggung jawabnya.',
                'Link each java.util.concurrent class or method to its core responsibility.'
              ),
              t(
                'Empat komponen ini menjadi tulang punggung pemrosesan paralel yang aman di aplikasi Java modern.',
                'These four building blocks form the backbone of safe parallel execution in modern Java.'
              ),
              t(
                'Tinjau kembali perbedaan supplyAsync, thenCombine, ConcurrentHashMap, dan ExecutorService.',
                'Review the roles of supplyAsync, thenCombine, ConcurrentHashMap, and ExecutorService.'
              )
            ),
            qType(
              'java_u14_l4_q2',
              'java',
              t(
                'Ketik metode CompletableFuture untuk menutup sebuah ExecutorService bernama pool secara tertib.',
                'Type the method call to gracefully shut down an ExecutorService named pool.'
              ),
              ['pool.shutdown();', 'pool.shutdown()'],
              t(
                'Panggil metode shutdown() pada variabel pool.',
                'Call the shutdown() method on pool.'
              ),
              t(
                'pool.shutdown(); berhenti menerima tugas baru sambil menyelesaikan tugas yang sedang berjalan dengan tertib.',
                'pool.shutdown(); stops accepting new tasks while letting active tasks complete cleanly.'
              ),
              t(
                'Periksa ejaan pool.shutdown(); dengan tanda kurung dan titik koma.',
                'Check the exact spelling of pool.shutdown(); with parentheses and semicolon.'
              ),
              { placeholder: 'pool....();' }
            ),
            qBug(
              'java_u14_l4_q3',
              t(
                'Ketuk baris yang menyebabkan race condition karena memakai koleksi tidak thread-safe pada tugas paralel.',
                'Tap the line introducing a race condition via a non-thread-safe map in parallel tasks.'
              ),
              [
                'Map<String, Integer> scores = new HashMap<>();',
                'try (var ex = Executors.newFixedThreadPool(4)) {',
                '  ex.submit(() -> scores.put("a", 1));',
                '  ex.submit(() -> scores.put("b", 2));',
                '}',
              ],
              0,
              t(
                'Periksa implementasi Map yang dipakai di baris pertama ketika dua thread memanggil put() bersamaan.',
                'Check the Map implementation on line 1 when two worker threads call put() concurrently.'
              ),
              t(
                'Baris 1 memakai HashMap biasa yang tidak thread-safe; ganti dengan new ConcurrentHashMap<>().',
                'Line 1 uses a plain HashMap, which is not thread-safe; replace it with new ConcurrentHashMap<>().'
              ),
              t(
                'Selalu gunakan ConcurrentHashMap bila sebuah Map dibagikan dan diubah oleh beberapa thread.',
                'Always use ConcurrentHashMap whenever a Map is shared and mutated across multiple threads.'
              )
            ),
            qPredict(
              'java_u14_l4_q4',
              t(
                'Apa output yang dicetak oleh rantai CompletableFuture berikut?',
                'What output is printed by this CompletableFuture pipeline?'
              ),
              'int out = CompletableFuture.supplyAsync(() -> "Java")\n  .thenApply(String::length)\n  .thenApply(len -> len * 10)\n  .join();\nSystem.out.println(out);',
              ['40', '4', 'Java10', 'Error'],
              '40',
              t(
                'Panjang string "Java" adalah 4, lalu dikalikan 10 pada tahap thenApply kedua.',
                'The length of "Java" is 4, then multiplied by 10 in the second thenApply stage.'
              ),
              t(
                'Tahap 1 menghasilkan "Java", tahap 2 menghasilkan 4, tahap 3 menghasilkan 40, dan join() mengambil 40.',
                'Stage 1 yields "Java", stage 2 maps to 4, stage 3 multiplies to 40, and join() returns 40.'
              ),
              t(
                'Ikuti setiap langkah transformasi thenApply secara berurutan: "Java" -> 4 -> 40.',
                'Trace each thenApply step sequentially: "Java" -> 4 -> 40.'
              )
            ),
            qMulti(
              'java_u14_l4_q5',
              t(
                'Pilih semua metode CompletableFuture yang digunakan untuk merangkai atau menyatukan tahap asinkron.',
                'Select all CompletableFuture methods used to chain or combine async stages.'
              ),
              [
                ['a', 'thenApply', 'thenApply'],
                ['b', 'thenCompose', 'thenCompose'],
                ['c', 'thenCombine', 'thenCombine'],
                ['d', 'sleepForever', 'sleepForever'],
              ],
              ['a', 'b', 'c'],
              t(
                'thenApply mengubah nilai, thenCompose meratakan future bersarang, dan thenCombine menyatukan dua future.',
                'thenApply transforms values, thenCompose flattens nested futures, and thenCombine merges two futures.'
              ),
              t(
                'Ketiga metode standar tersebut memungkinkan komposisi alur asinkron yang bersih tanpa callback bersarang.',
                'Those three standard methods enable clean async composition without nested callback pyramids.'
              ),
              t(
                'sleepForever bukan metode Java; pilih thenApply, thenCompose, dan thenCombine.',
                'sleepForever does not exist in Java; pick thenApply, thenCompose, and thenCombine.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 15: Anotasi, Refleksi & Kualitas JVM
    // =========================================================================
    buildUnit({
      id: 'java_u15',
      title: t('Anotasi, Refleksi & Kualitas JVM', 'Annotations, Reflection & JVM Quality'),
      description: t(
        'Kuasai anotasi bawaan (@Override, @Deprecated), custom @interface, dasar refleksi, serta manajemen sumber daya try-with-resources dan AutoCloseable.',
        'Master built-in annotations (@Override, @Deprecated), custom @interface, reflection basics, try-with-resources, and AutoCloseable.'
      ),
      cheatTitle: t(
        'Ringkasan Java Unit 15: Anotasi & AutoCloseable',
        'Java Unit 15 Cheat Sheet: Annotations & AutoCloseable'
      ),
      rules: [
        {
          title: t('Anotasi Standar @Override & @Deprecated', 'Built-in @Override & @Deprecated'),
          description: t(
            '@Override meminta kompiler memverifikasi tanda tangan metode induk; @Deprecated menandai API lama.',
            '@Override asks the compiler to verify parent method signatures; @Deprecated flags retiring APIs.'
          ),
          syntax: '@Override\npublic String toString() { return "OK"; }',
        },
        {
          title: t('Membuat Anotasi Kustom (@interface)', 'Custom Annotations (@interface)'),
          description: t(
            'Deklarasikan anotasi baru dengan @interface serta @Retention(RetentionPolicy.RUNTIME) bila dibaca via refleksi.',
            'Declare custom annotations with @interface and @Retention(RetentionPolicy.RUNTIME) for runtime reflection.'
          ),
          syntax: '@Retention(RetentionPolicy.RUNTIME)\n@interface Audit { String role(); }',
        },
        {
          title: t('Manajemen Resource try-with-resources', 'Resource Safety with try-with-resources'),
          description: t(
            'Objek yang mengimplementasikan AutoCloseable otomatis memanggil close() saat keluar dari blok try.',
            'Any object implementing AutoCloseable automatically invokes close() upon leaving the try block.'
          ),
          syntax: 'try (var res = openStream()) {\n  res.read();\n}',
        },
        {
          title: t('Kontrak AutoCloseable Kustom', 'Custom AutoCloseable Contract'),
          description: t(
            'Implementasikan AutoCloseable dan metode close() agar resource kustom aman dari kebocoran file atau koneksi.',
            'Implement AutoCloseable and close() so custom resources never leak file handles or connections.'
          ),
          syntax: 'class Session implements AutoCloseable {\n  public void close() {}\n}',
        },
      ],
      exampleTitle: t('Anotasi Kustom & AutoCloseable JVM', 'Custom Annotation & JVM AutoCloseable'),
      exampleCode:
        '@Retention(RetentionPolicy.RUNTIME)\n@interface Tag { String value(); }\n\n@Tag("core")\nclass Guard implements AutoCloseable {\n  @Override\n  public void close() { System.out.println("Closed"); }\n}',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'java_u15_l1',
          title: t('Anotasi Standar & Custom @interface', 'Built-in & Custom @interface Annotations'),
          subtitle: t(
            'Gunakan @Override, @Deprecated, @Target, dan @Retention secara tepat.',
            'Apply @Override, @Deprecated, @Target, and @Retention accurately.'
          ),
          questions: [
            qArrange(
              'java_u15_l1_q1',
              t(
                'Susun deklarasi anotasi kustom @interface bernama Metric dengan elemen String name().',
                'Arrange a custom @interface annotation named Metric with element String name().'
              ),
              ['@Retention(RetentionPolicy.RUNTIME)', '@interface Metric {', 'String name();', '}'],
              t(
                'Letakkan meta-anotasi @Retention di atas deklarasi @interface Metric { ... }.',
                'Place the @Retention meta-annotation above the @interface Metric { ... } declaration.'
              ),
              t(
                'RetentionPolicy.RUNTIME memastikan anotasi @Metric tetap tersimpan di bytecode dan dapat dibaca saat runtime.',
                'RetentionPolicy.RUNTIME keeps @Metric in bytecode so frameworks or reflection can inspect it at runtime.'
              ),
              t(
                'Urutkan mulai dari @Retention(...), lalu @interface Metric {, elemen String name();, dan tutup }.',
                'Order from @Retention(...), then @interface Metric {, member String name();, and closing }.'
              )
            ),
            qFill(
              'java_u15_l1_q2',
              t(
                'Pilih kata kunci Java untuk mendeklarasikan tipe anotasi kustom baru.',
                'Choose the Java keyword sequence used to declare a new custom annotation type.'
              ),
              'public ',
              ' Tracked { String owner() default "core"; }',
              ['@interface', 'annotation', 'interface', '@class'],
              '@interface',
              t(
                'Di Java, deklarasi anotasi memakai simbol @ tepat sebelum kata kunci interface.',
                'In Java, annotation declarations place an @ symbol directly before interface.'
              ),
              t(
                'public @interface Tracked membuat tipe anotasi baru yang dapat dipasang sebagai @Tracked.',
                'public @interface Tracked defines a new annotation type usable as @Tracked.'
              ),
              t(
                'Java tidak memiliki kata kunci annotation atau @class; gunakan @interface.',
                'Java has no annotation or @class keyword; always declare custom annotations with @interface.'
              )
            ),
            qType(
              'java_u15_l1_q3',
              'java',
              t(
                'Ketik anotasi standar Java yang diletakkan di atas metode untuk memastikan metode benar-benar menimpa metode kelas induk.',
                'Type the built-in Java annotation verifying a method genuinely overrides a superclass method.'
              ),
              ['@Override'],
              t(
                'Diawali tanda @ dan kata Override dengan huruf O kapital.',
                'Starts with @ followed by Override with a capital O.'
              ),
              t(
                '@Override membuat kompiler langsung melaporkan error jika nama atau parameter metode salah ketik.',
                '@Override makes the compiler catch typos in overridden method names or parameter lists immediately.'
              ),
              t(
                'Pastikan menulis @Override tepat dengan huruf kapital O dan tanpa tanda kurung.',
                'Write @Override with a capital O and no parentheses.'
              ),
              { placeholder: '@...' }
            ),
            qPredict(
              'java_u15_l1_q4',
              t(
                'Apa yang terjadi saat kompilasi jika @Override dipasang pada metode yang salah ketik nama (toSting)?',
                'What happens at compile time when @Override is placed on a misspelled method (toSting)?'
              ),
              'class Box {\n  @Override\n  public String toSting() { return "Box"; }\n}',
              [
                'Kompiler langsung gagal dan melaporkan error karena toSting tidak ada di Object',
                'Program terkompilasi normal dan menimpa toString() secara otomatis',
                'JVM memperbaiki nama metode saat runtime',
                'Anotasi @Override diabaikan tanpa peringatan',
              ],
              'Kompiler langsung gagal dan melaporkan error karena toSting tidak ada di Object',
              t(
                'Tugas utama @Override adalah menangkap salah ketik tanda tangan metode sejak tahap kompilasi.',
                'The main job of @Override is catching signature typos at compile time.'
              ),
              t(
                'Karena java.lang.Object tidak memiliki toSting(), @Override segera menghentikan kompilasi dan menyelamatkanmu dari bug tersembunyi.',
                'Because java.lang.Object has no toSting(), @Override fails compilation early and prevents a subtle bug.'
              ),
              t(
                '@Override tidak mengubah nama metode secara ajaib; ia memvalidasi tanda tangan metode saat kompilasi.',
                '@Override never renames methods; it strictly enforces that a matching supertype method exists.'
              )
            ),
            qBool(
              'java_u15_l1_q5',
              t(
                'Evaluasi pernyataan mengenai @Deprecated(since = "2.0", forRemoval = true) di Java modern.',
                'Evaluate this statement about @Deprecated(since = "2.0", forRemoval = true) in modern Java.'
              ),
              t(
                'Anotasi @Deprecated memberi peringatan kepada pengembang dan IDE bahwa API akan ditinggalkan tanpa langsung merusak kompilasi kode pemanggil.',
                '@Deprecated warns developers and IDEs that an API is retiring without immediately breaking existing callers.'
              ),
              true,
              t(
                '@Deprecated menyediakan jalur migrasi halus dengan informasi versi since dan rencana penghapusan forRemoval.',
                '@Deprecated provides a smooth migration signal with since version metadata and forRemoval intent.'
              ),
              t(
                'Benar! Kompiler menampilkan deprecation warning sehingga tim punya waktu bermigrasi ke API pengganti.',
                'True! The compiler emits deprecation warnings so teams can migrate smoothly to replacement APIs.'
              ),
              t(
                'Pernyataan ini benar: @Deprecated memicu peringatan kompilasi, bukan error kompilasi fatal.',
                'This statement is true: @Deprecated emits warnings rather than breaking builds immediately.'
              )
            ),
          ],
        },
        {
          id: 'java_u15_l2',
          title: t('try-with-resources & AutoCloseable', 'try-with-resources & AutoCloseable'),
          subtitle: t(
            'Cegah kebocoran file, stream, dan koneksi dengan penutupan resource deterministik.',
            'Prevent file, stream, and connection leaks with deterministic resource closing.'
          ),
          questions: [
            qBug(
              'java_u15_l2_q1',
              t(
                'Ketuk baris yang menyebabkan kelas DbSession tidak bisa dipakai di dalam try-with-resources.',
                'Tap the line preventing DbSession from being used inside try-with-resources.'
              ),
              [
                'class DbSession {',
                '  public void query() { System.out.println("run"); }',
                '  public void close() { System.out.println("done"); }',
                '}',
              ],
              0,
              t(
                'Punya metode close() saja belum cukup di Java; kelas harus mendeklarasikan kontrak interface tertentu.',
                'Having a close() method alone is not enough in Java; the class must implement a specific interface.'
              ),
              t(
                'Baris 1 tidak mengimplementasikan AutoCloseable; ubah menjadi class DbSession implements AutoCloseable.',
                'Line 1 omits implements AutoCloseable; change it to class DbSession implements AutoCloseable.'
              ),
              t(
                'Java memakai nominal typing: try-with-resources hanya menerima tipe yang implements AutoCloseable.',
                'Java uses nominal typing: try-with-resources strictly requires implements AutoCloseable.'
              )
            ),
            qMatch(
              'java_u15_l2_q2',
              t(
                'Cocokkan konsep manajemen resource dan refleksi JVM dengan fungsinya.',
                'Match each JVM resource or reflection concept with its role.'
              ),
              [
                ['AutoCloseable', 'Interface dengan metode close() untuk try-with-resources', 'Interface defining close() for try-with-resources'],
                ['RetentionPolicy.RUNTIME', 'Menjaga anotasi terbaca saat runtime lewat refleksi', 'Keeps annotation readable at runtime via reflection'],
                ['Class<?>::getAnnotation', 'Membaca metadata anotasi yang terpasang pada kelas', 'Reads an annotation instance attached to a class'],
                ['@Target(ElementType.METHOD)', 'Membatasi anotasi agar hanya dipasang di metode', 'Restricts an annotation to methods only'],
              ],
              t(
                'Bedakan meta-anotasi (@Retention, @Target), API refleksi (getAnnotation), dan kontrak resource (AutoCloseable).',
                'Distinguish meta-annotations (@Retention, @Target), reflection (getAnnotation), and resource safety (AutoCloseable).'
              ),
              t(
                'Memahami keempat konsep ini menjelaskan cara kerja framework Java modern serta praktik resource safety JVM.',
                'Understanding these four concepts explains how modern Java frameworks and JVM resource management work.'
              ),
              t(
                'Periksa kembali: @Target membatasi lokasi, @Retention mengatur masa hidup, AutoCloseable mengatur close() otomatis.',
                'Review: @Target restricts placement, @Retention controls lifetime, AutoCloseable powers automatic close().'
              )
            ),
            qMulti(
              'java_u15_l2_q3',
              t(
                'Pilih semua pernyataan yang benar mengenai blok try-with-resources di Java.',
                'Select all true statements about try-with-resources in Java.'
              ),
              [
                ['a', 'Otomatis memanggil close() meskipun exception dilempar di dalam blok try', 'Automatically calls close() even if an exception is thrown inside try'],
                ['b', 'Mendukung deklarasi lebih dari satu resource dipisahkan titik koma (;)', 'Supports declaring multiple resources separated by semicolons (;)'],
                ['c', 'Menutup beberapa resource dalam urutan terbalik dari urutan pembuatannya', 'Closes multiple resources in reverse order of their declaration'],
                ['d', 'Hanya bekerja pada kelas yang mewarisi java.lang.String', 'Works only on classes extending java.lang.String'],
              ],
              ['a', 'b', 'c'],
              t(
                'try-with-resources bekerja pada semua tipe AutoCloseable, bukan hanya String.',
                'try-with-resources works for any AutoCloseable type, definitely not String.'
              ),
              t(
                'Penutupan otomatis saat error, dukungan multi-resource, dan urutan tutup LIFO membuat try-with-resources sangat andal.',
                'Automatic cleanup on failure, multi-resource support, and LIFO closing order make try-with-resources rock-solid.'
              ),
              t(
                'Opsi D salah karena String bukan AutoCloseable; pilih tiga sifat asli try-with-resources.',
                'Option D is false because String is not AutoCloseable; select the three true behaviors.'
              )
            ),
            qType(
              'java_u15_l2_q4',
              'java',
              t(
                'Ketik nama interface standar Java yang harus diimplementasikan agar kelas dapat dipakai di try-with-resources.',
                'Type the standard Java interface a class must implement for try-with-resources.'
              ),
              ['AutoCloseable'],
              t(
                'Gabungan kata Auto dan Closeable dengan huruf A dan C kapital.',
                'Combines Auto and Closeable with capital A and C.'
              ),
              t(
                'java.lang.AutoCloseable mendefinisikan satu metode void close() yang otomatis dipanggil oleh try-with-resources.',
                'java.lang.AutoCloseable declares the void close() method invoked automatically by try-with-resources.'
              ),
              t(
                'Perhatikan ejaan AutoCloseable memakai huruf e sebelum able (Closeable).',
                'Watch the exact spelling AutoCloseable with the letter e before able.'
              ),
              { placeholder: 'Auto...' }
            ),
            qFill(
              'java_u15_l2_q5',
              t(
                'Lengkapi RetentionPolicy agar anotasi kustom tetap bisa dibaca lewat refleksi saat program berjalan.',
                'Complete the RetentionPolicy so a custom annotation remains readable via reflection at runtime.'
              ),
              '@Retention(RetentionPolicy.',
              ')\n@interface ApiRoute {}',
              ['RUNTIME', 'SOURCE', 'CLASS', 'COMPILE'],
              'RUNTIME',
              t(
                'Ada tiga nilai resmi: SOURCE (dibuang saat kompilasi), CLASS (tidak dimuat JVM), dan satu nilai untuk runtime.',
                'The three official values are SOURCE, CLASS, and the one retained at runtime.'
              ),
              t(
                'RetentionPolicy.RUNTIME mempertahankan anotasi di memori JVM agar getAnnotation() dapat membacanya.',
                'RetentionPolicy.RUNTIME preserves the annotation in the JVM so getAnnotation() can read it.'
              ),
              t(
                'SOURCE dan CLASS tidak dapat dibaca melalui refleksi saat runtime; pilih RUNTIME.',
                'SOURCE and CLASS are unavailable to runtime reflection; choose RUNTIME.'
              )
            ),
          ],
        },
        {
          id: 'java_u15_l3',
          title: t('Refleksi Aman & Kualitas JVM', 'Safe Reflection & JVM Quality'),
          subtitle: t(
            'Inspeksi anotasi saat runtime dan terapkan kebiasaan kualitas memori JVM.',
            'Inspect annotations at runtime and apply clean JVM memory and resource habits.'
          ),
          questions: [
            qPredict(
              'java_u15_l3_q1',
              t(
                'Dalam urutan apa metode close() dipanggil ketika blok try-with-resources berikut selesai?',
                'In what order are close() methods called when this try-with-resources block exits?'
              ),
              'try (var a = new Res("A"); var b = new Res("B")) {\n  System.out.println("work");\n}',
              ['work lalu close B lalu close A', 'work lalu close A lalu close B', 'close A lalu close B lalu work', 'Hanya close B yang dipanggil'],
              'work lalu close B lalu close A',
              t(
                'Resource yang dibuka terakhir ditutup paling dulu (urutan LIFO / terbalik).',
                'The last opened resource is closed first (reverse LIFO order).'
              ),
              t(
                'Blok mencetak "work", lalu menutup b terlebih dahulu (karena mungkin bergantung pada a), baru menutup a.',
                'The block prints "work", closes b first (since it may wrap a), and then closes a.'
              ),
              t(
                'Urutan tutup terbalik (B dulu, baru A) mencegah stream luar gagal flush saat stream dalam sudah ditutup.',
                'Reverse closing order (B then A) prevents outer wrappers from failing when inner streams close.'
              )
            ),
            qBug(
              'java_u15_l3_q2',
              t(
                'Ketuk baris yang menyebabkan refleksi getAnnotation(Info.class) selalu mengembalikan null saat runtime.',
                'Tap the line causing getAnnotation(Info.class) to always return null at runtime.'
              ),
              [
                '@Retention(RetentionPolicy.SOURCE)',
                '@interface Info { String author(); }',
                '@Info(author = "Rani") class App {}',
                'Info meta = App.class.getAnnotation(Info.class);',
              ],
              0,
              t(
                'Periksa RetentionPolicy pada baris pertama; apakah anotasi SOURCE disimpan sampai runtime?',
                'Inspect RetentionPolicy on line 1; is a SOURCE annotation kept at runtime?'
              ),
              t(
                'Baris 1 memakai RetentionPolicy.SOURCE yang dibuang saat kompilasi; ubah ke RetentionPolicy.RUNTIME agar refleksi dapat membacanya.',
                'Line 1 sets RetentionPolicy.SOURCE, discarded at compile time; switch to RetentionPolicy.RUNTIME.'
              ),
              t(
                'Anotasi yang ingin dibaca dengan getAnnotation() saat runtime wajib menggunakan RetentionPolicy.RUNTIME.',
                'Annotations queried via getAnnotation() at runtime must declare RetentionPolicy.RUNTIME.'
              )
            ),
            qArrange(
              'java_u15_l3_q3',
              t(
                'Susun ekspresi refleksi untuk membaca anotasi @Role dari kelas UserService.',
                'Arrange the reflection statement reading the @Role annotation from UserService.'
              ),
              ['Role role =', 'UserService.class', '.getAnnotation(', 'Role.class);'],
              t(
                'Akses literal kelas UserService.class lalu panggil .getAnnotation(Role.class).',
                'Use the class literal UserService.class and invoke .getAnnotation(Role.class).'
              ),
              t(
                'UserService.class.getAnnotation(Role.class) mengembalikan instance anotasi @Role jika terpasang, atau null jika tidak.',
                'UserService.class.getAnnotation(Role.class) returns the attached @Role instance or null if absent.'
              ),
              t(
                'Urutkan mulai dari Role role =, lalu UserService.class, .getAnnotation(, dan Role.class);.',
                'Order from Role role =, then UserService.class, .getAnnotation(, and Role.class);.'
              )
            ),
            qBool(
              'java_u15_l3_q4',
              t(
                'Evaluasi pernyataan mengenai pengumpulan sampah (Garbage Collection) dan penutupan file di JVM.',
                'Evaluate this statement about JVM Garbage Collection and closing file handles.'
              ),
              t(
                'Karena JVM memiliki Garbage Collector, kita tidak perlu menutup file atau koneksi database dengan try-with-resources.',
                'Because the JVM has a Garbage Collector, we never need to close files or database connections with try-with-resources.'
              ),
              false,
              t(
                'GC hanya membebaskan memori heap secara tidak deterministik, bukan menutup file descriptor OS secara segera.',
                'GC only reclaims heap memory non-deterministically; it does not promptly release OS file descriptors.'
              ),
              t(
                'Salah! Menunggu GC bisa membuat file handle dan koneksi habis. Selalu tutup resource eksternal memakai try-with-resources.',
                'False! Relying on GC exhausts OS file handles and sockets. Always close external resources with try-with-resources.'
              ),
              t(
                'Garbage Collection mengelola memori heap, tetapi resource sistem (file, socket, koneksi DB) wajib ditutup eksplisit.',
                'GC manages heap memory, whereas OS resources (files, sockets, DB connections) must be explicitly closed.'
              )
            ),
            qMulti(
              'java_u15_l3_q5',
              t(
                'Pilih semua target valid yang dapat dipakai bersama meta-anotasi @Target(ElementType....).',
                'Select all valid ElementType constants usable with @Target(...).'
              ),
              [
                ['a', 'ElementType.TYPE (kelas, interface, record, enum)', 'ElementType.TYPE (class, interface, record, enum)'],
                ['b', 'ElementType.METHOD (metode)', 'ElementType.METHOD (method)'],
                ['c', 'ElementType.FIELD (field kelas)', 'ElementType.FIELD (class field)'],
                ['d', 'ElementType.LOOP (perulangan for/while)', 'ElementType.LOOP (for/while loops)'],
              ],
              ['a', 'b', 'c'],
              t(
                'Java tidak mendukung pemasangan anotasi pada pernyataan loop for atau while.',
                'Java does not support annotating for or while loop statements.'
              ),
              t(
                'ElementType.TYPE, METHOD, dan FIELD adalah target anotasi yang paling sering digunakan di Java.',
                'ElementType.TYPE, METHOD, and FIELD are the most common Java annotation targets.'
              ),
              t(
                'ElementType.LOOP tidak ada di API standar Java; pilih TYPE, METHOD, dan FIELD.',
                'ElementType.LOOP does not exist in standard Java; choose TYPE, METHOD, and FIELD.'
              )
            ),
          ],
        },
        {
          id: 'java_u15_l4',
          title: t('Ujian Unit 15: Anotasi & Kualitas JVM', 'Unit 15 Checkpoint: Annotations & JVM Quality'),
          subtitle: t(
            'Uji penguasaan anotasi bawaan, custom @interface, refleksi, dan AutoCloseable.',
            'Verify your mastery of built-in annotations, custom @interface, reflection, and AutoCloseable.'
          ),
          questions: [
            qMatch(
              'java_u15_l4_q1',
              t(
                'Cocokkan anotasi atau kontrak Java dengan manfaat utamanya.',
                'Match each Java annotation or contract with its main benefit.'
              ),
              [
                ['@Override', 'Mencegah salah ketik saat menimpa metode induk', 'Catches typos when overriding parent methods'],
                ['@Deprecated', 'Memberi sinyal API lama akan digantikan', 'Signals a legacy API is slated for replacement'],
                ['@interface', 'Mendefinisikan tipe anotasi kustom baru', 'Declares a brand-new custom annotation type'],
                ['AutoCloseable', 'Mengaktifkan penutupan otomatis di try-with-resources', 'Enables automatic closing in try-with-resources'],
              ],
              t(
                'Cocokkan setiap fitur dengan peran spesifiknya pada kompilasi atau runtime JVM.',
                'Pair each feature with its specific compile-time or runtime JVM role.'
              ),
              t(
                'Keempat elemen ini menjaga kualitas kode, dokumentasi API, dan keamanan resource pada aplikasi Java.',
                'These four elements safeguard code quality, API clarity, and resource safety in Java apps.'
              ),
              t(
                'Tinjau kembali: @Override untuk verifikasi override, @Deprecated untuk API lama, @interface untuk anotasi baru, AutoCloseable untuk try-with-resources.',
                'Review: @Override checks overrides, @Deprecated flags old APIs, @interface declares annotations, AutoCloseable powers try-with-resources.'
              )
            ),
            qType(
              'java_u15_l4_q2',
              'java',
              t(
                'Ketik blok pembuka try-with-resources untuk variabel var s yang dibuka oleh openSession().',
                'Type the try-with-resources header declaring var s initialized by openSession().'
              ),
              ['try (var s = openSession()) {', 'try (var s = openSession())'],
              t(
                'Tulis try (var s = openSession()) diikuti kurung kurawal buka.',
                'Write try (var s = openSession()) followed by an opening brace.'
              ),
              t(
                'try (var s = openSession()) { menjamin s.close() dipanggil otomatis saat blok berakhir.',
                'try (var s = openSession()) { ensures s.close() runs automatically when the block exits.'
              ),
              t(
                'Periksa tanda kurung di sekitar var s = openSession() tepat setelah kata kunci try.',
                'Check the parentheses around var s = openSession() right after try.'
              ),
              { placeholder: 'try (var s = ...) {' }
            ),
            qBug(
              'java_u15_l4_q3',
              t(
                'Ketuk baris yang melanggar batasan @Target(ElementType.METHOD) dari anotasi @Timed.',
                'Tap the line violating @Timed restriction to ElementType.METHOD.'
              ),
              [
                '@Target(ElementType.METHOD)',
                '@interface Timed {}',
                '@Timed',
                'class ReportService {',
                '  @Timed void generate() {}',
                '}',
              ],
              2,
              t(
                '@Timed hanya diizinkan pada metode, bukan pada deklarasi kelas.',
                '@Timed is restricted to methods only, not class declarations.'
              ),
              t(
                'Baris 3 memasang @Timed pada class ReportService padahal @Target hanya mengizinkan ElementType.METHOD.',
                'Line 3 puts @Timed on class ReportService even though @Target allows only ElementType.METHOD.'
              ),
              t(
                'Pemasangan anotasi pada target yang tidak tercantum di @Target langsung ditolak kompiler.',
                'Placing an annotation on a disallowed @Target causes an immediate compile error.'
              )
            ),
            qPredict(
              'java_u15_l4_q4',
              t(
                'Apa output yang dicetak jika exception dilempar di dalam blok try-with-resources berikut?',
                'What gets printed when an exception is thrown inside this try-with-resources block?'
              ),
              'try (var r = new AutoCloseable() {\n  public void close() { System.out.println("CLOSED"); }\n}) {\n  throw new RuntimeException("boom");\n} catch (RuntimeException e) {\n  System.out.println(e.getMessage());\n}',
              ['CLOSED lalu boom', 'boom lalu CLOSED', 'Hanya boom', 'Hanya CLOSED'],
              'CLOSED lalu boom',
              t(
                'Resource di try-with-resources selalu ditutup sebelum blok catch dieksekusi.',
                'Resources in try-with-resources are always closed before the catch block runs.'
              ),
              t(
                'Begitu RuntimeException dilempar, JVM memanggil r.close() (mencetak CLOSED), baru masuk ke catch (mencetak boom).',
                'When RuntimeException is thrown, the JVM calls r.close() (printing CLOSED) before entering catch (printing boom).'
              ),
              t(
                'Ingat urutan try-with-resources: resource ditutup terlebih dahulu, barulah blok catch atau finally berjalan.',
                'Remember try-with-resources order: close() executes first, then catch or finally runs.'
              )
            ),
            qMulti(
              'java_u15_l4_q5',
              t(
                'Pilih semua praktik yang meningkatkan keandalan dan kebersihan aplikasi JVM.',
                'Select all practices that improve JVM application reliability and maintainability.'
              ),
              [
                ['a', 'Selalu tambahkan @Override saat menimpa metode induk atau interface', 'Always annotate overridden methods with @Override'],
                ['b', 'Gunakan try-with-resources untuk setiap stream, file, dan koneksi', 'Use try-with-resources for every stream, file, and connection'],
                ['c', 'Batasi cakupan anotasi kustom dengan @Target dan @Retention yang jelas', 'Scope custom annotations clearly with @Target and @Retention'],
                ['d', 'Abai menutup koneksi dan berharap Garbage Collector membersihkannya', 'Skip closing connections and hope the Garbage Collector cleans them'],
              ],
              ['a', 'b', 'c'],
              t(
                'Garbage Collector tidak menjamin kapan resource OS seperti file atau socket akan dilepaskan.',
                'Garbage Collection never guarantees timely release of OS handles like files or sockets.'
              ),
              t(
                '@Override, try-with-resources, dan meta-anotasi yang disiplin menjaga basis kode Java tetap kokoh.',
                '@Override, try-with-resources, and explicit meta-annotations keep Java codebases solid.'
              ),
              t(
                'Jangan pernah mengandalkan GC untuk menutup koneksi; pilih tiga kebiasaan engineering JVM yang benar.',
                'Never rely on GC to close connections; choose the three sound JVM engineering habits.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 16: Ujian Final Java (Final Boss)
    // =========================================================================
    buildUnit({
      id: 'java_u16',
      title: t('Ujian Final Java', 'Java Final Exam'),
      description: t(
        'Ujian puncak lintas 16 unit: OOP, Collections & Streams, Sealed Classes, Records, CompletableFuture, Anotasi, dan kualitas JVM.',
        'Capstone exam across all 16 units: OOP, Collections & Streams, Sealed Classes, Records, CompletableFuture, Annotations, and JVM quality.'
      ),
      cheatTitle: t(
        'Ringkasan Ujian Final Java (Unit 1 hingga 16)',
        'Java Final Exam Cheat Sheet (Units 1 to 16)'
      ),
      rules: [
        {
          title: t('Pemodelan Domain: Sealed, Record & Switch', 'Domain Modeling: Sealed, Record & Switch'),
          description: t(
            'Gabungkan sealed interface, record immutable, dan exhaustive switch expression untuk logika domain bebas bug.',
            'Combine sealed interfaces, immutable records, and exhaustive switch expressions for airtight domain logic.'
          ),
          syntax: 'sealed interface Res permits Ok {}\nrecord Ok(int v) implements Res {}',
        },
        {
          title: t('Streams & Optional Bebas Null', 'Streams & Null-Safe Optional'),
          description: t(
            'Olah koleksi secara deklaratif dengan stream().filter().map() dan lindungi nilai kosong memakai Optional.',
            'Process collections declaratively with stream().filter().map() and guard absences with Optional.'
          ),
          syntax: 'Optional.ofNullable(name).orElse("Guest");',
        },
        {
          title: t('Konkurensi Aman & Non-Blocking', 'Safe Non-Blocking Concurrency'),
          description: t(
            'Gunakan CompletableFuture, ConcurrentHashMap, dan try-with-resources pada ExecutorService atau Virtual Threads.',
            'Use CompletableFuture, ConcurrentHashMap, and try-with-resources with ExecutorService or Virtual Threads.'
          ),
          syntax: 'CompletableFuture.supplyAsync(() -> 10)\n  .thenApply(n -> n * 2);',
        },
        {
          title: t('Kualitas JVM: @Override & AutoCloseable', 'JVM Quality: @Override & AutoCloseable'),
          description: t(
            'Verifikasi override sejak kompilasi, tandai retensi anotasi dengan jelas, dan tutup resource secara deterministik.',
            'Verify overrides at compile time, set annotation retention clearly, and close resources deterministically.'
          ),
          syntax: 'try (var conn = openConn()) {\n  conn.ping();\n}',
        },
      ],
      exampleTitle: t('Arsitektur Layanan Java 21 Produksi', 'Production Java 21 Service Pattern'),
      exampleCode:
        'record Task(String id, int xp) {}\nConcurrentHashMap<String, Integer> map =\n  new ConcurrentHashMap<>();\nvar done = CompletableFuture.supplyAsync(\n  () -> new Task("u16", 120)\n).thenApply(t ->\n  map.merge(t.id(), t.xp(), Integer::sum)\n);\nSystem.out.println(done.join());',
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'java_u16_l1',
          title: t('Final Bagian 1: OOP, Records & Pattern Matching', 'Final Part 1: OOP, Records & Pattern Matching'),
          subtitle: t(
            'Uji ketajaman pemodelan tipe modern Java 21, String equality, dan switch expression.',
            'Test modern Java 21 type modeling, String equality, and switch expressions.'
          ),
          questions: [
            qArrange(
              'java_u16_l1_q1',
              t(
                'Susun sealed interface bernama Result yang hanya mengizinkan implementasi Ok dan Fail.',
                'Arrange a sealed interface Result permitting only Ok and Fail.'
              ),
              ['sealed', 'interface', 'Result', 'permits', 'Ok, Fail {}'],
              t(
                'Kata kunci sealed di depan interface, diikuti nama tipe dan klausa permits.',
                'Place sealed before interface, followed by the type name and the permits clause.'
              ),
              t(
                'sealed interface Result permits Ok, Fail {} mengunci hierarki domain agar switch dapat diperiksa secara exhaustive.',
                'sealed interface Result permits Ok, Fail {} closes the hierarchy so switch checks exhaustiveness.'
              ),
              t(
                'Urutkan mulai dari sealed, interface, Result, permits, lalu Ok, Fail {}.',
                'Order from sealed, interface, Result, permits, then Ok, Fail {}.'
              )
            ),
            qFill(
              'java_u16_l1_q2',
              t(
                'Lengkapi pola record pattern di dalam switch Java 21 untuk langsung mengekstrak field msg.',
                'Complete the Java 21 record pattern inside switch to destructure field msg directly.'
              ),
              'case Err(',
              ' msg) -> "Gagal: " + msg;',
              ['String', 'var:', 'type', 'record'],
              'String',
              t(
                'Sebutkan tipe komponen record (String) di depan nama variabel pola msg.',
                'Specify the record component type (String) before the pattern variable name msg.'
              ),
              t(
                'case Err(String msg) mencocokkan tipe Err sekaligus membongkar komponen msg dalam satu langkah.',
                'case Err(String msg) matches Err and extracts its msg component in one step.'
              ),
              t(
                'Di Java, pola komponen ditulis sebagai tipe lalu nama (String msg atau var msg), bukan var: msg.',
                'In Java, component patterns use type + name (String msg or var msg), never var: msg.'
              )
            ),
            qType(
              'java_u16_l1_q3',
              'java',
              t(
                'Ketik perbandingan isi teks yang benar antara String input dan literal "admin" di Java.',
                'Type the proper text content equality check between String input and "admin" in Java.'
              ),
              ['"admin".equals(input)', 'input.equals("admin")'],
              t(
                'Gunakan metode .equals() alih-alih operator ==.',
                'Use the .equals() method rather than the == operator.'
              ),
              t(
                'Memakai .equals() membandingkan karakter teks dengan akurat, dan "admin".equals(input) bahkan aman bila input null.',
                'Using .equals() compares characters accurately, and "admin".equals(input) is even null-safe.'
              ),
              t(
                'Jangan gunakan == untuk String di Java; gunakan .equals().',
                'Never use == for Java String content comparison; use .equals().'
              ),
              { placeholder: 'input.equals(...)' }
            ),
            qPredict(
              'java_u16_l1_q4',
              t(
                'Apa output yang dicetak oleh Text Block dan metode stripIndent/length atau operasi berikut?',
                'What output does this Java record and switch snippet print?'
              ),
              'record Plan(String name, int seats) {}\nPlan p = new Plan("Pro", 5);\nint cost = switch (p.name()) {\n  case "Free" -> 0;\n  case "Pro" -> p.seats() * 10;\n  default -> 99;\n};\nSystem.out.println(cost);',
              ['50', '5', '10', '99'],
              '50',
              t(
                'p.name() bernilai "Pro" dan p.seats() bernilai 5.',
                'p.name() is "Pro" and p.seats() is 5.'
              ),
              t(
                'Cabang case "Pro" menghitung 5 * 10 = 50 dan menugaskannya ke cost.',
                'The case "Pro" branch computes 5 * 10 = 50 and assigns it to cost.'
              ),
              t(
                'Ikuti cabang yang cocok dengan "Pro": p.seats() * 10 = 5 * 10 = 50.',
                'Follow the matching "Pro" branch: p.seats() * 10 = 5 * 10 = 50.'
              )
            ),
            qBool(
              'java_u16_l1_q5',
              t(
                'Evaluasi pernyataan mengenai Java Stream yang memfilter dan memetakan koleksi.',
                'Evaluate this statement about Java Streams filtering and mapping a List.'
              ),
              t(
                'Operasi intermediate Stream seperti filter() dan map() bersifat lazy dan tidak dieksekusi sampai terminal operation (seperti toList() atau count()) dipanggil.',
                'Intermediate Stream operations like filter() and map() are lazy and do not execute until a terminal operation (like toList() or count()) runs.'
              ),
              true,
              t(
                'Stream Java hanya memproses elemen ketika ada operasi terminal yang meminta hasilnya.',
                'Java Streams only pull elements through the pipeline once a terminal operation demands a result.'
              ),
              t(
                'Benar! Evaluasi lazy memungkinkan optimasi short-circuit seperti findFirst() atau anyMatch() tanpa memindai seluruh list.',
                'True! Lazy evaluation enables short-circuiting like findFirst() or anyMatch() without scanning every element.'
              ),
              t(
                'Pernyataan ini benar: tanpa operasi terminal, pipeline filter()/map() pada Stream belum dijalankan.',
                'This statement is true: without a terminal operation, filter()/map() stages never run.'
              )
            ),
          ],
        },
        {
          id: 'java_u16_l2',
          title: t('Final Bagian 2: Konkurensi & Koleksi Aman', 'Final Part 2: Concurrency & Safe Collections'),
          subtitle: t(
            'Audit pipeline CompletableFuture, Virtual Threads, dan ConcurrentHashMap.',
            'Audit CompletableFuture pipelines, Virtual Threads, and ConcurrentHashMap.'
          ),
          questions: [
            qBug(
              'java_u16_l2_q1',
              t(
                'Ketuk baris yang keliru memakai Optional.of() pada nilai yang bisa mengembalikan null.',
                'Tap the line wrongly calling Optional.of() on a lookup that can return null.'
              ),
              [
                'ConcurrentHashMap<String, String> cfg = new ConcurrentHashMap<>();',
                'String val = cfg.get("missing");',
                'String out = Optional.of(val).orElse("default");',
                'System.out.println(out);',
              ],
              2,
              t(
                'cfg.get("missing") mengembalikan null; apa yang terjadi saat null masuk ke Optional.of()?',
                'cfg.get("missing") returns null; what happens when null is passed to Optional.of()?'
              ),
              t(
                'Baris 3 melempar NullPointerException karena val null; ganti Optional.of(val) menjadi Optional.ofNullable(val).',
                'Line 3 throws NullPointerException because val is null; use Optional.ofNullable(val) instead.'
              ),
              t(
                'Selalu pakai Optional.ofNullable() saat membungkus hasil Map.get() yang bisa saja null.',
                'Always use Optional.ofNullable() when wrapping Map.get() results that may be null.'
              )
            ),
            qMatch(
              'java_u16_l2_q2',
              t(
                'Cocokkan skenario backend Java dengan komponen yang paling tepat.',
                'Match each Java backend scenario with the best-fitting API.'
              ),
              [
                ['Hitung frekuensi klik dari 20 thread', 'ConcurrentHashMap.merge()', 'ConcurrentHashMap.merge()'],
                ['Ubah hasil tugas async tanpa blocking', 'CompletableFuture.thenApply()', 'CompletableFuture.thenApply()'],
                ['Tutup koneksi file otomatis', 'try-with-resources + AutoCloseable', 'try-with-resources + AutoCloseable'],
                ['Tangani I/O tinggi dengan thread ringan', 'Executors.newVirtualThreadPerTaskExecutor()', 'Executors.newVirtualThreadPerTaskExecutor()'],
              ],
              t(
                'Pilih pasangan yang mencerminkan arsitektur Java 21 paling idiomatis untuk tiap kasus.',
                'Pick the most idiomatic Java 21 solution for each backend scenario.'
              ),
              t(
                'Empat pola ini mencakup fondasi performa tinggi di sistem produksi Java modern.',
                'These four patterns cover the core high-throughput primitives in modern production Java.'
              ),
              t(
                'Tinjau kembali: ConcurrentHashMap untuk state bersama, thenApply untuk async, AutoCloseable untuk resource, virtual threads untuk I/O.',
                'Review: ConcurrentHashMap for shared state, thenApply for async, AutoCloseable for resources, virtual threads for I/O.'
              )
            ),
            qMulti(
              'java_u16_l2_q3',
              t(
                'Pilih semua pernyataan benar tentang Virtual Threads di Java 21.',
                'Select all true statements about Virtual Threads in Java 21.'
              ),
              [
                ['a', 'Jauh lebih ringan memori dibanding platform thread OS sehingga bisa dibuat dalam jumlah besar', 'Far lighter in memory than OS platform threads so many can run concurrently'],
                ['b', 'Cocok untuk beban kerja I/O seperti panggilan jaringan atau database', 'Well suited for I/O-bound workloads like network or database calls'],
                ['c', 'Dapat dijalankan lewat Executors.newVirtualThreadPerTaskExecutor()', 'Can be launched via Executors.newVirtualThreadPerTaskExecutor()'],
                ['d', 'Menghilangkan kebutuhan koleksi thread-safe seperti ConcurrentHashMap', 'Eliminates the need for thread-safe collections like ConcurrentHashMap'],
              ],
              ['a', 'b', 'c'],
              t(
                'Virtual thread tetap berjalan secara konkuren sehingga data bersama tetap butuh sinkronisasi aman.',
                'Virtual threads still execute concurrently, so shared mutable state still needs thread safety.'
              ),
              t(
                'Virtual Threads sangat efisien untuk I/O masif, namun aturan keselamatan data (seperti ConcurrentHashMap) tetap berlaku.',
                'Virtual Threads shine for massive I/O concurrency, while thread-safety rules like ConcurrentHashMap still apply.'
              ),
              t(
                'Opsi D keliru: virtual threads tidak menghapus race condition pada HashMap bersama.',
                'Option D is false: virtual threads do not eliminate race conditions on a shared HashMap.'
              )
            ),
            qType(
              'java_u16_l2_q4',
              'java',
              t(
                'Ketik ekspresi untuk membuat instance baru ConcurrentHashMap dengan diamond operator.',
                'Type the expression creating a new ConcurrentHashMap using the diamond operator.'
              ),
              ['new ConcurrentHashMap<>()', 'new ConcurrentHashMap<>();'],
              t(
                'Gunakan kata kunci new, nama kelas ConcurrentHashMap, tanda <>, dan ().',
                'Use new, ConcurrentHashMap, diamond <>, and parentheses ().'
              ),
              t(
                'new ConcurrentHashMap<>() menginstansiasi peta aman multi-thread dengan inferensi tipe generik.',
                'new ConcurrentHashMap<>() constructs a thread-safe map with generic type inference.'
              ),
              t(
                'Periksa kapitalisasi ConcurrentHashMap dan simbol <>() di ujungnya.',
                'Check the capitalization of ConcurrentHashMap and the trailing <>().'
              ),
              { placeholder: 'new ConcurrentHashMap...' }
            ),
            qFill(
              'java_u16_l2_q5',
              t(
                'Lengkapi metode CompletableFuture untuk memulihkan nilai cadangan jika terjadi exception.',
                'Complete the CompletableFuture method providing a fallback value when an exception occurs.'
              ),
              'CompletableFuture.supplyAsync(this::load).',
              '(err -> "cached");',
              ['exceptionally', 'catchError', 'onFailure', 'rescue'],
              'exceptionally',
              t(
                'Nama metode resmi di API CompletableFuture yang menerima Function<Throwable, T>.',
                'The official CompletableFuture API method accepting Function<Throwable, T>.'
              ),
              t(
                'exceptionally(err -> "cached") mencegah kegagalan jaringan meruntuhkan seluruh rantai asinkron.',
                'exceptionally(err -> "cached") prevents upstream failures from crashing the entire async chain.'
              ),
              t(
                'Java CompletableFuture memakai exceptionally (dan handle), bukan catchError atau rescue.',
                'Java CompletableFuture uses exceptionally (and handle), never catchError or rescue.'
              )
            ),
          ],
        },
        {
          id: 'java_u16_l3',
          title: t('Final Bagian 3: Anotasi, Refleksi & Resource Safety', 'Final Part 3: Annotations, Reflection & Resource Safety'),
          subtitle: t(
            'Pastikan pemahaman mendalam atas anotasi, refleksi, dan kebersihan memori JVM.',
            'Confirm deep mastery of annotations, reflection, and JVM resource hygiene.'
          ),
          questions: [
            qPredict(
              'java_u16_l3_q1',
              t(
                'Apa output yang dicetak oleh potongan Stream dan List Java berikut?',
                'What output does this Java List and Stream snippet print?'
              ),
              'List<Integer> nums = List.of(2, 5, 8, 3);\nlong big = nums.stream().filter(n -> n >= 5).count();\nSystem.out.println(big);',
              ['2', '3', '4', '13'],
              '2',
              t(
                'Hitung berapa banyak elemen dalam [2, 5, 8, 3] yang lebih besar atau sama dengan 5.',
                'Count how many elements in [2, 5, 8, 3] are greater than or equal to 5.'
              ),
              t(
                'Hanya 5 dan 8 yang memenuhi n >= 5, sehingga count() mengembalikan 2.',
                'Only 5 and 8 satisfy n >= 5, so count() returns 2.'
              ),
              t(
                'count() menghitung jumlah elemen yang lolos filter (2 elemen), bukan menjumlahkan nilainya.',
                'count() counts matching elements (2 items), rather than summing their values.'
              )
            ),
            qBug(
              'java_u16_l3_q2',
              t(
                'Ketuk baris yang keliru mencoba mengubah isi List immutable hasil List.of(...).',
                'Tap the line that throws UnsupportedOperationException by mutating an unmodifiable List.of().'
              ),
              [
                'List<String> tags = List.of("java", "jvm");',
                'System.out.println(tags.size());',
                'tags.add("spring");',
                'System.out.println(tags);',
              ],
              2,
              t(
                'Koleksi pabrik List.of(...) di Java bersifat unmodifiable (tidak dapat ditambah atau dihapus).',
                'Collections created by List.of(...) in Java are unmodifiable.'
              ),
              t(
                'Baris 3 memanggil tags.add("spring") pada list immutable sehingga melempar UnsupportedOperationException.',
                'Line 3 calls tags.add("spring") on an unmodifiable list, throwing UnsupportedOperationException.'
              ),
              t(
                'Jika perlu list yang dapat diubah, bungkus dengan new ArrayList<>(List.of(...)).',
                'When mutability is required, wrap it in new ArrayList<>(List.of(...)).'
              )
            ),
            qArrange(
              'java_u16_l3_q3',
              t(
                'Susun kelas FileLock yang mengimplementasikan AutoCloseable dengan anotasi @Override pada close().',
                'Arrange class FileLock implementing AutoCloseable with @Override on close().'
              ),
              ['class FileLock implements AutoCloseable {', '@Override', 'public void close() {}', '}'],
              t(
                'Deklarasikan implements AutoCloseable di header kelas, lalu letakkan @Override tepat di atas close().',
                'Declare implements AutoCloseable in the class header and put @Override directly above close().'
              ),
              t(
                'FileLock kini aman dipakai dalam try (var lock = new FileLock()) dengan penutupan otomatis.',
                'FileLock can now be used safely inside try (var lock = new FileLock()) with automatic cleanup.'
              ),
              t(
                'Urutkan mulai dari class FileLock implements AutoCloseable {, lalu @Override, public void close() {}, dan }.',
                'Order from class FileLock implements AutoCloseable {, then @Override, public void close() {}, and }.'
              )
            ),
            qBool(
              'java_u16_l3_q4',
              t(
                'Evaluasi pernyataan mengenai @Retention default pada anotasi kustom Java.',
                'Evaluate this statement about the default @Retention of a Java custom annotation.'
              ),
              t(
                'Jika @Retention tidak ditulis pada @interface kustom, anotasi tersebut tetap dapat dibaca lewat getAnnotation() saat runtime.',
                'If @Retention is omitted on a custom @interface, the annotation can still be read via getAnnotation() at runtime.'
              ),
              false,
              t(
                'Nilai default @Retention di Java adalah RetentionPolicy.CLASS, bukan RUNTIME.',
                'The default @Retention in Java is RetentionPolicy.CLASS, not RUNTIME.'
              ),
              t(
                'Salah! Tanpa @Retention(RetentionPolicy.RUNTIME), anotasi memakai default CLASS sehingga tidak tersedia bagi refleksi runtime.',
                'False! Without @Retention(RetentionPolicy.RUNTIME), annotations default to CLASS and are invisible to runtime reflection.'
              ),
              t(
                'Selalu tulis @Retention(RetentionPolicy.RUNTIME) secara eksplisit bila anotasi akan dibaca saat runtime.',
                'Always declare @Retention(RetentionPolicy.RUNTIME) explicitly when inspecting annotations at runtime.'
              )
            ),
            qMulti(
              'java_u16_l3_q5',
              t(
                'Pilih semua ciri kode Java modern yang bersih dan tahan bug.',
                'Select all traits of clean, bug-resistant modern Java code.'
              ),
              [
                ['a', 'Memakai record untuk DTO immutable daripada kelas penuh getter/setter', 'Using record for immutable DTOs instead of verbose getter/setter classes'],
                ['b', 'Memakai Optional untuk nilai balik yang bisa kosong', 'Returning Optional for lookup results that may be absent'],
                ['c', 'Memakai try-with-resources untuk setiap AutoCloseable', 'Using try-with-resources for every AutoCloseable'],
                ['d', 'Membandingkan dua String menggunakan == agar lebih cepat', 'Comparing two Strings with == for speed'],
              ],
              ['a', 'b', 'c'],
              t(
                'Membandingkan String dengan == memicu bug tersembunyi karena hanya memeriksa alamat referensi.',
                'Comparing Strings with == causes subtle bugs because it checks reference identity, not text.'
              ),
              t(
                'Record immutable, Optional untuk nilai opsional, dan try-with-resources adalah ciri khas kode Java profesional.',
                'Immutable records, Optional returns, and try-with-resources hallmark professional modern Java.'
              ),
              t(
                'Selalu bandingkan isi String dengan .equals(), bukan ==; pilih tiga praktik benar lainnya.',
                'Always compare String content with .equals(), never ==; pick the three sound practices.'
              )
            ),
          ],
        },
        {
          id: 'java_u16_l4',
          title: t('Ujian Final Boss: Java', 'Final Boss Exam: Java'),
          subtitle: t(
            'Selesaikan ujian akhir untuk menuntaskan seluruh 16 Unit jalur Java.',
            'Conquer the final boss exam to complete all 16 units of the Java track.'
          ),
          questions: [
            qMatch(
              'java_u16_l4_q1',
              t(
                'Cocokkan sintaks Java lintas unit dengan konsep intinya.',
                'Match each cross-unit Java syntax snippet with its core concept.'
              ),
              [
                ['record Badge(String id) {}', 'Data carrier immutable otomatis', 'Auto-generated immutable data carrier'],
                ['case 1 -> { yield 10; }', 'Switch expression dengan blok multi-baris', 'Switch expression with a statement block'],
                ['CompletableFuture.supplyAsync', 'Komputasi asinkron non-blocking', 'Non-blocking async computation'],
                ['implements AutoCloseable', 'Penutupan resource otomatis di try', 'Automatic cleanup in try-with-resources'],
              ],
              t(
                'Tinjau sintaks kunci dari Unit 13 hingga Unit 15 yang baru saja kamu selesaikan.',
                'Review the signature constructs from Units 13 through 15 that you just mastered.'
              ),
              t(
                'Kamu telah memetakan pilar Java modern dari record dan switch hingga konkurensi dan keamanan resource JVM.',
                'You mapped modern Java pillars from records and switch to concurrency and JVM resource safety.'
              ),
              t(
                'Periksa kata kunci pada tiap baris: record, yield, supplyAsync, dan AutoCloseable.',
                'Check the key tokens on each line: record, yield, supplyAsync, and AutoCloseable.'
              )
            ),
            qType(
              'java_u16_l4_q2',
              'java',
              t(
                'Ketik meta-anotasi Java yang mempertahankan anotasi kustom agar terbaca saat runtime.',
                'Type the Java meta-annotation keeping a custom annotation readable at runtime.'
              ),
              ['@Retention(RetentionPolicy.RUNTIME)'],
              t(
                'Gunakan @Retention dengan argumen RetentionPolicy.RUNTIME.',
                'Use @Retention with the argument RetentionPolicy.RUNTIME.'
              ),
              t(
                '@Retention(RetentionPolicy.RUNTIME) menyimpan metadata anotasi sampai runtime sehingga refleksi dapat membacanya.',
                '@Retention(RetentionPolicy.RUNTIME) preserves annotation metadata at runtime for reflection.'
              ),
              t(
                'Periksa kapitalisasi @Retention(RetentionPolicy.RUNTIME) dengan huruf kapital RUNTIME.',
                'Check casing in @Retention(RetentionPolicy.RUNTIME) with uppercase RUNTIME.'
              ),
              { placeholder: '@Retention(RetentionPolicy....)' }
            ),
            qBug(
              'java_u16_l4_q3',
              t(
                'Ketuk baris yang melanggar aturan switch expression karena tidak memiliki cabang penutup default.',
                'Tap the line where a switch expression on String fails compilation for not being exhaustive.'
              ),
              [
                'String env = "prod";',
                'int retries = switch (env) {',
                '  case "dev" -> 1;',
                '  case "prod" -> 5;',
                '};',
              ],
              1,
              t(
                'Switch expression yang mengembalikan nilai wajib mencakup semua kemungkinan nilai String (perlu default).',
                'A value-returning switch expression over String must cover every possible value (requires default).'
              ),
              t(
                'Switch expression di baris 2 tidak exhaustive karena String memiliki tak terhingga kemungkinan nilai; tambahkan default -> ....',
                'The switch expression starting on line 2 is not exhaustive over String; add a default -> branch.'
              ),
              t(
                'Berbeda dari sealed type yang tertutup, switch expression atas String atau int selalu membutuhkan cabang default.',
                'Unlike closed sealed hierarchies, switch expressions over String or int always require a default case.'
              )
            ),
            qPredict(
              'java_u16_l4_q4',
              t(
                'Apa output yang dicetak oleh integrasi record, Optional, dan CompletableFuture berikut?',
                'What output does this combined record, Optional, and CompletableFuture snippet print?'
              ),
              'record User(String name) {}\nString res = CompletableFuture\n  .supplyAsync(() -> Optional.ofNullable((User) null))\n  .thenApply(opt -> opt.map(User::name).orElse("Anon"))\n  .join();\nSystem.out.println(res);',
              ['Anon', 'null', 'NullPointerException', 'User'],
              'Anon',
              t(
                'Optional.ofNullable(null) menghasilkan Optional kosong, sehingga orElse("Anon") terpilih di tahap thenApply.',
                'Optional.ofNullable(null) yields an empty Optional, so orElse("Anon") runs inside thenApply.'
              ),
              t(
                'Seluruh rantai berjalan aman tanpa exception dan mengembalikan nilai cadangan "Anon".',
                'The entire async pipeline executes safely without throwing and prints "Anon".'
              ),
              t(
                'ofNullable aman terhadap null, map dilewati saat kosong, dan orElse("Anon") menjadi nilai akhir.',
                'ofNullable handles null safely, map skips on empty, and orElse("Anon") becomes the final result.'
              )
            ),
            qMulti(
              'java_u16_l4_q5',
              t(
                'Pilih semua kemampuan inti engineer Java modern yang telah kamu tuntaskan hingga Unit 16.',
                'Select all core modern Java engineering capabilities mastered through Unit 16.'
              ),
              [
                ['a', 'Pemodelan domain aman memakai sealed interface, record, dan switch expression', 'Type-safe domain modeling with sealed interfaces, records, and switch expressions'],
                ['b', 'Pemrosesan paralel memakai CompletableFuture, ConcurrentHashMap, dan Virtual Threads', 'Parallel execution with CompletableFuture, ConcurrentHashMap, and Virtual Threads'],
                ['c', 'Kualitas JVM lewat @Override, anotasi kustom, dan try-with-resources', 'JVM craftsmanship via @Override, custom annotations, and try-with-resources'],
                ['d', 'Mengabaikan exception dengan blok catch kosong dan HashMap non-sinkron antar thread', 'Swallowing exceptions in empty catch blocks and sharing unsynchronized HashMaps'],
              ],
              ['a', 'b', 'c'],
              t(
                'Menelan exception dan berbagi HashMap tanpa sinkronisasi adalah anti-pattern berbahaya.',
                'Swallowing exceptions and sharing plain HashMaps across threads are dangerous anti-patterns.'
              ),
              t(
                'Selamat! Kamu telah menguasai spektrum penuh Java modern dari sintaks inti hingga konkurensi dan kualitas JVM.',
                'Well done! You mastered the full spectrum of modern Java from core OOP to concurrency and JVM quality.'
              ),
              t(
                'Hindari anti-pattern pada opsi D; pilih tiga pilar engineering Java modern.',
                'Avoid the anti-pattern in option D; select the three modern Java engineering pillars.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

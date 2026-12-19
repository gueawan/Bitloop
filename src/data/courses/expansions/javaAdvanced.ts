import { CourseAdvancedPack } from './composeCourse';

export const javaAdvanced: CourseAdvancedPack = {
  unit7TitleOverride: {
    id: 'Pola Desain & Konkurensi Java',
    en: 'Java Design Patterns & Concurrency',
  },
  subtitle: {
    id: 'Dari kelas & OOP hingga Optional, sealed classes, Stream Collectors, Clean Architecture, dan Ujian Final.',
    en: 'From classes & OOP to Optional, sealed classes, Stream Collectors, Clean Architecture, and the Final Boss.',
  },
  advancedUnits: [
    {
      id: 'java_u8',
      title: {
        id: 'Optional, Sealed Class & Pattern Matching',
        en: 'Optional, Sealed Classes & Pattern Matching',
      },
      description: {
        id: 'Eliminasi NullPointerException dengan Optional, batasi hierarki tipe memakai sealed interface, dan kuasai switch modern Java 21.',
        en: 'Eliminate NullPointerException with Optional, restrict hierarchies via sealed interfaces, and master Java 21 switch pattern matching.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Optional & Java 21 Pattern Matching',
          en: 'Optional & Java 21 Pattern Matching Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Optional.map & orElseGet', en: 'Optional.map & orElseGet' },
            description: {
              id: 'Gunakan orElseGet(supplier) alih-alih orElse() jika pembuatan nilai cadangan mahal karena supplier bersifat lazy.',
              en: 'Prefer orElseGet(supplier) over orElse() for expensive fallbacks because the supplier runs lazily.',
            },
            syntax: 'String name = findUser(id)\n  .map(User::name)\n  .orElseGet(() -> loadDefaultName());',
          },
          {
            title: { id: 'Sealed Interface & permits', en: 'Sealed Interface & permits' },
            description: {
              id: 'sealed membatasi implementasi hanya pada kelas terdaftar sehingga switch tidak butuh cabang default liar.',
              en: 'sealed restricts implementations to an explicit permits list so switches stay exhaustive.',
            },
            syntax: 'sealed interface Result permits Ok, Err {}\nrecord Ok(int xp) implements Result {}\nrecord Err(String msg) implements Result {}',
          },
          {
            title: { id: 'Switch Pattern Matching (Java 21)', en: 'Switch Pattern Matching (Java 21)' },
            description: {
              id: 'Cocokkan tipe dan bongkar record langsung dalam ekspresi switch yang bersih.',
              en: 'Match types and deconstruct records directly inside expressive switch expressions.',
            },
            syntax: 'String label = switch (res) {\n  case Ok(int xp) -> "+" + xp + " XP";\n  case Err(String m) -> "Error: " + m;\n};',
          },
        ],
        exampleTitle: { id: 'Model Hasil Sealed Java 21', en: 'Java 21 Sealed Result Model' },
        exampleCode:
          'sealed interface Reward permits XpBonus, HeartRefill {}\nrecord XpBonus(int amount) implements Reward {}\nrecord HeartRefill(int hearts) implements Reward {}\n\nString describe(Reward r) {\n  return switch (r) {\n    case XpBonus(int a) -> "+" + a + " XP";\n    case HeartRefill(int h) -> "+" + h + " Hearts";\n  };\n}',
      },
      lessons: [
        {
          id: 'java_u8_l1',
          title: { id: 'Optional Idiomatis & orElseGet', en: 'Idiomatic Optional & orElseGet' },
          subtitle: {
            id: 'Merangkai transformasi nilai opsional dengan map, flatMap, dan fallback lazy.',
            en: 'Chain optional transformations cleanly with map, flatMap, and lazy fallbacks.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'java_u8_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode Optional agar fungsi cadangan hanya dipanggil saat Optional benar-benar kosong.',
                en: 'Fill in the Optional method that evaluates the fallback lazily only when empty.',
              },
              codeBefore: 'String theme = savedTheme.',
              codeAfter: '(() -> loadDefaultTheme());',
              options: ['orElseGet', 'orElse', 'getOr', 'fallback'],
              correctAnswer: 'orElseGet',
              conceptHint: {
                id: 'orElse(...) selalu mengevaluasi argumennya terlebih dahulu; metode lazy ini menerima lambda Supplier.',
                en: 'orElse(...) eagerly evaluates its argument; the lazy variant takes a Supplier lambda.',
              },
              explanation: {
                id: 'orElseGet(() -> ...) hanya menjalankan loadDefaultTheme() jika savedTheme kosong.',
                en: 'orElseGet(() -> ...) invokes loadDefaultTheme() only when savedTheme is empty.',
              },
              mistake_diagnosis: {
                id: 'orElse menerima nilai langsung, sedangkan untuk lambda lazy pakai orElseGet.',
                en: 'orElse takes a direct value, whereas lazy suppliers require orElseGet.',
              },
            },
            {
              id: 'java_u8_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun rantai Optional untuk mengambil nama user dalam huruf kapital atau "GUEST".',
                en: 'Arrange an Optional chain to extract an uppercase username or fall back to "GUEST".',
              },
              blocks: ['Optional.ofNullable(user)', '  .map(User::name)', '  .map(String::toUpperCase)', '  .orElse("GUEST");'],
              correctOrder: ['Optional.ofNullable(user)', '  .map(User::name)', '  .map(String::toUpperCase)', '  .orElse("GUEST");'],
              conceptHint: {
                id: 'Bungkus dengan ofNullable, ekstrak User::name, ubah ke huruf kapital, lalu orElse.',
                en: 'Wrap with ofNullable, map User::name, map String::toUpperCase, then orElse.',
              },
              explanation: {
                id: 'Jika user atau user.name bernilai null, seluruh rantai map dilewati dengan aman hingga menghasilkan "GUEST".',
                en: 'If user or user.name is null, every map short-circuits cleanly and yields "GUEST".',
              },
              mistake_diagnosis: {
                id: 'User::name harus diekstrak sebelum memanggil String::toUpperCase.',
                en: 'Extract User::name before calling String::toUpperCase.',
              },
            },
            {
              id: 'java_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang bisa melempar NullPointerException saat membungkus variabel yang bisa null.',
                en: 'Find the line that throws NullPointerException when wrapping a nullable reference.',
              },
              codeLines: [
                'String raw = findCachedToken(); // may be null',
                'Optional<String> token = Optional.of(raw);',
                'return token.orElse("none");',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Optional.of(null) langsung melempar NullPointerException.',
                en: 'Optional.of(null) immediately throws NullPointerException.',
              },
              explanation: {
                id: 'Gunakan Optional.ofNullable(raw) kapan pun nilai sumber bisa berupa null.',
                en: 'Use Optional.ofNullable(raw) whenever the source reference can be null.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memanggil Optional.of(raw) alih-alih Optional.ofNullable(raw).',
                en: 'Line 2 calls Optional.of(raw) instead of Optional.ofNullable(raw).',
              },
            },
            {
              id: 'java_u8_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode Optional dengan perilaku tepatnya.',
                en: 'Match each Optional method with its exact behavior.',
              },
              pairs: [
                { id: 'p1', left: 'Optional.ofNullable(x)', right: { id: 'Aman menerima null menjadi empty', en: 'Safely turns null into empty' } },
                { id: 'p2', left: 'opt.orElseGet(fn)', right: { id: 'Jalankan fallback hanya saat kosong', en: 'Run fallback lazily when empty' } },
                { id: 'p3', left: 'opt.orElseThrow()', right: { id: 'Lempar exception jika kosong', en: 'Throw an exception if empty' } },
                { id: 'p4', left: 'opt.ifPresent(fn)', right: { id: 'Jalankan aksi hanya bila ada nilai', en: 'Execute action only if present' } },
              ],
              conceptHint: {
                id: 'Cocokkan ofNullable, orElseGet, orElseThrow, dan ifPresent.',
                en: 'Match ofNullable, orElseGet, orElseThrow, and ifPresent.',
              },
              explanation: {
                id: 'Menghindari .get() mentah dan memilih metode deklaratif membuat kode Java bebas NPE.',
                en: 'Avoiding raw .get() in favor of declarative methods keeps Java free of NPEs.',
              },
              mistake_diagnosis: {
                id: 'ifPresent hanya menjalankan Consumer tanpa return; orElseThrow melempar error.',
                en: 'ifPresent runs a void Consumer; orElseThrow throws on empty.',
              },
            },
            {
              id: 'java_u8_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode Optional ketika fungsi mapper juga mengembalikan Optional agar tidak bertingkat Optional<Optional<T>>.',
                en: 'Fill in the Optional method used when the mapper itself returns an Optional.',
              },
              codeBefore: 'Optional<String> city = findUser(id).',
              codeAfter: '(User::findCity);',
              options: ['flatMap', 'map', 'unwrap', 'chain'],
              correctAnswer: 'flatMap',
              conceptHint: {
                id: 'Metode ini memetakan sekaligus meratakan satu lapis Optional.',
                en: 'This method maps and flattens one layer of Optional.',
              },
              explanation: {
                id: 'flatMap meratakan Optional<Optional<String>> langsung menjadi Optional<String>.',
                en: 'flatMap flattens Optional<Optional<String>> directly into Optional<String>.',
              },
              mistake_diagnosis: {
                id: 'Memakai map(User::findCity) menghasilkan Optional<Optional<String>>; gunakan flatMap.',
                en: 'Using map(User::findCity) produces Optional<Optional<String>>; use flatMap.',
              },
            },
          ],
        },
        {
          id: 'java_u8_l2',
          title: { id: 'Sealed Classes & Switch Pattern Matching', en: 'Sealed Classes & Switch Pattern Matching' },
          subtitle: {
            id: 'Memodelkan tipe aljabar terbatas yang diperiksa penuh oleh compiler Java.',
            en: 'Model closed algebraic data types checked exhaustively by the Java compiler.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'java_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci yang mendaftarkan kelas implementasi sah pada sealed interface.',
                en: 'Fill in the keyword that lists the allowed subclasses of a sealed interface.',
              },
              codeBefore: 'public sealed interface Step ',
              codeAfter: ' IntroStep, QuizStep {}',
              options: ['permits', 'allows', 'includes', 'extends'],
              correctAnswer: 'permits',
              conceptHint: {
                id: 'Pasangan kata kunci sealed di Java 17+ adalah kata kerja yang berarti mengizinkan.',
                en: 'The Java 17+ companion keyword to sealed literally means allows.',
              },
              explanation: {
                id: 'sealed interface Step permits IntroStep, QuizStep mengunci hierarki sehingga switch bisa exhaustive.',
                en: 'sealed interface Step permits IntroStep, QuizStep closes the hierarchy for exhaustive switches.',
              },
              mistake_diagnosis: {
                id: 'Java memakai kata kunci permits, bukan allows atau includes.',
                en: 'Java uses the permits keyword, not allows or includes.',
              },
            },
            {
              id: 'java_u8_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi switch Java 21 dengan pattern matching pada sealed interface Shape.',
                en: 'Arrange a Java 21 switch expression with pattern matching over a sealed Shape.',
              },
              blocks: ['double area = switch (shape) {', '  case Circle(double r) -> Math.PI * r * r;', '  case Square(double s) -> s * s;', '};'],
              correctOrder: ['double area = switch (shape) {', '  case Circle(double r) -> Math.PI * r * r;', '  case Square(double s) -> s * s;', '};'],
              conceptHint: {
                id: 'Mulai dengan double area = switch (shape) {, dua case record pattern, lalu tutup };.',
                en: 'Open double area = switch (shape) {, add both record cases, then close };.',
              },
              explanation: {
                id: 'Record patterns di switch membongkar komponen record secara ringkas dan tanpa casting manual.',
                en: 'Record patterns in switch deconstruct record fields cleanly without manual casts.',
              },
              mistake_diagnosis: {
                id: 'Pastikan ekspresi switch ditutup dengan }; karena merupakan pernyataan assignment.',
                en: 'Close the switch expression with }; because it is assigned to a variable.',
              },
            },
            {
              id: 'java_u8_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang gagal kompilasi karena kelas turunan sealed wajib bertanda final, sealed, atau non-sealed.',
                en: 'Find the subclass declaration that fails to compile because it omits final, sealed, or non-sealed.',
              },
              codeLines: [
                'public sealed class Event permits ClickEvent {}',
                'public class ClickEvent extends Event {',
                '  public final String target = "btn";',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Setiap kelas anak dari kelas sealed harus secara eksplisit menyatakan final, sealed, atau non-sealed.',
                en: 'Every direct subclass of a sealed class must declare final, sealed, or non-sealed.',
              },
              explanation: {
                id: 'Tambahkan final (public final class ClickEvent) atau ubah menjadi record (yang otomatis final).',
                en: 'Add final (public final class ClickEvent) or use a record (which is implicitly final).',
              },
              mistake_diagnosis: {
                id: 'Baris 2 mendeklarasikan public class ClickEvent tanpa modifier final/sealed/non-sealed.',
                en: 'Line 2 declares public class ClickEvent without final, sealed, or non-sealed.',
              },
            },
            {
              id: 'java_u8_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa guard pada pattern matching switch Java 21 untuk menyaring nilai positif.',
                en: 'Fill in the Java 21 switch pattern guard keyword to match only positive amounts.',
              },
              codeBefore: 'case XpBonus(int x) ',
              codeAfter: ' x > 0 -> "+" + x;',
              options: ['when', 'if', 'where', 'guard'],
              correctAnswer: 'when',
              conceptHint: {
                id: 'Java 21 memakai kata kunci empat huruf setelah pola case.',
                en: 'Java 21 uses a four-letter keyword right after the case pattern.',
              },
              explanation: {
                id: 'case XpBonus(int x) when x > 0 menambahkan syarat boolean langsung di cabang switch.',
                en: 'case XpBonus(int x) when x > 0 attaches a boolean guard directly to the switch branch.',
              },
              mistake_diagnosis: {
                id: 'Java 21 memakai when sebagai guard switch, bukan if atau where.',
                en: 'Java 21 uses when for switch guards, not if or where.',
              },
            },
            {
              id: 'java_u8_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur Java 17-21 dengan kegunaannya.',
                en: 'Match each Java 17-21 feature with its role.',
              },
              pairs: [
                { id: 'p1', left: 'record', right: { id: 'Kelas data immutable otomatis final', en: 'Implicitly final immutable data class' } },
                { id: 'p2', left: 'sealed ... permits', right: { id: 'Batasi daftar implementasi yang sah', en: 'Restrict allowed implementations' } },
                { id: 'p3', left: 'case T(var x) when ...', right: { id: 'Pattern matching dengan kondisi guard', en: 'Guarded record pattern matching' } },
              ],
              conceptHint: {
                id: 'Cocokkan record, sealed permits, dan guarded pattern matching.',
                en: 'Match records, sealed permits, and guarded pattern matching.',
              },
              explanation: {
                id: 'Kombinasi record + sealed + switch menjadikan Java modern sangat ekspresif dan ringkas.',
                en: 'Combining records, sealed types, and switch makes modern Java concise and expressive.',
              },
              mistake_diagnosis: {
                id: 'record otomatis final sehingga cocok langsung menjadi anggota sealed interface.',
                en: 'records are implicitly final, making them ideal members of sealed interfaces.',
              },
            },
          ],
        },
        {
          id: 'java_u8_l3',
          title: { id: 'Koleksi Immutable & Defensive Copy', en: 'Immutable Collections & Defensive Copies' },
          subtitle: {
            id: 'Melindungi integritas state dengan List.of, Map.of, dan List.copyOf.',
            en: 'Protect state integrity using List.of, Map.of, and List.copyOf.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'java_u8_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode Java 10+ untuk membuat salinan immutable dari sebuah List input.',
                en: 'Fill in the Java 10+ factory that makes an unmodifiable copy of an existing List.',
              },
              codeBefore: 'public record Course(String id, List<String> units) {\n  public Course {\n    units = List.',
              codeAfter: '(units);\n  }\n}',
              options: ['copyOf', 'clone', 'freeze', 'immutable'],
              correctAnswer: 'copyOf',
              conceptHint: {
                id: 'Jika units sudah immutable, metode ini bahkan mengembalikan referensi yang sama tanpa menyalin.',
                en: 'If units is already unmodifiable, this method skips copying and returns it directly.',
              },
              explanation: {
                id: 'List.copyOf(units) di compact constructor record melindungi objek dari mutasi eksternal.',
                en: 'List.copyOf(units) in a compact record constructor defends against external list mutation.',
              },
              mistake_diagnosis: {
                id: 'Metode standar Java 10+ adalah List.copyOf(...), bukan List.freeze(...).',
                en: 'The standard Java 10+ helper is List.copyOf(...), not List.freeze(...).',
              },
            },
            {
              id: 'java_u8_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang melempar UnsupportedOperationException saat runtime.',
                en: 'Find the line that throws UnsupportedOperationException at runtime.',
              },
              codeLines: [
                'List<String> tags = List.of("java", "sql");',
                'System.out.println(tags.size());',
                'tags.add("python");',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'List.of(...) menghasilkan koleksi yang tidak dapat dimodifikasi.',
                en: 'List.of(...) creates an unmodifiable list.',
              },
              explanation: {
                id: 'List.of tidak mendukung add/remove; bungkus dalam new ArrayList<>(tags) jika butuh list mutable.',
                en: 'List.of forbids add/remove; copy into new ArrayList<>(tags) when mutability is needed.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil tags.add("python") pada list immutable hasil List.of.',
                en: 'Line 3 calls tags.add("python") on an unmodifiable List.of instance.',
              },
            },
            {
              id: 'java_u8_l3_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun compact constructor pada record Lesson untuk memvalidasi xp > 0.',
                en: 'Arrange a compact constructor in record Lesson that validates xp > 0.',
              },
              blocks: ['public record Lesson(String id, int xp) {', '  public Lesson {', '    if (xp <= 0) throw new IllegalArgumentException("xp");', '  }\n}'],
              correctOrder: ['public record Lesson(String id, int xp) {', '  public Lesson {', '    if (xp <= 0) throw new IllegalArgumentException("xp");', '  }\n}'],
              conceptHint: {
                id: 'Header record -> public Lesson { -> validasi if -> tutup kurawal.',
                en: 'Record header -> public Lesson { -> if validation -> closing braces.',
              },
              explanation: {
                id: 'Compact constructor memvalidasi argumen tanpa perlu menulis ulang this.id = id; this.xp = xp;.',
                en: 'Compact constructors validate arguments without repeating this.id = id; this.xp = xp;.',
              },
              mistake_diagnosis: {
                id: 'public Lesson { tidak menuliskan ulang daftar parameter record.',
                en: 'Compact constructor public Lesson { omits the parameter list.',
              },
            },
            {
              id: 'java_u8_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara ringkas membuat Map immutable dengan dua pasangan kunci-nilai di Java 9+.',
                en: 'Fill in the Java 9+ static factory for creating a concise immutable Map.',
              },
              codeBefore: 'var rates = Map.',
              codeAfter: '("heart", 50, "clue", 25);',
              options: ['of', 'create', 'from', 'build'],
              correctAnswer: 'of',
              conceptHint: {
                id: 'Namanya seragam dengan List.of dan Set.of.',
                en: 'Same naming pattern as List.of and Set.of.',
              },
              explanation: {
                id: 'Map.of(...) mendukung hingga 10 pasangan langsung; untuk lebih dari 10 gunakan Map.ofEntries.',
                en: 'Map.of(...) accepts up to 10 key-value pairs directly; use Map.ofEntries for more.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Map.of(...), bukan Map.create(...).',
                en: 'Use Map.of(...), not Map.create(...).',
              },
            },
            {
              id: 'java_u8_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pabrik koleksi immutable Java dengan penggunaannya.',
                en: 'Match each Java immutable collection factory with its use.',
              },
              pairs: [
                { id: 'p1', left: 'List.of(a, b)', right: { id: 'Buat list immutable ringkas tanpa null', en: 'Create concise null-free immutable list' } },
                { id: 'p2', left: 'List.copyOf(src)', right: { id: 'Salinan defensif immutable dari list lain', en: 'Defensive unmodifiable copy of a list' } },
                { id: 'p3', left: 'Map.of(k1, v1)', right: { id: 'Buat peta immutable hingga 10 entri', en: 'Create immutable map up to 10 entries' } },
              ],
              conceptHint: {
                id: 'Cocokkan List.of, List.copyOf, dan Map.of.',
                en: 'Match List.of, List.copyOf, and Map.of.',
              },
              explanation: {
                id: 'Koleksi immutable modern juga menolak elemen null sehingga mencegah NullPointerException tersembunyi.',
                en: 'Modern immutable factories also reject nulls, preventing hidden NullPointerExceptions.',
              },
              mistake_diagnosis: {
                id: 'List.copyOf menyalin dari koleksi yang sudah ada, sedangkan List.of membuat dari argumen literal.',
                en: 'List.copyOf copies an existing list, whereas List.of builds from literal arguments.',
              },
            },
          ],
        },
        {
          id: 'java_u8_l4',
          title: { id: 'Ujian Unit 8: Java Modern Aman', en: 'Unit 8 Checkpoint: Safe Modern Java' },
          subtitle: {
            id: 'Uji ketepatan Optional, sealed types, switch pattern matching, dan koleksi immutable.',
            en: 'Verify mastery of Optional, sealed types, switch pattern matching, and immutable collections.',
          },
          xpReward: 65,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u8_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun sealed interface Status dengan dua implementasi record.',
                en: 'Arrange a sealed interface Status with two record implementations.',
              },
              blocks: ['sealed interface Status permits Ready, Failed {}', 'record Ready(int code) implements Status {}', 'record Failed(String reason) implements Status {}'],
              correctOrder: ['sealed interface Status permits Ready, Failed {}', 'record Ready(int code) implements Status {}', 'record Failed(String reason) implements Status {}'],
              conceptHint: {
                id: 'Deklarasikan sealed interface Status dulu, diikuti dua record yang mengimplementasikannya.',
                en: 'Declare sealed interface Status first, followed by the two implementing records.',
              },
              explanation: {
                id: 'Desain ini mengunci himpunan status aplikasi sehingga switch di seluruh proyek selalu sinkron.',
                en: 'This design closes the status set so every switch across the codebase stays exhaustive.',
              },
              mistake_diagnosis: {
                id: 'Interface Status harus dideklarasikan sebelum record yang mengimplementasikannya.',
                en: 'Declare interface Status before the records that implement it.',
              },
            },
            {
              id: 'java_u8_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa menangani kasus null di switch atau memanggil Optional.get() tanpa cek.',
                en: 'Find the unsafe Optional.get() call that can throw NoSuchElementException.',
              },
              codeLines: [
                'Optional<String> email = findEmail(userId);',
                'String addr = email.get();',
                'System.out.println(addr);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Memanggil email.get() langsung tanpa isPresent() akan melempar NoSuchElementException saat kosong.',
                en: 'Calling email.get() directly without checking throws NoSuchElementException when empty.',
              },
              explanation: {
                id: 'Gunakan email.orElse("no-email") atau email.ifPresent(System.out::println).',
                en: 'Use email.orElse("no-email") or email.ifPresent(System.out::println).',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memanggil email.get() tanpa memeriksa keberadaan nilai.',
                en: 'Line 2 invokes email.get() without guarding for empty.',
              },
            },
            {
              id: 'java_u8_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks Java 16+ pattern matching untuk instanceof tanpa casting manual.',
                en: 'Complete the Java 16+ pattern matching syntax for instanceof without manual casting.',
              },
              codeBefore: 'if (obj instanceof String ',
              codeAfter: ') {\n  System.out.println(text.length());\n}',
              options: ['text', 'as text', '-> text', ': text'],
              correctAnswer: 'text',
              conceptHint: {
                id: 'Cukup tulis nama variabel pola tepat setelah nama tipe.',
                en: 'Simply place the pattern variable name right after the type name.',
              },
              explanation: {
                id: 'obj instanceof String text langsung mendeklarasikan dan men-cast variabel text di scope cabang true.',
                en: 'obj instanceof String text declares and narrows text directly in the true branch.',
              },
              mistake_diagnosis: {
                id: 'Java tidak memakai kata kunci as; tulis langsung instanceof String text.',
                en: 'Java does not use as; write instanceof String text directly.',
              },
            },
            {
              id: 'java_u8_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola Java modern dengan masalah yang dicegahnya.',
                en: 'Match each modern Java pattern with the bug it prevents.',
              },
              pairs: [
                { id: 'p1', left: 'List.copyOf(in)', right: { id: 'Cegah mutasi koleksi dari luar record', en: 'Prevent external mutation of record lists' } },
                { id: 'p2', left: 'Optional.ofNullable', right: { id: 'Cegah NPE saat membungkus nilai null', en: 'Prevent NPE when wrapping nullable values' } },
                { id: 'p3', left: 'sealed interface', right: { id: 'Cegah cabang switch terlewat', en: 'Prevent unhandled switch variants' } },
              ],
              conceptHint: {
                id: 'Hubungkan defensif copy, ofNullable, dan sealed interface.',
                en: 'Connect defensive copy, ofNullable, and sealed interfaces.',
              },
              explanation: {
                id: 'Ketiganya mengubah banyak bug runtime Java tradisional menjadi keamanan compile-time.',
                en: 'These three turn classic Java runtime crashes into compile-time guarantees.',
              },
              mistake_diagnosis: {
                id: 'List.copyOf melindungi koleksi, sedangkan Optional.ofNullable melindungi referensi null.',
                en: 'List.copyOf defends collections, while Optional.ofNullable guards nullable references.',
              },
            },
            {
              id: 'java_u8_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode List.of yang menolak argumen null dengan melempar NullPointerException.',
                en: 'Fill in the static factory to create an empty immutable List with zero allocations.',
              },
              codeBefore: 'List<String> empty = List.',
              codeAfter: '();',
              options: ['of', 'empty', 'none', 'zero'],
              correctAnswer: 'of',
              conceptHint: {
                id: 'Memanggil pabrik immutable Java 9+ tanpa argumen menghasilkan list kosong.',
                en: 'Calling the Java 9+ immutable factory with zero arguments yields an empty list.',
              },
              explanation: {
                id: 'List.of() mengembalikan singleton list kosong yang immutable dan sangat ringan.',
                en: 'List.of() returns a shared zero-allocation immutable empty list.',
              },
              mistake_diagnosis: {
                id: 'Gunakan List.of(), bukan List.empty().',
                en: 'Use List.of(), not List.empty().',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u9',
      title: {
        id: 'Stream Pipeline Lanjutan & CompletableFuture',
        en: 'Advanced Stream Pipelines & CompletableFuture',
      },
      description: {
        id: 'Kelompokkan data kompleks dengan Collectors.groupingBy, ratakan koleksi dengan flatMap, dan rangkai tugas async via CompletableFuture.',
        en: 'Group rich datasets with Collectors.groupingBy, flatten nested collections via flatMap, and chain async work with CompletableFuture.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Stream Collectors & Async Java',
          en: 'Stream Collectors & Async Java Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Collectors.groupingBy', en: 'Collectors.groupingBy' },
            description: {
              id: 'Kelompokkan stream objek menjadi Map<K, List<T>> atau gabungkan dengan downstream collector seperti counting().',
              en: 'Group a stream into Map<K, List<T>> or compose with downstream collectors like counting().',
            },
            syntax: 'Map<String, Long> counts = lessons.stream()\n  .collect(Collectors.groupingBy(Lesson::lang, Collectors.counting()));',
          },
          {
            title: { id: 'flatMap untuk Koleksi Bersarang', en: 'flatMap for Nested Collections' },
            description: {
              id: 'Ubah Stream<Unit> menjadi satu aliran datar Stream<Lesson> memakai flatMap.',
              en: 'Flatten Stream<Unit> into a single Stream<Lesson> using flatMap.',
            },
            syntax: 'List<Lesson> all = units.stream()\n  .flatMap(u -> u.lessons().stream())\n  .toList();',
          },
          {
            title: { id: 'CompletableFuture Pipeline', en: 'CompletableFuture Pipeline' },
            description: {
              id: 'Gunakan thenApply untuk transformasi sinkron, thenCompose untuk async berantai, dan exceptionally untuk pemulihan.',
              en: 'Use thenApply for sync transforms, thenCompose for async chaining, and exceptionally for recovery.',
            },
            syntax: 'CompletableFuture.supplyAsync(this::load)\n  .thenApply(String::trim)\n  .exceptionally(ex -> "fallback");',
          },
        ],
        exampleTitle: { id: 'Agregasi XP per Bahasa', en: 'Total XP per Language' },
        exampleCode:
          'Map<String, Integer> xpByLang = sessions.stream()\n  .collect(Collectors.groupingBy(\n    Session::lang,\n    Collectors.summingInt(Session::xp)\n  ));',
      },
      lessons: [
        {
          id: 'java_u9_l1',
          title: { id: 'groupingBy, partitioningBy & toList()', en: 'groupingBy, partitioningBy & toList()' },
          subtitle: {
            id: 'Mengagregasi data bisnis secara deklaratif dengan Collectors.',
            en: 'Aggregate domain data declaratively using Collectors.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'java_u9_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi collector untuk mengelompokkan pelajaran berdasarkan nama kursus.',
                en: 'Fill in the collector that groups lessons into a Map by course name.',
              },
              codeBefore: 'var byCourse = lessons.stream()\n  .collect(Collectors.',
              codeAfter: '(Lesson::courseId));',
              options: ['groupingBy', 'groupBy', 'partitioningBy', 'toMap'],
              correctAnswer: 'groupingBy',
              conceptHint: {
                id: 'Nama metode di kelas Collectors memakai akhiran -ingBy.',
                en: 'The Collectors helper uses the -ingBy suffix.',
              },
              explanation: {
                id: 'Collectors.groupingBy(Lesson::courseId) menghasilkan Map<String, List<Lesson>>.',
                en: 'Collectors.groupingBy(Lesson::courseId) returns Map<String, List<Lesson>>.',
              },
              mistake_diagnosis: {
                id: 'Java Collectors menamainya groupingBy, bukan groupBy.',
                en: 'Java Collectors names it groupingBy, not groupBy.',
              },
            },
            {
              id: 'java_u9_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pipeline Stream untuk meratakan semua pelajaran dari daftar unit ke List.',
                en: 'Arrange a Stream pipeline that flattens all lessons from units into a List.',
              },
              blocks: ['List<Lesson> all = units.stream()', '  .flatMap(u -> u.lessons().stream())', '  .toList();'],
              correctOrder: ['List<Lesson> all = units.stream()', '  .flatMap(u -> u.lessons().stream())', '  .toList();'],
              conceptHint: {
                id: 'Mulai dari units.stream(), ratakan dengan flatMap, akhiri dengan .toList().',
                en: 'Start with units.stream(), flatten via flatMap, finish with .toList().',
              },
              explanation: {
                id: 'Stream.toList() (Java 16+) lebih ringkas daripada .collect(Collectors.toList()) dan menghasilkan list immutable.',
                en: 'Java 16+ Stream.toList() is more concise than Collectors.toList() and returns an unmodifiable list.',
              },
              mistake_diagnosis: {
                id: '.toList() adalah operasi terminal yang selalu berada di urutan terakhir.',
                en: '.toList() is the terminal operation and always comes last.',
              },
            },
            {
              id: 'java_u9_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug Collectors.toMap yang akan melempar IllegalStateException saat kunci duplikat muncul.',
                en: 'Find the Collectors.toMap call that crashes with IllegalStateException on duplicate keys.',
              },
              codeLines: [
                'Map<String, Integer> latest = entries.stream()',
                '  .collect(Collectors.toMap(',
                '    Entry::lang,',
                '    Entry::xp',
                '  ));',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'toMap dengan 2 argumen tidak tahu cara menggabungkan dua nilai dengan kunci sama.',
                en: 'Two-argument toMap has no merge function when duplicate keys appear.',
              },
              explanation: {
                id: 'Tambahkan merge function sebagai argumen ke-3, misalnya Integer::sum atau (oldV, newV) -> newV.',
                en: 'Provide a third merge function argument, such as Integer::sum or (a, b) -> b.',
              },
              mistake_diagnosis: {
                id: 'Collectors.toMap tanpa merge function melempar error jika ada dua Entry dengan lang sama.',
                en: 'Collectors.toMap without a merge function throws on duplicate lang keys.',
              },
            },
            {
              id: 'java_u9_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi collector untuk memisahkan stream menjadi dua kelompok boolean (true dan false).',
                en: 'Fill in the collector that splits a stream into exactly two boolean buckets (true and false).',
              },
              codeBefore: 'Map<Boolean, List<Lesson>> split = lessons.stream()\n  .collect(Collectors.',
              codeAfter: '(Lesson::isCheckpoint));',
              options: ['partitioningBy', 'groupingBy', 'splittingBy', 'dividingBy'],
              correctAnswer: 'partitioningBy',
              conceptHint: {
                id: 'Collector khusus predikat boolean ini selalu menjamin kunci true dan false ada di Map.',
                en: 'This boolean-predicate collector guarantees both true and false keys exist in the Map.',
              },
              explanation: {
                id: 'Collectors.partitioningBy lebih cepat dan jelas dibanding groupingBy ketika kriterianya boolean.',
                en: 'Collectors.partitioningBy is faster and clearer than groupingBy for boolean predicates.',
              },
              mistake_diagnosis: {
                id: 'Gunakan partitioningBy untuk membagi berdasarkan predikat true/false.',
                en: 'Use partitioningBy to split by a true/false predicate.',
              },
            },
            {
              id: 'java_u9_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan Collector dengan hasil agregasinya.',
                en: 'Match each Collector with its aggregated result.',
              },
              pairs: [
                { id: 'p1', left: 'Collectors.counting()', right: { id: 'Hitung jumlah elemen per grup', en: 'Count items per group' } },
                { id: 'p2', left: 'Collectors.summingInt(fn)', right: { id: 'Jumlahkan nilai integer per grup', en: 'Sum integer values per group' } },
                { id: 'p3', left: 'Collectors.joining(", ")', right: { id: 'Gabungkan string dengan pemisah', en: 'Concatenate strings with delimiter' } },
              ],
              conceptHint: {
                id: 'Cocokkan counting, summingInt, dan joining.',
                en: 'Match counting, summingInt, and joining.',
              },
              explanation: {
                id: 'Downstream collectors memudahkan agregasi seperti SQL GROUP BY langsung di memori Java.',
                en: 'Downstream collectors bring SQL-style GROUP BY aggregations straight to Java streams.',
              },
              mistake_diagnosis: {
                id: 'joining menggabungkan teks, sedangkan summingInt menjumlahkan angka.',
                en: 'joining concatenates text, whereas summingInt totals numbers.',
              },
            },
          ],
        },
        {
          id: 'java_u9_l2',
          title: { id: 'Comparator & Pengurutan Multi-Kriteria', en: 'Comparator & Multi-Key Sorting' },
          subtitle: {
            id: 'Menyortir data berdasarkan beberapa kolom dengan Comparator.comparing dan thenComparing.',
            en: 'Sort records across multiple fields using Comparator.comparing and thenComparing.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'java_u9_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun Comparator untuk mengurutkan pemain berdasar XP tertinggi lalu nama A-Z.',
                en: 'Arrange a Comparator sorting players by highest XP first, then name A-Z.',
              },
              blocks: ['Comparator.comparingInt(Player::xp)', '  .reversed()', '  .thenComparing(Player::name)'],
              correctOrder: ['Comparator.comparingInt(Player::xp)', '  .reversed()', '  .thenComparing(Player::name)'],
              conceptHint: {
                id: 'Bandingkan xp dulu, balik urutannya dengan reversed(), lalu tie-breaker dengan thenComparing.',
                en: 'Compare xp first, invert with reversed(), then add name tie-breaker via thenComparing.',
              },
              explanation: {
                id: 'comparingInt menghindari boxing Integer dan thenComparing menjaga urutan tie-breaker tetap deterministik.',
                en: 'comparingInt avoids Integer boxing and thenComparing guarantees deterministic tie-breaking.',
              },
              mistake_diagnosis: {
                id: '.reversed() harus dipanggil sebelum .thenComparing(Player::name) agar nama tetap urut A-Z.',
                en: 'Call .reversed() before .thenComparing(Player::name) so names stay sorted A-Z.',
              },
            },
            {
              id: 'java_u9_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode Comparator untuk menambahkan kriteria pengurutan kedua saat nilai pertama seri.',
                en: 'Fill in the Comparator method that adds a secondary tie-breaker key.',
              },
              codeBefore: 'Comparator.comparing(Course::unitCount).',
              codeAfter: '(Course::title)',
              options: ['thenComparing', 'andThen', 'nextBy', 'afterComparing'],
              correctAnswer: 'thenComparing',
              conceptHint: {
                id: 'Dimulai dengan kata then diikuti Comparing.',
                en: 'Starts with then followed by Comparing.',
              },
              explanation: {
                id: 'thenComparing dapat dirangkai berkali-kali untuk kriteria pengurutan bertingkat.',
                en: 'thenComparing can be chained for arbitrary multi-level sort keys.',
              },
              mistake_diagnosis: {
                id: 'Gunakan thenComparing, bukan andThen (yang milik Function).',
                en: 'Use thenComparing, not andThen (which belongs to Function).',
              },
            },
            {
              id: 'java_u9_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug integer overflow klasik pada Comparator pengurangan manual.',
                en: 'Find the classic integer overflow bug in a manual subtraction Comparator.',
              },
              codeLines: [
                'List<Integer> nums = new ArrayList<>(List.of(Integer.MIN_VALUE, 10));',
                'nums.sort((a, b) -> a - b);',
                'System.out.println(nums);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Integer.MIN_VALUE - 10 meluap menjadi bilangan positif sehingga urutan salah total.',
                en: 'Integer.MIN_VALUE - 10 overflows into a positive integer, inverting sort order.',
              },
              explanation: {
                id: 'Selalu pakai Integer.compare(a, b) atau Comparator.naturalOrder() agar bebas overflow.',
                en: 'Always use Integer.compare(a, b) or Comparator.naturalOrder() to avoid overflow.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memakai a - b yang rentan signed overflow.',
                en: 'Line 2 subtracts a - b which can overflow signed 32-bit int.',
              },
            },
            {
              id: 'java_u9_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pembungkus Comparator agar elemen null ditempatkan rapi di akhir tanpa NPE.',
                en: 'Fill in the Comparator wrapper that places null values cleanly at the end without NPE.',
              },
              codeBefore: 'Comparator.',
              codeAfter: '(Comparator.naturalOrder())',
              options: ['nullsLast', 'ignoreNulls', 'safeNulls', 'endNulls'],
              correctAnswer: 'nullsLast',
              conceptHint: {
                id: 'Pasangannya adalah nullsFirst untuk menempatkan null di awal.',
                en: 'Its sibling method is nullsFirst to place nulls at the beginning.',
              },
              explanation: {
                id: 'Comparator.nullsLast(...) melindungi pengurutan dari NullPointerException pada data opsional.',
                en: 'Comparator.nullsLast(...) protects sorting against NullPointerException on nullable fields.',
              },
              mistake_diagnosis: {
                id: 'Metode standarnya adalah Comparator.nullsLast(...).',
                en: 'The standard helper is Comparator.nullsLast(...).',
              },
            },
            {
              id: 'java_u9_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas Comparator dengan tujuannya.',
                en: 'Match each Comparator helper with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'comparingInt(fn)', right: { id: 'Bandingkan int tanpa boxing', en: 'Compare primitive ints without boxing' } },
                { id: 'p2', left: 'nullsLast(cmp)', right: { id: 'Taruh nilai null di posisi akhir', en: 'Place nulls at the end safely' } },
                { id: 'p3', left: 'reversed()', right: { id: 'Balik urutan menaik jadi menurun', en: 'Invert ascending order to descending' } },
              ],
              conceptHint: {
                id: 'Cocokkan comparingInt, nullsLast, dan reversed.',
                en: 'Match comparingInt, nullsLast, and reversed.',
              },
              explanation: {
                id: 'API Comparator modern membuat logika pengurutan Java terbaca seperti kalimat bahasa Inggris.',
                en: 'Modern Comparator builders make Java sorting read like plain English.',
              },
              mistake_diagnosis: {
                id: 'comparingInt menghindari alokasi objek Integer sementara.',
                en: 'comparingInt avoids allocating temporary boxed Integer objects.',
              },
            },
          ],
        },
        {
          id: 'java_u9_l3',
          title: { id: 'CompletableFuture & Async Pipeline', en: 'CompletableFuture & Async Pipelines' },
          subtitle: {
            id: 'Merangkai operasi non-blocking dan menangani error async secara bersih.',
            en: 'Compose non-blocking pipelines and handle async failures cleanly.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'java_u9_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode CompletableFuture untuk mengubah hasil secara sinkron seperti map.',
                en: 'Fill in the CompletableFuture method that transforms a completed value like map.',
              },
              codeBefore: 'CompletableFuture.supplyAsync(() -> fetchRaw())\n  .',
              codeAfter: '(raw -> parseJson(raw));',
              options: ['thenApply', 'thenRun', 'thenAccept', 'thenReturn'],
              correctAnswer: 'thenApply',
              conceptHint: {
                id: 'thenAccept tidak mengembalikan nilai; metode ini menerima Function<T, R> dan mengembalikan nilai baru.',
                en: 'thenAccept returns void; this method takes a Function<T, R> and passes the new value downstream.',
              },
              explanation: {
                id: 'thenApply memetakan T menjadi R di dalam CompletableFuture<R>.',
                en: 'thenApply maps T to R inside the resulting CompletableFuture<R>.',
              },
              mistake_diagnosis: {
                id: 'thenAccept mengonsumsi nilai tanpa return; untuk transformasi gunakan thenApply.',
                en: 'thenAccept consumes without returning; for transformations use thenApply.',
              },
            },
            {
              id: 'java_u9_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode CompletableFuture untuk merangkai tahap kedua yang juga mengembalikan CompletableFuture.',
                en: 'Fill in the CompletableFuture method to chain a second step that itself returns a CompletableFuture.',
              },
              codeBefore: 'fetchUserId().',
              codeAfter: '(id -> fetchProfileAsync(id));',
              options: ['thenCompose', 'thenApply', 'thenFlat', 'thenChain'],
              correctAnswer: 'thenCompose',
              conceptHint: {
                id: 'Ini adalah padanan flatMap untuk CompletableFuture.',
                en: 'This is the flatMap equivalent for CompletableFuture.',
              },
              explanation: {
                id: 'thenCompose meratakan CompletableFuture<CompletableFuture<Profile>> menjadi CompletableFuture<Profile>.',
                en: 'thenCompose flattens nested futures into a single CompletableFuture<Profile>.',
              },
              mistake_diagnosis: {
                id: 'thenApply akan menghasilkan future bersarang; pakai thenCompose.',
                en: 'thenApply would produce a nested future; use thenCompose.',
              },
            },
            {
              id: 'java_u9_l3_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun rantai CompletableFuture dengan fallback error melalui exceptionally.',
                en: 'Arrange a CompletableFuture pipeline with error recovery via exceptionally.',
              },
              blocks: ['CompletableFuture.supplyAsync(this::loadConfig)', '  .thenApply(String::trim)', '  .exceptionally(err -> "default");'],
              correctOrder: ['CompletableFuture.supplyAsync(this::loadConfig)', '  .thenApply(String::trim)', '  .exceptionally(err -> "default");'],
              conceptHint: {
                id: 'Mulai supplyAsync -> transformasi thenApply -> pemulihan exceptionally di akhir.',
                en: 'Start supplyAsync -> transform with thenApply -> recover with exceptionally at the end.',
              },
              explanation: {
                id: 'exceptionally menangkap error dari tahap mana pun di atasnya dan mengembalikan nilai aman.',
                en: 'exceptionally catches failures from any upstream stage and yields a safe fallback.',
              },
              mistake_diagnosis: {
                id: 'exceptionally diletakkan di akhir agar juga melindungi tahap thenApply.',
                en: 'Place exceptionally at the end so it guards thenApply too.',
              },
            },
            {
              id: 'java_u9_l3_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa memanggil .join() atau .get() setelah allOf sehingga hasil belum selesai.',
                en: 'Find the line that calls blocking .get() inside a loop sequentially instead of awaiting allOf.',
              },
              codeLines: [
                'var f1 = CompletableFuture.supplyAsync(this::taskA);',
                'var f2 = CompletableFuture.supplyAsync(this::taskB);',
                'CompletableFuture.allOf(f1, f2); // not awaited!',
                'System.out.println(f1.getNow("missing"));',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'allOf(f1, f2) hanya mengembalikan CompletableFuture baru; ia tidak menunggu tanpa .join().',
                en: 'allOf(f1, f2) only returns a combined future; it does not wait unless .join() is called.',
              },
              explanation: {
                id: 'Tambahkan .join() pada CompletableFuture.allOf(f1, f2).join(); sebelum membaca hasil keduanya.',
                en: 'Chain .join() on CompletableFuture.allOf(f1, f2).join(); before reading results.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil allOf(f1, f2) tanpa .join().',
                en: 'Line 3 calls allOf(f1, f2) without .join().',
              },
            },
            {
              id: 'java_u9_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode CompletableFuture dengan padanan konsepnya.',
                en: 'Match each CompletableFuture method with its conceptual equivalent.',
              },
              pairs: [
                { id: 'p1', left: 'thenApply', right: { id: 'map sinkron (T -> R)', en: 'Synchronous map (T -> R)' } },
                { id: 'p2', left: 'thenCompose', right: { id: 'flatMap async (T -> Future<R>)', en: 'Async flatMap (T -> Future<R>)' } },
                { id: 'p3', left: 'exceptionally', right: { id: 'catch & pulihkan nilai cadangan', en: 'Catch & supply fallback value' } },
              ],
              conceptHint: {
                id: 'Hubungkan thenApply = map, thenCompose = flatMap, exceptionally = catch.',
                en: 'Map thenApply = map, thenCompose = flatMap, exceptionally = catch.',
              },
              explanation: {
                id: 'Melihat CompletableFuture melalui pola map/flatMap/catch membuatnya mudah dikuasai.',
                en: 'Viewing CompletableFuture through map/flatMap/catch makes async composition intuitive.',
              },
              mistake_diagnosis: {
                id: 'thenCompose dipakai ketika lambda mengembalikan CompletableFuture lain.',
                en: 'Use thenCompose whenever the callback returns another CompletableFuture.',
              },
            },
          ],
        },
        {
          id: 'java_u9_l4',
          title: { id: 'Ujian Unit 9: Pipeline & Async', en: 'Unit 9 Checkpoint: Pipelines & Async' },
          subtitle: {
            id: 'Uji penerapan Stream Collectors, Comparator multi-kriteria, dan CompletableFuture.',
            en: 'Verify mastery of Stream Collectors, multi-key Comparators, and CompletableFuture.',
          },
          xpReward: 70,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u9_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun Stream untuk menyaring skor >= 80, mengurutkan menurun, lalu mengambil 3 teratas.',
                en: 'Arrange a Stream to filter scores >= 80, sort descending, and take the top 3.',
              },
              blocks: ['List<Integer> top3 = scores.stream()', '  .filter(s -> s >= 80)', '  .sorted(Comparator.reverseOrder())', '  .limit(3).toList();'],
              correctOrder: ['List<Integer> top3 = scores.stream()', '  .filter(s -> s >= 80)', '  .sorted(Comparator.reverseOrder())', '  .limit(3).toList();'],
              conceptHint: {
                id: 'Saring dulu sebelum sorted agar lebih sedikit elemen yang diurutkan, lalu limit(3).toList().',
                en: 'Filter before sorting to minimize work, then call limit(3).toList().',
              },
              explanation: {
                id: 'Meletakkan filter() sebelum sorted() memangkas jumlah perbandingan secara signifikan.',
                en: 'Filtering before sorting significantly cuts the number of comparisons.',
              },
              mistake_diagnosis: {
                id: 'Urutan optimal adalah stream -> filter -> sorted -> limit -> toList.',
                en: 'The optimal sequence is stream -> filter -> sorted -> limit -> toList.',
              },
            },
            {
              id: 'java_u9_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug yang menggunakan ulang satu Stream yang sudah ditutup operasi terminal.',
                en: 'Find the line that reuses an already-consumed Stream, throwing IllegalStateException.',
              },
              codeLines: [
                'Stream<String> s = List.of("py", "js").stream();',
                'long count = s.count();',
                'List<String> upper = s.map(String::toUpperCase).toList();',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Java Stream hanya dapat dikonsumsi satu kali; setelah count() stream sudah tertutup.',
                en: 'A Java Stream can only be consumed once; after count() it is closed.',
              },
              explanation: {
                id: 'Buat stream baru dari sumber koleksi (list.stream()) setiap kali ingin menjalankan pipeline baru.',
                en: 'Open a fresh stream from the backing collection for each terminal pipeline.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil s.map(...) pada stream s yang sudah habis di baris 2.',
                en: 'Line 3 reuses stream s after line 2 already consumed it.',
              },
            },
            {
              id: 'java_u9_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode CompletableFuture untuk menggabungkan hasil dua tugas paralel independen.',
                en: 'Fill in the CompletableFuture method that merges results of two independent parallel futures.',
              },
              codeBefore: 'var summary = fetchUser().',
              codeAfter: '(fetchStats(), (u, s) -> u + ":" + s);',
              options: ['thenCombine', 'thenCompose', 'thenMerge', 'thenJoin'],
              correctAnswer: 'thenCombine',
              conceptHint: {
                id: 'Metode ini menerima future kedua dan BiFunction penggabung hasil.',
                en: 'This method takes a second future and a BiFunction combining both results.',
              },
              explanation: {
                id: 'thenCombine menjalankan keduanya secara paralel lalu menggabungkan hasilnya saat keduanya selesai.',
                en: 'thenCombine runs both futures concurrently and merges their results once both complete.',
              },
              mistake_diagnosis: {
                id: 'thenCompose untuk berantai dependen; untuk menggabungkan dua future paralel pakai thenCombine.',
                en: 'thenCompose chains dependent tasks; to combine two parallel futures use thenCombine.',
              },
            },
            {
              id: 'java_u9_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operasi Stream dengan jenisnya (intermediate vs terminal).',
                en: 'Match each Stream operation with its category.',
              },
              pairs: [
                { id: 'p1', left: 'filter / flatMap', right: { id: 'Intermediate (lazy, belum dieksekusi)', en: 'Intermediate (lazy, deferred)' } },
                { id: 'p2', left: 'toList / collect', right: { id: 'Terminal (memicu eksekusi pipeline)', en: 'Terminal (triggers execution)' } },
                { id: 'p3', left: 'orTimeout(3, SECONDS)', right: { id: 'Batas waktu pada CompletableFuture', en: 'Timeout guard on CompletableFuture' } },
              ],
              conceptHint: {
                id: 'Operasi intermediate malas hingga operasi terminal dipanggil.',
                en: 'Intermediate ops stay lazy until a terminal operation runs.',
              },
              explanation: {
                id: 'Memahami evaluasi lazy pada Stream membantu menulis pipeline cepat tanpa koleksi perantara.',
                en: 'Understanding lazy stream evaluation helps you write fast pipelines with no intermediate copies.',
              },
              mistake_diagnosis: {
                id: 'orTimeout adalah metode Java 9+ pada CompletableFuture untuk mencegah tugas menggantung.',
                en: 'orTimeout is a Java 9+ CompletableFuture guard against hung tasks.',
              },
            },
            {
              id: 'java_u9_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi collector untuk menjumlahkan XP seluruh pelajaran di dalam grup groupingBy.',
                en: 'Fill in the downstream collector to total integer XP inside each groupingBy bucket.',
              },
              codeBefore: 'Collectors.groupingBy(Lesson::unitId, Collectors.',
              codeAfter: '(Lesson::xp))',
              options: ['summingInt', 'sumInt', 'totalInt', 'addingInt'],
              correctAnswer: 'summingInt',
              conceptHint: {
                id: 'Nama metode di kelas Collectors memakai akhiran -ingInt.',
                en: 'The Collectors helper ends with -ingInt.',
              },
              explanation: {
                id: 'Collectors.summingInt(Lesson::xp) menghitung total integer per grup dalam satu pass.',
                en: 'Collectors.summingInt(Lesson::xp) sums integer values per group in a single pass.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Collectors.summingInt, bukan sumInt atau totalInt.',
                en: 'Use Collectors.summingInt, not sumInt or totalInt.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u10',
      title: {
        id: 'Clean Architecture, Testing & Ujian Final',
        en: 'Clean Architecture, Testing & Final Boss',
      },
      description: {
        id: 'Terapkan constructor injection, kontrak equals/hashCode, audit bug konkurensi, dan taklukkan Ujian Final Java.',
        en: 'Apply constructor injection, the equals/hashCode contract, concurrency bug audits, and conquer the Java Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Arsitektur Bersih & Kontrak Java',
          en: 'Clean Java Architecture & Contracts Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Constructor Dependency Injection', en: 'Constructor Dependency Injection' },
            description: {
              id: 'Terima dependensi melalui konstruktor dengan field final agar kelas mudah diuji dan thread-safe.',
              en: 'Accept dependencies via constructor into final fields for testability and thread safety.',
            },
            syntax: 'class ProgressService {\n  private final ProgressRepo repo;\n  ProgressService(ProgressRepo repo) { this.repo = Objects.requireNonNull(repo); }\n}',
          },
          {
            title: { id: 'Kontrak equals() & hashCode()', en: 'The equals() & hashCode() Contract' },
            description: {
              id: 'Dua objek yang equal wajib menghasilkan hashCode identik; record Java otomatis memenuhinya dengan benar.',
              en: 'Two equal objects must return identical hashCodes; Java records implement both accurately.',
            },
            syntax: 'record UserKey(String id) {} // equals & hashCode otomatis konsisten',
          },
          {
            title: { id: 'Thread Safety dengan ConcurrentHashMap & AtomicInteger', en: 'Thread Safety with ConcurrentHashMap & AtomicInteger' },
            description: {
              id: 'Hindari mutasi HashMap biasa atau counter++ dari banyak thread; gunakan ConcurrentHashMap dan AtomicInteger.',
              en: 'Avoid concurrent mutations on plain HashMap or counter++; use ConcurrentHashMap and AtomicInteger.',
            },
            syntax: 'AtomicInteger hits = new AtomicInteger();\nhits.incrementAndGet();',
          },
        ],
        exampleTitle: { id: 'Layanan Mudah Diuji dengan Constructor DI', en: 'Testable Service with Constructor DI' },
        exampleCode:
          'interface Clock { long nowMs(); }\n\nclass CooldownService {\n  private final Clock clock;\n  CooldownService(Clock clock) {\n    this.clock = Objects.requireNonNull(clock);\n  }\n  boolean isReady(long depletedAt) {\n    return clock.nowMs() - depletedAt >= 18_000_000L;\n  }\n}',
      },
      lessons: [
        {
          id: 'java_u10_l1',
          title: { id: 'Constructor DI & Testability', en: 'Constructor DI & Testability' },
          subtitle: {
            id: 'Membuat kelas layanan longgar-terikat yang mudah diuji tanpa dependensi keras.',
            en: 'Design loosely coupled services that are easy to unit-test without hard dependencies.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'java_u10_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kelas LessonService dengan constructor injection dan validasi null.',
                en: 'Arrange a LessonService using constructor injection with a null guard.',
              },
              blocks: ['class LessonService {', '  private final LessonRepo repo;', '  LessonService(LessonRepo repo) {', '    this.repo = Objects.requireNonNull(repo);\n  }\n}'],
              correctOrder: ['class LessonService {', '  private final LessonRepo repo;', '  LessonService(LessonRepo repo) {', '    this.repo = Objects.requireNonNull(repo);\n  }\n}'],
              conceptHint: {
                id: 'Deklarasi class -> field private final -> constructor -> Objects.requireNonNull.',
                en: 'Class header -> private final field -> constructor -> Objects.requireNonNull.',
              },
              explanation: {
                id: 'Field final menjamin dependensi tidak pernah berubah, dan Objects.requireNonNull menangkap bug konfigurasi seketika.',
                en: 'final fields guarantee immutable wiring, and Objects.requireNonNull fails fast on misconfiguration.',
              },
              mistake_diagnosis: {
                id: 'Field private final repo dideklarasikan sebelum konstruktor LessonService.',
                en: 'Declare private final LessonRepo repo before the constructor.',
              },
            },
            {
              id: 'java_u10_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi utilitas standar di java.util.Objects untuk menolak argumen null di konstruktor.',
                en: 'Fill in the java.util.Objects helper that rejects null constructor arguments immediately.',
              },
              codeBefore: 'this.clock = Objects.',
              codeAfter: '(clock, "clock required");',
              options: ['requireNonNull', 'assertNotNull', 'checkNull', 'nonNull'],
              correctAnswer: 'requireNonNull',
              conceptHint: {
                id: 'Objects.nonNull mengembalikan boolean; metode ini melempar NPE dengan pesan jelas jika null.',
                en: 'Objects.nonNull returns a boolean; this method throws NPE with a message if null.',
              },
              explanation: {
                id: 'Objects.requireNonNull mengembalikan referensi non-null itu sendiri sehingga bisa langsung di-assign.',
                en: 'Objects.requireNonNull returns the validated reference directly for inline assignment.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Objects.requireNonNull(...), bukan Objects.nonNull(...).',
                en: 'Use Objects.requireNonNull(...), not Objects.nonNull(...).',
              },
            },
            {
              id: 'java_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mengikat kelas langsung ke System.currentTimeMillis() sehingga sulit diuji secara deterministik.',
                en: 'Find the hard-coded wall-clock call that makes the 5-hour cooldown hard to unit test.',
              },
              codeLines: [
                'class CooldownChecker {',
                '  boolean ready(long startMs) {',
                '    return System.currentTimeMillis() - startMs >= 18_000_000L;',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Menyuntikkan java.time.Clock (atau antarmuka Clock) membuat unit test 5 jam selesai dalam 1ms.',
                en: 'Injecting java.time.Clock lets a 5-hour cooldown test run in 1ms.',
              },
              explanation: {
                id: 'Suntikkan Clock lewat konstruktor lalu panggil clock.millis() agar unit test 100% deterministik.',
                en: 'Inject Clock through the constructor and call clock.millis() for deterministic unit tests.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memanggil System.currentTimeMillis() langsung tanpa abstraksi Clock.',
                en: 'Line 3 calls System.currentTimeMillis() directly instead of an injected Clock.',
              },
            },
            {
              id: 'java_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci field agar dependensi hasil constructor injection tidak bisa diubah setelah konstruksi.',
                en: 'Fill in the field modifier so injected dependencies remain immutable after construction.',
              },
              codeBefore: 'private ',
              codeAfter: ' CourseRepository repository;',
              options: ['final', 'const', 'readonly', 'static'],
              correctAnswer: 'final',
              conceptHint: {
                id: 'Java memakai satu kata kunci standar untuk variabel dan field sekali-assign.',
                en: 'Java uses one standard keyword for assign-once fields and variables.',
              },
              explanation: {
                id: 'private final mencegah dependensi tertimpa dan memberi jaminan visibilitas memori antar thread.',
                en: 'private final prevents reassignment and provides safe publication across threads.',
              },
              mistake_diagnosis: {
                id: 'Java memakai final, bukan const atau readonly.',
                en: 'Java uses final, not const or readonly.',
              },
            },
            {
              id: 'java_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan prinsip Clean Architecture Java dengan manfaatnya.',
                en: 'Match each Clean Architecture principle in Java with its benefit.',
              },
              pairs: [
                { id: 'p1', left: 'Constructor Injection', right: { id: 'Dependensi jelas & mudah dimock saat tes', en: 'Explicit deps & effortless unit testing' } },
                { id: 'p2', left: 'Inject java.time.Clock', right: { id: 'Uji logika timer secara deterministik', en: 'Test timer logic deterministically' } },
                { id: 'p3', left: 'Objects.requireNonNull', right: { id: 'Fail-fast saat konfigurasi null', en: 'Fail fast on null configuration' } },
              ],
              conceptHint: {
                id: 'Cocokkan DI, Clock, dan requireNonNull.',
                en: 'Match DI, Clock, and requireNonNull.',
              },
              explanation: {
                id: 'Tiga praktik ini menjadikan kode backend Java sangat mudah dipelihara dan diuji.',
                en: 'These three practices make Java backend services clean and effortlessly testable.',
              },
              mistake_diagnosis: {
                id: 'Clock khusus mengabstraksi waktu agar tes tidak perlu menunggu berjam-jam.',
                en: 'Clock abstracts time so tests never sleep or depend on wall clocks.',
              },
            },
          ],
        },
        {
          id: 'java_u10_l2',
          title: { id: 'Kontrak equals/hashCode & Konkurensi', en: 'equals/hashCode & Concurrency Safety' },
          subtitle: {
            id: 'Mencegah bug misterius di HashMap dan race condition pada state bersama.',
            en: 'Prevent mysterious HashMap lookup bugs and shared-state race conditions.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'java_u10_l2_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan pelanggaran kontrak equals/hashCode yang membuat objek gagal ditemukan di HashSet.',
                en: 'Find the equals/hashCode contract violation that breaks lookups in a HashSet.',
              },
              codeLines: [
                'class Badge {',
                '  final String id;',
                '  Badge(String id) { this.id = id; }',
                '  @Override public boolean equals(Object o) {',
                '    return o instanceof Badge b && id.equals(b.id);',
                '  }',
                '} // hashCode() not overridden!',
              ],
              bugLineIndex: 6,
              conceptHint: {
                id: 'Jika equals() di-override tanpa hashCode(), dua Badge ber-id sama masuk bucket hash berbeda.',
                en: 'Overriding equals() without hashCode() sends equal Badges to different hash buckets.',
              },
              explanation: {
                id: 'Selalu override hashCode() bersama equals(), atau cukup pakai record Badge(String id) {}.',
                en: 'Always override hashCode() alongside equals(), or simply use record Badge(String id) {}.',
              },
              mistake_diagnosis: {
                id: 'Baris terakhir menunjukkan hashCode() tidak di-override sehingga melanggar kontrak HashMap/HashSet.',
                en: 'The final line omits hashCode(), breaking HashMap and HashSet lookups.',
              },
            },
            {
              id: 'java_u10_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kelas counter thread-safe untuk menggantikan int count++ di lingkungan multi-thread.',
                en: 'Fill in the thread-safe counter class that replaces int count++ across multiple threads.',
              },
              codeBefore: 'private final ',
              codeAfter: ' completedCount = new AtomicInteger(0);',
              options: ['AtomicInteger', 'SafeInteger', 'SyncInt', 'VolatileInt'],
              correctAnswer: 'AtomicInteger',
              conceptHint: {
                id: 'Cocokkan nama kelas dengan konstruktor new AtomicInteger(0) di sebelah kanan.',
                en: 'Match the type name to new AtomicInteger(0) on the right.',
              },
              explanation: {
                id: 'AtomicInteger.incrementAndGet() menjamin operasi penambahan atomik bebas race condition.',
                en: 'AtomicInteger.incrementAndGet() performs lock-free atomic increments without lost updates.',
              },
              mistake_diagnosis: {
                id: 'Gunakan kelas standar java.util.concurrent.atomic.AtomicInteger.',
                en: 'Use the standard java.util.concurrent.atomic.AtomicInteger class.',
              },
            },
            {
              id: 'java_u10_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi implementasi Map thread-safe untuk cache bersama antar banyak thread.',
                en: 'Fill in the thread-safe Map implementation for a cache shared across threads.',
              },
              codeBefore: 'Map<String, Course> cache = new ',
              codeAfter: '<>();',
              options: ['ConcurrentHashMap', 'HashMap', 'TreeMap', 'LinkedHashMap'],
              correctAnswer: 'ConcurrentHashMap',
              conceptHint: {
                id: 'HashMap biasa bisa rusak datanya jika dimodifikasi serentak dari beberapa thread.',
                en: 'Plain HashMap can corrupt state under concurrent writes from multiple threads.',
              },
              explanation: {
                id: 'ConcurrentHashMap mendukung computeIfAbsent atomik dan performa baca tinggi di multi-thread.',
                en: 'ConcurrentHashMap offers atomic computeIfAbsent and high concurrent read throughput.',
              },
              mistake_diagnosis: {
                id: 'HashMap, TreeMap, dan LinkedHashMap tidak thread-safe; pilih ConcurrentHashMap.',
                en: 'HashMap, TreeMap, and LinkedHashMap are not thread-safe; choose ConcurrentHashMap.',
              },
            },
            {
              id: 'java_u10_l2_q4',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemuatan cache atomik menggunakan ConcurrentHashMap.computeIfAbsent.',
                en: 'Arrange atomic cache loading with ConcurrentHashMap.computeIfAbsent.',
              },
              blocks: ['Course getCourse(String id) {', '  return cache.computeIfAbsent(', '    id,', '    this::loadFromDisk\n  );\n}'],
              correctOrder: ['Course getCourse(String id) {', '  return cache.computeIfAbsent(', '    id,', '    this::loadFromDisk\n  );\n}'],
              conceptHint: {
                id: 'Header metode -> return cache.computeIfAbsent( -> kunci id -> fungsi loader.',
                en: 'Method header -> return cache.computeIfAbsent( -> key id -> loader method ref.',
              },
              explanation: {
                id: 'computeIfAbsent menghindari race condition antara pengecekan containsKey dan put terpisah.',
                en: 'computeIfAbsent eliminates the check-then-act race between containsKey and put.',
              },
              mistake_diagnosis: {
                id: 'Argumen pertama computeIfAbsent adalah kunci id, baru diikuti fungsi pemuat.',
                en: 'The first argument to computeIfAbsent is key id, followed by the mapping function.',
              },
            },
            {
              id: 'java_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas konkurensi Java dengan skenarionya.',
                en: 'Match each Java concurrency tool with its scenario.',
              },
              pairs: [
                { id: 'p1', left: 'AtomicInteger', right: { id: 'Penghitung angka aman multi-thread', en: 'Lock-free thread-safe counter' } },
                { id: 'p2', left: 'ConcurrentHashMap', right: { id: 'Cache peta aman diakses serentak', en: 'Thread-safe shared cache map' } },
                { id: 'p3', left: 'record', right: { id: 'Data immutable + equals/hashCode otomatis', en: 'Immutable data + auto equals/hashCode' } },
              ],
              conceptHint: {
                id: 'Cocokkan counter atomik, cache peta concurrent, dan record immutable.',
                en: 'Match atomic counter, concurrent map cache, and immutable records.',
              },
              explanation: {
                id: 'Data immutable (record) adalah bentuk thread-safety paling sederhana karena tidak pernah berubah.',
                en: 'Immutable data (records) is the simplest form of thread safety since it can never mutate.',
              },
              mistake_diagnosis: {
                id: 'ConcurrentHashMap untuk cache key-value, sedangkan AtomicInteger untuk angka counter.',
                en: 'ConcurrentHashMap is for key-value caches, whereas AtomicInteger is for counters.',
              },
            },
          ],
        },
        {
          id: 'java_u10_l3',
          title: { id: 'Audit Bug Produksi Java', en: 'Production Java Bug Audits' },
          subtitle: {
            id: 'Menangkap jebakan perbandingan String ==, kebocoran resource, dan mutasi saat iterasi.',
            en: 'Catch String == comparison traps, resource leaks, and ConcurrentModificationException.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'java_u10_l3_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug perbandingan isi String yang salah memakai operator ==.',
                en: 'Find the String value comparison bug that wrongly uses == instead of .equals().',
              },
              codeLines: [
                'boolean isPython(String lang) {',
                '  String input = lang.trim();',
                '  return input == "python";',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Operator == di Java membandingkan alamat referensi objek, bukan isi karakter String.',
                en: 'In Java, == compares object references rather than String character content.',
              },
              explanation: {
                id: 'Gunakan "python".equals(input) agar aman dari null sekaligus membandingkan isi teks.',
                en: 'Use "python".equals(input) for null-safe value equality.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 menulis input == "python" alih-alih "python".equals(input).',
                en: 'Line 3 writes input == "python" instead of "python".equals(input).',
              },
            },
            {
              id: 'java_u10_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug ConcurrentModificationException saat menghapus elemen di tengah loop for-each.',
                en: 'Find the line that throws ConcurrentModificationException by removing inside a for-each loop.',
              },
              codeLines: [
                'List<String> items = new ArrayList<>(List.of("a", "b", "c"));',
                'for (String item : items) {',
                '  if (item.equals("b")) items.remove(item);',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Memanggil items.remove() langsung di dalam enhanced for-each melanggar fail-fast iterator.',
                en: 'Calling items.remove() directly inside an enhanced for loop triggers fail-fast failure.',
              },
              explanation: {
                id: 'Gunakan items.removeIf(item -> item.equals("b")); yang bersih, aman, dan O(n).',
                en: 'Use items.removeIf(item -> item.equals("b")); which is clean, safe, and O(n).',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memodifikasi items langsung saat iterator sedang berjalan.',
                en: 'Line 3 mutates items directly during active iteration.',
              },
            },
            {
              id: 'java_u10_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode Collection Java 8+ untuk menghapus item berdasarkan syarat tanpa ConcurrentModificationException.',
                en: 'Fill in the Java 8+ Collection method to remove matching elements safely.',
              },
              codeBefore: 'tasks.',
              codeAfter: '(Task::isExpired);',
              options: ['removeIf', 'deleteWhere', 'filterOut', 'dropIf'],
              correctAnswer: 'removeIf',
              conceptHint: {
                id: 'Namanya gabungan remove dan If dalam camelCase.',
                en: 'Its name combines remove and If in camelCase.',
              },
              explanation: {
                id: 'tasks.removeIf(Task::isExpired) jauh lebih rapi dan aman daripada loop iterator manual.',
                en: 'tasks.removeIf(Task::isExpired) is cleaner and safer than manual iterator loops.',
              },
              mistake_diagnosis: {
                id: 'Metode standarnya adalah removeIf, bukan deleteWhere atau dropIf.',
                en: 'The standard Collection method is removeIf, not deleteWhere or dropIf.',
              },
            },
            {
              id: 'java_u10_l3_q4',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun blok try-with-resources agar BufferedReader selalu tertutup otomatis.',
                en: 'Arrange a try-with-resources block so BufferedReader always closes automatically.',
              },
              blocks: ['try (var reader = Files.newBufferedReader(path)) {', '  return reader.readLine();', '}'],
              correctOrder: ['try (var reader = Files.newBufferedReader(path)) {', '  return reader.readLine();', '}'],
              conceptHint: {
                id: 'Buka try (...) dengan deklarasi reader, baca baris di dalam blok, lalu tutup }.',
                en: 'Open try (...) declaring reader, read inside the body, then close }.',
              },
              explanation: {
                id: 'try-with-resources memanggil close() otomatis pada semua objek AutoCloseable bahkan saat exception terjadi.',
                en: 'try-with-resources invokes close() automatically on AutoCloseable resources even on exceptions.',
              },
              mistake_diagnosis: {
                id: 'Deklarasi var reader harus berada di dalam tanda kurung try (...).',
                en: 'Declare var reader inside the try (...) header.',
              },
            },
            {
              id: 'java_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jebakan Java umum dengan perbaikan idiomatisnya.',
                en: 'Match each common Java pitfall with its idiomatic fix.',
              },
              pairs: [
                { id: 'p1', left: 'str == "ok"', right: { id: '"ok".equals(str)', en: '"ok".equals(str)' } },
                { id: 'p2', left: 'remove() di dalam for-each', right: { id: 'list.removeIf(pred)', en: 'list.removeIf(pred)' } },
                { id: 'p3', left: 'Lupa close() file stream', right: { id: 'try-with-resources', en: 'try-with-resources' } },
              ],
              conceptHint: {
                id: 'Cocokkan .equals(), removeIf(), dan try-with-resources.',
                en: 'Match .equals(), removeIf(), and try-with-resources.',
              },
              explanation: {
                id: 'Menghindari tiga bug klasik ini langsung menjaga stabilitas layanan Java di produksi.',
                en: 'Avoiding these three classic bugs keeps production Java services rock-solid.',
              },
              mistake_diagnosis: {
                id: 'try-with-resources mengatasi kebocoran resource; removeIf mengatasi ConcurrentModificationException.',
                en: 'try-with-resources fixes resource leaks; removeIf prevents ConcurrentModificationException.',
              },
            },
          ],
        },
        {
          id: 'java_u10_l4',
          title: { id: 'Ujian Final Java', en: 'Java Final Boss' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 10 unit Java untuk gelar Master Java.',
            en: 'The ultimate challenge across all 10 Java units to prove full Java mastery.',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'java_u10_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi switch Java 21 yang memproses sealed interface Outcome secara exhaustive.',
                en: 'Arrange a Java 21 exhaustive switch expression over sealed interface Outcome.',
              },
              blocks: ['String msg = switch (outcome) {', '  case Passed(int xp) -> "Earned " + xp;', '  case Failed(String err) -> "Failed: " + err;', '};'],
              correctOrder: ['String msg = switch (outcome) {', '  case Passed(int xp) -> "Earned " + xp;', '  case Failed(String err) -> "Failed: " + err;', '};'],
              conceptHint: {
                id: 'Header switch (outcome) -> cabang Passed -> cabang Failed -> penutup };.',
                en: 'switch (outcome) header -> Passed branch -> Failed branch -> closing };.',
              },
              explanation: {
                id: 'Tanpa cabang default yang menyembunyikan varian baru, compiler menjamin semua kasus Outcome ditangani.',
                en: 'Without a catch-all default hiding new cases, the compiler verifies every Outcome variant.',
              },
              mistake_diagnosis: {
                id: 'Header switch (outcome) harus mendahului kedua case record pattern.',
                en: 'The switch (outcome) header must precede both record pattern cases.',
              },
            },
            {
              id: 'java_u10_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan Optional.of() pada nilai yang bisa null.',
                en: 'Find the line that calls Optional.of() on a potentially null lookup result.',
              },
              codeLines: [
                'String cached = map.get(key);',
                'return Optional.of(cached).orElse("guest");',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'map.get(key) mengembalikan null bila kunci belum ada, sehingga Optional.of(cached) melempar NPE.',
                en: 'map.get(key) returns null on a miss, so Optional.of(cached) throws NPE.',
              },
              explanation: {
                id: 'Gunakan Optional.ofNullable(cached).orElse("guest") atau map.getOrDefault(key, "guest").',
                en: 'Use Optional.ofNullable(cached).orElse("guest") or map.getOrDefault(key, "guest").',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memakai Optional.of(cached) alih-alih Optional.ofNullable(cached).',
                en: 'Line 2 calls Optional.of(cached) instead of Optional.ofNullable(cached).',
              },
            },
            {
              id: 'java_u10_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi collector untuk mengelompokkan total XP per bahasa dalam satu Stream.',
                en: 'Fill in the Collector to group sessions by language and sum their XP.',
              },
              codeBefore: 'sessions.stream().collect(Collectors.',
              codeAfter: '(Session::lang, Collectors.summingInt(Session::xp)))',
              options: ['groupingBy', 'partitioningBy', 'toMap', 'joining'],
              correctAnswer: 'groupingBy',
              conceptHint: {
                id: 'Collector ini menerima fungsi pengelompok kunci diikuti downstream collector.',
                en: 'This collector accepts a classifier function followed by a downstream collector.',
              },
              explanation: {
                id: 'groupingBy + summingInt adalah pola agregasi Stream paling bersih di Java.',
                en: 'groupingBy + summingInt is the cleanest Stream aggregation pattern in Java.',
              },
              mistake_diagnosis: {
                id: 'partitioningBy hanya untuk kunci boolean; untuk kunci String pakai groupingBy.',
                en: 'partitioningBy only works on boolean keys; for String keys use groupingBy.',
              },
            },
            {
              id: 'java_u10_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pilar Java modern dengan manfaat produksinya.',
                en: 'Match each modern Java pillar with its production benefit.',
              },
              pairs: [
                { id: 'p1', left: 'sealed + record', right: { id: 'Model domain tertutup & immutable', en: 'Closed, immutable domain models' } },
                { id: 'p2', left: 'ConcurrentHashMap', right: { id: 'Cache aman akses multi-thread', en: 'Thread-safe shared cache' } },
                { id: 'p3', left: 'List.copyOf', right: { id: 'Salinan defensif tanpa mutasi', en: 'Defensive unmodifiable copy' } },
                { id: 'p4', left: 'thenCompose', right: { id: 'Rangkai CompletableFuture berantai', en: 'Chain dependent CompletableFutures' } },
              ],
              conceptHint: {
                id: 'Hubungkan model domain, cache thread-safe, defensive copy, dan async chaining.',
                en: 'Map domain models, thread-safe cache, defensive copies, and async chaining.',
              },
              explanation: {
                id: 'Penguasaan keempat pilar ini menandai kesiapan menulis sistem Java modern berkualitas tinggi.',
                en: 'Mastering these four pillars marks readiness for modern production Java systems.',
              },
              mistake_diagnosis: {
                id: 'thenCompose untuk CompletableFuture, sedangkan List.copyOf untuk salinan koleksi immutable.',
                en: 'thenCompose chains futures, while List.copyOf creates unmodifiable list copies.',
              },
            },
            {
              id: 'java_u10_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug perbandingan String menggunakan == di dalam validasi token.',
                en: 'Find the String equality bug using == inside token validation.',
              },
              codeLines: [
                'boolean matches(String expected, String actual) {',
                '  if (actual == null) return false;',
                '  return expected == actual.trim();',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'actual.trim() dapat membuat objek String baru sehingga == mengembalikan false meski teks identik.',
                en: 'actual.trim() can return a new String instance, making == false even for identical text.',
              },
              explanation: {
                id: 'Gunakan Objects.equals(expected, actual.trim()) agar selalu membandingkan isi karakter dengan aman.',
                en: 'Use Objects.equals(expected, actual.trim()) for safe value comparison.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 membandingkan String dengan == bukan .equals().',
                en: 'Line 3 compares Strings with == instead of .equals().',
              },
            },
            {
              id: 'java_u10_l4_q6',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode koleksi untuk menghapus entri kedaluwarsa secara aman tanpa ConcurrentModificationException.',
                en: 'Fill in the safe Collection method to remove expired entries without ConcurrentModificationException.',
              },
              codeBefore: 'sessions.',
              codeAfter: '(s -> s.isExpired(now));',
              options: ['removeIf', 'deleteIf', 'prune', 'filter'],
              correctAnswer: 'removeIf',
              conceptHint: {
                id: 'Metode standar Collection ini menerima Predicate<T>.',
                en: 'This standard Collection method accepts a Predicate<T>.',
              },
              explanation: {
                id: 'removeIf menghapus semua elemen yang cocok secara in-place dalam satu lintasan aman.',
                en: 'removeIf deletes all matching elements in place in a single safe pass.',
              },
              mistake_diagnosis: {
                id: 'Collection.removeIf adalah metode resminya; filter hanya ada pada Stream.',
                en: 'Collection.removeIf is the official method; filter only exists on Streams.',
              },
            },
          ],
        },
      ],
    },
  ],
};

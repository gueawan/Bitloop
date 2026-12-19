import { CourseMasteryPack } from './composeCourse';

export const javaMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Arsitektur Bersih, Modul & Testing JUnit',
    en: 'Clean Architecture, Modules & JUnit Testing',
  },
  subtitle: {
    id: '12 Unit lengkap: dari kelas & OOP hingga Streams, Generics, Sealed Classes, Pattern Matching, Virtual Threads, dan Ujian Final.',
    en: '12 complete units: from classes & OOP to Streams, Generics, Sealed Classes, Pattern Matching, Virtual Threads, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    java_u1_l1: [
      {
        id: 'java_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik perintah Java untuk mencetak teks "Bitloop" diikuti baris baru.',
          en: 'Type the Java statement to print "Bitloop" followed by a newline.',
        },
        placeholder: 'System.out.println("Bitloop");',
        acceptedAnswers: ['System.out.println("Bitloop");'],
        helperChips: ['System.out', '.', 'println', '(', '"Bitloop"', ')', ';'],
        conceptHint: {
          id: 'Perhatikan huruf kapital S pada System dan akhiran titik koma.',
          en: 'Remember capital S in System and the trailing semicolon.',
        },
        explanation: {
          id: 'System.out.println("Bitloop"); mencetak string ke konsol standar dengan baris baru.',
          en: 'System.out.println("Bitloop"); writes the string to stdout with a newline.',
        },
      },
      {
        id: 'java_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Apa hasil output dari penggabungan string dan angka di Java berikut?',
          en: 'What does this Java string and integer expression print?',
        },
        codeSnippet: 'int a = 5, b = 3;\nSystem.out.println("Hasil: " + (a + b));',
        options: ['Hasil: 8', 'Hasil: 53', '8', 'Error'],
        correctAnswer: 'Hasil: 8',
        conceptHint: {
          id: 'Tanda kurung (a + b) memaksa penjumlahan aritmetika terjadi lebih dulu sebelum penggabungan string.',
          en: 'Parentheses around (a + b) force numeric addition before string concatenation.',
        },
        explanation: {
          id: '(a + b) menghasilkan 8, kemudian digabungkan menjadi "Hasil: 8".',
          en: '(a + b) evaluates to 8, which then concatenates into "Hasil: 8".',
        },
      },
    ],
    java_u1_l2: [
      {
        id: 'java_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Evaluasi pernyataan tentang perbandingan dua objek String di Java.',
          en: 'Evaluate this statement about comparing two String objects in Java.',
        },
        statement: {
          id: 'Gunakan .equals() alih-alih == untuk membandingkan isi teks dua objek String di Java.',
          en: 'Use .equals() rather than == to compare the text contents of two Java String objects.',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'Operator == pada objek hanya membandingkan alamat referensi memori.',
          en: 'The == operator on reference types compares memory addresses, not text contents.',
        },
        explanation: {
          id: 'Benar! a.equals(b) membandingkan karakter demi karakter secara akurat.',
          en: 'True! a.equals(b) reliably compares character sequences.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'java_u11',
      title: {
        id: 'Java 21: Sealed Classes & Pattern Matching',
        en: 'Java 21: Sealed Classes & Pattern Matching',
      },
      description: {
        id: 'Modelkan domain tertutup memakai sealed interface, switch expression pattern matching, dan record patterns.',
        en: 'Model closed domains using sealed interfaces, switch expression pattern matching, and record patterns.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 11: Java 21 Modern',
          en: 'Java Unit 11 Cheat Sheet: Modern Java 21',
        },
        rules: [
          {
            title: { id: 'Sealed Interface & permits', en: 'Sealed Interfaces & permits' },
            description: {
              id: 'Batasi kelas turunan mana saja yang boleh mengimplementasikan interface untuk exhaustive switch.',
              en: 'Restrict which subtypes may implement an interface to enable exhaustive switches.',
            },
            syntax: 'sealed interface Outcome permits Ok, Err {}\nrecord Ok(int xp) implements Outcome {}\nrecord Err(String msg) implements Outcome {}',
          },
          {
            title: { id: 'Pattern Matching di switch', en: 'Pattern Matching in switch' },
            description: {
              id: 'Cocokkan tipe sekaligus bongkar komponen record langsung di cabang case.',
              en: 'Match types and deconstruct record components directly in switch cases.',
            },
            syntax: 'String text = switch (o) {\n  case Ok(int xp) -> "XP " + xp;\n  case Err(String m) -> "Err: " + m;\n};',
          },
          {
            title: { id: 'Text Blocks (""")', en: 'Text Blocks (""")' },
            description: {
              id: 'Tulis JSON atau SQL multi-baris rapi tanpa rentetan escape \\n.',
              en: 'Write clean multi-line JSON or SQL literals without clunky \\n escapes.',
            },
            syntax: 'String json = """\n  {"app": "Bitloop"}\n  """;',
          },
        ],
        exampleTitle: { id: 'Domain Model Java 21', en: 'Java 21 Domain Modeling' },
        exampleCode:
          'sealed interface Shape permits Circle, Square {}\nrecord Circle(double r) implements Shape {}\nrecord Square(double s) implements Shape {}\n\ndouble area(Shape sh) {\n  return switch (sh) {\n    case Circle(double r) -> Math.PI * r * r;\n    case Square(double s) -> s * s;\n  };\n}',
      },
      lessons: [
        {
          id: 'java_u11_l1',
          title: { id: 'Sealed Types & Record Patterns', en: 'Sealed Types & Record Patterns' },
          subtitle: {
            id: 'Mengontrol hierarki kelas secara ketat dan membongkar record dalam satu ekspresi.',
            en: 'Control type hierarchies tightly and deconstruct records in one expression.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'java_u11_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci setelah nama sealed interface untuk mendaftarkan subtipenya.',
                en: 'Fill in the keyword listing allowed subtypes of a sealed interface.',
              },
              codeBefore: 'sealed interface Result ',
              codeAfter: ' Success, Failure {}',
              options: ['permits', 'allows', 'includes', 'extends'],
              correctAnswer: 'permits',
              conceptHint: {
                id: 'Kata kunci Bahasa Inggris yang berarti "mengizinkan".',
                en: 'Use the contextual keyword meaning "allows".',
              },
              explanation: {
                id: 'sealed interface Result permits Success, Failure memberi tahu compiler daftar lengkap subtipenya.',
                en: 'sealed interface Result permits Success, Failure tells the compiler the exact closed subtype set.',
              },
            },
            {
              id: 'java_u11_l1_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi record Java ringkas bernama Point dengan dua komponen int x dan int y.',
                en: 'Type a concise Java record declaration named Point with int x and int y.',
              },
              placeholder: 'record Point(int x, int y) {}',
              acceptedAnswers: ['record Point(int x, int y) {}', 'public record Point(int x, int y) {}'],
              helperChips: ['record', 'Point', '(', 'int', 'x', ',', 'y', ')', '{}'],
              conceptHint: {
                id: 'Record otomatis menghasilkan constructor, accessor, equals, hashCode, dan toString.',
                en: 'A record auto-generates constructor, accessors, equals, hashCode, and toString.',
              },
              explanation: {
                id: 'record Point(int x, int y) {} menciptakan pembawa data immutable yang bersih tanpa boilerplate.',
                en: 'record Point(int x, int y) {} defines a clean immutable data carrier with zero boilerplate.',
              },
            },
            {
              id: 'java_u11_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai switch expression atas sealed interface di Java 21.',
                en: 'Evaluate this statement about switch expressions over sealed interfaces in Java 21.',
              },
              statement: {
                id: 'Jika semua subtipe yang tercantum di permits sudah ditangani dalam switch expression, cabang default tidak wajib ditulis.',
                en: 'When every subtype listed in permits is handled in a switch expression, a default branch is not required.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Compiler memverifikasi kelengkapan cabang secara statis (exhaustive).',
                en: 'The compiler verifies branch exhaustiveness statically.',
              },
              explanation: {
                id: 'Benar! Menghapus default membuat compiler langsung memberi error saat subtipe baru ditambahkan kelak.',
                en: 'True! Omitting default lets the compiler flag missing cases whenever a new subtype is added.',
              },
            },
            {
              id: 'java_u11_l1_q4',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil cetakan dari pattern matching instanceof Java modern berikut?',
                en: 'What does this modern Java instanceof pattern matching snippet print?',
              },
              codeSnippet: 'Object val = "Bitloop";\nif (val instanceof String s) {\n  System.out.println(s.length());\n}',
              options: ['7', 'Bitloop', '0', 'ClassCastException'],
              correctAnswer: '7',
              conceptHint: {
                id: 'Pattern matching langsung mengikat variabel s bertipe String tanpa cast manual.',
                en: 'Pattern matching binds s directly as a String with no manual cast.',
              },
              explanation: {
                id: 'val adalah String sepanjang 7 karakter, sehingga s.length() mencetak 7.',
                en: 'val is a 7-character String, so s.length() prints 7.',
              },
            },
            {
              id: 'java_u11_l1_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA sifat bawaan dari Java record.',
                en: 'Select ALL built-in properties of a Java record.',
              },
              options: [
                { id: 'a', label: { id: 'Bersifat final secara implisit (tidak bisa di-extend)', en: 'Implicitly final (cannot be subclassed)' } },
                { id: 'b', label: { id: 'Semua komponen field bersifat private final', en: 'All component fields are private final' } },
                { id: 'c', label: { id: 'Otomatis menyediakan equals(), hashCode(), dan toString()', en: 'Auto-generates equals(), hashCode(), and toString()' } },
                { id: 'd', label: { id: 'Otomatis membuat metode setter untuk tiap field', en: 'Auto-generates mutable setter methods' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'Record dirancang immutable sehingga tidak pernah membuat setter.',
                en: 'Records are immutable data carriers and never generate setters.',
              },
              explanation: {
                id: 'Record bersifat final, immutable, dan lengkap dengan equals/hashCode/toString bawaan.',
                en: 'Records are final, immutable, and ship with accurate equals/hashCode/toString.',
              },
            },
          ],
        },
        {
          id: 'java_u11_l2',
          title: { id: 'Switch Expressions & Guarded Patterns', en: 'Switch Expressions & Guarded Patterns' },
          subtitle: {
            id: 'Menggunakan panah (->), yield, dan kondisi penjaga when di dalam switch modern.',
            en: 'Use arrow syntax (->), yield, and when guards inside modern switch expressions.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'java_u11_l2_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa nilai variabel label dari switch expression berikut?',
                en: 'What value is assigned to label by this switch expression?',
              },
              codeSnippet: 'int rank = 2;\nString label = switch (rank) {\n  case 1 -> "Gold";\n  case 2, 3 -> "Silver";\n  default -> "Bronze";\n};\nSystem.out.println(label);',
              options: ['Silver', 'Gold', 'Bronze', 'Error'],
              correctAnswer: 'Silver',
              conceptHint: {
                id: 'Cabang switch panah mendukung banyak konstanta dipisahkan koma dan tidak fall-through.',
                en: 'Arrow switch labels allow comma-separated constants and never fall through.',
              },
              explanation: {
                id: 'rank bernilai 2 sehingga cocok dengan case 2, 3 dan mengembalikan "Silver".',
                en: 'rank is 2, matching case 2, 3 and evaluating to "Silver".',
              },
            },
            {
              id: 'java_u11_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci penjaga (guard) di Java 21 untuk menyaring panjang string di dalam case.',
                en: 'Fill in the Java 21 guard keyword refining a pattern case by string length.',
              },
              codeBefore: 'case String s ',
              codeAfter: ' s.length() > 5 -> "Panjang";',
              options: ['when', 'if', 'where', 'and'],
              correctAnswer: 'when',
              conceptHint: {
                id: 'Java 21 memakai kata kunci kontekstual 4 huruf untuk guarded pattern.',
                en: 'Java 21 uses a 4-letter contextual keyword for pattern guards.',
              },
              explanation: {
                id: 'case String s when s.length() > 5 hanya cocok bila nilai bertipe String sekaligus panjangnya lebih dari 5.',
                en: 'case String s when s.length() > 5 matches only Strings with length greater than 5.',
              },
            },
            {
              id: 'java_u11_l2_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik kata kunci untuk mengembalikan nilai 10 dari blok multi-baris di dalam switch expression.',
                en: 'Type the statement returning 10 from a multi-line block inside a switch expression.',
              },
              codePrefix: 'case "bonus" -> {\n  log();\n  ',
              codeSuffix: '\n}',
              placeholder: 'yield 10;',
              acceptedAnswers: ['yield 10;'],
              helperChips: ['yield', '10', ';', 'return'],
              conceptHint: {
                id: 'Di dalam blok switch expression, gunakan yield bukan return.',
                en: 'Inside a switch expression block, use yield rather than return.',
              },
              explanation: {
                id: 'yield 10; menghasilkan nilai untuk switch expression tanpa keluar dari metode pembungkusnya.',
                en: 'yield 10; produces the switch expression result without returning from the enclosing method.',
              },
            },
            {
              id: 'java_u11_l2_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai perilaku fall-through pada switch panah (->).',
                en: 'Evaluate this statement about fall-through in arrow (->) switch branches.',
              },
              statement: {
                id: 'Switch modern dengan panah (->) TIDAK memerlukan break karena tidak melakukan fall-through ke cabang berikutnya.',
                en: 'Modern arrow (->) switch branches do NOT need break because they never fall through.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Ini menghilangkan salah satu sumber bug paling umum dari switch gaya lama.',
                en: 'This eliminates one of the most common bugs in legacy switch statements.',
              },
              explanation: {
                id: 'Benar! Hanya kode di sebelah kanan panah yang cocok yang dijalankan.',
                en: 'True! Only the matching arrow branch executes.',
              },
            },
            {
              id: 'java_u11_l2_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru karena lupa menutup switch expression dengan titik koma.',
                en: 'Tap the line missing the required semicolon at the end of a switch expression assignment.',
              },
              codeLines: [
                'int pts = switch (tier) {',
                '  case 1 -> 50;',
                '  default -> 20;',
                '}',
                'System.out.println(pts);',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Karena switch dipakai sebagai ekspresi penugasan variabel, kurung kurawal penutupnya butuh ;.',
                en: 'Because this switch is an assignment expression, its closing brace requires a semicolon.',
              },
              explanation: {
                id: 'Baris 4 harus ditutup dengan }; karena seluruh ekspresi switch menjadi nilai bagi int pts = ...;.',
                en: 'Line 4 must end with }; since the switch expression is part of a variable assignment.',
              },
            },
          ],
        },
        {
          id: 'java_u11_l3',
          title: { id: 'Optional, Collections Imutabel & Streams', en: 'Optional, Immutable Collections & Streams' },
          subtitle: {
            id: 'Menggunakan List.of(), Map.of(), Stream.toList(), dan Optional tanpa NullPointerException.',
            en: 'Use List.of(), Map.of(), Stream.toList(), and Optional to prevent NullPointerExceptions.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'java_u11_l3_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik pembuatan List imutabel berisi "Java" dan "SQL" memakai metode pabrik modern.',
                en: 'Type the factory call creating an unmodifiable List containing "Java" and "SQL".',
              },
              codePrefix: 'var langs = ',
              placeholder: 'List.of("Java", "SQL");',
              acceptedAnswers: ['List.of("Java", "SQL");', 'List.of("Java", "SQL")'],
              helperChips: ['List', '.', 'of', '(', '"Java"', ',', '"SQL"', ')', ';'],
              conceptHint: {
                id: 'Java 9+ menyediakan metode pabrik statis List.of(...).',
                en: 'Java 9+ provides the static factory method List.of(...).',
              },
              explanation: {
                id: 'List.of() membuat daftar tak bisa diubah (unmodifiable) yang ringkas dan menolak elemen null.',
                en: 'List.of() constructs a compact unmodifiable list that rejects null elements.',
              },
            },
            {
              id: 'java_u11_l3_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari pipeline Stream dengan .toList() berikut?',
                en: 'What does this Stream pipeline ending in .toList() output?',
              },
              codeSnippet: 'var nums = List.of(2, 5, 8);\nvar big = nums.stream().filter(n -> n >= 5).toList();\nSystem.out.println(big.size());',
              options: ['2', '3', '1', '0'],
              correctAnswer: '2',
              conceptHint: {
                id: 'Angka yang >= 5 adalah 5 dan 8.',
                en: 'The elements >= 5 are 5 and 8.',
              },
              explanation: {
                id: 'big berisi [5, 8] sehingga big.size() mencetak 2.',
                en: 'big holds [5, 8], so big.size() prints 2.',
              },
            },
            {
              id: 'java_u11_l3_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai orElse() dibanding orElseGet() pada Optional.',
                en: 'Evaluate this statement comparing Optional.orElse() vs Optional.orElseGet().',
              },
              statement: {
                id: 'orElseGet(supplier) hanya menjalankan ekspresi cadangan saat Optional kosong, sedangkan orElse(expr) selalu mengevaluasi argumennya.',
                en: 'orElseGet(supplier) runs the fallback lazily only when empty, whereas orElse(expr) always evaluates its argument.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Pakai orElseGet() jika membuat nilai fallback mahal (misalnya query atau alokasi besar).',
                en: 'Use orElseGet() whenever computing the fallback is expensive.',
              },
              explanation: {
                id: 'Benar! orElseGet(() -> computeDefault()) menghindari komputasi sia-sia ketika nilai sudah ada.',
                en: 'True! orElseGet(() -> computeDefault()) avoids wasted work when a value is already present.',
              },
            },
            {
              id: 'java_u11_l3_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melempar UnsupportedOperationException saat runtime.',
                en: 'Tap the line that throws UnsupportedOperationException at runtime.',
              },
              codeLines: [
                'List<String> tags = List.of("oop", "jvm");',
                'System.out.println(tags.get(0));',
                'tags.add("async");',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Koleksi dari List.of() tidak dapat dimodifikasi dengan .add().',
                en: 'Collections returned by List.of() are unmodifiable and reject .add().',
              },
              explanation: {
                id: 'Baris 3 gagal karena List.of() mengembalikan list immutable. Bungkus dengan new ArrayList<>(tags) jika butuh mutasi.',
                en: 'Line 3 fails because List.of() is unmodifiable. Copy into new ArrayList<>(tags) when mutation is needed.',
              },
            },
            {
              id: 'java_u11_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode Optional dengan perilakunya.',
                en: 'Match each Optional method to its behavior.',
              },
              pairs: [
                { id: 'p1', left: 'Optional.ofNullable(x)', right: { id: 'Membungkus nilai yang mungkin null dengan aman', en: 'Safely wraps a possibly-null reference' } },
                { id: 'p2', left: 'orElseGet(fn)', right: { id: 'Menghitung fallback secara lazy bila kosong', en: 'Lazily computes fallback if empty' } },
                { id: 'p3', left: 'map(fn)', right: { id: 'Mengubah isi nilai jika ada', en: 'Transforms the contained value if present' } },
                { id: 'p4', left: 'orElseThrow()', right: { id: 'Melempar NoSuchElementException bila kosong', en: 'Throws NoSuchElementException if empty' } },
              ],
              conceptHint: {
                id: 'Jangan memanggil Optional.of(null) karena langsung memicu NullPointerException; pakai ofNullable.',
                en: 'Avoid Optional.of(null) which throws NPE; use ofNullable for uncertain inputs.',
              },
              explanation: {
                id: 'Optional mengubah potensi NullPointerException tersembunyi menjadi alur transformasi eksplisit.',
                en: 'Optional turns hidden NullPointerExceptions into explicit, composable pipelines.',
              },
            },
          ],
        },
        {
          id: 'java_u11_l4',
          title: { id: 'Ujian Unit 11: Java 21 Modern', en: 'Unit 11 Checkpoint: Modern Java 21' },
          subtitle: {
            id: 'Selesaikan checkpoint sealed classes, switch pattern, dan Optional untuk membuka Unit 12.',
            en: 'Pass the sealed classes, pattern matching, and Optional checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari metode accessor record Java berikut?',
                en: 'What does this Java record accessor call print?',
              },
              codeSnippet: 'record Badge(String name, int tier) {}\nvar b = new Badge("Gold", 3);\nSystem.out.println(b.name() + "-" + b.tier());',
              options: ['Gold-3', 'Badge[Gold, 3]', 'getName-3', 'Error'],
              correctAnswer: 'Gold-3',
              conceptHint: {
                id: 'Accessor record memakai nama field langsung (b.name()), bukan b.getName().',
                en: 'Record accessors match component names directly (b.name()), not getName().',
              },
              explanation: {
                id: 'b.name() mengembalikan "Gold" dan b.tier() mengembalikan 3 sehingga tercetak "Gold-3".',
                en: 'b.name() returns "Gold" and b.tier() returns 3, printing "Gold-3".',
              },
            },
            {
              id: 'java_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik metode Optional untuk membungkus variabel raw yang bisa bernilai null secara aman.',
                en: 'Type the Optional factory call safely wrapping a nullable variable raw.',
              },
              codePrefix: 'var opt = ',
              placeholder: 'Optional.ofNullable(raw);',
              acceptedAnswers: ['Optional.ofNullable(raw);', 'Optional.ofNullable(raw)'],
              helperChips: ['Optional', '.', 'ofNullable', '(', 'raw', ')', ';'],
              conceptHint: {
                id: 'Gunakan ofNullable agar null berubah menjadi Optional.empty().',
                en: 'Use ofNullable so null cleanly becomes Optional.empty().',
              },
              explanation: {
                id: 'Optional.ofNullable(raw) aman menerima nilai null tanpa melempar NullPointerException.',
                en: 'Optional.ofNullable(raw) safely handles null without throwing NullPointerException.',
              },
            },
            {
              id: 'java_u11_l4_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai Stream.toList() di Java 16+.',
                en: 'Evaluate this statement about Stream.toList() in Java 16+.',
              },
              statement: {
                id: 'List yang dikembalikan oleh stream.toList() bersifat tidak dapat dimodifikasi (unmodifiable).',
                en: 'The List returned by stream.toList() is unmodifiable.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Stream.toList() lebih ringkas daripada Collectors.toList() sekaligus menjamin imutabilitas.',
                en: 'Stream.toList() is shorter than Collectors.toList() and guarantees unmodifiability.',
              },
              explanation: {
                id: 'Benar! Memanggil .add() pada hasil stream.toList() akan melempar UnsupportedOperationException.',
                en: 'True! Calling .add() on a stream.toList() result throws UnsupportedOperationException.',
              },
            },
            {
              id: 'java_u11_l4_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA fitur yang hadir di Java modern (Java 17-21).',
                en: 'Select ALL features available in modern Java (Java 17-21).',
              },
              options: [
                { id: 'a', label: { id: 'record untuk data carrier imutabel', en: 'records for immutable data carriers' } },
                { id: 'b', label: { id: 'sealed classes dengan permits', en: 'sealed classes with permits' } },
                { id: 'c', label: { id: 'Pattern matching untuk switch & instanceof', en: 'Pattern matching for switch and instanceof' } },
                { id: 'd', label: { id: 'Pointer aritmetika raw seperti C', en: 'Raw C-style pointer arithmetic' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'Java menjaga keamanan memori JVM dan tidak menyediakan pointer aritmetika mentah.',
                en: 'Java preserves JVM memory safety and does not expose raw pointer arithmetic.',
              },
              explanation: {
                id: 'Records, sealed classes, dan pattern matching membuat Java modern sangat ekspresif dan aman.',
                en: 'Records, sealed classes, and pattern matching make modern Java concise and expressive.',
              },
            },
            {
              id: 'java_u11_l4_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi Map imutabel dengan pasangan kunci "py" -> 12 dan "js" -> 12.',
                en: 'Arrange an immutable Map.of declaration mapping "py" to 12 and "js" to 12.',
              },
              blocks: ['("py", 12, "js", 12);', 'var units = Map.of'],
              correctOrder: ['var units = Map.of', '("py", 12, "js", 12);'],
              conceptHint: {
                id: 'Map.of menerima pasangan kunci dan nilai secara bergantian.',
                en: 'Map.of accepts alternating key and value arguments.',
              },
              explanation: {
                id: 'Map.of("py", 12, "js", 12) membuat peta konfigurasi imutabel dalam satu baris bersih.',
                en: 'Map.of("py", 12, "js", 12) builds a concise immutable map in one line.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u12',
      title: {
        id: 'Virtual Threads, Resource Aman & Ujian Final Java',
        en: 'Virtual Threads, Safe Resources & Java Final Boss',
      },
      description: {
        id: 'Jalankan jutaan tugas ringan dengan Virtual Threads Java 21, kelola resource dengan try-with-resources, dan taklukkan Ujian Final Java.',
        en: 'Scale concurrent tasks with Java 21 Virtual Threads, manage resources with try-with-resources, and conquer the Java Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Java Unit 12: Konkurensi & Mastery',
          en: 'Java Unit 12 Cheat Sheet: Concurrency & Mastery',
        },
        rules: [
          {
            title: { id: 'Virtual Threads (Java 21)', en: 'Virtual Threads (Java 21)' },
            description: {
              id: 'Thread ringan kelolaan JVM yang sangat hemat memori untuk beban kerja I/O masif.',
              en: 'Lightweight JVM-managed threads that scale effortlessly for high-concurrency I/O.',
            },
            syntax: 'try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n  exec.submit(() -> work());\n}',
          },
          {
            title: { id: 'try-with-resources', en: 'try-with-resources' },
            description: {
              id: 'Setiap objek AutoCloseable di header try(...) otomatis ditutup ketika blok selesai.',
              en: 'Any AutoCloseable declared in try(...) closes automatically when the block exits.',
            },
            syntax: 'try (var reader = Files.newBufferedReader(path)) {\n  return reader.readLine();\n}',
          },
          {
            title: { id: 'Koleksi Thread-Safe', en: 'Thread-Safe Collections' },
            description: {
              id: 'Gunakan ConcurrentHashMap dan AtomicInteger alih-alih HashMap biasa saat diakses banyak thread.',
              en: 'Prefer ConcurrentHashMap and AtomicInteger over plain HashMap across concurrent threads.',
            },
            syntax: 'var counter = new AtomicInteger(0);\ncounter.incrementAndGet();',
          },
        ],
        exampleTitle: { id: 'Executor Virtual Thread Aman', en: 'Safe Virtual Thread Executor' },
        exampleCode:
          'import java.util.concurrent.*;\n\ntry (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n  Future<String> res = executor.submit(() -> "Done");\n  System.out.println(res.get());\n}',
      },
      lessons: [
        {
          id: 'java_u12_l1',
          title: { id: 'Virtual Threads & Executors', en: 'Virtual Threads & Executors' },
          subtitle: {
            id: 'Membedakan platform thread dengan virtual thread ringan di Java 21.',
            en: 'Distinguish OS platform threads from lightweight Java 21 virtual threads.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'java_u12_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode pabrik Executors Java 21 yang membuat satu virtual thread per tugas.',
                en: 'Fill in the Java 21 Executors factory creating one virtual thread per task.',
              },
              codeBefore: 'try (var exec = Executors.',
              codeAfter: '()) {\n  exec.submit(task);\n}',
              options: ['newVirtualThreadPerTaskExecutor', 'newFixedThreadPool', 'newSingleThreadExecutor', 'newWorkStealingPool'],
              correctAnswer: 'newVirtualThreadPerTaskExecutor',
              conceptHint: {
                id: 'Namanya secara eksplisit menyebut VirtualThreadPerTask.',
                en: 'Its name explicitly specifies VirtualThreadPerTask.',
              },
              explanation: {
                id: 'Executors.newVirtualThreadPerTaskExecutor() di dalam try-with-resources otomatis menunggu semua tugas selesai saat ditutup.',
                en: 'Executors.newVirtualThreadPerTaskExecutor() inside try-with-resources waits for all tasks to finish on close.',
              },
            },
            {
              id: 'java_u12_l1_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai kecocokan Virtual Threads di Java 21.',
                en: 'Evaluate this statement about ideal workloads for Java 21 Virtual Threads.',
              },
              statement: {
                id: 'Virtual Threads sangat efektif meningkatkan throughput pada tugas I/O blocking tanpa memerlukan kode asinkron callback yang rumit.',
                en: 'Virtual Threads boost throughput on blocking I/O workloads while letting you write straightforward synchronous code.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Saat virtual thread menunggu I/O, JVM melepaskannya dari carrier thread agar tugas lain tetap berjalan.',
                en: 'When a virtual thread blocks on I/O, the JVM unmounts it so the carrier thread runs other work.',
              },
              explanation: {
                id: 'Benar! Virtual Threads menyatukan kesederhanaan kode imperatif dengan skalabilitas tinggi.',
                en: 'True! Virtual Threads combine simple imperative code with massive I/O concurrency.',
              },
            },
            {
              id: 'java_u12_l1_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik metode atomic untuk menaikkan nilai AtomicInteger bernama hits sebanyak 1 secara thread-safe.',
                en: 'Type the thread-safe AtomicInteger method call incrementing hits by 1.',
              },
              placeholder: 'hits.incrementAndGet();',
              acceptedAnswers: ['hits.incrementAndGet();', 'hits.getAndIncrement();'],
              helperChips: ['hits', '.', 'incrementAndGet', '(', ')', ';'],
              conceptHint: {
                id: 'Gunakan incrementAndGet() pada objek AtomicInteger.',
                en: 'Call incrementAndGet() on the AtomicInteger instance.',
              },
              explanation: {
                id: 'hits.incrementAndGet() menjamin operasi baca-tambah-tulis terjadi secara atomik tanpa race condition.',
                en: 'hits.incrementAndGet() guarantees an atomic read-modify-write free of race conditions.',
              },
            },
            {
              id: 'java_u12_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas konkurensi java.util.concurrent dengan kegunaannya.',
                en: 'Match each java.util.concurrent class to its role.',
              },
              pairs: [
                { id: 'p1', left: 'ConcurrentHashMap', right: { id: 'Map aman diakses serentak banyak thread', en: 'Thread-safe map for concurrent access' } },
                { id: 'p2', left: 'AtomicInteger', right: { id: 'Penghitung angka bebas lock & race condition', en: 'Lock-free atomic integer counter' } },
                { id: 'p3', left: 'CompletableFuture', right: { id: 'Pipeline tugas asinkron yang dapat dirangkai', en: 'Composable asynchronous computation pipeline' } },
                { id: 'p4', left: 'ExecutorService', right: { id: 'Mengelola siklus hidup dan antrean tugas thread', en: 'Manages task execution and thread lifecycle' } },
              ],
              conceptHint: {
                id: 'Gunakan kelas dari paket java.util.concurrent daripada manajemen Thread mentah.',
                en: 'Favor java.util.concurrent primitives over manual low-level Thread orchestration.',
              },
              explanation: {
                id: 'Paket java.util.concurrent menyediakan fondasi konkurensi teruji untuk sistem Java produksi.',
                en: 'java.util.concurrent provides battle-tested primitives for production Java concurrency.',
              },
            },
            {
              id: 'java_u12_l1_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang berisiko memicu race condition saat diakses beberapa thread sekaligus.',
                en: 'Tap the line vulnerable to a race condition when accessed by multiple threads.',
              },
              codeLines: [
                'class Counter {',
                '  private int count = 0;',
                '  void add() { count++; }',
                '  int get() { return count; }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Operator count++ bukan operasi atomik; ia terdiri dari baca, tambah, lalu tulis.',
                en: 'count++ is not atomic; it performs read, increment, and write as separate steps.',
              },
              explanation: {
                id: 'Baris 3 (count++) tidak thread-safe. Gunakan AtomicInteger atau synchronized.',
                en: 'Line 3 (count++) is not thread-safe. Replace with AtomicInteger or synchronized.',
              },
            },
          ],
        },
        {
          id: 'java_u12_l2',
          title: { id: 'try-with-resources & Exception Design', en: 'try-with-resources & Exception Design' },
          subtitle: {
            id: 'Menutup resource AutoCloseable secara deterministik dan merancang pesan error informatif.',
            en: 'Close AutoCloseable resources deterministically and design clear domain exceptions.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'java_u12_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nama interface yang wajib diimplementasikan kelas agar bisa dipakai dalam try-with-resources.',
                en: 'Fill in the interface a class must implement to work with try-with-resources.',
              },
              codeBefore: 'class Session implements ',
              codeAfter: ' {\n  @Override public void close() {}\n}',
              options: ['AutoCloseable', 'Disposable', 'CloseHelper', 'Finalizable'],
              correctAnswer: 'AutoCloseable',
              conceptHint: {
                id: 'Interface standar Java 7+ ini memiliki satu metode: close().',
                en: 'This standard Java 7+ interface defines a single close() method.',
              },
              explanation: {
                id: 'Mengimplementasikan AutoCloseable membuat Java otomatis memanggil close() saat keluar dari blok try.',
                en: 'Implementing AutoCloseable instructs Java to invoke close() automatically when leaving try.',
              },
            },
            {
              id: 'java_u12_l2_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai penangkapan multi-exception dalam satu blok catch.',
                en: 'Evaluate this statement about catching multiple exceptions in one catch clause.',
              },
              statement: {
                id: 'Java mendukung catch (IOException | IllegalArgumentException e) untuk menangani beberapa tipe exception berbeda tanpa duplikasi kode.',
                en: 'Java supports catch (IOException | IllegalArgumentException e) to handle disjoint exceptions without code duplication.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Operator pipa tunggal (|) memisahkan daftar tipe exception pada multi-catch.',
                en: 'A single pipe (|) separates exception types in a multi-catch clause.',
              },
              explanation: {
                id: 'Benar! Multi-catch menjaga blok penanganan error tetap ringkas dan bersih.',
                en: 'True! Multi-catch keeps error-handling blocks concise and readable.',
              },
            },
            {
              id: 'java_u12_l2_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik pemeriksaan validasi argumen standar Objects agar name tidak boleh null.',
                en: 'Type the standard Objects helper throwing NullPointerException if name is null.',
              },
              codePrefix: 'this.name = ',
              placeholder: 'Objects.requireNonNull(name);',
              acceptedAnswers: ['Objects.requireNonNull(name);', 'Objects.requireNonNull(name)'],
              helperChips: ['Objects', '.', 'requireNonNull', '(', 'name', ')', ';'],
              conceptHint: {
                id: 'Metode utilitas java.util.Objects ini diawali kata require.',
                en: 'This java.util.Objects helper starts with require.',
              },
              explanation: {
                id: 'Objects.requireNonNull(name) langsung gagal lebih awal (fail-fast) dengan pesan jelas di batas konstruktor.',
                en: 'Objects.requireNonNull(name) fails fast at constructor boundaries before null spreads.',
              },
            },
            {
              id: 'java_u12_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang diam-diam menelan exception sehingga bug sulit dilacak.',
                en: 'Tap the line that silently swallows an exception, hiding bugs during debugging.',
              },
              codeLines: [
                'try {',
                '  saveProgress();',
                '} catch (Exception e) {',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Blok catch kosong mengabaikan error tanpa logging maupun penanganan ulang.',
                en: 'An empty catch block discards failure context with no logging or recovery.',
              },
              explanation: {
                id: 'Baris 3 menangkap Exception secara kosong. Selalu tangkap tipe spesifik dan catat atau tangani dengan jelas.',
                en: 'Line 3 swallows Exception silently. Catch specific exceptions and log or recover explicitly.',
              },
            },
            {
              id: 'java_u12_l2_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik penanganan resource dan error yang direkomendasikan di Java.',
                en: 'Select ALL recommended resource and error handling practices in Java.',
              },
              options: [
                { id: 'a', label: { id: 'Menggunakan try-with-resources untuk file dan stream', en: 'Using try-with-resources for files and streams' } },
                { id: 'b', label: { id: 'Memvalidasi parameter dengan Objects.requireNonNull()', en: 'Validating inputs with Objects.requireNonNull()' } },
                { id: 'c', label: { id: 'Menangkap exception spesifik alih-alih Throwable umum', en: 'Catching specific exceptions instead of broad Throwable' } },
                { id: 'd', label: { id: 'Membiarkan blok catch benar-benar kosong tanpa tindakan', en: 'Leaving catch blocks completely empty' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'Jangan pernah menelan error diam-diam dengan blok catch kosong.',
                en: 'Never silence failures with empty catch blocks.',
              },
              explanation: {
                id: 'try-with-resources, fail-fast validation, dan catch spesifik menjaga keandalan layanan Java.',
                en: 'try-with-resources, fail-fast checks, and specific catches keep Java services dependable.',
              },
            },
          ],
        },
        {
          id: 'java_u12_l3',
          title: { id: 'Desain SOLID & Dependency Injection', en: 'SOLID Design & Dependency Injection' },
          subtitle: {
            id: 'Memisahkan kontrak interface, constructor injection, dan unit test terisolasi.',
            en: 'Program to interfaces, apply constructor injection, and write isolated unit tests.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'java_u12_l3_q1',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai constructor injection di Java.',
                en: 'Evaluate this statement about constructor injection in Java.',
              },
              statement: {
                id: 'Mengirim dependensi lewat konstruktor memungkinkan field bertipe final dan memudahkan penggantian mock saat unit test.',
                en: 'Passing dependencies via the constructor enables final fields and easy test doubles during unit testing.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Dengan konstruktor, objek selalu berada dalam kondisi valid sejak awal dibuat.',
                en: 'Constructor injection ensures objects start in a fully initialized, valid state.',
              },
              explanation: {
                id: 'Benar! Constructor injection adalah pola dependency injection paling bersih dan mudah diuji di Java.',
                en: 'True! Constructor injection is the cleanest, most testable DI style in Java.',
              },
            },
            {
              id: 'java_u12_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun konstruktor kelas Service yang menyuntikkan kontrak Storage secara immutable.',
                en: 'Arrange a Service constructor injecting a Storage interface into a final field.',
              },
              blocks: ['this.store = store; }', 'Service(Storage store) {', 'private final Storage store;'],
              correctOrder: ['private final Storage store;', 'Service(Storage store) {', 'this.store = store; }'],
              conceptHint: {
                id: 'Deklarasikan field private final terlebih dahulu, lalu isi di dalam konstruktor.',
                en: 'Declare the private final field first, then assign it inside the constructor.',
              },
              explanation: {
                id: 'Ketergantungan pada interface Storage (bukan kelas konkret) menerapkan Dependency Inversion Principle.',
                en: 'Depending on the Storage interface rather than a concrete class applies Dependency Inversion.',
              },
            },
            {
              id: 'java_u12_l3_q3',
              type: 'predict_output',
              prompt: {
                id: 'Mengapa memprogram terhadap interface List<String> lebih fleksibel daripada ArrayList<String> pada parameter metode?',
                en: 'Why is accepting List<String> more flexible than ArrayList<String> in a method signature?',
              },
              codeSnippet: 'int countAll(List<String> items) {\n  return items.size();\n}',
              options: [
                'Bisa menerima ArrayList, LinkedList, maupun List.of()',
                'Membuat metode berjalan 10 kali lebih cepat',
                'Menghapus kebutuhan tipe generik',
                'Hanya mengizinkan daftar kosong',
              ],
              correctAnswer: 'Bisa menerima ArrayList, LinkedList, maupun List.of()',
              conceptHint: {
                id: 'Interface menyembunyikan detail implementasi konkret dari pemanggil.',
                en: 'Interfaces decouple callers from specific concrete implementations.',
              },
              explanation: {
                id: 'Menerima interface List<String> membuat metode kompatibel dengan seluruh implementasi List standar maupun imutabel.',
                en: 'Accepting List<String> works seamlessly with ArrayList, LinkedList, and unmodifiable List.of().',
              },
            },
            {
              id: 'java_u12_l3_q4',
              type: 'type_code',
              prompt: {
                id: 'Ketik anotasi standar Java untuk menandai metode yang menimpa metode dari kelas induk/interface.',
                en: 'Type the standard Java annotation marking a method that overrides a superclass or interface method.',
              },
              placeholder: '@Override',
              acceptedAnswers: ['@Override'],
              helperChips: ['@', 'Override', 'FunctionalInterface'],
              conceptHint: {
                id: 'Diawali simbol @ dengan huruf kapital O.',
                en: 'Starts with @ followed by capitalized Override.',
              },
              explanation: {
                id: '@Override membuat compiler langsung memberi error bila ada salah ketik nama metode atau parameter.',
                en: '@Override makes the compiler catch typos in overridden method names or parameter lists.',
              },
            },
            {
              id: 'java_u12_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi anotasi untuk menandai interface dengan tepat satu metode abstrak agar siap dipakai lambda.',
                en: 'Fill in the annotation marking a single-abstract-method interface for lambdas.',
              },
              codeBefore: '@',
              codeAfter: '\ninterface Scorer { int score(int xp); }',
              options: ['FunctionalInterface', 'Lambda', 'SingleMethod', 'Override'],
              correctAnswer: 'FunctionalInterface',
              conceptHint: {
                id: 'Anotasi ini memastikan tidak ada rekan tim yang tak sengaja menambah metode abstrak kedua.',
                en: 'This annotation prevents anyone from accidentally adding a second abstract method.',
              },
              explanation: {
                id: '@FunctionalInterface memvalidasi kontrak SAM (Single Abstract Method) pada waktu kompilasi.',
                en: '@FunctionalInterface enforces the Single Abstract Method contract at compile time.',
              },
            },
          ],
        },
        {
          id: 'java_u12_l4',
          title: { id: 'Ujian Final Mastery: Java', en: 'Final Mastery Boss: Java' },
          subtitle: {
            id: 'Tantangan puncak mencakup OOP, Streams, Records, Sealed Classes, Virtual Threads, dan SOLID.',
            en: 'Ultimate challenge spanning OOP, Streams, Records, Sealed Classes, Virtual Threads, and SOLID.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'java_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari pipeline Stream berikut?',
                en: 'What does this Java Stream pipeline print?',
              },
              codeSnippet: 'int sum = List.of(1, 2, 3, 4).stream()\n  .filter(n -> n % 2 == 0)\n  .mapToInt(n -> n * 10)\n  .sum();\nSystem.out.println(sum);',
              options: ['60', '100', '40', '20'],
              correctAnswer: '60',
              conceptHint: {
                id: 'Angka genap adalah 2 dan 4 -> dikali 10 menjadi 20 dan 40 -> dijumlahkan.',
                en: 'Even numbers are 2 and 4 -> times 10 gives 20 and 40 -> summed.',
              },
              explanation: {
                id: '20 + 40 = 60, dihitung bersih menggunakan mapToInt().sum().',
                en: '20 + 40 = 60, summed cleanly without boxing via mapToInt().sum().',
              },
            },
            {
              id: 'java_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi variabel lokal dengan type inference Java untuk membuat ArrayList<String> baru bernama list.',
                en: 'Type a Java local variable declaration using var to create a new ArrayList<String> named list.',
              },
              placeholder: 'var list = new ArrayList<String>();',
              acceptedAnswers: ['var list = new ArrayList<String>();'],
              helperChips: ['var', 'list', '=', 'new', 'ArrayList', '<String>', '()', ';'],
              conceptHint: {
                id: 'Saat memakai var, tulis tipe generik <String> di sisi kanan new ArrayList<String>().',
                en: 'When using var, specify <String> on the right-hand side new ArrayList<String>().',
              },
              explanation: {
                id: 'var list = new ArrayList<String>(); menginferensikan tipe eksak ArrayList<String> secara statis.',
                en: 'var list = new ArrayList<String>(); statically infers the exact ArrayList<String> type.',
              },
            },
            {
              id: 'java_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik Java modern yang meningkatkan keandalan kode.',
                en: 'Select ALL modern Java practices that improve code reliability.',
              },
              options: [
                { id: 'a', label: { id: 'Memakai record & List.of() untuk data imutabel', en: 'Using records & List.of() for immutable data' } },
                { id: 'b', label: { id: 'Mengelola file dengan try-with-resources', en: 'Managing files with try-with-resources' } },
                { id: 'c', label: { id: 'Membandingkan isi String dengan ==', en: 'Comparing String contents using ==' } },
                { id: 'd', label: { id: 'Menggunakan Optional untuk nilai balik yang bisa kosong', en: 'Returning Optional for possibly absent values' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Isi String di Java wajib dibandingkan memakai .equals(), bukan ==.',
                en: 'String contents must always be compared with .equals(), not ==.',
              },
              explanation: {
                id: 'Imutabilitas, try-with-resources, dan Optional menjaga aplikasi Java tangguh di produksi.',
                en: 'Immutability, try-with-resources, and Optional keep production Java systems resilient.',
              },
            },
            {
              id: 'java_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru saat membandingkan isi dua String.',
                en: 'Tap the line that improperly compares two String contents.',
              },
              codeLines: [
                'String expected = "ok";',
                'String actual = new String("ok");',
                'if (expected == actual) {',
                '  System.out.println("Sama");',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'new String("ok") membuat objek baru di heap sehingga alamat memorinya berbeda.',
                en: 'new String("ok") allocates a distinct heap object with a different reference.',
              },
              explanation: {
                id: 'Baris 3 memakai == yang menghasilkan false. Gunakan expected.equals(actual).',
                en: 'Line 3 uses == which evaluates to false. Use expected.equals(actual).',
              },
            },
            {
              id: 'java_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Pertanyaan penutup! Evaluasi pernyataan mengenai ekosistem Java modern.',
                en: 'Final question! Evaluate this statement about the modern Java ecosystem.',
              },
              statement: {
                id: 'Memadukan sealed interfaces, records, Streams, try-with-resources, dan Virtual Threads memungkinkan penulisan sistem Java yang ringkas dan skalabel.',
                en: 'Combining sealed interfaces, records, Streams, try-with-resources, and Virtual Threads enables concise, scalable Java systems.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Inilah paket fitur utama Java 21 LTS modern.',
                en: 'These form the flagship capabilities of modern Java 21 LTS.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menaklukkan seluruh 12 Unit jalur penguasaan Java di Bitloop.',
                en: 'True! Congratulations on conquering all 12 units of the Java mastery path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

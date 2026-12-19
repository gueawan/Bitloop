import { CourseExpansionPack } from './composeCourse';

export const javaExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari kelas & tipe primitif hingga OOP, Exception, Stream, Generics, dan Ujian Final.',
    en: 'From classes & primitives to OOP, Exceptions, Streams, Generics, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    java_u1: {
      id: 'java_u1_l2b',
      title: { id: 'String Methods & final Konstanta', en: 'String Methods & final Constants' },
      subtitle: {
        id: 'Membandingkan String secara tepat dengan equals() dan mengunci konstanta memakai final.',
        en: 'Compare Strings accurately with equals() and freeze constants using final.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'java_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun deklarasi konstanta integer MAX_LEVEL bernilai 7 dengan kata kunci final.',
            en: 'Arrange the blocks to declare a final int constant MAX_LEVEL equal to 7.',
          },
          blocks: ['final', 'int', 'MAX_LEVEL', '=', '7', ';'],
          correctOrder: ['final', 'int', 'MAX_LEVEL', '=', '7', ';'],
          conceptHint: {
            id: 'Modifier final diletakkan sebelum tipe int dan nama konstanta.',
            en: 'Place final before the int type and constant identifier.',
          },
          explanation: {
            id: 'final mencegah nilai MAX_LEVEL ditimpa kembali setelah inisialisasi.',
            en: 'final ensures MAX_LEVEL cannot be reassigned after initialization.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah final int MAX_LEVEL = 7;.',
            en: 'The valid statement is final int MAX_LEVEL = 7;.',
          },
        },
        {
          id: 'java_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih metode yang benar untuk membandingkan isi teks dua objek String di Java.',
            en: 'Choose the right method to compare the character contents of two Java Strings.',
          },
          codeBefore: 'boolean same = input.',
          codeAfter: '("java");',
          options: ['equals', 'sameAs', 'compare', 'is'],
          correctAnswer: 'equals',
          conceptHint: {
            id: 'Operator == hanya membandingkan alamat referensi memori, bukan isi teks.',
            en: 'The == operator checks object reference identity rather than text content.',
          },
          explanation: {
            id: 'input.equals("java") mengecek kesamaan karakter demi karakter dengan akurat.',
            en: 'input.equals("java") accurately compares character-by-character equality.',
          },
          mistake_diagnosis: {
            id: 'Gunakan .equals() pada String, bukan sameAs atau ==.',
            en: 'Use .equals() on Java Strings rather than sameAs or ==.',
          },
        },
        {
          id: 'java_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang keliru membandingkan dua String runtime memakai operator ==.',
            en: 'Tap the line wrongly comparing two runtime Strings using the == operator.',
          },
          codeLines: [
            'String a = new String("ok");',
            'String b = "ok";',
            'if (a == b) {',
            '  System.out.println("Match");',
            '}',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'new String("ok") membuat objek terpisah di heap sehingga a == b bernilai false.',
            en: 'new String("ok") creates a distinct heap object so a == b evaluates to false.',
          },
          explanation: {
            id: 'Ganti `a == b` menjadi `a.equals(b)` agar perbandingan isi teks selalu benar.',
            en: 'Replace `a == b` with `a.equals(b)` to compare string contents reliably.',
          },
          mistake_diagnosis: {
            id: 'Periksa kondisi `if (a == b)` yang membandingkan referensi memori alih-alih isi teks.',
            en: 'Look at `if (a == b)` which compares memory references instead of values.',
          },
        },
        {
          id: 'java_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan metode String Java dengan nilai yang dikembalikannya.',
            en: 'Match each Java String method with what it returns.',
          },
          pairs: [
            { id: 'p1', left: 'text.length()', right: { id: "Jumlah karakter dalam String", en: "Total character count in the String" } },
            { id: 'p2', left: 'text.trim()', right: { id: "Teks tanpa spasi di awal dan akhir", en: "Text with leading and trailing whitespace removed" } },
            { id: 'p3', left: 'String.valueOf(42)', right: { id: "Mengonversi angka 42 menjadi \"42\"", en: "Converts integer 42 into \"42\"" } },
          ],
          conceptHint: {
            id: 'length() menghitung panjang, trim() memangkas spasi tepi, valueOf() mengubah ke String.',
            en: 'length() counts chars, trim() strips edge whitespace, valueOf() converts to String.',
          },
          explanation: {
            id: 'String di Java bersifat immutable sehingga setiap metode mengembalikan String baru.',
            en: 'Java Strings are immutable, so transformation methods return a new String.',
          },
          mistake_diagnosis: {
            id: 'Di Java, panjang String memakai metode length() dengan kurung, bukan properti length.',
            en: 'Java Strings use the length() method rather than an array-style .length field.',
          },
        },
        {
          id: 'java_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan kelas mutabel yang efisien saat menyusun banyak teks di dalam perulangan.',
            en: 'Choose the mutable class built for efficient string concatenation inside loops.',
          },
          codeBefore: '',
          codeAfter: ' sb = new StringBuilder();\nsb.append("XP: ").append(100);',
          options: ['StringBuilder', 'StringList', 'TextBuffer', 'StringJoin'],
          correctAnswer: 'StringBuilder',
          conceptHint: {
            id: 'Cocokkan tipe variabel di kiri dengan konstruktor `new StringBuilder()` di kanan.',
            en: 'Match the left type declaration with the `new StringBuilder()` constructor on the right.',
          },
          explanation: {
            id: 'StringBuilder menghindari pembuatan ribuan objek String sementara di dalam loop.',
            en: 'StringBuilder avoids allocating temporary String objects on every loop iteration.',
          },
          mistake_diagnosis: {
            id: 'Kelas standar Java untuk merangkai teks efisien adalah StringBuilder.',
            en: 'The standard Java class for efficient string assembly is StringBuilder.',
          },
        },
      ],
    },
    java_u2: {
      id: 'java_u2_l2b',
      title: { id: 'Enhanced For-Each & Switch Expression', en: 'Enhanced For-Each & Switch Expressions' },
      subtitle: {
        id: 'Menjelajahi array bersih dengan for-each serta menulis switch panah (->) Java modern.',
        en: 'Iterate arrays cleanly with for-each and write modern arrow (->) switch expressions.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'java_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun perulangan enhanced for-each untuk membaca tiap nilai int n dalam array scores.',
            en: 'Arrange the blocks for an enhanced for-each loop reading int n in scores.',
          },
          blocks: ['for', '(', 'int n', ':', 'scores', ')'],
          correctOrder: ['for', '(', 'int n', ':', 'scores', ')'],
          conceptHint: {
            id: 'Enhanced for di Java memakai titik dua (:) di antara deklarasi elemen dan array.',
            en: 'Java enhanced for separates the element variable and array with a colon (:).',
          },
          explanation: {
            id: 'for (int n : scores) lebih ringkas dan bebas dari kesalahan ArrayIndexOutOfBoundsException.',
            en: 'for (int n : scores) is concise and eliminates index-out-of-bounds mistakes.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah for ( int n : scores ).',
            en: 'The valid loop header is for ( int n : scores ).',
          },
        },
        {
          id: 'java_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi switch expression Java 14+ yang tidak memerlukan break dan mengembalikan nilai langsung.',
            en: 'Complete the Java 14+ switch expression returning a value cleanly with no fallthrough.',
          },
          codeBefore: 'int bonus = switch (stars) {\n  case 3 ',
          codeAfter: ' 30;\n  case 2 -> 15;\n  default -> 5;\n};',
          options: ['->', ':', '=>', '::'],
          correctAnswer: '->',
          conceptHint: {
            id: 'Switch expression modern Java memakai tanda panah tunggal seperti lambda.',
            en: 'Modern Java switch expressions use the single arrow token just like lambdas.',
          },
          explanation: {
            id: 'Sintaks `case 3 -> 30;` otomatis menghentikan fallthrough tanpa butuh kata kunci break.',
            en: '`case 3 -> 30;` prevents accidental fallthrough without needing break statements.',
          },
          mistake_diagnosis: {
            id: 'Java memakai `->`, sedangkan `=>` adalah sintaks JavaScript/C#.',
            en: 'Java uses `->`; `=>` belongs to JavaScript and C#.',
          },
        },
        {
          id: 'java_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang menyebabkan ArrayIndexOutOfBoundsException karena kondisi <= pada loop.',
            en: 'Tap the line causing ArrayIndexOutOfBoundsException due to an off-by-one <= bound.',
          },
          codeLines: [
            'int[] pts = {10, 20, 30};',
            'for (int i = 0; i <= pts.length; i++) {',
            '  System.out.println(pts[i]);',
            '}',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Indeks valid array panjang 3 adalah 0, 1, dan 2; indeks 3 di luar batas.',
            en: 'Valid indices for length 3 are 0, 1, and 2; index 3 is out of bounds.',
          },
          explanation: {
            id: 'Ubah `i <= pts.length` menjadi `i < pts.length` agar berhenti tepat di elemen terakhir.',
            en: 'Change `i <= pts.length` to `i < pts.length` to stop cleanly at index 2.',
          },
          mistake_diagnosis: {
            id: 'Kesalahan batas berada di header for pada kondisi `i <= pts.length`.',
            en: 'The off-by-one error is in the loop header condition `i <= pts.length`.',
          },
        },
        {
          id: 'java_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan pernyataan kontrol alur Java dengan perilakunya.',
            en: 'Match each Java control-flow statement with its effect.',
          },
          pairs: [
            { id: 'p1', left: 'break', right: { id: "Langsung keluar dari loop atau switch saat ini", en: "Exits the enclosing loop or switch immediately" } },
            { id: 'p2', left: 'continue', right: { id: "Lewati sisa iterasi dan lanjut putaran berikut", en: "Skips remaining body and starts the next iteration" } },
            { id: 'p3', left: 'yield 20;', right: { id: "Mengembalikan nilai dari blok switch expression", en: "Returns a value from a switch expression block" } },
          ],
          conceptHint: {
            id: 'yield dipakai di dalam blok `{ ... }` milik switch expression modern.',
            en: 'yield returns a value from a multi-line switch expression block.',
          },
          explanation: {
            id: 'break, continue, dan yield memberi kendali penuh atas percabangan dan perulangan Java.',
            en: 'break, continue, and yield give complete control over modern Java branching.',
          },
          mistake_diagnosis: {
            id: 'yield khusus mengembalikan nilai dari blok switch expression, bukan menghentikan loop.',
            en: 'yield produces a switch expression value rather than breaking a loop.',
          },
        },
        {
          id: 'java_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi operator ternary Java untuk menentukan label status lulus.',
            en: 'Complete the Java ternary operator selecting the pass/retry label.',
          },
          codeBefore: 'String status = score >= 70 ? "Lulus" ',
          codeAfter: ' "Ulang";',
          options: [':', 'else', '|', ';'],
          correctAnswer: ':',
          conceptHint: {
            id: 'Operator ternary memisahkan cabang benar dan salah dengan tanda titik dua (:).',
            en: 'The ternary operator separates its true and false expressions with a colon (:).',
          },
          explanation: {
            id: 'cond ? nilaiBenar : nilaiSalah mengembalikan salah satu dari dua nilai bertipe cocok.',
            en: 'cond ? trueVal : falseVal cleanly evaluates to one of two typed values.',
          },
          mistake_diagnosis: {
            id: 'Sintaks ternary Java adalah `? ... : ...`, bukan `? ... else ...`.',
            en: 'Java ternary syntax is `? ... : ...`, never `else`.',
          },
        },
      ],
    },
    java_u3: {
      id: 'java_u3_l2b',
      title: { id: 'Enkapsulasi, Static & Pewarisan', en: 'Encapsulation, Static & Inheritance' },
      subtitle: {
        id: 'Menyembunyikan field dengan private, memanggil super(), dan memakai anggota static.',
        en: 'Protect fields with private, call super(), and share state cleanly via static.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'java_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun deklarasi kelas BossLesson yang mewarisi kelas Lesson.',
            en: 'Arrange the blocks so BossLesson inherits from Lesson.',
          },
          blocks: ['public', 'class', 'BossLesson', 'extends', 'Lesson'],
          correctOrder: ['public', 'class', 'BossLesson', 'extends', 'Lesson'],
          conceptHint: {
            id: 'Pewarisan antar kelas di Java menggunakan kata kunci extends.',
            en: 'Class inheritance in Java uses the extends keyword.',
          },
          explanation: {
            id: 'BossLesson mewarisi field dan metode non-private dari Lesson serta dapat menimpanya.',
            en: 'BossLesson inherits non-private members from Lesson and may override them.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah public class BossLesson extends Lesson.',
            en: 'The valid header is public class BossLesson extends Lesson.',
          },
        },
        {
          id: 'java_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Panggil konstruktor kelas induk dari dalam konstruktor kelas turunan.',
            en: 'Invoke the parent class constructor from inside a subclass constructor.',
          },
          codeBefore: 'public BossLesson(String id) {\n  ',
          codeAfter: '(id, 100);\n}',
          options: ['super', 'parent', 'base', 'this'],
          correctAnswer: 'super',
          conceptHint: {
            id: 'Kata kunci Java untuk merujuk kelas induk dan konstruktornya adalah super.',
            en: 'The Java keyword referencing the superclass constructor is super.',
          },
          explanation: {
            id: 'super(id, 100) harus menjadi pernyataan pertama di dalam konstruktor subclass.',
            en: 'super(id, 100) must appear as the first statement of the subclass constructor.',
          },
          mistake_diagnosis: {
            id: 'base adalah C#; Java menggunakan super().',
            en: 'base is C# syntax; Java uses super().',
          },
        },
        {
          id: 'java_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang mencoba mengakses field instance non-static dari dalam metode static.',
            en: 'Tap the line illegally reading a non-static instance field inside a static method.',
          },
          codeLines: [
            'class Counter {',
            '  private int value = 5;',
            '  static int read() {',
            '    return value;',
            '  }',
            '}',
          ],
          bugLineIndex: 3,
          conceptHint: {
            id: 'Metode static tidak memiliki referensi `this` sehingga tidak bisa membaca field instance `value`.',
            en: 'A static method has no `this` instance and cannot directly read instance field `value`.',
          },
          explanation: {
            id: 'Jadikan field `static int value` atau ubah `read()` menjadi metode instance non-static.',
            en: 'Either mark `value` static or make `read()` an instance method.',
          },
          mistake_diagnosis: {
            id: 'Baris `return value;` gagal kompilasi karena `read()` bersifat static.',
            en: '`return value;` fails compilation inside the static `read()` method.',
          },
        },
        {
          id: 'java_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan anotasi dan modifier OOP Java dengan perannya.',
            en: 'Match each Java OOP annotation or modifier with its role.',
          },
          pairs: [
            { id: 'p1', left: '@Override', right: { id: "Memastikan metode benar-benar menimpa induk", en: "Verifies the method overrides a parent member" } },
            { id: 'p2', left: 'private', right: { id: "Menyembunyikan field di dalam kelas sendiri", en: "Hides fields strictly within the declaring class" } },
            { id: 'p3', left: 'static', right: { id: "Milik kelas bersama tanpa perlu membuat objek", en: "Shared on the class itself without instantiation" } },
          ],
          conceptHint: {
            id: '@Override mengecek typo nama metode, private mengenkapsulasi, static milik kelas.',
            en: '@Override guards overrides, private encapsulates, static belongs to the class.',
          },
          explanation: {
            id: 'Selalu sertakan @Override agar compiler langsung mendeteksi salah eja tanda tangan metode.',
            en: 'Always annotate overridden methods with @Override so typos are caught at compile time.',
          },
          mistake_diagnosis: {
            id: 'static berarti milik kelas, bukan pembatasan akses enkapsulasi seperti private.',
            en: 'static binds a member to the class itself rather than restricting visibility.',
          },
        },
        {
          id: 'java_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan kata kunci ini di dalam konstruktor untuk membedakan field kelas dari parameter bernama sama.',
            en: 'Use this keyword inside a constructor to distinguish the class field from the parameter.',
          },
          codeBefore: 'public User(String name) {\n  ',
          codeAfter: '.name = name;\n}',
          options: ['this', 'self', 'me', 'super'],
          correctAnswer: 'this',
          conceptHint: {
            id: 'Java memakai kata kunci `this` untuk merujuk instance objek saat ini.',
            en: 'Java uses `this` to refer to the current object instance.',
          },
          explanation: {
            id: 'this.name menunjuk ke field objek, sedangkan name di kanan adalah parameter konstruktor.',
            en: 'this.name refers to the instance field, while name on the right is the parameter.',
          },
          mistake_diagnosis: {
            id: 'self dipakai di Python/Rust; Java selalu memakai `this`.',
            en: 'self is Python/Rust style; Java uses `this`.',
          },
        },
      ],
    },
    java_u4: {
      id: 'java_u4_l2b',
      title: { id: 'Custom Exception & Optional Aman', en: 'Custom Exceptions & Safe Optional' },
      subtitle: {
        id: 'Membuat kelas exception khusus dan menghindari NullPointerException memakai Optional<T>.',
        en: 'Create custom exception classes and avoid NullPointerException using Optional<T>.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'java_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun baris untuk melempar IllegalArgumentException dengan pesan jelas.',
            en: 'Arrange the blocks to throw an IllegalArgumentException with a clear message.',
          },
          blocks: ['throw', 'new', 'IllegalArgumentException', '("XP < 0")', ';'],
          correctOrder: ['throw', 'new', 'IllegalArgumentException', '("XP < 0")', ';'],
          conceptHint: {
            id: 'Gunakan kata kunci throw (tanpa s) diikuti new NamaException(pesan);.',
            en: 'Use throw (singular) followed by new ExceptionClass(message);.',
          },
          explanation: {
            id: 'throw melempar objek exception di tubuh fungsi, sedangkan throws dipakai pada deklarasi metode.',
            en: 'throw raises an exception object in code, whereas throws declares it in a method header.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah throw new IllegalArgumentException("XP < 0");.',
            en: 'The valid statement is throw new IllegalArgumentException("XP < 0");.',
          },
        },
        {
          id: 'java_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Ambil nilai dari Optional<String> atau kembalikan "Tamu" jika kosong.',
            en: 'Extract the value from Optional<String> or fall back to "Tamu" when empty.',
          },
          codeBefore: 'String user = maybeName.',
          codeAfter: '("Tamu");',
          options: ['orElse', 'valueOr', 'defaultTo', 'coalesce'],
          correctAnswer: 'orElse',
          conceptHint: {
            id: 'Metode Optional Java untuk menyediakan nilai cadangan langsung bernama orElse().',
            en: 'The Java Optional method returning an eager fallback value is orElse().',
          },
          explanation: {
            id: 'maybeName.orElse("Tamu") mencegah NullPointerException dengan kode satu baris yang bersih.',
            en: 'maybeName.orElse("Tamu") eliminates NullPointerException checks in one readable call.',
          },
          mistake_diagnosis: {
            id: 'valueOr adalah C++; Java Optional menggunakan orElse() atau orElseGet().',
            en: 'value_or is C++; Java Optional uses orElse() or orElseGet().',
          },
        },
        {
          id: 'java_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang keliru memakai Optional.of() pada nilai yang bisa null (seharusnya ofNullable).',
            en: 'Tap the line wrongly passing a potentially null value to Optional.of() instead of ofNullable().',
          },
          codeLines: [
            'String raw = findNickname(); // bisa null',
            'Optional<String> opt = Optional.of(raw);',
            'String display = opt.orElse("Anon");',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Optional.of(null) langsung melempar NullPointerException!',
            en: 'Optional.of(null) immediately throws a NullPointerException!',
          },
          explanation: {
            id: 'Selalu pakai Optional.ofNullable(raw) apabila variabel berpotensi bernilai null.',
            en: 'Always use Optional.ofNullable(raw) whenever the input may be null.',
          },
          mistake_diagnosis: {
            id: 'Baris `Optional.of(raw)` akan crash jika `raw == null`; gunakan `ofNullable`.',
            en: '`Optional.of(raw)` crashes if `raw` is null; use `Optional.ofNullable(raw)`.',
          },
        },
        {
          id: 'java_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan kategori exception Java dengan sifat pemeriksaannya.',
            en: 'Match each Java exception category with its compile-time behavior.',
          },
          pairs: [
            { id: 'p1', left: 'IOException', right: { id: "Checked exception: wajib catch atau throws", en: "Checked exception requiring catch or throws" } },
            { id: 'p2', left: 'IllegalArgumentException', right: { id: "Unchecked RuntimeException untuk argumen salah", en: "Unchecked RuntimeException for invalid arguments" } },
            { id: 'p3', left: 'finally { ... }', right: { id: "Selalu dijalankan baik terjadi error maupun tidak", en: "Always executes whether an error occurs or not" } },
          ],
          conceptHint: {
            id: 'IOException diperiksa compiler, RuntimeException tidak wajib dideklarasikan throws.',
            en: 'IOException is checked by the compiler; RuntimeException subclasses are unchecked.',
          },
          explanation: {
            id: 'Membedakan checked dan unchecked exception membantu merancang API Java yang rapi.',
            en: 'Distinguishing checked vs unchecked exceptions produces clean, ergonomic Java APIs.',
          },
          mistake_diagnosis: {
            id: 'IOException adalah checked exception, sedangkan IllegalArgumentException adalah unchecked.',
            en: 'IOException is checked, whereas IllegalArgumentException extends RuntimeException.',
          },
        },
        {
          id: 'java_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi kelas custom unchecked exception agar tidak memaksa blok try-catch di setiap pemanggil.',
            en: 'Extend the base class for an unchecked custom exception in Java.',
          },
          codeBefore: 'public class CourseNotFoundException extends ',
          codeAfter: ' {\n  public CourseNotFoundException(String m) { super(m); }\n}',
          options: ['RuntimeException', 'Throwable', 'Error', 'Object'],
          correctAnswer: 'RuntimeException',
          conceptHint: {
            id: 'Semua unchecked exception khusus aplikasi diturunkan dari RuntimeException.',
            en: 'Custom unchecked application exceptions extend RuntimeException.',
          },
          explanation: {
            id: 'Memperluas RuntimeException membuat custom exception bersih dan idiomatik di Java modern.',
            en: 'Extending RuntimeException is the idiomatic base for domain unchecked exceptions.',
          },
          mistake_diagnosis: {
            id: 'Error diperuntukkan kegagalan kritis JVM, bukan exception logika bisnis.',
            en: 'Error is reserved for fatal JVM failures, not business-logic exceptions.',
          },
        },
      ],
    },
    java_u5: {
      id: 'java_u5_l2b',
      title: { id: 'Method Reference & Collectors Stream', en: 'Method References & Stream Collectors' },
      subtitle: {
        id: 'Menyingkat lambda memakai :: dan mengelompokkan data Stream dengan Collectors.groupingBy.',
        en: 'Shorten lambdas with :: method references and group Stream results with Collectors.',
      },
      xpReward: 40,
      gemReward: 15,
      questions: [
        {
          id: 'java_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun pipeline Stream untuk mengubah seluruh nama menjadi huruf kapital lalu jadi List.',
            en: 'Arrange the Stream pipeline mapping all names to uppercase and collecting to a List.',
          },
          blocks: ['names.stream()', '.map(String::toUpperCase)', '.toList()', ';'],
          correctOrder: ['names.stream()', '.map(String::toUpperCase)', '.toList()', ';'],
          conceptHint: {
            id: 'Mulai dengan .stream(), ubah dengan .map(...), akhiri dengan terminal operation .toList().',
            en: 'Start with .stream(), transform via .map(...), and terminate with .toList().',
          },
          explanation: {
            id: 'String::toUpperCase adalah method reference yang lebih ringkas dari `s -> s.toUpperCase()`.',
            en: 'String::toUpperCase is a clean method reference equivalent to `s -> s.toUpperCase()`.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah names.stream().map(String::toUpperCase).toList();.',
            en: 'The valid pipeline is names.stream().map(String::toUpperCase).toList();.',
          },
        },
        {
          id: 'java_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih operator method reference Java untuk memanggil System.out.println pada forEach.',
            en: 'Choose the Java method reference operator to pass System.out.println to forEach.',
          },
          codeBefore: 'items.forEach(System.out',
          codeAfter: 'println);',
          options: ['::', '->', '.', '=>'],
          correctAnswer: '::',
          conceptHint: {
            id: 'Java menggunakan tanda titik dua ganda untuk merujuk metode tanpa langsung memanggilnya.',
            en: 'Java uses double colons to reference a method without invoking it immediately.',
          },
          explanation: {
            id: 'System.out::println setara dengan `item -> System.out.println(item)`.',
            en: 'System.out::println is shorthand for `item -> System.out.println(item)`.',
          },
          mistake_diagnosis: {
            id: 'Titik (.) membutuhkan argumen kurung; method reference memakai `::`.',
            en: 'Dot (.) invokes immediately; referencing a method uses `::`.',
          },
        },
        {
          id: 'java_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang mencoba memakai ulang Stream yang sudah ditutup oleh operasi terminal sebelumnya.',
            en: 'Tap the line attempting to reuse a Stream already consumed by a terminal operation.',
          },
          codeLines: [
            'var s = List.of(1, 2, 3).stream();',
            'long count = s.count();',
            'var list = s.toList();',
            'System.out.println(count);',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Stream Java hanya dapat dikonsumsi satu kali; pemakaian kedua melempar IllegalStateException.',
            en: 'A Java Stream can only be consumed once; a second terminal op throws IllegalStateException.',
          },
          explanation: {
            id: 'Setelah s.count() menutup stream, memanggil s.toList() pada stream yang sama gagal saat runtime.',
            en: 'Once s.count() consumes the stream, calling s.toList() on it throws at runtime.',
          },
          mistake_diagnosis: {
            id: 's.count() valid sebagai operasi pertama; bug terjadi saat s dipakai lagi di s.toList().',
            en: 's.count() consumes the stream first; reusing s in s.toList() is the bug.',
          },
        },
        {
          id: 'java_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan operasi Stream Java dengan jenis operasinya.',
            en: 'Match each Java Stream operation with its pipeline stage.',
          },
          pairs: [
            { id: 'p1', left: 'filter(x -> x > 0)', right: { id: "Operasi perantara (lazy intermediate)", en: "Lazy intermediate Stream pipeline stage" } },
            { id: 'p2', left: 'reduce(0, Integer::sum)', right: { id: "Operasi terminal menghasilkan satu angka", en: "Terminal operation reducing elements to one sum" } },
            { id: 'p3', left: 'Collectors.joining(", ")', right: { id: "Menggabungkan elemen Stream menjadi String", en: "Joins Stream elements into one delimited String" } },
          ],
          conceptHint: {
            id: 'filter tidak berjalan sebelum ada terminal op; reduce dan collect memicu eksekusi.',
            en: 'filter is lazy intermediate; reduce and collect trigger terminal execution.',
          },
          explanation: {
            id: 'Sifat lazy pada operasi perantara membuat Stream hanya memproses elemen yang benar-benar diperlukan.',
            en: 'Lazy intermediate operations let Streams short-circuit and avoid unnecessary work.',
          },
          mistake_diagnosis: {
            id: 'Collectors.joining(", ") menghasilkan String gabungan, bukan angka penjumlahan.',
            en: 'Collectors.joining(", ") concatenates strings rather than summing integers.',
          },
        },
        {
          id: 'java_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi deklarasi Java Record modern yang otomatis menghasilkan constructor, getter, dan equals.',
            en: 'Complete the modern Java Record declaration auto-generating constructor, accessors, and equals.',
          },
          codeBefore: 'public ',
          codeAfter: ' LessonScore(String id, int xp) {}',
          options: ['record', 'struct', 'data', 'tuple'],
          correctAnswer: 'record',
          conceptHint: {
            id: 'Java 16+ memperkenalkan tipe kelas data immutable ringkas bernama record.',
            en: 'Java 16+ introduced immutable data carrier classes with the record keyword.',
          },
          explanation: {
            id: 'public record LessonScore(String id, int xp) {} menggantikan puluhan baris boilerplate POJO.',
            en: 'record replaces dozens of lines of getters, equals, hashCode, and toString boilerplate.',
          },
          mistake_diagnosis: {
            id: 'struct adalah C/C++/C#, dan data class adalah Kotlin; Java memakai record.',
            en: 'struct is C++/C# and data class is Kotlin; Java uses record.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'java_u6',
      title: { id: 'Interface, Generics & Koleksi Map/Set', en: 'Interfaces, Generics & Map/Set Collections' },
      description: {
        id: 'Merancang kontrak interface, kelas dan wildcard generic, serta memakai HashMap dan HashSet secara efektif.',
        en: 'Design interface contracts, generic types and wildcards, and master HashMap and HashSet.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 6: Interface, Generics & Koleksi', en: 'Unit 6 Cheat Sheet: Interfaces, Generics & Collections' },
        rules: [
          {
            title: { id: 'Interface & Default Method', en: 'Interfaces & Default Methods' },
            syntax: 'public interface Scorer {\n  int compute(int hits);\n  default int minScore() { return 0; }\n}',
            description: {
              id: 'Kontrak perilaku yang dapat diimplementasikan banyak kelas tanpa pewarisan tunggal.',
              en: 'Behavioral contracts implemented by any class without single-inheritance limits.',
            },
          },
          {
            title: { id: 'Generics & Bounded Type', en: 'Generics & Bounded Types' },
            syntax: 'public <T extends Comparable<T>> T maxOf(T a, T b) {\n  return a.compareTo(b) >= 0 ? a : b;\n}',
            description: {
              id: 'Membatasi parameter generic agar pasti memiliki metode compareTo().',
              en: 'Constrains generic T so compareTo() is guaranteed at compile time.',
            },
          },
          {
            title: { id: 'HashMap Aman dengan getOrDefault', en: 'Safe HashMap with getOrDefault' },
            syntax: 'Map<String, Integer> xp = new HashMap<>();\nint cur = xp.getOrDefault("java", 0);\nxp.put("java", cur + 30);',
            description: {
              id: 'Menghindari unboxing NullPointerException saat membaca kunci yang belum ada.',
              en: 'Prevents null unboxing crashes when looking up keys that may not exist yet.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'public interface Scorer {\n  int compute(int hits);\n  default int minScore() { return 0; }\n}',
      },
      lessons: [
        {
          id: 'java_u6_l1',
          title: { id: 'Interface, Sealed & Polimorfisme', en: 'Interfaces, Sealed Types & Polymorphism' },
          subtitle: {
            id: 'Menerapkan kontrak interface, default method, dan sealed interface Java 17+.',
            en: 'Implement interface contracts, default methods, and Java 17+ sealed hierarchies.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'java_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi kelas JsonExporter yang menerapkan interface Exporter.',
                en: 'Arrange the blocks so JsonExporter implements the Exporter interface.',
              },
              blocks: ['public class', 'JsonExporter', 'implements', 'Exporter', '{ }'],
              correctOrder: ['public class', 'JsonExporter', 'implements', 'Exporter', '{ }'],
              conceptHint: {
                id: 'Kelas yang memenuhi kontrak interface di Java memakai kata kunci implements.',
                en: 'A Java class adhering to an interface contract uses implements.',
              },
              explanation: {
                id: 'Satu kelas Java hanya boleh extends satu kelas, tetapi boleh implements banyak interface.',
                en: 'A Java class extends at most one class, yet can implement multiple interfaces.',
              },
              mistake_diagnosis: {
                id: 'Gunakan implements Exporter, bukan extends Exporter pada deklarasi class.',
                en: 'Use implements Exporter rather than extends for interfaces on classes.',
              },
            },
            {
              id: 'java_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan kata kunci Java 17 untuk membatasi implementasi interface hanya pada kelas tertentu.',
                en: 'Add the Java 17 keyword restricting interface implementations to a permitted list.',
              },
              codeBefore: 'public ',
              codeAfter: ' interface Result permits Ok, Err {}',
              options: ['sealed', 'final', 'closed', 'strict'],
              correctAnswer: 'sealed',
              conceptHint: {
                id: 'Pasangan kata kunci `permits` di Java 17 adalah `sealed`.',
                en: 'The Java 17 modifier paired with `permits` is `sealed`.',
              },
              explanation: {
                id: 'sealed interface memungkinkan pattern matching switch yang lengkap (exhaustive) tanpa default.',
                en: 'sealed interfaces enable exhaustive pattern-matching switch without dummy defaults.',
              },
              mistake_diagnosis: {
                id: 'final melarang pewarisan total; untuk membatasi daftar turunan pakai sealed.',
                en: 'final forbids all subtypes; sealed restricts them to an explicit permits list.',
              },
            },
            {
              id: 'java_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang gagal kompilasi karena interface memiliki metode berbadan tanpa modifier default/static.',
                en: 'Tap the line failing compilation because an interface method body lacks default or static.',
              },
              codeLines: [
                'public interface Notifier {',
                '  void send(String msg);',
                '  String tag() { return "APP"; }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Metode konkret di dalam interface wajib diberi modifier default, static, atau private.',
                en: 'Concrete methods inside a Java interface must be marked default, static, or private.',
              },
              explanation: {
                id: 'Tambahkan `default` di depan `String tag()` agar menjadi implementasi bawaan yang valid.',
                en: 'Prefix `default` before `String tag()` to provide a valid default implementation.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `String tag() { return "APP"; }` yang tidak memiliki modifier default.',
                en: 'Look at `String tag() { return "APP"; }` which omits the default modifier.',
              },
            },
            {
              id: 'java_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur interface Java modern dengan tujuannya.',
                en: 'Match each modern Java interface feature with its purpose.',
              },
              pairs: [
                { id: 'p1', left: '@FunctionalInterface', right: { id: "Menjamin hanya ada tepat satu metode abstrak", en: "Guarantees exactly one abstract method for lambdas" } },
                { id: 'p2', left: 'default method', right: { id: "Menambah metode baru tanpa memutus implementasi lama", en: "Adds new interface methods without breaking implementors" } },
                { id: 'p3', left: 'sealed ... permits', right: { id: "Mengontrol daftar lengkap kelas turunan", en: "Controls the exhaustive list of permitted subtypes" } },
              ],
              conceptHint: {
                id: 'FunctionalInterface dipakai untuk lambda, default method menjaga backward compatibility.',
                en: 'FunctionalInterface supports lambdas, default preserves compatibility, sealed bounds subtypes.',
              },
              explanation: {
                id: 'Interface modern Java mendukung gaya OOP sekaligus pemrograman fungsional yang elegan.',
                en: 'Modern Java interfaces bridge clean OOP contracts and functional lambda ergonomics.',
              },
              mistake_diagnosis: {
                id: '@FunctionalInterface memvalidasi bahwa interface siap dipakai sebagai target lambda.',
                en: '@FunctionalInterface guarantees a single abstract method for lambda expressions.',
              },
            },
            {
              id: 'java_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan pattern matching instanceof Java 16+ agar langsung mengikat variabel s tanpa casting manual.',
                en: 'Use Java 16+ pattern matching instanceof to bind variable s without manual casting.',
              },
              codeBefore: 'if (obj ',
              codeAfter: ' String s) {\n  System.out.println(s.length());\n}',
              options: ['instanceof', 'is', 'as', 'typeof'],
              correctAnswer: 'instanceof',
              conceptHint: {
                id: 'Java memakai operator instanceof diikuti tipe dan nama variabel pola.',
                en: 'Java uses instanceof followed by the target type and pattern variable name.',
              },
              explanation: {
                id: 'obj instanceof String s mengecek tipe sekaligus mendeklarasikan s bertipe String di dalam if.',
                en: 'obj instanceof String s checks the type and scopes typed variable s inside the branch.',
              },
              mistake_diagnosis: {
                id: 'is dipakai di Kotlin/Dart/C#; Java selalu memakai instanceof.',
                en: 'is belongs to Kotlin/C#; Java uses instanceof.',
              },
            },
          ],
        },
        {
          id: 'java_u6_l2',
          title: { id: 'Generics & Wildcard PECS', en: 'Generics & PECS Wildcards' },
          subtitle: {
            id: 'Menulis kelas generic Box<T>, bounded generic, dan wildcard ? extends / ? super.',
            en: 'Author generic Box<T> classes, bounded types, and ? extends / ? super wildcards.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'java_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi kelas generic Repository<T> yang menyimpan daftar item bertipe T.',
                en: 'Arrange the blocks for a generic Repository<T> class declaration.',
              },
              blocks: ['public', 'class', 'Repository', '<T>', '{ }'],
              correctOrder: ['public', 'class', 'Repository', '<T>', '{ }'],
              conceptHint: {
                id: 'Parameter tipe <T> diletakkan tepat setelah nama kelas Repository.',
                en: 'Place the type parameter <T> immediately after the class name Repository.',
              },
              explanation: {
                id: 'Repository<T> dapat dipakai ulang untuk Repository<User> maupun Repository<Course> secara aman.',
                en: 'Repository<T> works with type safety for Repository<User> and Repository<Course> alike.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah public class Repository <T> { }.',
                en: 'The valid declaration is public class Repository <T> { }.',
              },
            },
            {
              id: 'java_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan bounded wildcard agar metode sumAll menerima List<Integer> maupun List<Double>.',
                en: 'Use an upper-bounded wildcard so sumAll accepts both List<Integer> and List<Double>.',
              },
              codeBefore: 'double sumAll(List<? ',
              codeAfter: ' Number> nums)',
              options: ['extends', 'super', 'implements', 'is'],
              correctAnswer: 'extends',
              conceptHint: {
                id: 'Ingat aturan PECS: Producer Extends (membaca angka dari list memakai ? extends).',
                en: 'Remember PECS: Producer Extends (reading Numbers from a list uses ? extends).',
              },
              explanation: {
                id: 'List<? extends Number> menerima daftar turunan Number apa saja untuk dibaca dengan aman.',
                en: 'List<? extends Number> accepts any Number subtype list safely for reading.',
              },
              mistake_diagnosis: {
                id: 'List<Number> tidak menerima List<Integer>; gunakan `? extends Number` untuk membaca.',
                en: 'Use `? extends Number` when reading elements; `? super` is for writing consumers.',
              },
            },
            {
              id: 'java_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar aturan Java Generics karena memakai tipe primitif int di dalam <>.',
                en: 'Tap the line violating Java Generics by using primitive int inside angle brackets.',
              },
              codeLines: [
                'List<String> names = new ArrayList<>();',
                'List<int> scores = new ArrayList<>();',
                'List<Integer> ages = new ArrayList<>();',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Java Generics hanya menerima tipe referensi (wrapper class seperti Integer), bukan primitif.',
                en: 'Java Generics require reference types (boxed Integer), never primitive int.',
              },
              explanation: {
                id: 'Ganti `List<int>` menjadi `List<Integer>` agar valid di JVM.',
                en: 'Change `List<int>` to `List<Integer>` to satisfy Java generic rules.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `List<int> scores` yang seharusnya memakai wrapper `Integer`.',
                en: 'Look at `List<int> scores`, which must use wrapper type `Integer`.',
              },
            },
            {
              id: 'java_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan sintaks generic Java dengan artinya.',
                en: 'Match each Java generic construct with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'new ArrayList<>()', right: { id: "Diamond operator menyimpulkan tipe otomatis", en: "Diamond operator infers generic arguments cleanly" } },
                { id: 'p2', left: 'List<? extends Number>', right: { id: "Boleh dibaca sebagai Number (Producer)", en: "Safe to read as Number (Producer Extends)" } },
                { id: 'p3', left: 'List<? super Integer>', right: { id: "Boleh diisi nilai Integer (Consumer)", en: "Safe to insert Integer values (Consumer Super)" } },
              ],
              conceptHint: {
                id: 'Diamond <> menyingkat pengulangan tipe; PECS = Producer Extends, Consumer Super.',
                en: 'Diamond <> infers types; PECS = Producer Extends, Consumer Super.',
              },
              explanation: {
                id: 'Aturan PECS memudahkan desain API koleksi Java yang luwes sekaligus ketat tipe.',
                en: 'PECS makes generic Java collection APIs both flexible and strictly type-safe.',
              },
              mistake_diagnosis: {
                id: '? super Integer dipakai ketika metode MENULIS (Consumer) angka Integer ke dalam list.',
                en: '? super Integer is for Consumer lists where you add Integer values.',
              },
            },
            {
              id: 'java_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode generic statis agar meletakkan <T> tepat sebelum tipe kembalian.',
                en: 'Place the generic method type parameter in the right spot before the return type.',
              },
              codeBefore: 'public static ',
              codeAfter: ' T firstOrNull(List<T> items) {\n  return items.isEmpty() ? null : items.get(0);\n}',
              options: ['<T>', '[T]', '(T)', 'T'],
              correctAnswer: '<T>',
              conceptHint: {
                id: 'Pada metode generic Java, `<T>` dideklarasikan sebelum tipe kembalian metode.',
                en: 'In Java generic methods, `<T>` is declared immediately before the return type.',
              },
              explanation: {
                id: 'public static <T> T firstOrNull(List<T> items) mengenalkan parameter tipe T khusus metode itu.',
                en: 'public static <T> T firstOrNull(List<T> items) scopes type parameter T to the method.',
              },
              mistake_diagnosis: {
                id: 'Kurung sudut `<T>` wajib ditulis sebelum tipe kembalian `T`.',
                en: 'Angle brackets `<T>` must precede the return type `T`.',
              },
            },
          ],
        },
        {
          id: 'java_u6_l3',
          title: { id: 'HashMap, HashSet & Kontrak equals/hashCode', en: 'HashMap, HashSet & equals/hashCode' },
          subtitle: {
            id: 'Menyimpan data unik O(1) dengan HashSet, memetakan kunci HashMap, dan menjaga kontrak hashCode.',
            en: 'Store unique O(1) items with HashSet, map keys in HashMap, and uphold hashCode contracts.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'java_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pembaruan frekuensi kata di HashMap memakai metode merge().',
                en: 'Arrange the blocks to increment a word count in HashMap using merge().',
              },
              blocks: ['counts.merge', '(', 'word,', '1,', 'Integer::sum', ')', ';'],
              correctOrder: ['counts.merge', '(', 'word,', '1,', 'Integer::sum', ')', ';'],
              conceptHint: {
                id: 'merge(kunci, nilaiAwal, fungsiPenggabung) menyisipkan 1 jika baru atau menjumlahkan jika sudah ada.',
                en: 'merge(key, initialVal, remappingFn) inserts 1 when absent or sums when present.',
              },
              explanation: {
                id: 'counts.merge(word, 1, Integer::sum) adalah idiom Java paling bersih untuk menghitung frekuensi.',
                en: 'counts.merge(word, 1, Integer::sum) is the cleanest Java frequency-counter idiom.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah counts.merge(word, 1, Integer::sum);.',
                en: 'The valid statement is counts.merge(word, 1, Integer::sum);.',
              },
            },
            {
              id: 'java_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih metode Map untuk membuat List baru hanya jika kunci belum ada di map.',
                en: 'Choose the Map method that creates a new ArrayList only when the key is absent.',
              },
              codeBefore: 'groups.',
              codeAfter: '(unitId, k -> new ArrayList<>()).add(lesson);',
              options: ['computeIfAbsent', 'putIfEmpty', 'getOrCreate', 'insertIfMissing'],
              correctAnswer: 'computeIfAbsent',
              conceptHint: {
                id: 'Metode standar java.util.Map yang menerima lambda pembuat nilai adalah computeIfAbsent.',
                en: 'The standard java.util.Map method taking a mapping lambda is computeIfAbsent.',
              },
              explanation: {
                id: 'computeIfAbsent menginisialisasi koleksi anak dengan malas (lazy) hanya saat dibutuhkan.',
                en: 'computeIfAbsent lazily constructs the nested list only on first insertion.',
              },
              mistake_diagnosis: {
                id: 'getOrCreate bukan metode java.util.Map; gunakan computeIfAbsent.',
                en: 'getOrCreate is not on java.util.Map; use computeIfAbsent.',
              },
            },
            {
              id: 'java_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melempar UnsupportedOperationException karena mencoba menambah item ke Map.of() immutable.',
                en: 'Tap the line throwing UnsupportedOperationException by mutating an immutable Map.of().',
              },
              codeLines: [
                'Map<String, Integer> xp = Map.of("java", 50);',
                'int current = xp.get("java");',
                'xp.put("sql", 40);',
                'System.out.println(current);',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Koleksi buatan Map.of() dan List.of() di Java 9+ bersifat unmodifiable (tidak bisa diubah).',
                en: 'Collections created by Map.of() and List.of() in Java 9+ are unmodifiable.',
              },
              explanation: {
                id: 'xp.put("sql", 40) gagal pada Map.of(); bungkus dengan `new HashMap<>(Map.of(...))` bila perlu mutasi.',
                en: 'xp.put() fails on Map.of(); wrap with `new HashMap<>(...)` if mutation is needed.',
              },
              mistake_diagnosis: {
                id: 'Membaca xp.get("java") sah; yang memicu error adalah penulisan xp.put("sql", 40).',
                en: 'Reading xp.get("java") is fine; mutating with xp.put("sql", 40) throws.',
              },
            },
            {
              id: 'java_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan implementasi koleksi Java dengan jaminan urutannya.',
                en: 'Match each Java collection implementation with its ordering guarantee.',
              },
              pairs: [
                { id: 'p1', left: 'HashSet', right: { id: "Elemen unik O(1) tanpa jaminan urutan", en: "Unique O(1) elements with no order guarantee" } },
                { id: 'p2', left: 'LinkedHashSet', right: { id: "Elemen unik menjaga urutan penyisipan", en: "Unique elements preserving insertion order" } },
                { id: 'p3', left: 'TreeMap', right: { id: "Kunci selalu terurut alami O(log n)", en: "Keys maintained in sorted order in O(log n)" } },
              ],
              conceptHint: {
                id: 'Linked mempertahankan urutan masuk, Tree mengurutkan berdasarkan nilai kunci.',
                en: 'Linked preserves insertion order, while Tree keeps keys sorted.',
              },
              explanation: {
                id: 'Memilih HashSet, LinkedHashSet, atau TreeMap sesuai kebutuhan urutan membuat kode efisien.',
                en: 'Picking HashSet, LinkedHashSet, or TreeMap based on ordering needs optimizes both clarity and speed.',
              },
              mistake_diagnosis: {
                id: 'TreeMap selalu mengurutkan kunci secara alfabet/numerik, bukan urutan penyisipan.',
                en: 'TreeMap sorts by key order, whereas LinkedHashMap/Set keeps insertion order.',
              },
            },
            {
              id: 'java_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Setiap kali menimpa metode equals() pada kelas yang dipakai sebagai kunci HashMap, kita juga wajib menimpa metode ini.',
                en: 'Whenever overriding equals() for a HashMap key class, you must also override this method.',
              },
              codeBefore: '@Override\npublic int ',
              codeAfter: '() {\n  return Objects.hash(id);\n}',
              options: ['hashCode', 'toHash', 'keyCode', 'digest'],
              correctAnswer: 'hashCode',
              conceptHint: {
                id: 'HashMap mencari bucket memakai metode bertipe int bernama hashCode().',
                en: 'HashMap locates buckets using the int-returning hashCode() method.',
              },
              explanation: {
                id: 'Dua objek yang equals() HARUS menghasilkan hashCode() yang sama agar HashMap dapat menemukannya.',
                en: 'Two equal objects MUST produce identical hashCode() values so HashMap locates them.',
              },
              mistake_diagnosis: {
                id: 'Kontrak java.lang.Object memasangkan equals() dengan hashCode().',
                en: 'The java.lang.Object contract pairs equals() specifically with hashCode().',
              },
            },
          ],
        },
        {
          id: 'java_u6_l4',
          title: { id: 'Ujian Unit 6: Interface, Generics & Koleksi', en: 'Unit 6 Checkpoint: Interfaces, Generics & Collections' },
          subtitle: {
            id: 'Uji penguasaan interface, sealed hierarchy, PECS generics, dan Map/Set Java modern.',
            en: 'Test your mastery of interfaces, sealed hierarchies, PECS generics, and modern Maps/Sets.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'java_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi bounded generic T yang wajib mengimplementasikan Comparable<T>.',
                en: 'Arrange the blocks for a bounded generic method parameter T extending Comparable<T>.',
              },
              blocks: ['public static', '<T extends Comparable<T>>', 'T', 'max(T a, T b)'],
              correctOrder: ['public static', '<T extends Comparable<T>>', 'T', 'max(T a, T b)'],
              conceptHint: {
                id: 'Di Java Generics, interface pun memakai kata kunci extends di dalam <...>.',
                en: 'In Java Generics, even interface bounds use extends inside <...>.',
              },
              explanation: {
                id: '<T extends Comparable<T>> mengizinkan pemanggilan a.compareTo(b) dengan aman di dalam max.',
                en: '<T extends Comparable<T>> guarantees a.compareTo(b) is valid inside max.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah public static <T extends Comparable<T>> T max(T a, T b).',
                en: 'The valid header is public static <T extends Comparable<T>> T max(T a, T b).',
              },
            },
            {
              id: 'java_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pembacaan Map yang mengembalikan 0 bila kunci "python" belum tercatat.',
                en: 'Complete the Map lookup returning 0 if key "python" is not yet recorded.',
              },
              codeBefore: 'int xp = scores.',
              codeAfter: '("python", 0);',
              options: ['getOrDefault', 'getOrElse', 'findOrZero', 'fetch'],
              correctAnswer: 'getOrDefault',
              conceptHint: {
                id: 'Metode Map standar sejak Java 8 untuk nilai cadangan bernama getOrDefault.',
                en: 'The standard Java 8 Map fallback lookup method is getOrDefault.',
              },
              explanation: {
                id: 'scores.getOrDefault("python", 0) menghindari NullPointerException saat unboxing Integer ke int.',
                en: 'scores.getOrDefault("python", 0) prevents NullPointerException during Integer unboxing.',
              },
              mistake_diagnosis: {
                id: 'Optional memakai orElse; java.util.Map memakai getOrDefault.',
                en: 'Optional uses orElse; java.util.Map uses getOrDefault.',
              },
            },
            {
              id: 'java_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mencoba menambahkan angka ke List<? extends Number> (Producer hanya untuk dibaca).',
                en: 'Tap the line failing compilation by adding an item to a read-only List<? extends Number>.',
              },
              codeLines: [
                'void process(List<? extends Number> list) {',
                '  Number first = list.get(0);',
                '  list.add(42);',
                '  System.out.println(first);',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'List<? extends Number> bisa saja sebenarnya List<Double>, sehingga compiler melarang .add(42).',
                en: 'List<? extends Number> might actually be a List<Double>, so .add(42) is forbidden.',
              },
              explanation: {
                id: 'Sesuai PECS, `? extends` hanya aman untuk membaca; gunakan `List<? super Integer>` jika ingin menambah.',
                en: 'By PECS, `? extends` is read-only; use `List<? super Integer>` to insert Integers.',
              },
              mistake_diagnosis: {
                id: 'list.get(0) sah karena pasti Number; error terjadi pada `list.add(42);`.',
                en: 'list.get(0) is safe; the compile error is `list.add(42);`.',
              },
            },
            {
              id: 'java_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode Map Java modern dengan kasus penggunaannya.',
                en: 'Match each modern Java Map method with its ideal use case.',
              },
              pairs: [
                { id: 'p1', left: 'map.merge(k, 1, Integer::sum)', right: { id: "Menghitung frekuensi kemunculan", en: "Counts occurrence frequencies cleanly" } },
                { id: 'p2', left: 'map.computeIfAbsent(k, ...)', right: { id: "Membuat grup List secara otomatis", en: "Initializes grouped Lists lazily on demand" } },
                { id: 'p3', left: 'Map.copyOf(map)', right: { id: "Membuat salinan Map yang immutable", en: "Creates an unmodifiable Map snapshot" } },
              ],
              conceptHint: {
                id: 'merge untuk akumulator frekuensi, computeIfAbsent untuk membuat list, copyOf untuk salinan aman.',
                en: 'merge counts totals, computeIfAbsent initializes lists, copyOf creates immutable snapshots.',
              },
              explanation: {
                id: 'Ketiga metode Map modern ini menyingkirkan pola pengecekan null yang bertele-tele.',
                en: 'These three Map methods eliminate verbose manual null-checking boilerplate.',
              },
              mistake_diagnosis: {
                id: 'Map.copyOf() menghasilkan salinan tak dapat diubah, bukan menghitung frekuensi.',
                en: 'Map.copyOf() returns an unmodifiable copy rather than counting occurrences.',
              },
            },
            {
              id: 'java_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi deklarasi interface fungsional agar compiler memvalidasi jumlah metode abstraknya.',
                en: 'Add the annotation verifying this interface has exactly one abstract method.',
              },
              codeBefore: '@',
              codeAfter: '\npublic interface BonusRule {\n  int bonusFor(int streak);\n}',
              options: ['FunctionalInterface', 'Lambda', 'SingleMethod', 'Override'],
              correctAnswer: 'FunctionalInterface',
              conceptHint: {
                id: 'Anotasi standar java.lang untuk target lambda adalah @FunctionalInterface.',
                en: 'The standard java.lang annotation for lambda targets is @FunctionalInterface.',
              },
              explanation: {
                id: '@FunctionalInterface melindungi interface agar tidak sengaja ditambah metode abstrak kedua di masa depan.',
                en: '@FunctionalInterface prevents accidentally adding a second abstract method later.',
              },
              mistake_diagnosis: {
                id: '@Override untuk metode turunan; interface lambda memakai @FunctionalInterface.',
                en: '@Override is for methods; lambda interfaces use @FunctionalInterface.',
              },
            },
            {
              id: 'java_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perulangan entri Map yang mencetak kunci dan nilai secara efisien.',
                en: 'Arrange the blocks to iterate key-value pairs of a Map with forEach.',
              },
              blocks: ['scores.forEach', '(', '(lang, xp)', '->', 'System.out.println(lang + xp)', ')', ';'],
              correctOrder: ['scores.forEach', '(', '(lang, xp)', '->', 'System.out.println(lang + xp)', ')', ';'],
              conceptHint: {
                id: 'Map.forEach menerima BiConsumer dua parameter: (lang, xp) -> ....',
                en: 'Map.forEach accepts a two-parameter BiConsumer lambda: (lang, xp) -> ....',
              },
              explanation: {
                id: 'scores.forEach((lang, xp) -> ...) menghindari pencarian ulang scores.get(lang) di tiap iterasi.',
                en: 'scores.forEach((lang, xp) -> ...) avoids redundant map lookups on every iteration.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah scores.forEach((lang, xp) -> System.out.println(lang + xp));.',
                en: 'The valid call is scores.forEach((lang, xp) -> System.out.println(lang + xp));.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'java_u7',
      title: { id: 'Pola Desain, Konkurensi & Ujian Final', en: 'Design Patterns, Concurrency & Final Boss' },
      description: {
        id: 'Menguasai pola Builder/Strategy, ConcurrentHashMap, ExecutorService, dan Ujian Final Java.',
        en: 'Master Builder/Strategy patterns, ConcurrentHashMap, ExecutorService, and the Java Final Boss.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 7: Arsitektur & Konkurensi Java', en: 'Unit 7 Cheat Sheet: Java Architecture & Concurrency' },
        rules: [
          {
            title: { id: 'Virtual Thread & ExecutorService', en: 'Virtual Threads & ExecutorService' },
            syntax: 'try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n  exec.submit(() -> syncLessons());\n}',
            description: {
              id: 'Menjalankan tugas paralel ringan dengan penutupan otomatis lewat try-with-resources.',
              en: 'Runs lightweight concurrent tasks with automatic shutdown via try-with-resources.',
            },
          },
          {
            title: { id: 'ConcurrentHashMap & AtomicInteger', en: 'ConcurrentHashMap & AtomicInteger' },
            syntax: 'Map<String, AtomicInteger> hits = new ConcurrentHashMap<>();\nhits.computeIfAbsent("py", k -> new AtomicInteger()).incrementAndGet();',
            description: {
              id: 'Koleksi aman multithread tanpa mengunci seluruh tabel seperti Hashtable lawas.',
              en: 'Thread-safe collections without coarse whole-table locking.',
            },
          },
          {
            title: { id: 'Strategy Pattern dengan Lambda', en: 'Strategy Pattern with Lambdas' },
            syntax: 'Function<Integer, Integer> comboBonus = streak -> streak >= 5 ? 20 : 10;',
            description: {
              id: 'Mengganti hierarki kelas strategi panjang dengan antarmuka fungsional ringkas.',
              en: 'Replaces verbose Strategy class hierarchies with concise functional interfaces.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n  exec.submit(() -> syncLessons());\n}',
      },
      lessons: [
        {
          id: 'java_u7_l1',
          title: { id: 'Pola Desain OOP Modern', en: 'Modern OOP Design Patterns' },
          subtitle: {
            id: 'Menerapkan Strategy dengan lambda, Factory static, dan objek immutable dengan Builder.',
            en: 'Apply lambda Strategy, static Factory methods, and immutable Builders cleanly.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'java_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun metode factory statis Course.of(id) yang mengembalikan instance Course.',
                en: 'Arrange the blocks for a static factory method Course.of(String id).',
              },
              blocks: ['public static', 'Course', 'of(String id)', '{', 'return new Course(id);', '}'],
              correctOrder: ['public static', 'Course', 'of(String id)', '{', 'return new Course(id);', '}'],
              conceptHint: {
                id: 'Static factory memakai public static diikuti tipe kembalian Course lalu nama of(...).',
                en: 'Static factories use public static, the return type Course, then of(...).',
              },
              explanation: {
                id: 'Static factory seperti List.of() atau Course.of() dapat menamai niat pembuatan dan memakai cache.',
                en: 'Static factories like List.of() express intent clearly and allow caching or subtype returns.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah public static Course of(String id) { return new Course(id); }.',
                en: 'The valid method is public static Course of(String id) { return new Course(id); }.',
              },
            },
            {
              id: 'java_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih interface fungsional bawaan java.util.function untuk strategi yang menguji kondisi boolean.',
                en: 'Choose the built-in java.util.function interface for a boolean condition strategy.',
              },
              codeBefore: 'List<Lesson> findMatching(',
              codeAfter: '<Lesson> rule) {\n  return lessons.stream().filter(rule).toList();\n}',
              options: ['Predicate', 'Consumer', 'Supplier', 'Function'],
              correctAnswer: 'Predicate',
              conceptHint: {
                id: 'Stream.filter() menerima Predicate<T> yang mengembalikan boolean.',
                en: 'Stream.filter() accepts a Predicate<T> returning a boolean.',
              },
              explanation: {
                id: 'Predicate<Lesson> memungkinkan pemanggil menyuntikkan aturan filter bebas tanpa kelas baru.',
                en: 'Predicate<Lesson> lets callers inject arbitrary filtering rules without new subclasses.',
              },
              mistake_diagnosis: {
                id: 'Consumer tidak mengembalikan nilai; Supplier tidak menerima argumen; gunakan Predicate.',
                en: 'Consumer returns void and Supplier takes no input; boolean tests use Predicate.',
              },
            },
            {
              id: 'java_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris pada kelas immutable yang membocorkan list internal sehingga bisa diubah dari luar.',
                en: 'Tap the line in an immutable class that leaks its internal mutable List reference.',
              },
              codeLines: [
                'public final class Quiz {',
                '  private final List<String> tags = new ArrayList<>();',
                '  public List<String> getTags() { return tags; }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Jika pemanggil melakukan quiz.getTags().clear(), data internal Quiz ikut rusak.',
                en: 'If callers invoke quiz.getTags().clear(), internal Quiz state is mutated.',
              },
              explanation: {
                id: 'Kembalikan `List.copyOf(tags)` atau `Collections.unmodifiableList(tags)` demi enkapsulasi sejati.',
                en: 'Return `List.copyOf(tags)` or an unmodifiable view to protect internal state.',
              },
              mistake_diagnosis: {
                id: 'Baris `return tags;` mengembalikan referensi ArrayList mutabel secara langsung.',
                en: '`return tags;` directly exposes the mutable internal ArrayList.',
              },
            },
            {
              id: 'java_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola desain klasik dengan masalah arsitektur yang dipecahkannya.',
                en: 'Match each classic design pattern with the problem it solves.',
              },
              pairs: [
                { id: 'p1', left: 'Builder', right: { id: "Membuat objek dengan banyak parameter opsional secara jelas", en: "Constructs objects with many optional fields readably" } },
                { id: 'p2', left: 'Strategy', right: { id: "Menukar algoritma di runtime lewat interface atau lambda", en: "Swaps algorithms at runtime via interface or lambda" } },
                { id: 'p3', left: 'Adapter', right: { id: "Menjembatani antarmuka library lama ke kontrak baru", en: "Bridges an incompatible legacy API to a new contract" } },
              ],
              conceptHint: {
                id: 'Builder untuk konstruksi rumit, Strategy untuk menukar algoritma, Adapter untuk jembatan API.',
                en: 'Builder constructs complex objects, Strategy swaps algorithms, Adapter bridges APIs.',
              },
              explanation: {
                id: 'Pola desain membantu tim Java berkomunikasi dengan kosakata arsitektur yang sama.',
                en: 'Design patterns give Java teams a shared, maintainable architectural vocabulary.',
              },
              mistake_diagnosis: {
                id: 'Adapter menyesuaikan dua antarmuka yang tidak kompatibel, bukan menyusun parameter opsional.',
                en: 'Adapter translates incompatible interfaces rather than building optional parameters.',
              },
            },
            {
              id: 'java_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Kembalikan objek builder sendiri di setiap setter agar pemanggilan bisa dirangkai (method chaining).',
                en: 'Return the builder instance itself from each setter to enable fluent method chaining.',
              },
              codeBefore: 'public Builder xp(int xp) {\n  this.xp = xp;\n  return ',
              codeAfter: ';\n}',
              options: ['this', 'new Builder()', 'super', 'void'],
              correctAnswer: 'this',
              conceptHint: {
                id: 'Mengembalikan `this` memungkinkan penulisan `.xp(100).gems(40).build()`.',
                en: 'Returning `this` enables fluent chains like `.xp(100).gems(40).build()`.',
              },
              explanation: {
                id: 'return this menjaga status semua field yang sudah diatur sebelumnya tetap terbawa.',
                en: 'return this preserves all previously configured fields along the fluent chain.',
              },
              mistake_diagnosis: {
                id: 'new Builder() akan menghapus pengaturan field sebelumnya; kembalikan `this`.',
                en: 'new Builder() would discard prior settings; return `this`.',
              },
            },
          ],
        },
        {
          id: 'java_u7_l2',
          title: { id: 'Konkurensi Aman & CompletableFuture', en: 'Safe Concurrency & CompletableFuture' },
          subtitle: {
            id: 'Menghindari race condition dengan AtomicInteger, ConcurrentHashMap, dan CompletableFuture.',
            en: 'Prevent race conditions with AtomicInteger, ConcurrentHashMap, and CompletableFuture.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'java_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi ConcurrentHashMap aman multithread untuk menyimpan skor tiap pengguna.',
                en: 'Arrange the blocks to instantiate a thread-safe ConcurrentHashMap.',
              },
              blocks: ['Map<String, Integer>', 'board', '=', 'new', 'ConcurrentHashMap<>()', ';'],
              correctOrder: ['Map<String, Integer>', 'board', '=', 'new', 'ConcurrentHashMap<>()', ';'],
              conceptHint: {
                id: 'Program ke antarmuka Map di kiri dan buat instance ConcurrentHashMap<>() di kanan.',
                en: 'Code to the Map interface on the left and instantiate ConcurrentHashMap<>() on the right.',
              },
              explanation: {
                id: 'ConcurrentHashMap aman diakses bersamaan oleh banyak thread dengan performa baca sangat tinggi.',
                en: 'ConcurrentHashMap allows safe concurrent reads and updates with minimal lock contention.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah Map<String, Integer> board = new ConcurrentHashMap<>();.',
                en: 'The valid declaration is Map<String, Integer> board = new ConcurrentHashMap<>();.',
              },
            },
            {
              id: 'java_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan metode AtomicInteger untuk menaikkan angka secara atomik tanpa blok synchronized.',
                en: 'Use the AtomicInteger method that atomically increments and returns the new value.',
              },
              codeBefore: 'int nextId = counter.',
              codeAfter: '();',
              options: ['incrementAndGet', 'plusOne', 'addSync', 'next'],
              correctAnswer: 'incrementAndGet',
              conceptHint: {
                id: 'Metode AtomicInteger menuliskan urutan operasinya: increment lalu get.',
                en: 'AtomicInteger names its operation order explicitly: increment and then get.',
              },
              explanation: {
                id: 'incrementAndGet() memakai instruksi CPU CAS (Compare-And-Swap) yang cepat dan bebas race condition.',
                en: 'incrementAndGet() uses lock-free CPU compare-and-swap instructions safely across threads.',
              },
              mistake_diagnosis: {
                id: 'Nama metode standar di java.util.concurrent.atomic.AtomicInteger adalah incrementAndGet().',
                en: 'The standard AtomicInteger method is incrementAndGet().',
              },
            },
            {
              id: 'java_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa menutup ExecutorService sehingga aplikasi JVM terus menggantung dan tidak berhenti.',
                en: 'Tap the line creating an ExecutorService that is never shut down, hanging JVM exit.',
              },
              codeLines: [
                'ExecutorService pool = Executors.newFixedThreadPool(4);',
                'pool.submit(() -> runSync());',
                'System.out.println("Submitted");',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'ExecutorService berbasis thread non-daemon harus dibungkus try-with-resources atau memanggil shutdown().',
                en: 'Non-daemon ExecutorService pools must be closed in try-with-resources or via shutdown().',
              },
              explanation: {
                id: 'Di Java 19+, bungkus `try (var pool = Executors.newFixedThreadPool(4))` agar otomatis tertutup.',
                en: 'In Java 19+, use `try (var pool = ...)` so the pool shuts down automatically.',
              },
              mistake_diagnosis: {
                id: 'Baris deklarasi `pool` tidak berada dalam try-with-resources dan tidak pernah memanggil shutdown().',
                en: 'Declaring `pool` outside try-with-resources without shutdown() leaks live worker threads.',
              },
            },
            {
              id: 'java_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas java.util.concurrent dengan kegunaannya.',
                en: 'Match each java.util.concurrent utility with its role.',
              },
              pairs: [
                { id: 'p1', left: 'CompletableFuture.supplyAsync', right: { id: "Menjalankan komputasi asinkron yang mengembalikan hasil", en: "Runs an async computation returning a result" } },
                { id: 'p2', left: 'AtomicInteger', right: { id: "Penghitung angka thread-safe bebas kunci", en: "Lock-free thread-safe integer counter" } },
                { id: 'p3', left: 'ConcurrentHashMap', right: { id: "Peta kunci-nilai aman untuk banyak thread", en: "Thread-safe key-value map for concurrent access" } },
              ],
              conceptHint: {
                id: 'supplyAsync untuk tugas asinkron, AtomicInteger untuk counter, ConcurrentHashMap untuk map.',
                en: 'supplyAsync runs async tasks, AtomicInteger counts atomically, ConcurrentHashMap maps safely.',
              },
              explanation: {
                id: 'Paket java.util.concurrent menyediakan blok bangunan paralel yang sudah teruji secara ketat.',
                en: 'java.util.concurrent provides battle-tested primitives for scalable concurrency.',
              },
              mistake_diagnosis: {
                id: 'supplyAsync mengembalikan nilai asinkron, sedangkan runAsync tidak mengembalikan nilai.',
                en: 'supplyAsync computes an async return value rather than acting as a map or counter.',
              },
            },
            {
              id: 'java_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Rangkai transformasi hasil CompletableFuture secara non-blocking setelah tugas selesai.',
                en: 'Chain a non-blocking value transformation on a CompletableFuture once it completes.',
              },
              codeBefore: 'CompletableFuture.supplyAsync(() -> fetchXp())\n  .',
              codeAfter: '(xp -> xp + 30);',
              options: ['thenApply', 'mapAsync', 'after', 'resolve'],
              correctAnswer: 'thenApply',
              conceptHint: {
                id: 'Pasangan Stream.map() pada CompletableFuture adalah thenApply().',
                en: 'The CompletableFuture equivalent of Stream.map() is thenApply().',
              },
              explanation: {
                id: 'thenApply mentransformasi nilai hasil asinkron tanpa memblokir thread pemanggil.',
                en: 'thenApply transforms the completed result without blocking the calling thread.',
              },
              mistake_diagnosis: {
                id: 'CompletableFuture memakai thenApply (transformasi) dan thenAccept (konsumsi void).',
                en: 'CompletableFuture uses thenApply for transforms and thenAccept for void consumers.',
              },
            },
          ],
        },
        {
          id: 'java_u7_l3',
          title: { id: 'Algoritma & Pengurutan Comparator', en: 'Algorithms & Comparator Pipelines' },
          subtitle: {
            id: 'Menyusun Comparator multi-kriteria, PriorityQueue, dan pencarian biner pada koleksi Java.',
            en: 'Compose multi-key Comparators, PriorityQueues, and binary search over Java collections.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'java_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun Comparator yang mengurutkan pemain dari XP tertinggi lalu berdasarkan nama.',
                en: 'Arrange the Comparator sorting players by highest XP then alphabetically by name.',
              },
              blocks: ['Comparator.comparingInt(Player::xp)', '.reversed()', '.thenComparing(Player::name)'],
              correctOrder: ['Comparator.comparingInt(Player::xp)', '.reversed()', '.thenComparing(Player::name)'],
              conceptHint: {
                id: 'Balik urutan XP dengan .reversed() sebelum menyambung tie-breaker .thenComparing().',
                en: 'Apply .reversed() on XP before chaining the alphabetical .thenComparing() tie-breaker.',
              },
              explanation: {
                id: 'Komposisi Comparator deklaratif jauh lebih mudah dibaca dan bebas bug overflow pengurangan.',
                en: 'Declarative Comparator chaining is clean and immune to integer subtraction overflow.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah Comparator.comparingInt(Player::xp).reversed().thenComparing(Player::name).',
                en: 'Chain .reversed() right after comparingInt, then .thenComparing(Player::name).',
              },
            },
            {
              id: 'java_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih struktur data antrean Java yang selalu mengeluarkan elemen berprioritas tertinggi lebih dulu.',
                en: 'Choose the Java heap-backed queue that always polls the highest-priority item first.',
              },
              codeBefore: 'Queue<Task> pq = new ',
              codeAfter: '<>(Comparator.comparingInt(Task::priority));',
              options: ['PriorityQueue', 'ArrayDeque', 'LinkedList', 'HashQueue'],
              correctAnswer: 'PriorityQueue',
              conceptHint: {
                id: 'Implementasi binary heap bawaan di java.util bernama PriorityQueue.',
                en: 'The built-in binary heap implementation in java.util is PriorityQueue.',
              },
              explanation: {
                id: 'PriorityQueue menyediakan insert dan poll O(log n), cocok untuk penjadwalan tugas dan Dijkstra.',
                en: 'PriorityQueue offers O(log n) offer/poll, ideal for schedulers and shortest-path search.',
              },
              mistake_diagnosis: {
                id: 'ArrayDeque adalah antrean FIFO biasa tanpa pengurutan prioritas.',
                en: 'ArrayDeque is a FIFO queue/deque without priority ordering.',
              },
            },
            {
              id: 'java_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris komparator yang rawan integer overflow jika angka negatif sangat besar dibandingkan.',
                en: 'Tap the comparator line prone to integer overflow on large negative numbers.',
              },
              codeLines: [
                'List<Integer> vals = new ArrayList<>(List.of(5, -2_000_000_000, 10));',
                'vals.sort((a, b) -> a - b);',
                'System.out.println(vals.get(0));',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Pengurangan `a - b` bisa melewati batas 32-bit int; selalu gunakan `Integer.compare(a, b)`.',
                en: 'Subtracting `a - b` can overflow 32-bit int; always use `Integer.compare(a, b)`.',
              },
              explanation: {
                id: 'Integer.compare(a, b) atau Comparator.naturalOrder() aman dari overflow di seluruh rentang int.',
                en: 'Integer.compare(a, b) avoids overflow across the entire 32-bit integer range.',
              },
              mistake_diagnosis: {
                id: 'Baris `vals.sort((a, b) -> a - b);` berisiko overflow; ganti dengan `Integer::compare`.',
                en: '`vals.sort((a, b) -> a - b);` risks overflow; prefer `Integer::compare`.',
              },
            },
            {
              id: 'java_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas java.util dengan kompleksitas dan kegunaannya.',
                en: 'Match each java.util structure or algorithm with its strength.',
              },
              pairs: [
                { id: 'p1', left: 'ArrayDeque', right: { id: "Stack dan Queue O(1) yang lebih cepat dari Stack lawas", en: "O(1) Stack and Queue faster than legacy Stack" } },
                { id: 'p2', left: 'Collections.binarySearch', right: { id: "Pencarian O(log n) pada List terurut", en: "O(log n) search on a sorted List" } },
                { id: 'p3', left: 'PriorityQueue', right: { id: "Mengambil elemen minimum/maksimum O(log n)", en: "Polls min or max priority element in O(log n)" } },
              ],
              conceptHint: {
                id: 'ArrayDeque untuk stack/queue, binarySearch untuk list terurut, PriorityQueue untuk heap.',
                en: 'ArrayDeque powers stacks/queues, binarySearch scans sorted lists, PriorityQueue is a heap.',
              },
              explanation: {
                id: 'Dokumentasi Java secara resmi merekomendasikan ArrayDeque menggantikan kelas Stack lama.',
                en: 'Java docs officially recommend ArrayDeque over the legacy synchronized Stack class.',
              },
              mistake_diagnosis: {
                id: 'ArrayDeque tidak mengurutkan berdasarkan prioritas; gunakan PriorityQueue untuk itu.',
                en: 'ArrayDeque does not sort by priority; PriorityQueue handles priority ordering.',
              },
            },
            {
              id: 'java_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih metode Stream untuk mengambil tepat 3 skor teratas setelah diurutkan.',
                en: 'Choose the Stream method that takes only the top 3 items after sorting.',
              },
              codeBefore: 'var top3 = players.stream()\n  .sorted(byXpDesc)\n  .',
              codeAfter: '(3)\n  .toList();',
              options: ['limit', 'take', 'top', 'slice'],
              correctAnswer: 'limit',
              conceptHint: {
                id: 'Operasi short-circuit Stream untuk membatasi jumlah elemen bernama limit(n).',
                en: 'The short-circuiting Stream operation capping output size is limit(n).',
              },
              explanation: {
                id: 'limit(3) memotong aliran Stream tepat setelah 3 elemen pertama terkumpul.',
                en: 'limit(3) truncates the Stream cleanly after emitting 3 items.',
              },
              mistake_diagnosis: {
                id: 'take adalah Kotlin/C#; Java Stream menggunakan limit(3).',
                en: 'take is Kotlin/C#; Java Streams use limit(3).',
              },
            },
          ],
        },
        {
          id: 'java_u7_l4',
          title: { id: 'Ujian Final Java: Master OOP & JVM Modern', en: 'Java Final Boss: Modern OOP & JVM Master' },
          subtitle: {
            id: 'Tantangan puncak menggabungkan Record, Sealed Interface, Stream, Generics, dan Konkurensi.',
            en: 'Ultimate challenge combining Records, Sealed Interfaces, Streams, Generics, and Concurrency.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'java_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi record immutable CourseProgress dengan field courseId dan stars.',
                en: 'Arrange the blocks for an immutable record CourseProgress(String courseId, int stars).',
              },
              blocks: ['public', 'record', 'CourseProgress', '(String courseId, int stars)', '{}'],
              correctOrder: ['public', 'record', 'CourseProgress', '(String courseId, int stars)', '{}'],
              conceptHint: {
                id: 'Urutannya: public record Nama(daftar komponen) {}.',
                en: 'Order: public record Name(components) {}.',
              },
              explanation: {
                id: 'Record otomatis menyediakan equals, hashCode, dan toString sehingga aman dipakai di HashMap/HashSet.',
                en: 'Records auto-generate equals, hashCode, and toString, making them ideal Map/Set keys.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah public record CourseProgress (String courseId, int stars) {}.',
                en: 'The valid declaration is public record CourseProgress (String courseId, int stars) {}.',
              },
            },
            {
              id: 'java_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi penjumlahan total XP seluruh pelajaran selesai menggunakan Stream primitif bebas boxing.',
                en: 'Complete the primitive Stream mapping to sum XP without Integer boxing overhead.',
              },
              codeBefore: 'int totalXp = lessons.stream()\n  .',
              codeAfter: '(Lesson::xp)\n  .sum();',
              options: ['mapToInt', 'map', 'sumInt', 'toInt'],
              correctAnswer: 'mapToInt',
              conceptHint: {
                id: 'Metode .sum() hanya tersedia pada IntStream hasil pemetaan mapToInt().',
                en: '.sum() is available directly on IntStream produced by mapToInt().',
              },
              explanation: {
                id: 'mapToInt(Lesson::xp).sum() cepat karena bekerja langsung pada primitif int tanpa boxing.',
                en: 'mapToInt(Lesson::xp).sum() stays on raw int primitives with zero boxing cost.',
              },
              mistake_diagnosis: {
                id: 'Stream<Integer> hasil map() tidak punya metode .sum(); gunakan mapToInt().',
                en: 'Generic Stream<Integer> from map() lacks .sum(); use mapToInt().',
              },
            },
            {
              id: 'java_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang rentan NullPointerException saat membuka kunci yang belum ada di HashMap.',
                en: 'Tap the line vulnerable to NullPointerException when unboxing a missing HashMap key.',
              },
              codeLines: [
                'Map<String, Integer> map = new HashMap<>();',
                'int xp = map.get("rust");',
                'System.out.println(xp + 10);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'map.get("rust") mengembalikan null, lalu auto-unboxing ke primitif `int` langsung melempar NPE.',
                en: 'map.get("rust") returns null, and auto-unboxing null into primitive `int` throws NPE.',
              },
              explanation: {
                id: 'Gunakan `map.getOrDefault("rust", 0)` agar selalu aman ketika kunci belum terdaftar.',
                en: 'Use `map.getOrDefault("rust", 0)` to safely default missing keys to 0.',
              },
              mistake_diagnosis: {
                id: 'Kesalahan terjadi pada `int xp = map.get("rust");` saat unboxing null.',
                en: 'The crash occurs on `int xp = map.get("rust");` when unboxing null.',
              },
            },
            {
              id: 'java_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur Java modern dengan manfaat utamanya di kode produksi.',
                en: 'Match each modern Java feature with its production benefit.',
              },
              pairs: [
                { id: 'p1', left: 'try (var exec = ...)', right: { id: "Menjamin penutupan resource dan thread pool", en: "Guarantees automatic resource and executor shutdown" } },
                { id: 'p2', left: 'sealed interface', right: { id: "Memastikan switch pattern matching lengkap", en: "Enables exhaustive switch pattern matching" } },
                { id: 'p3', left: 'Optional.ofNullable(x)', right: { id: "Membungkus nilai yang mungkin null dengan aman", en: "Safely wraps a potentially null reference" } },
              ],
              conceptHint: {
                id: 'try-with-resources menutup otomatis, sealed membatasi subtipe, ofNullable membungkus null.',
                en: 'try-with-resources auto-closes, sealed bounds subtypes, ofNullable wraps nullable values.',
              },
              explanation: {
                id: 'Kombinasi fitur Java 17+ ini menghasilkan aplikasi JVM yang ringkas, ekspresif, dan tangguh.',
                en: 'These Java 17+ features create concise, expressive, and rock-solid JVM applications.',
              },
              mistake_diagnosis: {
                id: 'sealed interface mengontrol hierarki subtipe, bukan menutup resource otomatis.',
                en: 'sealed interface restricts subtypes rather than managing resource closure.',
              },
            },
            {
              id: 'java_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih metode Collectors untuk mengelompokkan daftar pelajaran berdasarkan unitId.',
                en: 'Choose the Collectors method that groups lessons into a Map keyed by unitId.',
              },
              codeBefore: 'var byUnit = lessons.stream()\n  .collect(Collectors.',
              codeAfter: '(Lesson::unitId));',
              options: ['groupingBy', 'groupBy', 'partitionBy', 'toGroups'],
              correctAnswer: 'groupingBy',
              conceptHint: {
                id: 'Nama metode resmi di java.util.stream.Collectors memakai akhiran -ing.',
                en: 'The official java.util.stream.Collectors method uses the -ing form.',
              },
              explanation: {
                id: 'Collectors.groupingBy(Lesson::unitId) menghasilkan Map<String, List<Lesson>> secara instan.',
                en: 'Collectors.groupingBy(Lesson::unitId) builds Map<String, List<Lesson>> cleanly.',
              },
              mistake_diagnosis: {
                id: 'Java Collectors menamakannya groupingBy, bukan groupBy.',
                en: 'Java Collectors names it groupingBy, not groupBy.',
              },
            },
            {
              id: 'java_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pembaruan thread-safe memakai AtomicInteger agar menaikkan counter +1.',
                en: 'Arrange the blocks to create an AtomicInteger starting at 0 and increment it.',
              },
              blocks: ['var', 'hits', '=', 'new AtomicInteger(0);', 'hits.incrementAndGet();'],
              correctOrder: ['var', 'hits', '=', 'new AtomicInteger(0);', 'hits.incrementAndGet();'],
              conceptHint: {
                id: 'Inisialisasi `var hits = new AtomicInteger(0);` lalu panggil `hits.incrementAndGet();`.',
                en: 'Initialize `var hits = new AtomicInteger(0);` then call `hits.incrementAndGet();`.',
              },
              explanation: {
                id: 'AtomicInteger menangani banyak thread serentak tanpa kehilangan hitungan.',
                en: 'AtomicInteger handles concurrent threads safely without lost increments.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah var hits = new AtomicInteger(0); hits.incrementAndGet();.',
                en: 'The valid sequence is var hits = new AtomicInteger(0); hits.incrementAndGet();.',
              },
            },
          ],
        },
      ],
    },
  ],
};

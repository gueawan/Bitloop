import { CourseAdvancedPack } from './composeCourse';

export const pythonAdvanced: CourseAdvancedPack = {
  unit7TitleOverride: {
    id: 'OOP Dasar & Mini Algoritma',
    en: 'Core OOP & Mini Algorithms',
  },
  subtitle: {
    id: 'Dari dasar print & variabel hingga struktur data, penanganan error, OOP lanjutan, algoritma, dan Ujian Final.',
    en: 'From print & variables to data structures, error handling, advanced OOP, algorithms, and the Final Boss.',
  },
  advancedUnits: [
    {
      id: 'py_u8',
      title: {
        id: 'Penanganan Error & Pipeline Data',
        en: 'Error Handling & Data Pipelines',
      },
      description: {
        id: 'Tangani pengecualian secara presisi dengan try/except/finally, custom exception, JSON, dan koleksi standar Python.',
        en: 'Handle exceptions cleanly with try/except/finally, custom exceptions, JSON parsing, and standard collections.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Error Handling & Data Pipeline',
          en: 'Error Handling & Data Pipelines Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Blok try / except / else / finally', en: 'try / except / else / finally Blocks' },
            description: {
              id: 'Blok else berjalan hanya saat tidak ada error; finally selalu berjalan untuk membersihkan resource.',
              en: 'The else block runs only when no error occurs; finally always executes for cleanup.',
            },
            syntax: 'try:\n  val = int(raw)\nexcept ValueError:\n  val = 0\nelse:\n  print(val)\nfinally:\n  done = True',
          },
          {
            title: { id: 'Custom Exception dengan raise', en: 'Custom Exceptions with raise' },
            description: {
              id: 'Turunkan kelas dari Exception agar error domain mudah dibedakan saat ditangkap.',
              en: 'Subclass Exception so domain-specific errors can be caught cleanly.',
            },
            syntax: 'class InvalidScoreError(Exception):\n  pass\nraise InvalidScoreError("out of range")',
          },
          {
            title: { id: 'Counter & json.loads', en: 'Counter & json.loads' },
            description: {
              id: 'Gunakan json.loads untuk string JSON dan collections.Counter untuk menghitung frekuensi dengan cepat.',
              en: 'Use json.loads to parse JSON strings and collections.Counter to tally frequencies fast.',
            },
            syntax: 'from collections import Counter\ncounts = Counter(["py", "js", "py"])',
          },
        ],
        exampleTitle: { id: 'Parser Skor Aman', en: 'Safe Score Parser' },
        exampleCode:
          'import json\nfrom collections import Counter\n\ndef parse_tags(payload: str) -> Counter:\n  try:\n    data = json.loads(payload)\n  except json.JSONDecodeError:\n    return Counter()\n  return Counter(data.get("tags", []))',
      },
      lessons: [
        {
          id: 'py_u8_l1',
          title: { id: 'try, except, else & finally', en: 'try, except, else & finally' },
          subtitle: {
            id: 'Menangani error runtime spesifik tanpa menelan bug tak terduga.',
            en: 'Catch specific runtime exceptions without hiding unexpected bugs.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'py_u8_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun blok try/except untuk menangani pembagian dengan nol secara aman.',
                en: 'Arrange the try/except blocks to safely handle division by zero.',
              },
              blocks: ['except ZeroDivisionError:', '  result = 0', 'try:', '  result = total / count'],
              correctOrder: ['try:', '  result = total / count', 'except ZeroDivisionError:', '  result = 0'],
              conceptHint: {
                id: 'Mulai dengan try:, tulis operasi berisiko, lalu tangkap ZeroDivisionError.',
                en: 'Start with try:, run the risky division, then catch ZeroDivisionError.',
              },
              explanation: {
                id: 'Menangkap ZeroDivisionError secara spesifik menjaga error lain tetap terlihat saat debugging.',
                en: 'Catching ZeroDivisionError specifically keeps unrelated bugs visible during debugging.',
              },
              mistake_diagnosis: {
                id: 'Pastikan baris yang berisiko berada tepat di bawah try:, bukan di bawah except:.',
                en: 'Make sure the risky division sits directly under try:, not under except:.',
              },
            },
            {
              id: 'py_u8_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa yang selalu dijalankan baik terjadi error maupun tidak.',
                en: 'Complete the clause that always executes whether an error occurred or not.',
              },
              codeBefore: 'try:\n  connect()\nexcept OSError:\n  retry()\n',
              codeAfter: ':\n  close_handle()',
              options: ['finally', 'else', 'always', 'ensure'],
              correctAnswer: 'finally',
              conceptHint: {
                id: 'Python menggunakan kata kunci khusus untuk pembersihan akhir setelah try/except.',
                en: 'Python uses a dedicated keyword for guaranteed cleanup after try/except.',
              },
              explanation: {
                id: 'Blok finally selalu dieksekusi untuk menutup file atau membersihkan resource.',
                en: 'The finally block always runs to close files or release resources.',
              },
              mistake_diagnosis: {
                id: 'Blok else hanya jalan jika sukses; gunakan finally agar close_handle() selalu jalan.',
                en: 'The else block only runs on success; use finally so close_handle() always runs.',
              },
            },
            {
              id: 'py_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan except kosong yang terlalu luas (bare except).',
                en: 'Find the line that uses an overly broad bare except clause.',
              },
              codeLines: [
                'def parse_int(text):',
                '  try:',
                '    return int(text)',
                '  except:',
                '    return 0',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Bare except menangkap KeyboardInterrupt dan SystemExit juga.',
                en: 'A bare except catches KeyboardInterrupt and SystemExit too.',
              },
              explanation: {
                id: 'Sebaiknya tulis except ValueError: agar hanya kegagalan konversi angka yang ditangani.',
                en: 'Write except ValueError: so only number conversion failures are handled.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris except yang tidak mencantumkan kelas pengecualian spesifik.',
                en: 'Check the except line that omits a specific exception class.',
              },
            },
            {
              id: 'py_u8_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jenis pengecualian Python dengan penyebab utamanya.',
                en: 'Match each Python exception type with its main cause.',
              },
              pairs: [
                { id: 'p1', left: 'KeyError', right: { id: 'Kunci tidak ada di dict', en: 'Missing key in a dict' } },
                { id: 'p2', left: 'ValueError', right: { id: 'Tipe benar tetapi nilai tidak valid', en: 'Right type but invalid value' } },
                { id: 'p3', left: 'IndexError', right: { id: 'Indeks melewati panjang list', en: 'Index out of list bounds' } },
                { id: 'p4', left: 'TypeError', right: { id: 'Operasi pada tipe yang tidak cocok', en: 'Operation on incompatible types' } },
              ],
              conceptHint: {
                id: 'Bedakan antara kunci dict, batas indeks list, nilai tidak valid, dan tipe tidak cocok.',
                en: 'Distinguish dict keys, list bounds, invalid values, and incompatible types.',
              },
              explanation: {
                id: 'Mengenal kelas exception bawaan membantu menulis handler error yang akurat.',
                en: 'Knowing built-in exception classes helps you write precise error handlers.',
              },
              mistake_diagnosis: {
                id: 'KeyError khusus untuk dict, sedangkan IndexError khusus untuk urutan seperti list.',
                en: 'KeyError is for dicts, while IndexError is for indexed sequences like lists.',
              },
            },
            {
              id: 'py_u8_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa yang hanya berjalan saat blok try selesai tanpa error.',
                en: 'Complete the clause that runs only when the try block finishes without errors.',
              },
              codeBefore: 'try:\n  age = int(raw)\nexcept ValueError:\n  print("invalid")\n',
              codeAfter: ':\n  print(age)',
              options: ['else', 'finally', 'then', 'ok'],
              correctAnswer: 'else',
              conceptHint: {
                id: 'Klausa ini memisahkan kode sukses dari baris berisiko di dalam try.',
                en: 'This clause separates success-only code from the risky lines inside try.',
              },
              explanation: {
                id: 'Blok else berjalan tepat setelah try berhasil tanpa pengecualian.',
                en: 'The else block executes right after try succeeds with no exception.',
              },
              mistake_diagnosis: {
                id: 'Python memakai else:, bukan then: atau ok:, untuk jalur bebas error pada try.',
                en: 'Python uses else:, not then: or ok:, for the error-free branch of try.',
              },
            },
          ],
        },
        {
          id: 'py_u8_l2',
          title: { id: 'Custom Exception & raise', en: 'Custom Exceptions & raise' },
          subtitle: {
            id: 'Membuat error domain sendiri dan memvalidasi input fungsi.',
            en: 'Define domain-specific errors and validate function inputs.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'py_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk melempar ValueError saat jumlah negatif.',
                en: 'Fill in the keyword to throw a ValueError when amount is negative.',
              },
              codeBefore: 'if amount < 0:\n  ',
              codeAfter: ' ValueError("Amount must be positive")',
              options: ['raise', 'throw', 'emit', 'panic'],
              correctAnswer: 'raise',
              conceptHint: {
                id: 'Python tidak memakai throw; gunakan kata kunci khas Python.',
                en: 'Python does not use throw; use Python native exception keyword.',
              },
              explanation: {
                id: 'Kata kunci raise memicu pengecualian secara eksplisit saat validasi gagal.',
                en: 'The raise keyword triggers an exception explicitly when validation fails.',
              },
              mistake_diagnosis: {
                id: 'throw dipakai di JS/Java, sedangkan Python selalu memakai raise.',
                en: 'throw is used in JS/Java, whereas Python always uses raise.',
              },
            },
            {
              id: 'py_u8_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun definisi kelas custom exception bernama QuotaError.',
                en: 'Arrange the definition of a custom exception class named QuotaError.',
              },
              blocks: ['  pass', 'class QuotaError', '(Exception):'],
              correctOrder: ['class QuotaError', '(Exception):', '  pass'],
              conceptHint: {
                id: 'Custom exception harus mewarisi kelas Exception.',
                en: 'A custom exception should inherit from Exception.',
              },
              explanation: {
                id: 'Mewarisi Exception memungkinkan QuotaError ditangkap dengan except QuotaError.',
                en: 'Inheriting from Exception lets QuotaError be caught with except QuotaError.',
              },
              mistake_diagnosis: {
                id: 'Urutan sintaks kelas Python adalah class Nama(Induk): diikuti badan kelas.',
                en: 'Python class syntax is class Name(Parent): followed by the indented body.',
              },
            },
            {
              id: 'py_u8_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mewarisi kelas yang salah untuk custom exception.',
                en: 'Find the line that inherits from the wrong base class for a custom exception.',
              },
              codeLines: [
                'class AuthError(object):',
                '  pass',
                '',
                'def login(token):',
                '  if not token:',
                '    raise AuthError("missing")',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Objek yang dilempar oleh raise harus turunan BaseException/Exception.',
                en: 'Anything raised must derive from BaseException/Exception.',
              },
              explanation: {
                id: 'AuthError(object) akan memicu TypeError saat di-raise; ganti menjadi AuthError(Exception).',
                en: 'AuthError(object) triggers TypeError when raised; inherit from Exception instead.',
              },
              mistake_diagnosis: {
                id: 'Periksa kelas induk di baris pertama: Python menolak melempar turunan object biasa.',
                en: 'Check the parent class on line 1: Python refuses to raise plain object subclasses.',
              },
            },
            {
              id: 'py_u8_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks untuk menautkan error penyebab asli saat membungkus exception.',
                en: 'Complete the syntax to chain the original cause when wrapping an exception.',
              },
              codeBefore: 'except KeyError as err:\n  raise ConfigError("missing key") ',
              codeAfter: ' err',
              options: ['from', 'with', 'by', 'cause'],
              correctAnswer: 'from',
              conceptHint: {
                id: 'Python menyediakan raise NewError(...) ___ original_err.',
                en: 'Python provides raise NewError(...) ___ original_err.',
              },
              explanation: {
                id: 'raise ... from err menyimpan jejak error asal di atribut __cause__ untuk debugging.',
                en: 'raise ... from err preserves the root cause on __cause__ for cleaner tracebacks.',
              },
              mistake_diagnosis: {
                id: 'Gunakan kata kunci from untuk menyambungkan traceback error asli.',
                en: 'Use the from keyword to preserve the original exception traceback.',
              },
            },
            {
              id: 'py_u8_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola validasi error dengan tujuan penggunaannya.',
                en: 'Match each error validation pattern with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'raise ValueError(...)', right: { id: 'Tolak argumen tidak valid', en: 'Reject invalid arguments' } },
                { id: 'p2', left: 'except E as err:', right: { id: 'Simpan objek error ke variabel', en: 'Bind exception object to variable' } },
                { id: 'p3', left: 'raise ... from err', right: { id: 'Pertahankan penyebab error asli', en: 'Preserve original exception cause' } },
              ],
              conceptHint: {
                id: 'Perhatikan peran raise, as err, dan from err.',
                en: 'Focus on the role of raise, as err, and from err.',
              },
              explanation: {
                id: 'Kombinasi pola ini membuat lapisan error aplikasi mudah dilacak dan diuji.',
                en: 'Combining these patterns makes application error layers easy to trace and test.',
              },
              mistake_diagnosis: {
                id: 'as err menangkap instance error, sementara from err menautkannya ke error baru.',
                en: 'as err captures the error instance, while from err links it to a new error.',
              },
            },
          ],
        },
        {
          id: 'py_u8_l3',
          title: { id: 'JSON, Counter & defaultdict', en: 'JSON, Counter & defaultdict' },
          subtitle: {
            id: 'Mengolah data terstruktur dan agregasi dengan pustaka standar.',
            en: 'Transform structured payloads and aggregate data with standard libraries.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'py_u8_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi modul json untuk mengubah string JSON menjadi dict Python.',
                en: 'Fill in the json module function to parse a JSON string into a Python dict.',
              },
              codeBefore: 'import json\nuser = json.',
              codeAfter: '(\'{"name": "Awan"}\')',
              options: ['loads', 'load', 'dumps', 'parse'],
              correctAnswer: 'loads',
              conceptHint: {
                id: 'Huruf s di akhir berarti membaca dari string, bukan file object.',
                en: 'The trailing s stands for loading from a string rather than a file object.',
              },
              explanation: {
                id: 'json.loads() mem-parse string JSON, sedangkan json.load() membaca dari file.',
                en: 'json.loads() parses a JSON string, whereas json.load() reads from a file stream.',
              },
              mistake_diagnosis: {
                id: 'dumps mengubah dict ke string, dan load butuh file stream; untuk string pakai loads.',
                en: 'dumps serializes to string and load expects a file; for strings use loads.',
              },
            },
            {
              id: 'py_u8_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk menghitung 2 tag terbanyak memakai Counter.',
                en: 'Arrange the code to get the 2 most common tags using Counter.',
              },
              blocks: ['Counter(tags)', 'top = ', '.most_common(2)', 'from collections import Counter\n'],
              correctOrder: ['from collections import Counter\n', 'top = ', 'Counter(tags)', '.most_common(2)'],
              conceptHint: {
                id: 'Impor Counter dulu, lalu panggil Counter(tags).most_common(2).',
                en: 'Import Counter first, then call Counter(tags).most_common(2).',
              },
              explanation: {
                id: 'Counter.most_common(n) mengembalikan daftar tuple (elemen, frekuensi) terurut menurun.',
                en: 'Counter.most_common(n) returns a list of (item, count) tuples sorted descending.',
              },
              mistake_diagnosis: {
                id: 'Impor harus muncul paling awal sebelum memanggil Counter(tags).',
                en: 'The import statement must come first before calling Counter(tags).',
              },
            },
            {
              id: 'py_u8_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang salah mengisi factory untuk defaultdict(list).',
                en: 'Find the line that passes the wrong factory argument to defaultdict.',
              },
              codeLines: [
                'from collections import defaultdict',
                'groups = defaultdict([])',
                'groups["py"].append("u8")',
                'print(groups["py"])',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'defaultdict meminta callable (seperti list), bukan instance [].',
                en: 'defaultdict expects a callable (like list), not an instance like [].',
              },
              explanation: {
                id: 'defaultdict(list) memanggil list() untuk kunci baru; meneruskan [] memicu TypeError.',
                en: 'defaultdict(list) invokes list() for missing keys; passing [] raises TypeError.',
              },
              mistake_diagnosis: {
                id: 'Periksa argumen di dalam defaultdict(...): harus berupa fungsi/kelas pembuat, bukan literal [].',
                en: 'Inspect the argument to defaultdict(...): it must be a callable factory, not [].',
              },
            },
            {
              id: 'py_u8_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas data Python dengan fungsinya.',
                en: 'Match each Python data utility with its function.',
              },
              pairs: [
                { id: 'p1', left: 'json.dumps(obj)', right: { id: 'Ubah dict/list menjadi string JSON', en: 'Serialize dict/list to JSON string' } },
                { id: 'p2', left: 'json.loads(text)', right: { id: 'Parse string JSON ke objek Python', en: 'Parse JSON string to Python object' } },
                { id: 'p3', left: 'Counter(items)', right: { id: 'Hitung frekuensi tiap elemen', en: 'Count frequency of each element' } },
                { id: 'p4', left: 'defaultdict(list)', right: { id: 'Buat list otomatis untuk kunci baru', en: 'Auto-create a list for new keys' } },
              ],
              conceptHint: {
                id: 'Ingat: dumps = serialize, loads = parse, Counter = hitung, defaultdict = nilai bawaan.',
                en: 'Remember: dumps = serialize, loads = parse, Counter = count, defaultdict = default factory.',
              },
              explanation: {
                id: 'Keempat alat ini sangat sering dipakai dalam pipeline pemrosesan data Python.',
                en: 'These four tools form the backbone of everyday Python data pipelines.',
              },
              mistake_diagnosis: {
                id: 'Jangan tertukar antara dumps (ke string) dan loads (dari string).',
                en: 'Do not mix up dumps (to string) and loads (from string).',
              },
            },
            {
              id: 'py_u8_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode aman pada dict agar mengembalikan 0 jika kunci tidak ditemukan.',
                en: 'Fill in the safe dict method to return 0 when a key is missing.',
              },
              codeBefore: 'score = stats.',
              codeAfter: '("bonus", 0)',
              options: ['get', 'fetch', 'find', 'default'],
              correctAnswer: 'get',
              conceptHint: {
                id: 'Metode ini menerima nama kunci dan nilai cadangan tanpa melempar KeyError.',
                en: 'This method takes a key and fallback value without raising KeyError.',
              },
              explanation: {
                id: 'dict.get(key, default) jauh lebih aman daripada stats[key] saat kunci opsional.',
                en: 'dict.get(key, default) is much safer than stats[key] for optional keys.',
              },
              mistake_diagnosis: {
                id: 'Python dict memakai .get(key, default), bukan .fetch atau .find.',
                en: 'Python dicts use .get(key, default), not .fetch or .find.',
              },
            },
          ],
        },
        {
          id: 'py_u8_l4',
          title: { id: 'Ujian Unit 8: Pipeline Tangguh', en: 'Unit 8 Checkpoint: Resilient Pipelines' },
          subtitle: {
            id: 'Uji ketangkasan menangani exception, validasi, dan transformasi data JSON.',
            en: 'Test your mastery of exception handling, validation, and JSON data pipelines.',
          },
          xpReward: 65,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u8_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi parse_json yang aman terhadap JSONDecodeError.',
                en: 'Arrange a parse_json function that safely catches JSONDecodeError.',
              },
              blocks: ['  except json.JSONDecodeError:', '    return {}', '  try:', '    return json.loads(raw)'],
              correctOrder: ['  try:', '    return json.loads(raw)', '  except json.JSONDecodeError:', '    return {}'],
              conceptHint: {
                id: 'Letakkan json.loads(raw) di dalam try, dan kembalikan dict kosong saat gagal.',
                en: 'Place json.loads(raw) inside try, and return an empty dict on failure.',
              },
              explanation: {
                id: 'Menangkap JSONDecodeError mencegah crash saat menerima input korup.',
                en: 'Catching JSONDecodeError prevents crashes when receiving malformed payloads.',
              },
              mistake_diagnosis: {
                id: 'Baris return json.loads(raw) harus berada tepat di bawah try:.',
                en: 'return json.loads(raw) must sit directly under try:.',
              },
            },
            {
              id: 'py_u8_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug urutan except yang membuat ValueError tidak pernah tertangkap.',
                en: 'Find the except ordering bug that prevents ValueError from ever being reached.',
              },
              codeLines: [
                'try:',
                '  n = int(raw)',
                'except Exception:',
                '  print("generic")',
                'except ValueError:',
                '  print("bad number")',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Exception adalah induk dari ValueError, jadi handler lebih umum tidak boleh di atas.',
                en: 'Exception is the parent of ValueError, so the broader handler cannot come first.',
              },
              explanation: {
                id: 'Selalu tempatkan exception spesifik (ValueError) sebelum kelas induk (Exception).',
                en: 'Always place specific exceptions (ValueError) before broader parent classes (Exception).',
              },
              mistake_diagnosis: {
                id: 'Baris except Exception: menangkap semua turunan termasuk ValueError lebih dulu.',
                en: 'except Exception: intercepts every subclass including ValueError before line 5 runs.',
              },
            },
            {
              id: 'py_u8_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi argumen indent pada json.dumps agar hasil rapi dibaca manusia.',
                en: 'Fill in the keyword argument on json.dumps to pretty-print with 2 spaces.',
              },
              codeBefore: 'text = json.dumps(data, ',
              codeAfter: '=2)',
              options: ['indent', 'spaces', 'tab', 'format'],
              correctAnswer: 'indent',
              conceptHint: {
                id: 'Parameter standar json.dumps untuk spasi lekukan adalah indent.',
                en: 'The standard json.dumps parameter for spacing levels is indent.',
              },
              explanation: {
                id: 'json.dumps(data, indent=2) menghasilkan string JSON bertingkat yang bersih.',
                en: 'json.dumps(data, indent=2) outputs clean, human-readable formatted JSON.',
              },
              mistake_diagnosis: {
                id: 'json.dumps memakai parameter indent=2, bukan spaces atau tab.',
                en: 'json.dumps uses indent=2, not spaces or tab.',
              },
            },
            {
              id: 'py_u8_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan klausa penanganan error dengan waktu eksekusinya.',
                en: 'Match each error-handling clause with when it runs.',
              },
              pairs: [
                { id: 'p1', left: 'try', right: { id: 'Jalankan kode berisiko error', en: 'Run potentially failing code' } },
                { id: 'p2', left: 'except', right: { id: 'Jalan saat error cocok terjadi', en: 'Runs when a matching error occurs' } },
                { id: 'p3', left: 'else', right: { id: 'Jalan hanya jika try bebas error', en: 'Runs only if try had no error' } },
                { id: 'p4', left: 'finally', right: { id: 'Selalu jalan di akhir blok', en: 'Always runs at the end' } },
              ],
              conceptHint: {
                id: 'Ingat urutan lengkap: try -> except -> else -> finally.',
                en: 'Recall the full sequence: try -> except -> else -> finally.',
              },
              explanation: {
                id: 'Memahami alur eksekusi keempat klausa menghasilkan kode yang bersih dan bebas kebocoran.',
                en: 'Mastering all four clauses produces clean, leak-free Python code.',
              },
              mistake_diagnosis: {
                id: 'Bedakan else (hanya saat sukses) dengan finally (selalu dijalankan).',
                en: 'Distinguish else (only on success) from finally (always executed).',
              },
            },
            {
              id: 'py_u8_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara menangkap beberapa tipe error sekaligus dalam satu klausa except.',
                en: 'Complete the syntax to catch multiple exception types in a single except clause.',
              },
              codeBefore: 'except ',
              codeAfter: ':\n  return fallback',
              options: ['(ValueError, KeyError)', '[ValueError, KeyError]', 'ValueError | KeyError', 'ValueError, KeyError'],
              correctAnswer: '(ValueError, KeyError)',
              conceptHint: {
                id: 'Python mengharuskan daftar beberapa kelas exception dibungkus dalam tuple.',
                en: 'Python requires multiple exception classes in except to be grouped in a tuple.',
              },
              explanation: {
                id: 'except (ValueError, KeyError): adalah sintaks tuple resmi untuk menangkap beberapa exception.',
                en: 'except (ValueError, KeyError): is the standard tuple syntax for catching multiple exceptions.',
              },
              mistake_diagnosis: {
                id: 'Tanpa tanda kurung tuple, sintaks except dengan koma tidak valid di Python 3.',
                en: 'Without tuple parentheses, comma-separated exceptions are a syntax error in Python 3.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u9',
      title: {
        id: 'OOP Lanjutan, Pewarisan & Dataclass',
        en: 'Advanced OOP, Inheritance & Dataclasses',
      },
      description: {
        id: 'Rancang hierarki kelas bersih dengan super(), @property, metode dunder, dan @dataclass modern.',
        en: 'Design clean class hierarchies using super(), @property, dunder methods, and modern @dataclass.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan OOP Lanjutan & Dataclass',
          en: 'Advanced OOP & Dataclasses Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Pewarisan & super()', en: 'Inheritance & super()' },
            description: {
              id: 'Gunakan super().__init__(...) untuk memanggil konstruktor kelas induk dengan aman.',
              en: 'Call super().__init__(...) to initialize parent attributes cleanly.',
            },
            syntax: 'class Admin(User):\n  def __init__(self, name, level):\n    super().__init__(name)\n    self.level = level',
          },
          {
            title: { id: '@property untuk Enkapsulasi', en: '@property for Encapsulation' },
            description: {
              id: 'Dekorator @property membuat metode getter dapat diakses seperti atribut biasa.',
              en: 'The @property decorator exposes a computed or guarded getter as a clean attribute.',
            },
            syntax: '@property\ndef progress(self):\n  return self._done / self._total',
          },
          {
            title: { id: '@dataclass Modern', en: 'Modern @dataclass' },
            description: {
              id: '@dataclass otomatis membuat __init__, __repr__, dan __eq__ tanpa boilerplate.',
              en: '@dataclass automatically generates __init__, __repr__, and __eq__ without boilerplate.',
            },
            syntax: 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Point:\n  x: int\n  y: int',
          },
        ],
        exampleTitle: { id: 'Model Pelajaran dengan Dataclass', en: 'Lesson Model with Dataclass' },
        exampleCode:
          'from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass LessonCard:\n  slug: str\n  xp: int = 25\n\n  @property\n  def is_boss(self) -> bool:\n    return self.xp >= 100',
      },
      lessons: [
        {
          id: 'py_u9_l1',
          title: { id: 'Pewarisan & super()', en: 'Inheritance & super()' },
          subtitle: {
            id: 'Mewarisi perilaku kelas induk dan melakukan override metode dengan rapi.',
            en: 'Inherit parent behavior and override methods cleanly.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'py_u9_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pemanggilan konstruktor kelas induk dari kelas anak.',
                en: 'Fill in the call to invoke the parent class initializer from a subclass.',
              },
              codeBefore: 'class ProUser(User):\n  def __init__(self, name, tier):\n    ',
              codeAfter: '.__init__(name)\n    self.tier = tier',
              options: ['super()', 'parent()', 'base()', 'User'],
              correctAnswer: 'super()',
              conceptHint: {
                id: 'Python memakai fungsi bawaan super() untuk merujuk kelas induk.',
                en: 'Python uses the built-in super() function to delegate to the parent class.',
              },
              explanation: {
                id: 'super().__init__(name) menjaga pewarisan tetap fleksibel dan mendukung MRO.',
                en: 'super().__init__(name) delegates cleanly and respects Python Method Resolution Order.',
              },
              mistake_diagnosis: {
                id: 'Python tidak punya parent() atau base(); gunakan super() dengan tanda kurung.',
                en: 'Python has no parent() or base(); use super() with parentheses.',
              },
            },
            {
              id: 'py_u9_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kelas Dog yang mewarisi Animal dan meng-override metode speak.',
                en: 'Arrange class Dog inheriting from Animal and overriding speak.',
              },
              blocks: ['  def speak(self):', 'class Dog(Animal):', '    return "woof"'],
              correctOrder: ['class Dog(Animal):', '  def speak(self):', '    return "woof"'],
              conceptHint: {
                id: 'Mulai dengan deklarasi kelas anak, lalu definisi metode, lalu return.',
                en: 'Start with the subclass header, then the method signature, then return.',
              },
              explanation: {
                id: 'Override memungkinkan kelas turunan memberi implementasi spesifik untuk metode yang sama.',
                en: 'Overriding lets subclasses provide specialized behavior for the same method name.',
              },
              mistake_diagnosis: {
                id: 'Pastikan class Dog(Animal): berada di baris teratas sebelum metode speak.',
                en: 'Make sure class Dog(Animal): comes first before the speak method.',
              },
            },
            {
              id: 'py_u9_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa memanggil super().__init__ sehingga atribut name hilang.',
                en: 'Find the line where the subclass constructor forgets to call super().__init__.',
              },
              codeLines: [
                'class User:',
                '  def __init__(self, name):',
                '    self.name = name',
                'class Mentor(User):',
                '  def __init__(self, name, topic):',
                '    self.topic = topic',
              ],
              bugLineIndex: 5,
              conceptHint: {
                id: 'Ketika kelas anak mendefinisikan __init__ sendiri, __init__ induk tidak otomatis dipanggil.',
                en: 'When a subclass defines its own __init__, the parent __init__ is not called automatically.',
              },
              explanation: {
                id: 'Tambahkan super().__init__(name) di dalam Mentor.__init__ agar self.name terinisialisasi.',
                en: 'Add super().__init__(name) inside Mentor.__init__ so self.name gets initialized.',
              },
              mistake_diagnosis: {
                id: 'Lihat isi Mentor.__init__: hanya self.topic yang diset, sedangkan name diabaikan.',
                en: 'Look inside Mentor.__init__: only self.topic is set while name is never passed to super().',
              },
            },
            {
              id: 'py_u9_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi bawaan untuk memeriksa apakah objek adalah turunan kelas User.',
                en: 'Fill in the built-in function to check whether an object is an instance of User.',
              },
              codeBefore: 'if ',
              codeAfter: '(member, User):\n  allow_access()',
              options: ['isinstance', 'typeof', 'isclass', 'inherits'],
              correctAnswer: 'isinstance',
              conceptHint: {
                id: 'Fungsi ini menerima (objek, Kelas) dan juga bernilai True untuk subclass.',
                en: 'This built-in accepts (object, Class) and returns True for subclasses too.',
              },
              explanation: {
                id: 'isinstance(member, User) mendukung polimorfisme karena mengenali kelas turunan.',
                en: 'isinstance(member, User) supports polymorphism by recognizing subclasses as well.',
              },
              mistake_diagnosis: {
                id: 'Python memakai isinstance(obj, Cls), bukan typeof.',
                en: 'Python uses isinstance(obj, Cls), not typeof.',
              },
            },
            {
              id: 'py_u9_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep OOP Python dengan maknanya.',
                en: 'Match each Python OOP concept with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'super()', right: { id: 'Akses metode kelas induk', en: 'Access parent class methods' } },
                { id: 'p2', left: 'Override', right: { id: 'Tulis ulang metode induk di kelas anak', en: 'Redefine a parent method in a subclass' } },
                { id: 'p3', left: 'isinstance(x, T)', right: { id: 'Cek apakah x merupakan turunan T', en: 'Check whether x is an instance of T' } },
              ],
              conceptHint: {
                id: 'Hubungkan super(), override, dan isinstance dengan peran masing-masing.',
                en: 'Connect super(), override, and isinstance to their respective roles.',
              },
              explanation: {
                id: 'Ketiga konsep ini adalah pondasi polimorfisme di Python.',
                en: 'These three concepts form the core of polymorphism in Python.',
              },
              mistake_diagnosis: {
                id: 'super() memanggil milik induk, sedangkan override mengganti perilaku di kelas anak.',
                en: 'super() calls the parent implementation, whereas override replaces it in the child.',
              },
            },
          ],
        },
        {
          id: 'py_u9_l2',
          title: { id: '@property & Metode Dunder', en: '@property & Dunder Methods' },
          subtitle: {
            id: 'Mengontrol akses atribut dengan @property dan perilaku objek via __repr__ serta __eq__.',
            en: 'Guard attribute access with @property and customize object behavior via __repr__ and __eq__.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'py_u9_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi dekorator agar metode full_name dapat diakses tanpa tanda kurung.',
                en: 'Add the decorator so full_name can be accessed like a read-only attribute.',
              },
              codeBefore: 'class Account:\n  ',
              codeAfter: '\n  def full_name(self):\n    return f"{self.first} {self.last}"',
              options: ['@property', '@getter', '@attribute', '@readonly'],
              correctAnswer: '@property',
              conceptHint: {
                id: 'Dekorator bawaan Python untuk atribut terhitung bernama @property.',
                en: 'Python built-in decorator for computed attributes is @property.',
              },
              explanation: {
                id: '@property memungkinkan pemanggilan acc.full_name tanpa tanda kurung fungsi.',
                en: '@property lets callers read acc.full_name without function parentheses.',
              },
              mistake_diagnosis: {
                id: 'Python memakai @property, bukan @getter atau @readonly.',
                en: 'Python uses @property, not @getter or @readonly.',
              },
            },
            {
              id: 'py_u9_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun metode dunder __repr__ agar objek mudah dibaca saat debugging.',
                en: 'Arrange the __repr__ dunder method for clean debug output.',
              },
              blocks: ['  return f"Tag({self.name!r})"', 'def __repr__(self):'],
              correctOrder: ['def __repr__(self):', '  return f"Tag({self.name!r})"'],
              conceptHint: {
                id: 'Deklarasi metode __repr__(self): selalu mendahului baris return.',
                en: 'The def __repr__(self): header always precedes the return statement.',
              },
              explanation: {
                id: '__repr__ menghasilkan representasi teks jelas di konsol dan log debugging.',
                en: '__repr__ provides a clear developer-facing string representation for debugging.',
              },
              mistake_diagnosis: {
                id: 'Urutkan header def __repr__(self): sebelum isi return.',
                en: 'Place the def __repr__(self): header before the return body.',
              },
            },
            {
              id: 'py_u9_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug rekursi tak terbatas pada setter @property berikut.',
                en: 'Find the infinite recursion bug in this @property setter.',
              },
              codeLines: [
                'class Score:',
                '  @property',
                '  def value(self):',
                '    return self._value',
                '  @value.setter',
                '  def value(self, v):',
                '    self.value = max(0, v)',
              ],
              bugLineIndex: 6,
              conceptHint: {
                id: 'Menetapkan self.value di dalam setter memanggil setter itu sendiri terus-menerus.',
                en: 'Assigning self.value inside its own setter triggers the setter recursively.',
              },
              explanation: {
                id: 'Simpan nilai ke atribut privat self._value agar tidak terjadi RecursionError.',
                en: 'Assign to the backing attribute self._value to prevent RecursionError.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris terakhir: harus self._value = max(0, v), bukan self.value.',
                en: 'Check the last line: it must assign self._value = max(0, v), not self.value.',
              },
            },
            {
              id: 'py_u9_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode dunder Python dengan operator atau fungsinya.',
                en: 'Match each Python dunder method with the operation it powers.',
              },
              pairs: [
                { id: 'p1', left: '__len__', right: { id: 'Dipanggil oleh len(obj)', en: 'Called by len(obj)' } },
                { id: 'p2', left: '__eq__', right: { id: 'Dipanggil oleh operator ==', en: 'Called by the == operator' } },
                { id: 'p3', left: '__repr__', right: { id: 'Representasi debug objek', en: 'Developer debug representation' } },
                { id: 'p4', left: '__iter__', right: { id: 'Mendukung perulangan for', en: 'Enables for-loop iteration' } },
              ],
              conceptHint: {
                id: 'Nama dunder mencerminkan fungsi bawaan Python seperti len, eq, repr, dan iter.',
                en: 'Each dunder name mirrors its built-in counterpart: len, eq, repr, and iter.',
              },
              explanation: {
                id: 'Metode dunder (data model) membuat kelas buatanmu terasa sealami tipe bawaan Python.',
                en: 'Dunder methods make your custom classes behave naturally like Python built-ins.',
              },
              mistake_diagnosis: {
                id: '__eq__ menangani ==, sedangkan __len__ menangani len(obj).',
                en: '__eq__ handles ==, while __len__ handles len(obj).',
              },
            },
            {
              id: 'py_u9_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi dekorator untuk membuat setter dari properti bernama xp.',
                en: 'Complete the decorator to define a setter for a property named xp.',
              },
              codeBefore: '  @',
              codeAfter: '\n  def xp(self, amount):\n    self._xp = max(0, amount)',
              options: ['xp.setter', 'property.setter', 'setter(xp)', 'set.xp'],
              correctAnswer: 'xp.setter',
              conceptHint: {
                id: 'Pola setter di Python adalah @<nama_properti>.setter.',
                en: 'The Python setter pattern is @<property_name>.setter.',
              },
              explanation: {
                id: '@xp.setter menghubungkan fungsi validasi saat pengguna menulis obj.xp = nilai.',
                en: '@xp.setter attaches validation logic whenever callers assign obj.xp = value.',
              },
              mistake_diagnosis: {
                id: 'Gunakan nama propertinya diikuti .setter, yaitu @xp.setter.',
                en: 'Use the property name followed by .setter, i.e., @xp.setter.',
              },
            },
          ],
        },
        {
          id: 'py_u9_l3',
          title: { id: '@dataclass & Immutability', en: '@dataclass & Immutability' },
          subtitle: {
            id: 'Membuat model data ringkas, aman dari mutasi, dan bebas boilerplate.',
            en: 'Build concise, immutable, boilerplate-free data models.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'py_u9_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun definisi dataclass tidak bisa diubah (immutable) untuk koordinat Point.',
                en: 'Arrange an immutable dataclass definition for a Point.',
              },
              blocks: ['class Point:', '@dataclass(frozen=True)', '  x: int\n  y: int'],
              correctOrder: ['@dataclass(frozen=True)', 'class Point:', '  x: int\n  y: int'],
              conceptHint: {
                id: 'Dekorator @dataclass(frozen=True) diletakkan tepat di atas baris class.',
                en: 'Place @dataclass(frozen=True) directly above the class line.',
              },
              explanation: {
                id: 'frozen=True membuat atribut tidak bisa diubah setelah pembuatan dan otomatis hashable.',
                en: 'frozen=True prevents mutation after creation and makes instances hashable.',
              },
              mistake_diagnosis: {
                id: 'Dekorator Python selalu berada di atas header class.',
                en: 'Python decorators must sit directly above the class header.',
              },
            },
            {
              id: 'py_u9_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara aman membuat nilai default list kosong di @dataclass.',
                en: 'Fill in the safe helper for a mutable empty list default inside a @dataclass.',
              },
              codeBefore: 'from dataclasses import dataclass, field\n@dataclass\nclass Deck:\n  cards: list[str] = field(',
              codeAfter: '=list)',
              options: ['default_factory', 'default', 'factory', 'init'],
              correctAnswer: 'default_factory',
              conceptHint: {
                id: 'Atribut mutable seperti list butuh pabrik pembuat baru untuk setiap instance.',
                en: 'Mutable defaults like lists need a factory callable per instance.',
              },
              explanation: {
                id: 'field(default_factory=list) mencegah semua objek Deck berbagi satu list yang sama.',
                en: 'field(default_factory=list) prevents all Deck instances from sharing one list.',
              },
              mistake_diagnosis: {
                id: 'Dataclass menolak default=[] langsung; pakai default_factory=list.',
                en: 'Dataclasses reject default=[] directly; use default_factory=list.',
              },
            },
            {
              id: 'py_u9_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang akan memicu ValueError pada definisi @dataclass.',
                en: 'Find the line that raises ValueError in this @dataclass definition.',
              },
              codeLines: [
                'from dataclasses import dataclass',
                '@dataclass',
                'class Cart:',
                '  owner: str',
                '  items: list[str] = []',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Nilai default mutable [] dilarang langsung pada field dataclass.',
                en: 'A mutable literal [] default is forbidden directly on a dataclass field.',
              },
              explanation: {
                id: 'Ganti items: list[str] = [] menjadi field(default_factory=list).',
                en: 'Replace items: list[str] = [] with field(default_factory=list).',
              },
              mistake_diagnosis: {
                id: 'Periksa baris items: list[str] = [] yang memakai list literal sebagai default.',
                en: 'Inspect items: list[str] = [] which uses a mutable list literal as default.',
              },
            },
            {
              id: 'py_u9_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur @dataclass dengan manfaatnya.',
                en: 'Match each @dataclass option with its benefit.',
              },
              pairs: [
                { id: 'p1', left: 'frozen=True', right: { id: 'Mencegah perubahan atribut', en: 'Makes fields read-only' } },
                { id: 'p2', left: 'default_factory=list', right: { id: 'List baru untuk tiap objek', en: 'Fresh list per instance' } },
                { id: 'p3', left: '__post_init__', right: { id: 'Validasi setelah __init__', en: 'Validation right after __init__' } },
              ],
              conceptHint: {
                id: 'Ingat frozen untuk immutable, default_factory untuk koleksi, __post_init__ untuk validasi.',
                en: 'Remember frozen for immutability, default_factory for collections, __post_init__ for validation.',
              },
              explanation: {
                id: 'Kombinasi opsi ini membuat @dataclass ideal untuk model domain modern di Python.',
                en: 'These options make @dataclass ideal for clean modern domain models.',
              },
              mistake_diagnosis: {
                id: '__post_init__ berjalan otomatis tepat sesudah __init__ yang dibuat dataclass.',
                en: '__post_init__ runs automatically right after the generated __init__.',
              },
            },
            {
              id: 'py_u9_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nama hook metode dataclass untuk memvalidasi field segera setelah konstruksi.',
                en: 'Fill in the dataclass hook method used to validate fields right after construction.',
              },
              codeBefore: '@dataclass\nclass Item:\n  price: int\n  def ',
              codeAfter: '(self):\n    if self.price < 0:\n      raise ValueError("neg")',
              options: ['__post_init__', '__validate__', '__after_init__', '__check__'],
              correctAnswer: '__post_init__',
              conceptHint: {
                id: 'Metode khusus dataclass ini dimulai dengan __post_...',
                en: 'This special dataclass method starts with __post_...',
              },
              explanation: {
                id: '__post_init__ otomatis dipanggil oleh __init__ bawaan dataclass untuk validasi tambahan.',
                en: '__post_init__ is called automatically by the generated __init__ for extra checks.',
              },
              mistake_diagnosis: {
                id: 'Nama resmi hook validasi di dataclasses adalah __post_init__.',
                en: 'The official dataclass validation hook is named __post_init__.',
              },
            },
          ],
        },
        {
          id: 'py_u9_l4',
          title: { id: 'Ujian Unit 9: Arsitektur OOP', en: 'Unit 9 Checkpoint: OOP Architecture' },
          subtitle: {
            id: 'Gabungkan pewarisan, @property, dunder methods, dan @dataclass dalam satu tantangan.',
            en: 'Combine inheritance, @property, dunder methods, and @dataclass in one challenge.',
          },
          xpReward: 70,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'py_u9_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kelas frozen dataclass CourseBadge dengan properti label.',
                en: 'Arrange a frozen dataclass CourseBadge with a computed label property.',
              },
              blocks: ['@dataclass(frozen=True)', 'class CourseBadge:', '  name: str', '  @property\n  def label(self):\n    return self.name.upper()'],
              correctOrder: ['@dataclass(frozen=True)', 'class CourseBadge:', '  name: str', '  @property\n  def label(self):\n    return self.name.upper()'],
              conceptHint: {
                id: 'Dekorator dataclass, header class, field name, lalu @property label.',
                en: 'Dataclass decorator, class header, field name, then @property label.',
              },
              explanation: {
                id: 'Dataclass tetap bisa memiliki @property dan metode biasa seperti kelas Python lain.',
                en: 'Dataclasses support @property and regular methods just like standard Python classes.',
              },
              mistake_diagnosis: {
                id: 'Pastikan deklarasi field name: str berada sebelum metode @property di dalam kelas.',
                en: 'Keep the field name: str inside the class before the @property method.',
              },
            },
            {
              id: 'py_u9_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mencoba memodifikasi field pada frozen dataclass.',
                en: 'Find the line that attempts to mutate a field on a frozen dataclass.',
              },
              codeLines: [
                '@dataclass(frozen=True)',
                'class Config:',
                '  retries: int = 3',
                'cfg = Config()',
                'cfg.retries = 5',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Objek dengan frozen=True melempar FrozenInstanceError jika atribut diubah.',
                en: 'A frozen=True object raises FrozenInstanceError if you reassign an attribute.',
              },
              explanation: {
                id: 'Gunakan dataclasses.replace(cfg, retries=5) untuk membuat salinan baru yang diperbarui.',
                en: 'Use dataclasses.replace(cfg, retries=5) to produce an updated immutable copy.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris terakhir: cfg.retries = 5 tidak diizinkan karena frozen=True.',
                en: 'Check the last line: cfg.retries = 5 is forbidden because frozen=True.',
              },
            },
            {
              id: 'py_u9_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi dari modul dataclasses untuk menyalin objek frozen dengan satu field diubah.',
                en: 'Fill in the dataclasses helper to copy a frozen object with one updated field.',
              },
              codeBefore: 'from dataclasses import replace\nnext_cfg = ',
              codeAfter: '(cfg, retries=5)',
              options: ['replace', 'update', 'clone', 'patch'],
              correctAnswer: 'replace',
              conceptHint: {
                id: 'Perhatikan nama fungsi yang sudah diimpor pada baris pertama.',
                en: 'Look closely at the function imported on the first line.',
              },
              explanation: {
                id: 'dataclasses.replace() membuat instance baru dengan field yang dipilih tanpa mengubah aslinya.',
                en: 'dataclasses.replace() creates a new instance with changed fields while keeping the original intact.',
              },
              mistake_diagnosis: {
                id: 'Fungsi standar di modul dataclasses bernama replace, bukan clone atau patch.',
                en: 'The standard helper in dataclasses is named replace, not clone or patch.',
              },
            },
            {
              id: 'py_u9_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola desain OOP dengan kasus pakainya.',
                en: 'Match each OOP design tool with its ideal use case.',
              },
              pairs: [
                { id: 'p1', left: 'Composition', right: { id: 'Kelas memiliki objek lain (has-a)', en: 'Class contains another object (has-a)' } },
                { id: 'p2', left: 'Inheritance', right: { id: 'Kelas adalah versi khusus induk (is-a)', en: 'Class is a specialized parent (is-a)' } },
                { id: 'p3', left: '@dataclass', right: { id: 'Model data dengan __init__ & __eq__ otomatis', en: 'Data model with auto __init__ & __eq__' } },
              ],
              conceptHint: {
                id: 'Ingat perbedaan klasik: Composition = has-a, Inheritance = is-a.',
                en: 'Recall the classic distinction: Composition = has-a, Inheritance = is-a.',
              },
              explanation: {
                id: 'Memilih komposisi dibanding pewarisan berlebihan membuat kode lebih mudah dipelihara.',
                en: 'Favoring composition over deep inheritance keeps architectures flexible.',
              },
              mistake_diagnosis: {
                id: 'Jangan tertukar: has-a adalah komposisi, is-a adalah pewarisan.',
                en: 'Do not swap them: has-a is composition, is-a is inheritance.',
              },
            },
            {
              id: 'py_u9_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk mendeklarasikan metode yang tidak butuh self maupun cls.',
                en: 'Fill in the decorator for a utility method that needs neither self nor cls.',
              },
              codeBefore: 'class MathUtil:\n  ',
              codeAfter: '\n  def clamp(x, lo, hi):\n    return max(lo, min(hi, x))',
              options: ['@staticmethod', '@classmethod', '@property', '@plainmethod'],
              correctAnswer: '@staticmethod',
              conceptHint: {
                id: 'Metode utilitas murni di dalam kelas memakai @staticmethod.',
                en: 'A pure helper grouped inside a class uses @staticmethod.',
              },
              explanation: {
                id: '@staticmethod mengelompokkan fungsi bantu ke namespace kelas tanpa menerima self.',
                en: '@staticmethod groups helper logic under a class namespace without binding self.',
              },
              mistake_diagnosis: {
                id: '@classmethod tetap menerima cls sebagai argumen pertama; untuk tanpa argumen implisit pakai @staticmethod.',
                en: '@classmethod receives cls as its first parameter; for no implicit parameter use @staticmethod.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'py_u10',
      title: {
        id: 'Algoritma, Optimasi & Ujian Final',
        en: 'Algorithms, Optimization & Final Boss',
      },
      description: {
        id: 'Kuasai generator lazy, memoization, pencarian biner, debugging presisi, dan taklukkan Ujian Final Python.',
        en: 'Master lazy generators, memoization, binary search, precision debugging, and conquer the Python Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Algoritma & Optimasi Python',
          en: 'Python Algorithms & Optimization Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Generator Lazy dengan yield', en: 'Lazy Generators with yield' },
            description: {
              id: 'yield menghasilkan item satu per satu sehingga hemat memori untuk data besar.',
              en: 'yield produces items one at a time, keeping memory usage tiny on large streams.',
            },
            syntax: 'def evens(limit):\n  for n in range(0, limit, 2):\n    yield n',
          },
          {
            title: { id: 'Memoization dengan @lru_cache', en: 'Memoization with @lru_cache' },
            description: {
              id: 'Simpan hasil pemanggilan fungsi murni agar rekursi berulang berjalan dalam waktu linear.',
              en: 'Cache pure function results so repeated recursive calls run in linear time.',
            },
            syntax: 'from functools import lru_cache\n@lru_cache(maxsize=None)\ndef fib(n):\n  return n if n < 2 else fib(n-1) + fib(n-2)',
          },
          {
            title: { id: 'Pencarian Biner O(log n)', en: 'Binary Search O(log n)' },
            description: {
              id: 'Bagi ruang pencarian terurut menjadi dua di setiap langkah menggunakan lo, hi, dan mid.',
              en: 'Halve a sorted search space each step using lo, hi, and mid.',
            },
            syntax: 'mid = (lo + hi) // 2',
          },
        ],
        exampleTitle: { id: 'Pencarian Biner Bersih', en: 'Clean Binary Search' },
        exampleCode:
          'def binary_search(nums: list[int], target: int) -> int:\n  lo, hi = 0, len(nums) - 1\n  while lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == target:\n      return mid\n    if nums[mid] < target:\n      lo = mid + 1\n    else:\n      hi = mid - 1\n  return -1',
      },
      lessons: [
        {
          id: 'py_u10_l1',
          title: { id: 'Generator & Lazy Iteration', en: 'Generators & Lazy Iteration' },
          subtitle: {
            id: 'Mengalirkan data secara hemat memori menggunakan yield dan generator expression.',
            en: 'Stream data with minimal memory using yield and generator expressions.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'py_u10_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk menghasilkan nilai secara lazy dari fungsi generator.',
                en: 'Fill in the keyword to produce values lazily from a generator function.',
              },
              codeBefore: 'def countdown(n):\n  while n > 0:\n    ',
              codeAfter: ' n\n    n -= 1',
              options: ['yield', 'return', 'emit', 'next'],
              correctAnswer: 'yield',
              conceptHint: {
                id: 'Berbeda dengan return yang langsung mengakhiri fungsi, kata kunci ini menjeda eksekusi.',
                en: 'Unlike return which ends the function, this keyword pauses and resumes state.',
              },
              explanation: {
                id: 'yield mengembalikan satu nilai lalu melanjutkan dari posisi yang sama pada iterasi berikutnya.',
                en: 'yield produces one item and resumes from the exact same line on the next step.',
              },
              mistake_diagnosis: {
                id: 'return akan langsung keluar di iterasi pertama; gunakan yield untuk generator.',
                en: 'return exits on the first iteration; use yield to create a generator.',
              },
            },
            {
              id: 'py_u10_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun generator expression untuk menjumlahkan kuadrat angka tanpa membuat list.',
                en: 'Arrange a generator expression to sum squares without building a list.',
              },
              blocks: ['total = sum(', 'x * x ', 'for x in range(1000)', ')'],
              correctOrder: ['total = sum(', 'x * x ', 'for x in range(1000)', ')'],
              conceptHint: {
                id: 'Tulis ekspresi x * x lalu klausa for di dalam sum(...).',
                en: 'Write the expression x * x followed by the for clause inside sum(...).',
              },
              explanation: {
                id: 'Generator expression langsung mengalirkan angka ke sum() dengan memori O(1).',
                en: 'A generator expression streams values straight into sum() in O(1) memory.',
              },
              mistake_diagnosis: {
                id: 'Ekspresi hasil (x * x) selalu mendahului for x in range(...).',
                en: 'The output expression (x * x) always precedes for x in range(...).',
              },
            },
            {
              id: 'py_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang gagal karena generator hanya bisa diiterasi satu kali.',
                en: 'Find the line that produces an empty result because a generator is exhausted after one pass.',
              },
              codeLines: [
                'gen = (x * 2 for x in range(3))',
                'first_sum = sum(gen)',
                'second_list = list(gen)',
                'assert len(second_list) == 3',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Setelah sum(gen) selesai, generator sudah habis sehingga list(gen) menjadi [].',
                en: 'After sum(gen) finishes, the generator is exhausted so list(gen) is [].',
              },
              explanation: {
                id: 'Generator bersifat sekali pakai; simpan sebagai list atau buat generator baru jika perlu dua pass.',
                en: 'Generators are single-pass; materialize a list or recreate the generator for a second pass.',
              },
              mistake_diagnosis: {
                id: 'assert len(second_list) == 3 akan gagal karena second_list kosong [].',
                en: 'assert len(second_list) == 3 fails because second_list is empty [].',
              },
            },
            {
              id: 'py_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi bawaan untuk mengambil satu elemen berikutnya dari iterator dengan nilai cadangan.',
                en: 'Fill in the built-in function to pull the next item from an iterator with a fallback.',
              },
              codeBefore: 'first = ',
              codeAfter: '(stream, None)',
              options: ['next', 'pull', 'step', 'head'],
              correctAnswer: 'next',
              conceptHint: {
                id: 'Fungsi ini mengembalikan None alih-alih StopIteration saat iterator habis.',
                en: 'This built-in returns None instead of raising StopIteration when exhausted.',
              },
              explanation: {
                id: 'next(stream, None) adalah cara idiomatis mengambil elemen pertama secara aman.',
                en: 'next(stream, None) is the idiomatic way to fetch the first matching item safely.',
              },
              mistake_diagnosis: {
                id: 'Gunakan fungsi bawaan next(iterator, default).',
                en: 'Use the built-in next(iterator, default).',
              },
            },
            {
              id: 'py_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konstruksi iterasi Python dengan karakteristik memorinya.',
                en: 'Match each Python iteration construct with its memory behavior.',
              },
              pairs: [
                { id: 'p1', left: '[x for x in data]', right: { id: 'Simpan seluruh hasil di memori', en: 'Stores full list in memory' } },
                { id: 'p2', left: '(x for x in data)', right: { id: 'Evaluasi lazy satu per satu', en: 'Lazy evaluation one item at a time' } },
                { id: 'p3', left: 'yield from sub', right: { id: 'Delegasikan iterasi ke sub-generator', en: 'Delegate iteration to a sub-generator' } },
              ],
              conceptHint: {
                id: 'Kurung siku [] membuat list penuh, kurung biasa () membuat generator lazy.',
                en: 'Square brackets [] build a full list, parentheses () build a lazy generator.',
              },
              explanation: {
                id: 'Memilih generator untuk data besar menjaga aplikasi tetap ringan dan responsif.',
                en: 'Choosing generators on large datasets keeps memory footprints small.',
              },
              mistake_diagnosis: {
                id: 'yield from mendelegasikan seluruh output dari iterable/generator lain.',
                en: 'yield from delegates all output from another iterable or generator.',
              },
            },
          ],
        },
        {
          id: 'py_u10_l2',
          title: { id: 'Decorator & Memoization', en: 'Decorators & Memoization' },
          subtitle: {
            id: 'Mempercepat fungsi rekursif dengan @lru_cache dan menulis decorator bersih.',
            en: 'Accelerate recursive functions with @lru_cache and write clean decorators.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'py_u10_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi dekorator dari functools untuk menyimpan cache hasil fungsi murni.',
                en: 'Fill in the functools decorator that caches pure function results.',
              },
              codeBefore: 'from functools import lru_cache\n@',
              codeAfter: '(maxsize=128)\ndef fib(n):\n  return n if n < 2 else fib(n - 1) + fib(n - 2)',
              options: ['lru_cache', 'memo', 'cache_fn', 'store'],
              correctAnswer: 'lru_cache',
              conceptHint: {
                id: 'Cocokkan nama dekorator dengan simbol yang diimpor dari functools.',
                en: 'Match the decorator name to the symbol imported from functools.',
              },
              explanation: {
                id: '@lru_cache mengubah kompleksitas fib(n) dari eksponensial O(2^n) menjadi linear O(n).',
                en: '@lru_cache turns fib(n) from exponential O(2^n) into linear O(n) time.',
              },
              mistake_diagnosis: {
                id: 'Gunakan @lru_cache persis seperti yang diimpor dari functools.',
                en: 'Use @lru_cache exactly as imported from functools.',
              },
            },
            {
              id: 'py_u10_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun decorator sederhana yang mempertahankan metadata fungsi memakai @wraps.',
                en: 'Arrange a decorator that preserves function metadata using @wraps.',
              },
              blocks: ['  @wraps(fn)', 'def trace(fn):', '  def wrapper(*args, **kwargs):', '    return fn(*args, **kwargs)', '  return wrapper'],
              correctOrder: ['def trace(fn):', '  @wraps(fn)', '  def wrapper(*args, **kwargs):', '    return fn(*args, **kwargs)', '  return wrapper'],
              conceptHint: {
                id: 'def trace(fn): di luar, lalu @wraps(fn) tepat di atas def wrapper, terakhir return wrapper.',
                en: 'Outer def trace(fn):, then @wraps(fn) right above def wrapper, ending with return wrapper.',
              },
              explanation: {
                id: '@wraps(fn) menyalin __name__ dan docstring asli agar debugging tetap akurat.',
                en: '@wraps(fn) copies __name__ and docstrings so introspection stays accurate.',
              },
              mistake_diagnosis: {
                id: 'return wrapper harus berada di tingkat indentasi yang sama dengan def wrapper.',
                en: 'return wrapper must align with def wrapper inside trace.',
              },
            },
            {
              id: 'py_u10_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug pada decorator yang membuat nilai kembalian fungsi asli selalu hilang.',
                en: 'Find the bug in this decorator that silently drops the wrapped function return value.',
              },
              codeLines: [
                'def log_call(fn):',
                '  def wrapper(*args):',
                '    print(fn.__name__)',
                '    fn(*args)',
                '  return wrapper',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'wrapper memanggil fn(*args) tetapi lupa mengembalikan hasilnya.',
                en: 'wrapper calls fn(*args) but forgets to return its result.',
              },
              explanation: {
                id: 'Ubah fn(*args) menjadi return fn(*args) agar pemanggil menerima output asli.',
                en: 'Change fn(*args) to return fn(*args) so callers receive the real return value.',
              },
              mistake_diagnosis: {
                id: 'Tanpa return di baris 4, fungsi yang didekorasi akan selalu mengembalikan None.',
                en: 'Without return on line 4, any decorated function always returns None.',
              },
            },
            {
              id: 'py_u10_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi tipe koleksi yang valid sebagai argumen fungsi ber-dekorator @lru_cache.',
                en: 'Select the immutable collection type valid as an argument to an @lru_cache function.',
              },
              codeBefore: 'score = compute(',
              codeAfter: ')',
              options: ['(1, 2, 3)', '[1, 2, 3]', '{"a": 1}', '{1, 2, 3}'],
              correctAnswer: '(1, 2, 3)',
              conceptHint: {
                id: 'Kunci cache harus bersifat hashable (immutable).',
                en: 'Cache keys must be hashable (immutable).',
              },
              explanation: {
                id: 'Tuple bersifat immutable dan hashable, sedangkan list, dict, dan set biasa akan memicu TypeError.',
                en: 'Tuples are immutable and hashable, whereas lists, dicts, and sets raise TypeError.',
              },
              mistake_diagnosis: {
                id: 'list [], dict {}, dan set {} tidak bisa di-hash oleh @lru_cache; gunakan tuple ().',
                en: 'Lists [], dicts {}, and sets {} are unhashable in @lru_cache; use a tuple ().',
              },
            },
            {
              id: 'py_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan utilitas modul functools dengan kegunaannya.',
                en: 'Match each functools utility with its purpose.',
              },
              pairs: [
                { id: 'p1', left: '@lru_cache', right: { id: 'Simpan cache hasil fungsi', en: 'Memoize function outputs' } },
                { id: 'p2', left: '@wraps(fn)', right: { id: 'Pertahankan nama & docstring asli', en: 'Preserve original name & docstring' } },
                { id: 'p3', left: 'partial(fn, x)', right: { id: 'Kunci sebagian argumen fungsi', en: 'Pre-fill part of a function arguments' } },
              ],
              conceptHint: {
                id: 'lru_cache untuk cache, wraps untuk metadata decorator, partial untuk pre-fill argumen.',
                en: 'lru_cache caches results, wraps preserves metadata, partial pre-fills arguments.',
              },
              explanation: {
                id: 'functools menyediakan blok bangunan penting untuk gaya pemrograman fungsional Python.',
                en: 'functools provides essential building blocks for functional-style Python.',
              },
              mistake_diagnosis: {
                id: 'partial membuat fungsi baru dengan argumen awal yang sudah dikunci.',
                en: 'partial returns a new callable with chosen arguments pre-bound.',
              },
            },
          ],
        },
        {
          id: 'py_u10_l3',
          title: { id: 'Pencarian Biner & Two Pointers', en: 'Binary Search & Two Pointers' },
          subtitle: {
            id: 'Memecahkan masalah algoritma umum dalam kompleksitas optimal tanpa bug off-by-one.',
            en: 'Solve classic algorithmic problems in optimal complexity without off-by-one bugs.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'py_u10_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun inti loop pencarian biner untuk menemukan target dalam list terurut.',
                en: 'Arrange the core binary search loop to locate target in a sorted list.',
              },
              blocks: ['  mid = (lo + hi) // 2', 'while lo <= hi:', '  if nums[mid] == target:\n    return mid', '  elif nums[mid] < target:\n    lo = mid + 1\n  else:\n    hi = mid - 1'],
              correctOrder: ['while lo <= hi:', '  mid = (lo + hi) // 2', '  if nums[mid] == target:\n    return mid', '  elif nums[mid] < target:\n    lo = mid + 1\n  else:\n    hi = mid - 1'],
              conceptHint: {
                id: 'Hitung mid dulu di dalam while lo <= hi:, lalu bandingkan nums[mid] dengan target.',
                en: 'Compute mid first inside while lo <= hi:, then compare nums[mid] against target.',
              },
              explanation: {
                id: 'Setiap iterasi membuang separuh elemen tersisa sehingga berjalan dalam O(log n).',
                en: 'Each iteration discards half the remaining elements, achieving O(log n) runtime.',
              },
              mistake_diagnosis: {
                id: 'mid harus dihitung di dalam loop tepat setelah while lo <= hi:.',
                en: 'mid must be calculated inside the loop right after while lo <= hi:.',
              },
            },
            {
              id: 'py_u10_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug loop tak terbatas pada pencarian biner berikut.',
                en: 'Find the infinite loop bug in this binary search.',
              },
              codeLines: [
                'lo, hi = 0, len(nums) - 1',
                'while lo <= hi:',
                '  mid = (lo + hi) // 2',
                '  if nums[mid] == target: return mid',
                '  if nums[mid] < target: lo = mid',
                '  else: hi = mid - 1',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Ketika lo == hi == mid dan nums[mid] < target, lo = mid tidak pernah maju.',
                en: 'When lo == hi == mid and nums[mid] < target, lo = mid never advances.',
              },
              explanation: {
                id: 'Karena mid sudah diperiksa, geser batas bawah ke lo = mid + 1 agar ruang pencarian pasti menyusut.',
                en: 'Since mid was already checked, advance lo = mid + 1 so the search window always shrinks.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris 5: lo = mid harusnya lo = mid + 1.',
                en: 'Check line 5: lo = mid must be lo = mid + 1.',
              },
            },
            {
              id: 'py_u10_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator pembagian bulat Python agar indeks mid selalu bertipe int.',
                en: 'Fill in the Python integer division operator so mid is always an int.',
              },
              codeBefore: 'mid = (lo + hi) ',
              codeAfter: ' 2',
              options: ['//', '/', '%', '**'],
              correctAnswer: '//',
              conceptHint: {
                id: 'Di Python 3, tanda / selalu menghasilkan float.',
                en: 'In Python 3, single / always returns a float.',
              },
              explanation: {
                id: 'Operator // melakukan floor division dan menghasilkan integer yang valid untuk indeks list.',
                en: 'The // operator performs floor division and produces a valid integer list index.',
              },
              mistake_diagnosis: {
                id: 'Memakai / akan menghasilkan float seperti 2.0 yang memicu TypeError saat mengindeks list.',
                en: 'Using / yields a float like 2.0 which raises TypeError when indexing a list.',
              },
            },
            {
              id: 'py_u10_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pengecekan palindrom menggunakan teknik dua pointer dari kedua ujung.',
                en: 'Complete the two-pointer palindrome check moving inward from both ends.',
              },
              codeBefore: 'left, right = 0, len(text) - 1\nwhile left < right:\n  if text[left] != text[right]:\n    return False\n  left += 1\n  right ',
              codeAfter: ' 1',
              options: ['-=', '+=', '==', '*='],
              correctAnswer: '-=',
              conceptHint: {
                id: 'Pointer kanan bergerak mundur menuju tengah.',
                en: 'The right pointer moves backward toward the center.',
              },
              explanation: {
                id: 'left += 1 dan right -= 1 memeriksa seluruh pasangan karakter dalam O(n) waktu dan O(1) ruang.',
                en: 'left += 1 and right -= 1 check all character pairs in O(n) time and O(1) space.',
              },
              mistake_diagnosis: {
                id: 'Pointer kanan harus dikurangi (-= 1) agar bertemu dengan pointer kiri.',
                en: 'The right pointer must decrement (-= 1) to meet the left pointer.',
              },
            },
            {
              id: 'py_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan algoritma dengan kompleksitas waktunya.',
                en: 'Match each algorithm with its time complexity.',
              },
              pairs: [
                { id: 'p1', left: 'Dict lookup (key in d)', right: { id: 'O(1) rata-rata', en: 'O(1) average' } },
                { id: 'p2', left: 'Binary Search', right: { id: 'O(log n)', en: 'O(log n)' } },
                { id: 'p3', left: 'Two Pointers scan', right: { id: 'O(n)', en: 'O(n)' } },
                { id: 'p4', left: 'sorted(items)', right: { id: 'O(n log n)', en: 'O(n log n)' } },
              ],
              conceptHint: {
                id: 'Hash table konstan, binary search logaritmik, scan linear, Timsort O(n log n).',
                en: 'Hash tables are constant, binary search is logarithmic, scans are linear, Timsort is O(n log n).',
              },
              explanation: {
                id: 'Memahami Big-O membantu memilih struktur data dan algoritma yang skalabel.',
                en: 'Understanding Big-O helps you pick scalable data structures and algorithms.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa pencarian di dict adalah O(1), sedangkan binary search adalah O(log n).',
                en: 'Remember dict lookup is O(1), whereas binary search is O(log n).',
              },
            },
          ],
        },
        {
          id: 'py_u10_l4',
          title: { id: 'Ujian Final Python', en: 'Python Final Boss' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 10 unit Python untuk mengukuhkan penguasaanmu.',
            en: 'The ultimate challenge across all 10 Python units to prove full mastery.',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'py_u10_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi aman yang mem-parse JSON skor dan mengembalikan nilai maksimum atau 0.',
                en: 'Arrange a resilient function that parses JSON scores and returns the maximum or 0.',
              },
              blocks: ['  except json.JSONDecodeError:\n    return 0', '  try:\n    scores = json.loads(raw)', '  return max(scores, default=0)', 'def best_score(raw: str) -> int:'],
              correctOrder: ['def best_score(raw: str) -> int:', '  try:\n    scores = json.loads(raw)', '  except json.JSONDecodeError:\n    return 0', '  return max(scores, default=0)'],
              conceptHint: {
                id: 'Header fungsi -> try parse -> except kembalikan 0 -> kembalikan max dengan default=0.',
                en: 'Function header -> try parse -> except return 0 -> return max with default=0.',
              },
              explanation: {
                id: 'max(scores, default=0) juga melindungi dari ValueError jika list skor kosong.',
                en: 'max(scores, default=0) also guards against ValueError when the list is empty.',
              },
              mistake_diagnosis: {
                id: 'Pastikan blok try/except berjalan sebelum return max(scores, default=0).',
                en: 'Make sure the try/except block runs before return max(scores, default=0).',
              },
            },
            {
              id: 'py_u10_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug argumen default mutable yang membocorkan data antar pemanggilan fungsi.',
                en: 'Find the mutable default argument bug that leaks state across function calls.',
              },
              codeLines: [
                'def add_badge(name, badges=[]):',
                '  badges.append(name)',
                '  return badges',
                'a = add_badge("py")',
                'b = add_badge("sql")',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Nilai default badges=[] dievaluasi sekali saat def, bukan di setiap panggilan.',
                en: 'Default value badges=[] is evaluated once at def time, not per call.',
              },
              explanation: {
                id: 'Gunakan badges=None lalu inisialisasi badges = [] di dalam tubuh fungsi.',
                en: 'Use badges=None and initialize badges = [] inside the function body.',
              },
              mistake_diagnosis: {
                id: 'Lihat signature baris 1: badges=[] dibagikan ke seluruh pemanggilan berikutnya.',
                en: 'Inspect line 1: badges=[] is shared across every subsequent call.',
              },
            },
            {
              id: 'py_u10_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi generator function yang hanya meneruskan nilai positif menggunakan yield.',
                en: 'Complete the generator function that yields only positive values.',
              },
              codeBefore: 'def positives(nums):\n  for n in nums:\n    if n > 0:\n      ',
              codeAfter: ' n',
              options: ['yield', 'return', 'append', 'pass'],
              correctAnswer: 'yield',
              conceptHint: {
                id: 'Generator mengalirkan setiap angka cocok tanpa menghentikan perulangan.',
                en: 'A generator emits each matching number without ending the loop.',
              },
              explanation: {
                id: 'yield membuat fungsi menjadi generator lazy yang memproses input sebesar apa pun secara hemat.',
                en: 'yield turns the function into a lazy generator that handles arbitrarily large inputs.',
              },
              mistake_diagnosis: {
                id: 'return akan berhenti setelah angka positif pertama; pakai yield.',
                en: 'return would stop after the first positive number; use yield.',
              },
            },
            {
              id: 'py_u10_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur Python modern dengan kasus terbaiknya.',
                en: 'Match each modern Python feature with its best use case.',
              },
              pairs: [
                { id: 'p1', left: '@dataclass(frozen=True)', right: { id: 'Model data immutable & hashable', en: 'Immutable, hashable data model' } },
                { id: 'p2', left: '@lru_cache', right: { id: 'Memoization fungsi murni', en: 'Pure function memoization' } },
                { id: 'p3', left: 'Counter', right: { id: 'Hitung frekuensi elemen cepat', en: 'Fast element frequency tally' } },
                { id: 'p4', left: 'yield', right: { id: 'Stream data hemat memori', en: 'Memory-efficient data stream' } },
              ],
              conceptHint: {
                id: 'Hubungkan masing-masing ke immutability, memoization, frekuensi, dan lazy streaming.',
                en: 'Map each to immutability, memoization, frequency counting, and lazy streaming.',
              },
              explanation: {
                id: 'Menggabungkan fitur-fitur ini adalah ciri khas kode Python level produksi.',
                en: 'Combining these features is the hallmark of production-grade Python code.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali perbedaan Counter (menghitung frekuensi) dan @lru_cache (cache hasil fungsi).',
                en: 'Double-check Counter (frequency counting) vs @lru_cache (function memoization).',
              },
            },
            {
              id: 'py_u10_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug akses kunci yang akan melempar KeyError saat menghitung frekuensi kata.',
                en: 'Find the line that throws KeyError when tallying word frequencies.',
              },
              codeLines: [
                'counts = {}',
                'for word in ["py", "js", "py"]:',
                '  counts[word] = counts[word] + 1',
                'print(counts)',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Pada kemunculan pertama, counts[word] belum ada di dalam dict.',
                en: 'On the first occurrence, counts[word] does not exist yet in the dict.',
              },
              explanation: {
                id: 'Gunakan counts.get(word, 0) + 1 atau collections.Counter untuk menghindari KeyError.',
                en: 'Use counts.get(word, 0) + 1 or collections.Counter to avoid KeyError.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 membaca counts[word] sebelum kunci tersebut pernah dimasukkan.',
                en: 'Line 3 reads counts[word] before the key has ever been inserted.',
              },
            },
            {
              id: 'py_u10_l4_q6',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk menemukan indeks item terurut dengan binary search di modul standar Python.',
                en: 'Fill in the standard library module for fast binary search on sorted lists.',
              },
              codeBefore: 'import ',
              codeAfter: '\nidx = bisect.bisect_left(sorted_ids, target)',
              options: ['bisect', 'bsearch', 'heapq', 'itertools'],
              correctAnswer: 'bisect',
              conceptHint: {
                id: 'Lihat nama modul yang dipanggil tepat di baris kedua.',
                en: 'Check the module prefix called right on the second line.',
              },
              explanation: {
                id: 'Modul bisect menyediakan bisect_left dan bisect_right berbasis C yang sangat cepat dan bebas bug.',
                en: 'The bisect module provides fast, bug-free C-backed binary search helpers.',
              },
              mistake_diagnosis: {
                id: 'Modul binary search bawaan Python bernama bisect, bukan bsearch.',
                en: 'Python built-in binary search module is named bisect, not bsearch.',
              },
            },
          ],
        },
      ],
    },
  ],
};

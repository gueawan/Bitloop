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

export const pythonCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'Arsitektur Aman, Packaging & Produksi',
    'Safe Architecture, Packaging & Production'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari dasar Python hingga Context Manager, Dataclass, Protocol, Concurrency, dan Ujian Final.',
    '16 complete units (80 levels): from Python basics to Context Managers, Dataclasses, Protocols, Concurrency, and the Final Boss.'
  ),
  capstoneUnits: [
    buildUnit({
      id: 'py_u13',
      title: t('Context Manager & File I/O', 'Context Managers & File I/O'),
      description: t(
        'Kelola berkas aman dengan blok with, pathlib.Path, serialisasi JSON, serta custom __enter__ dan __exit__.',
        'Manage files safely with with blocks, pathlib.Path, JSON serialization, and custom __enter__/__exit__.'
      ),
      cheatTitle: t(
        'Ringkasan Python Unit 13: Context Manager & I/O',
        'Python Unit 13 Cheat Sheet: Context Managers & I/O'
      ),
      rules: [
        {
          title: t('Blok with untuk File Aman', 'Safe File Access with with'),
          description: t(
            'Blok with memastikan file otomatis tertutup meski terjadi exception di dalamnya.',
            'A with block guarantees the file closes automatically even if an exception occurs.'
          ),
          syntax: 'with open("log.txt", "r", encoding="utf-8") as f:',
        },
        {
          title: t('Manipulasi Path dengan pathlib', 'Path Operations with pathlib'),
          description: t(
            'Path memakai operator / untuk menggabung direktori lintas OS dan menyediakan read_text().',
            'Path uses the / operator for cross-platform joins and provides read_text() helpers.'
          ),
          syntax: 'p = Path("data") / "cfg.json"\ntext = p.read_text()',
        },
        {
          title: t('Serialisasi JSON', 'JSON Serialization'),
          description: t(
            'json.dumps() mengubah dict ke string JSON, sedangkan json.loads() menguraikan string JSON.',
            'json.dumps() serializes a dict to a JSON string, while json.loads() parses a JSON string.'
          ),
          syntax: 'raw = json.dumps({"ok": True})\ndata = json.loads(raw)',
        },
        {
          title: t('Protokol __enter__ & __exit__', '__enter__ & __exit__ Protocol'),
          description: t(
            'Kelas menjadi context manager bila mendefinisikan metode __enter__ dan __exit__.',
            'A class acts as a context manager when it implements __enter__ and __exit__.'
          ),
          syntax: 'def __enter__(self): return self\ndef __exit__(self, *e): pass',
        },
      ],
      exampleTitle: t('Contoh Context Manager & JSON', 'Context Manager & JSON Example'),
      exampleCode:
        'from pathlib import Path\nimport json\n\ncfg = Path("app.json")\ncfg.write_text(json.dumps({"v": 2}), encoding="utf-8")\ndata = json.loads(cfg.read_text(encoding="utf-8"))\nprint(data["v"])',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'py_u13_l1',
          title: t('Blok with & File I/O Aman', 'with Blocks & Safe File I/O'),
          subtitle: t(
            'Membuka, membaca, dan menulis berkas tanpa kebocoran resource.',
            'Open, read, and write files cleanly without leaking file descriptors.'
          ),
          questions: [
            qArrange(
              'py_u13_l1_q1',
              t(
                'Susun header blok with untuk membuka berkas "notes.txt" dalam mode baca.',
                'Arrange the with header to open "notes.txt" in read mode.'
              ),
              ['with', 'open("notes.txt", "r")', 'as', 'f:'],
              t(
                'Mulai dengan kata kunci with, panggilan open(), lalu as untuk menamai handle.',
                'Start with the with keyword, call open(), then use as to bind the handle.'
              ),
              t(
                'with open("notes.txt", "r") as f: menutup berkas otomatis ketika blok berakhir.',
                'with open("notes.txt", "r") as f: closes the file automatically when the block exits.'
              ),
              t(
                'Urutan context manager Python selalu: with <ekspresi> as <nama>:.',
                'Python context manager syntax always follows: with <expr> as <name>:.'
              )
            ),
            qFill(
              'py_u13_l1_q2',
              t(
                'Pilih mode open() yang menambahkan baris baru di akhir berkas tanpa menghapus isi lama.',
                'Choose the open() mode that appends new lines without erasing existing content.'
              ),
              'with open("audit.log", "',
              '", encoding="utf-8") as f:',
              ['a', 'w', 'r', 'x'],
              'a',
              t(
                'Mode w menimpa seluruh file, sedangkan mode append diawali huruf a.',
                'Mode w truncates the file, while append mode uses the letter a.'
              ),
              t(
                'Mode "a" membuka berkas untuk penambahan di akhir dan membuat berkas jika belum ada.',
                'Mode "a" opens the file for appending at the end and creates it if missing.'
              ),
              t(
                'Jangan pilih "w" untuk log karena "w" mengosongkan isi berkas lama sebelum menulis.',
                'Do not use "w" for logs because "w" truncates existing file contents first.'
              )
            ),
            qPredict(
              'py_u13_l1_q3',
              t(
                'Apa output dari pengecekan status f.closed setelah blok with selesai?',
                'What does checking f.closed print right after the with block finishes?'
              ),
              'with open("a.txt", "w") as f:\n    f.write("hi")\nprint(f.closed)',
              ['True', 'False', 'None', 'ValueError'],
              'True',
              t(
                'Context manager berkas otomatis memanggil close() tepat saat keluar dari blok with.',
                'The file context manager automatically invokes close() upon exiting the with block.'
              ),
              t(
                'Setelah keluar dari blok with, handle f tetap ada di scope namun f.closed bernilai True.',
                'After exiting the with block, f remains in scope with f.closed equal to True.'
              ),
              t(
                'Tidak perlu memanggil f.close() manual; with menjamin f.closed menjadi True.',
                'Manual f.close() is unnecessary; with guarantees f.closed becomes True.'
              )
            ),
            qBool(
              'py_u13_l1_q4',
              t(
                'Evaluasi perilaku blok with ketika exception muncul di dalam tubuh blok.',
                'Evaluate how a with block behaves when an exception occurs inside its body.'
              ),
              t(
                'Jika terjadi ValueError di dalam blok with open(...), Python tetap menutup berkas tersebut.',
                'If a ValueError is raised inside a with open(...) block, Python still closes the file.'
              ),
              true,
              t(
                'Ingat bahwa __exit__ tetap dipanggil baik blok selesai normal maupun karena error.',
                'Remember that __exit__ runs whether the block exits normally or via an exception.'
              ),
              t(
                'Benar! Protokol context manager selalu menjalankan __exit__ sehingga file tetap ditutup aman.',
                'True! The context manager protocol always runs __exit__, closing the file safely.'
              ),
              t(
                'Keunggulan utama with dibanding close() manual adalah pembersihan tetap jalan saat error.',
                'The key advantage of with over manual close() is guaranteed cleanup during exceptions.'
              )
            ),
            qType(
              'py_u13_l1_q5',
              'python',
              t(
                'Ketik argumen keyword untuk menetapkan pengodean UTF-8 pada panggilan open().',
                'Type the keyword argument to set UTF-8 encoding in an open() call.'
              ),
              ['encoding="utf-8"', "encoding='utf-8'"],
              t(
                'Gunakan parameter encoding diikuti nilai string "utf-8".',
                'Use the encoding parameter assigned to the string "utf-8".'
              ),
              t(
                'encoding="utf-8" mencegah error karakter lintas sistem operasi saat membaca teks.',
                'encoding="utf-8" avoids platform-dependent decoding errors when reading text.'
              ),
              t(
                'Periksa ejaan nama parameter encoding dan tanda kutip di sekitar utf-8.',
                'Check the spelling of encoding and the quotes around utf-8.'
              ),
              {
                codePrefix: 'open("data.txt", "r", ',
                codeSuffix: ')',
                placeholder: 'encoding="utf-8"',
                helperChips: ['encoding', '=', '"utf-8"', "'utf-8'"],
              }
            ),
          ],
        },
        {
          id: 'py_u13_l2',
          title: t('pathlib.Path & Sistem Berkas', 'pathlib.Path & Filesystem'),
          subtitle: t(
            'Menggabungkan path lintas OS, memeriksa ekstensi, dan membaca teks ringkas.',
            'Join paths portably, inspect suffixes, and read text concisely.'
          ),
          questions: [
            qBug(
              'py_u13_l2_q1',
              t(
                'Ketuk baris yang keliru saat menggabungkan objek Path dengan nama berkas.',
                'Tap the line that incorrectly joins a Path object with a filename.'
              ),
              [
                'from pathlib import Path',
                'base = Path("reports")',
                'target = base + "2026.csv"',
                'print(target.suffix)',
              ],
              2,
              t(
                'Objek Path tidak mendukung operator +, melainkan operator garis miring /.',
                'Path objects do not support +, they overload the / operator for joining.'
              ),
              t(
                'Baris 3 memicu TypeError; gunakan base / "2026.csv" untuk menggabungkan Path.',
                'Line 3 raises TypeError; use base / "2026.csv" to join Path segments.'
              ),
              t(
                'Ingat perbedaan string biasa dan pathlib.Path: Path memakai operator / bukan +.',
                'Remember the difference between str and Path: Path joins segments with /, not +.'
              )
            ),
            qMatch(
              'py_u13_l2_q2',
              t(
                'Cocokkan properti atau metode pathlib.Path dengan fungsinya.',
                'Match each pathlib.Path property or method with its purpose.'
              ),
              [
                ['p.stem', 'Nama berkas tanpa ekstensi', 'Filename without its final suffix'],
                ['p.suffix', 'Ekstensi berkas termasuk titik', 'File extension including the dot'],
                ['p.parent', 'Direktori induk dari path', 'Parent directory of the path'],
                ['p.exists()', 'Cek apakah path ada di disk', 'Checks whether the path exists'],
              ],
              t(
                'Bedakan atribut metadata (stem, suffix, parent) dari metode pengecekan disk.',
                'Distinguish metadata attributes (stem, suffix, parent) from disk checks.'
              ),
              t(
                'pathlib memisahkan komponen path menjadi atribut bersih seperti stem, suffix, dan parent.',
                'pathlib exposes clean path components like stem, suffix, and parent.'
              ),
              t(
                'Periksa kembali perbedaan stem (nama tanpa ekstensi) dan suffix (ekstensinya saja).',
                'Review the difference between stem (name without suffix) and suffix (extension only).'
              )
            ),
            qMulti(
              'py_u13_l2_q3',
              t(
                'Pilih SEMUA argumen pada Path.mkdir() agar pembuatan folder bertingkat tidak error bila sudah ada.',
                'Select ALL arguments to Path.mkdir() for safe nested directory creation even if it exists.'
              ),
              [
                ['a', 'parents=True', 'parents=True'],
                ['b', 'exist_ok=True', 'exist_ok=True'],
                ['c', 'recursive=True', 'recursive=True'],
                ['d', 'force=True', 'force=True'],
              ],
              ['a', 'b'],
              t(
                'pathlib memakai nama parameter parents untuk induk dan exist_ok untuk izin sudah ada.',
                'pathlib uses parents for missing parent folders and exist_ok to ignore existing ones.'
              ),
              t(
                'p.mkdir(parents=True, exist_ok=True) setara dengan mkdir -p yang aman di Python.',
                'p.mkdir(parents=True, exist_ok=True) is the safe Python equivalent of mkdir -p.'
              ),
              t(
                'Path.mkdir() tidak memiliki parameter recursive atau force; gunakan parents dan exist_ok.',
                'Path.mkdir() has no recursive or force flags; use parents and exist_ok instead.'
              )
            ),
            qFill(
              'py_u13_l2_q4',
              t(
                'Lengkapi metode Path untuk langsung membaca seluruh isi berkas sebagai string.',
                'Complete the Path method that directly reads the entire file as a string.'
              ),
              'content = Path("readme.md").',
              '(encoding="utf-8")',
              ['read_text', 'read_str', 'load_text', 'open_text'],
              'read_text',
              t(
                'Pasangan metode tulis write_text() adalah read_text().',
                'The counterpart to write_text() for reading strings is read_text().'
              ),
              t(
                'Path.read_text() membuka, membaca seluruh isi string, lalu menutup berkas otomatis.',
                'Path.read_text() opens the file, reads all text, and closes it automatically.'
              ),
              t(
                'Gunakan read_text() untuk teks dan read_bytes() untuk data biner pada pathlib.Path.',
                'Use read_text() for strings and read_bytes() for binary data on pathlib.Path.'
              )
            ),
            qPredict(
              'py_u13_l2_q5',
              t(
                'Apa output dari potongan kode pathlib berikut?',
                'What does this pathlib snippet print?'
              ),
              'from pathlib import Path\np = Path("src/app/main.py")\nprint(p.stem, p.suffix)',
              ['main .py', 'main.py .py', 'app main.py', 'main py'],
              'main .py',
              t(
                'stem mengambil nama file tanpa ekstensi terakhir, dan suffix menyertakan tanda titik.',
                'stem returns the filename without the last extension, and suffix keeps the dot.'
              ),
              t(
                'Untuk "src/app/main.py", p.stem adalah "main" dan p.suffix adalah ".py".',
                'For "src/app/main.py", p.stem is "main" and p.suffix is ".py".'
              ),
              t(
                'Ingat bahwa p.suffix selalu menyertakan titik di depan (".py"), bukan "py".',
                'Remember p.suffix always includes the leading dot (".py"), not "py".'
              )
            ),
          ],
        },
        {
          id: 'py_u13_l3',
          title: t('JSON & Custom Context Manager', 'JSON & Custom Context Managers'),
          subtitle: t(
            'Mengonversi data JSON dan merancang __enter__ serta __exit__ sendiri.',
            'Convert JSON payloads and implement your own __enter__ and __exit__.'
          ),
          questions: [
            qType(
              'py_u13_l3_q1',
              'python',
              t(
                'Ketik pemanggilan modul json untuk mengubah string raw menjadi objek Python.',
                'Type the json module call that parses string raw into a Python object.'
              ),
              ['json.loads(raw)'],
              t(
                'Gunakan fungsi dengan akhiran s (load string) untuk mengurai string JSON.',
                'Use the function ending in s (load string) to parse a JSON string.'
              ),
              t(
                'json.loads(raw) mengurai string JSON menjadi dict, list, atau nilai primitif Python.',
                'json.loads(raw) deserializes a JSON string into Python dicts, lists, or primitives.'
              ),
              t(
                'Bedakan json.load(file) untuk berkas dan json.loads(raw) untuk string.',
                'Distinguish json.load(file) for file objects from json.loads(raw) for strings.'
              ),
              {
                codePrefix: 'data = ',
                placeholder: 'json.loads(raw)',
                helperChips: ['json.', 'loads', 'dumps', '(', 'raw', ')'],
              }
            ),
            qArrange(
              'py_u13_l3_q2',
              t(
                'Susun definisi metode __enter__ sederhana yang mengembalikan self.',
                'Arrange a minimal __enter__ method definition that returns self.'
              ),
              ['def', '__enter__(self):', 'return', 'self'],
              t(
                'Metode dunder __enter__ menerima self dan mengembalikan objek target untuk klausa as.',
                'The __enter__ dunder method takes self and returns the value bound by as.'
              ),
              t(
                'Nilai kembalian __enter__ akan diterima oleh variabel setelah kata kunci as.',
                'Whatever __enter__ returns is bound to the variable after the as keyword.'
              ),
              t(
                'Pastikan nama dunder memakai dua garis bawah di awal dan akhir: __enter__.',
                'Make sure the dunder name has double underscores on both sides: __enter__.'
              )
            ),
            qBug(
              'py_u13_l3_q3',
              t(
                'Ketuk baris yang menyebabkan TypeError karena signature __exit__ kurang parameter.',
                'Tap the line that causes a TypeError because __exit__ lacks required parameters.'
              ),
              [
                'class Timer:',
                '    def __enter__(self):',
                '        return self',
                '    def __exit__(self):',
                '        print("done")',
              ],
              3,
              t(
                'Python selalu mengirim tiga argumen exception (exc_type, exc_val, exc_tb) ke __exit__.',
                'Python always passes three exception arguments (exc_type, exc_val, exc_tb) to __exit__.'
              ),
              t(
                'Baris 4 salah karena __exit__ harus menerima (self, exc_type, exc_val, exc_tb) atau (self, *exc).',
                'Line 4 fails because __exit__ must accept (self, exc_type, exc_val, exc_tb) or (self, *exc).'
              ),
              t(
                'Selalu sediakan 3 parameter exception tambahan (atau *exc) pada metode __exit__.',
                'Always declare the 3 extra exception parameters (or *exc) on __exit__.'
              )
            ),
            qBool(
              'py_u13_l3_q4',
              t(
                'Evaluasi efek nilai kembalian True dari metode __exit__ pada context manager.',
                'Evaluate the effect of returning True from a context manager __exit__ method.'
              ),
              t(
                'Jika __exit__ mengembalikan True, exception yang muncul di dalam blok with akan diredam (suppressed).',
                'If __exit__ returns True, an exception raised inside the with block is suppressed.'
              ),
              true,
              t(
                'Kembalian truthy dari __exit__ memberi sinyal ke Python bahwa error sudah ditangani.',
                'A truthy return value from __exit__ tells Python the exception has been handled.'
              ),
              t(
                'Benar! Mengembalikan True meredam exception; kembalian None atau False meneruskannya.',
                'True! Returning True suppresses the exception; None or False lets it propagate.'
              ),
              t(
                'Gunakan return True di __exit__ hanya jika memang ingin menelan exception tertentu.',
                'Only return True from __exit__ when you intentionally want to suppress an exception.'
              )
            ),
            qMulti(
              'py_u13_l3_q5',
              t(
                'Pilih SEMUA tipe Python yang langsung bisa diserialisasi oleh json.dumps() bawaan.',
                'Select ALL Python types directly serializable by default json.dumps().'
              ),
              [
                ['a', 'dict dan list', 'dict and list'],
                ['b', 'int, float, bool, None', 'int, float, bool, None'],
                ['c', 'set berisi angka', 'set of numbers'],
                ['d', 'objek datetime.date', 'datetime.date objects'],
              ],
              ['a', 'b'],
              t(
                'Standar JSON hanya mengenal object, array, string, number, boolean, dan null.',
                'The JSON standard only defines objects, arrays, strings, numbers, booleans, and null.'
              ),
              t(
                'dict, list, int, float, bool, dan None didukung langsung; set dan datetime memicu TypeError.',
                'dict, list, int, float, bool, and None serialize natively; set and datetime raise TypeError.'
              ),
              t(
                'Tipe seperti set atau datetime butuh konversi manual atau parameter default= pada json.dumps().',
                'Types like set or datetime need manual conversion or a default= hook in json.dumps().'
              )
            ),
          ],
        },
        {
          id: 'py_u13_l4',
          title: t('Ujian Unit: Context Manager & I/O', 'Unit Checkpoint: Context Managers & I/O'),
          subtitle: t(
            'Uji penguasaan with, pathlib, JSON, dan custom context manager.',
            'Prove mastery of with blocks, pathlib, JSON, and custom context managers.'
          ),
          questions: [
            qMatch(
              'py_u13_l4_q1',
              t(
                'Cocokkan fungsi modul json dengan arah konversinya.',
                'Match each json module function with its conversion direction.'
              ),
              [
                ['json.dumps(obj)', 'Objek Python ke string JSON', 'Python object to JSON string'],
                ['json.loads(txt)', 'String JSON ke objek Python', 'JSON string to Python object'],
                ['json.dump(obj, f)', 'Tulis objek Python ke file', 'Write Python object to file'],
                ['json.load(f)', 'Baca file JSON ke objek', 'Read JSON file into object'],
              ],
              t(
                'Akhiran huruf s menandakan input atau output berupa string (str), bukan file.',
                'The trailing letter s stands for string (str) rather than a file handle.'
              ),
              t(
                'dump/load bekerja dengan stream file, sedangkan dumps/loads bekerja dengan string.',
                'dump/load operate on file streams, while dumps/loads operate on strings.'
              ),
              t(
                'Periksa huruf s di akhir nama fungsi agar tidak tertukar antara string dan file.',
                'Check the trailing s so you do not mix up string helpers and file helpers.'
              )
            ),
            qPredict(
              'py_u13_l4_q2',
              t(
                'Apa output urutan cetakan dari custom context manager berikut?',
                'What output sequence does this custom context manager print?'
              ),
              'class Trace:\n    def __enter__(self): print("A")\n    def __exit__(self, *e): print("C")\n\nwith Trace():\n    print("B")',
              ['A\nB\nC', 'B\nA\nC', 'A\nC\nB', 'C\nB\nA'],
              'A\nB\nC',
              t(
                '__enter__ jalan sebelum isi blok with, lalu isi blok, lalu __exit__ saat keluar.',
                '__enter__ runs before the with body, then the body runs, then __exit__ on exit.'
              ),
              t(
                'Urutan eksekusi protokol with selalu __enter__ ("A"), tubuh blok ("B"), lalu __exit__ ("C").',
                'The with lifecycle always executes __enter__ ("A"), body ("B"), then __exit__ ("C").'
              ),
              t(
                'Ikuti siklus hidup context manager: masuk (__enter__), jalankan blok, lalu keluar (__exit__).',
                'Trace the context manager lifecycle: enter, run body, then exit.'
              )
            ),
            qBug(
              'py_u13_l4_q3',
              t(
                'Ketuk baris yang keliru saat memakai @contextmanager dari contextlib.',
                'Tap the line that breaks this @contextmanager generator function.'
              ),
              [
                'from contextlib import contextmanager',
                '@contextmanager',
                'def scoped():',
                '    print("start")',
                '    return "res"',
              ],
              4,
              t(
                'Fungsi berdekorator @contextmanager harus memakai yield untuk menyerahkan kontrol ke blok with.',
                'A @contextmanager function must use yield to hand control to the with block.'
              ),
              t(
                'Baris 5 memakai return bukan yield; @contextmanager mewajibkan tepat satu yield.',
                'Line 5 uses return instead of yield; @contextmanager requires yielding the resource.'
              ),
              t(
                'Ganti return "res" dengan yield "res" agar kode sebelum dan sesudah yield berjalan tepat.',
                'Replace return "res" with yield "res" so setup and teardown surround the with body.'
              )
            ),
            qType(
              'py_u13_l4_q4',
              'python',
              t(
                'Ketik ekspresi pathlib untuk menggabung direktori base dan berkas "cfg.json".',
                'Type the pathlib expression joining directory base and file "cfg.json".'
              ),
              ['base / "cfg.json"', "base / 'cfg.json'", 'base/"cfg.json"', "base/'cfg.json'"],
              t(
                'Gunakan operator / di antara variabel Path base dan string "cfg.json".',
                'Place the / operator between the Path variable base and "cfg.json".'
              ),
              t(
                'base / "cfg.json" menghasilkan objek Path baru secara portabel di Windows dan Linux.',
                'base / "cfg.json" constructs a portable Path across Windows and Linux.'
              ),
              t(
                'Pathlib memakai operator / untuk menggabung segmen path, bukan + atau koma.',
                'Pathlib uses / to join path segments, not + or commas.'
              ),
              {
                codePrefix: 'file_path = ',
                placeholder: 'base / "cfg.json"',
                helperChips: ['base', '/', '"cfg.json"'],
              }
            ),
            qMulti(
              'py_u13_l4_q5',
              t(
                'Pilih SEMUA praktik terbaik untuk File I/O dan JSON di Python modern.',
                'Select ALL best practices for File I/O and JSON in modern Python.'
              ),
              [
                ['a', 'Selalu pakai blok with saat membuka berkas', 'Always use a with block when opening files'],
                ['b', 'Tetapkan encoding="utf-8" untuk berkas teks', 'Specify encoding="utf-8" for text files'],
                ['c', 'Gabung path string dengan tanda \\ manual', 'Concatenate paths with manual \\ backslashes'],
                ['d', 'Manfaatkan pathlib.Path untuk operasi path', 'Use pathlib.Path for path operations'],
              ],
              ['a', 'b', 'd'],
              t(
                'Menulis separator \\ manual membuat kode rapuh di sistem operasi selain Windows.',
                'Hardcoding \\ separators breaks portability across non-Windows operating systems.'
              ),
              t(
                'Blok with, encoding="utf-8", dan pathlib.Path adalah standar produksi Python modern.',
                'with blocks, encoding="utf-8", and pathlib.Path are modern Python production standards.'
              ),
              t(
                'Hindari penggabungan path string dengan \\ manual; pilih pathlib.Path yang lintas OS.',
                'Avoid manual backslash path strings; prefer cross-platform pathlib.Path.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'py_u14',
      title: t('Dataclass, Protocol & Slots', 'Dataclasses, Protocols & Slots'),
      description: t(
        'Rancang model data ringkas dengan @dataclass, frozen=True, hemat RAM memakai __slots__, dan kontrak struktural typing.Protocol.',
        'Design concise data models with @dataclass, frozen=True, memory-lean __slots__, and structural typing.Protocol.'
      ),
      cheatTitle: t(
        'Ringkasan Python Unit 14: Dataclass, Protocol & Slots',
        'Python Unit 14 Cheat Sheet: Dataclasses, Protocols & Slots'
      ),
      rules: [
        {
          title: t('Dekorator @dataclass', 'The @dataclass Decorator'),
          description: t(
            '@dataclass otomatis membuat __init__, __repr__, dan __eq__ dari anotasi field.',
            '@dataclass auto-generates __init__, __repr__, and __eq__ from typed fields.'
          ),
          syntax: '@dataclass\nclass User:\n    name: str\n    xp: int = 0',
        },
        {
          title: t('Imutabilitas frozen=True', 'Immutability with frozen=True'),
          description: t(
            'frozen=True mencegah mutasi atribut setelah inisialisasi dan membuat instance hashable.',
            'frozen=True blocks attribute reassignment after creation and makes instances hashable.'
          ),
          syntax: '@dataclass(frozen=True)\nclass Point:\n    x: int',
        },
        {
          title: t('Hemat Memori dengan __slots__', 'Memory Savings with __slots__'),
          description: t(
            '__slots__ menghilangkan __dict__ per instance agar jutaan objek memakai RAM jauh lebih kecil.',
            '__slots__ removes per-instance __dict__ so large object collections use far less RAM.'
          ),
          syntax: 'class Node:\n    __slots__ = ("val", "next")',
        },
        {
          title: t('Structural Subtyping Protocol', 'Structural Subtyping with Protocol'),
          description: t(
            'typing.Protocol memeriksa kecocokan metode tanpa mewajibkan pewarisan eksplisit.',
            'typing.Protocol validates matching methods without requiring explicit inheritance.'
          ),
          syntax: 'class Runner(Protocol):\n    def run(self) -> int: ...',
        },
      ],
      exampleTitle: t('Model Frozen & Protocol', 'Frozen Model & Protocol Example'),
      exampleCode:
        'from dataclasses import dataclass, field\nfrom typing import Protocol\n\nclass HasScore(Protocol):\n    score: int\n\n@dataclass(frozen=True, slots=True)\nclass Player:\n    name: str\n    score: int = 0\n    tags: tuple[str, ...] = field(\n        default_factory=tuple\n    )',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'py_u14_l1',
          title: t('@dataclass & default_factory', '@dataclass & default_factory'),
          subtitle: t(
            'Menghilangkan boilerplate kelas data dan menghindari jebakan mutable default.',
            'Eliminate data class boilerplate and avoid the mutable default trap.'
          ),
          questions: [
            qArrange(
              'py_u14_l1_q1',
              t(
                'Susun impor dekorator dataclass dan helper field dari pustaka standar.',
                'Arrange the import for dataclass and field from the standard library.'
              ),
              ['from', 'dataclasses', 'import', 'dataclass, field'],
              t(
                'Nama modul pustaka standar Python berbentuk jamak: dataclasses.',
                'The Python standard library module name is plural: dataclasses.'
              ),
              t(
                'from dataclasses import dataclass, field memuat dekorator utama dan konfigurasi field.',
                'from dataclasses import dataclass, field imports the decorator and field helper.'
              ),
              t(
                'Perhatikan nama modul dataclasses (dengan s) dan dekorator dataclass (tanpa s).',
                'Notice the module name dataclasses (plural) vs decorator dataclass (singular).'
              )
            ),
            qFill(
              'py_u14_l1_q2',
              t(
                'Lengkapi argumen field() agar setiap instance mendapat list baru yang terpisah.',
                'Complete the field() argument so each instance receives a fresh empty list.'
              ),
              'tags: list[str] = field(',
              '=list)',
              ['default_factory', 'default', 'factory', 'init'],
              'default_factory',
              t(
                'Argumen ini menerima callable tanpa argumen seperti list atau dict.',
                'This argument accepts a zero-argument callable such as list or dict.'
              ),
              t(
                'field(default_factory=list) memanggil list() baru setiap kali instance dibuat.',
                'field(default_factory=list) invokes list() fresh for every new instance.'
              ),
              t(
                'Jangan gunakan default=[] pada dataclass karena Python langsung menolak mutable default.',
                'Do not use default=[] in a dataclass because Python rejects mutable defaults.'
              )
            ),
            qPredict(
              'py_u14_l1_q3',
              t(
                'Apa output perbandingan dua instance @dataclass bernilai sama berikut?',
                'What does comparing two equal @dataclass instances print?'
              ),
              'from dataclasses import dataclass\n@dataclass\nclass Item:\n    sku: str\nprint(Item("A1") == Item("A1"))',
              ['True', 'False', 'None', 'TypeError'],
              'True',
              t(
                '@dataclass otomatis menghasilkan metode __eq__ berbasis nilai seluruh field.',
                '@dataclass automatically generates value-based __eq__ comparing all fields.'
              ),
              t(
                'Berbeda dari class biasa yang membandingkan identitas memori, @dataclass membandingkan field.',
                'Unlike plain classes that compare object identity, @dataclass compares field values.'
              ),
              t(
                'Ingat bahwa @dataclass membuat __init__, __repr__, dan __eq__ secara bawaan.',
                'Remember @dataclass generates __init__, __repr__, and __eq__ by default.'
              )
            ),
            qBool(
              'py_u14_l1_q4',
              t(
                'Evaluasi pernyataan mengenai penulisan default list langsung di dalam @dataclass.',
                'Evaluate this statement about writing a literal list default inside a @dataclass.'
              ),
              t(
                'Menulis items: list[int] = [] langsung di tubuh @dataclass akan memicu ValueError saat definisi kelas.',
                'Writing items: list[int] = [] directly in a @dataclass raises ValueError at class definition.'
              ),
              true,
              t(
                'Python sengaja melindungi programmer dari bug list bersama lintas instance pada dataclass.',
                'Python intentionally guards against shared mutable list bugs across dataclass instances.'
              ),
              t(
                'Benar! @dataclass menolak mutable default seperti [] dan mewajibkan field(default_factory=list).',
                'True! @dataclass rejects mutable defaults like [] and requires field(default_factory=list).'
              ),
              t(
                'Selalu bungkus nilai default mutable (list, dict, set) dengan field(default_factory=...).',
                'Always wrap mutable defaults (list, dict, set) using field(default_factory=...).'
              )
            ),
            qType(
              'py_u14_l1_q5',
              'python',
              t(
                'Ketik dekorator untuk mengubah kelas biasa menjadi dataclass standar.',
                'Type the decorator that turns a regular class into a standard dataclass.'
              ),
              ['@dataclass'],
              t(
                'Awali kata kunci dataclass dengan simbol @ di atas definisi class.',
                'Prefix dataclass with the @ symbol directly above the class definition.'
              ),
              t(
                '@dataclass menginspeksi anotasi tipe kelas dan menghasilkan metode data otomatis.',
                '@dataclass inspects class type annotations and generates data methods automatically.'
              ),
              t(
                'Pastikan menulis @dataclass (tunggal) tanpa huruf s di akhir.',
                'Ensure you write @dataclass (singular) without a trailing s.'
              ),
              {
                codeSuffix: '\nclass User:\n    id: int',
                placeholder: '@dataclass',
                helperChips: ['@', 'dataclass', '(', ')'],
              }
            ),
          ],
        },
        {
          id: 'py_u14_l2',
          title: t('frozen=True & __slots__', 'frozen=True & __slots__'),
          subtitle: t(
            'Menciptakan value object imutabel yang hashable dan hemat memori.',
            'Create immutable, hashable value objects with compact memory layout.'
          ),
          questions: [
            qBug(
              'py_u14_l2_q1',
              t(
                'Ketuk baris yang memicu FrozenInstanceError saat dijalankan.',
                'Tap the line that raises FrozenInstanceError at runtime.'
              ),
              [
                '@dataclass(frozen=True)',
                'class Coord:',
                '    x: int',
                'c = Coord(5)',
                'c.x = 10',
              ],
              4,
              t(
                'Dataclass dengan frozen=True tidak mengizinkan perubahan atribut setelah dibuat.',
                'A frozen=True dataclass forbids attribute reassignment after initialization.'
              ),
              t(
                'Baris 5 mencoba mengubah c.x pada instance frozen sehingga memicu FrozenInstanceError.',
                'Line 5 attempts to mutate c.x on a frozen instance, raising FrozenInstanceError.'
              ),
              t(
                'Untuk membuat salinan baru dengan satu nilai berbeda, gunakan dataclasses.replace(c, x=10).',
                'To create an updated copy of a frozen dataclass, use dataclasses.replace(c, x=10).'
              )
            ),
            qMatch(
              'py_u14_l2_q2',
              t(
                'Cocokkan opsi @dataclass dengan perilaku yang diaktifkannya.',
                'Match each @dataclass option with the behavior it enables.'
              ),
              [
                ['frozen=True', 'Objek imutabel dan hashable', 'Immutable and hashable objects'],
                ['slots=True', 'Menghasilkan __slots__ hemat RAM', 'Generates memory-saving __slots__'],
                ['order=True', 'Menghasilkan operator < dan >', 'Generates < and > comparisons'],
                ['kw_only=True', 'Wajib argumen bernama saat init', 'Requires keyword-only init args'],
              ],
              t(
                'Hubungkan nama parameter dekorator berbahasa Inggris dengan maknanya.',
                'Connect each English option name directly with the feature it turns on.'
              ),
              t(
                'Opsi frozen, slots, order, dan kw_only memungkinkan kustomisasi dataclass tanpa boilerplate.',
                'frozen, slots, order, and kw_only tailor dataclass behavior with zero boilerplate.'
              ),
              t(
                'Periksa kembali pasangan slots=True (RAM) dan order=True (perbandingan urutan).',
                'Double-check slots=True (memory) vs order=True (ordering comparisons).'
              )
            ),
            qMulti(
              'py_u14_l2_q3',
              t(
                'Pilih SEMUA efek langsung dari mendefinisikan __slots__ pada sebuah kelas Python.',
                'Select ALL direct effects of defining __slots__ on a Python class.'
              ),
              [
                ['a', 'Mengurangi pemakaian memori per instance', 'Reduces per-instance memory usage'],
                ['b', 'Mencegah penambahan atribut liar di luar daftar slots', 'Blocks arbitrary new attributes outside slots'],
                ['c', 'Menghapus kebutuhan metode __init__', 'Removes the need for __init__'],
                ['d', 'Menghilangkan kamus __dict__ bawaan di instance', 'Eliminates default per-instance __dict__'],
              ],
              ['a', 'b', 'd'],
              t(
                '__slots__ mengganti penyimpanan atribut dinamis __dict__ dengan slot memori tetap.',
                '__slots__ replaces dynamic __dict__ storage with fixed memory slots.'
              ),
              t(
                'Tanpa __dict__, instance menjadi lebih hemat RAM dan menolak atribut yang tidak terdaftar.',
                'Without __dict__, instances use less RAM and reject undeclared attributes.'
              ),
              t(
                '__slots__ hanya mengatur tata letak atribut, bukan menggantikan inisialisasi __init__.',
                '__slots__ only controls attribute storage layout; it does not replace __init__.'
              )
            ),
            qFill(
              'py_u14_l2_q4',
              t(
                'Lengkapi parameter @dataclass (Python 3.10+) agar kelas otomatis memakai __slots__.',
                'Complete the @dataclass flag (Python 3.10+) that auto-generates __slots__.'
              ),
              '@dataclass(frozen=True, ',
              '=True)',
              ['slots', 'packed', 'compact', 'fixed'],
              'slots',
              t(
                'Nama parameternya sama dengan kata utama pada atribut __slots__.',
                'The option name matches the core word in __slots__.'
              ),
              t(
                '@dataclass(frozen=True, slots=True) menghasilkan kelas imutabel sekaligus hemat memori.',
                '@dataclass(frozen=True, slots=True) creates an immutable and memory-lean class.'
              ),
              t(
                'Python 3.10 menambahkan parameter slots=True langsung pada dekorator @dataclass.',
                'Python 3.10 introduced slots=True directly on the @dataclass decorator.'
              )
            ),
            qPredict(
              'py_u14_l2_q5',
              t(
                'Apa yang terjadi jika kita menambah atribut baru z pada kelas ber-__slots__ ini?',
                'What happens when assigning a new attribute z on this __slots__ class?'
              ),
              'class Vec:\n    __slots__ = ("x", "y")\nv = Vec()\nv.z = 1',
              ['AttributeError', 'KeyError', 'TypeError', 'Berhasil tersimpan'],
              'AttributeError',
              t(
                'Atribut z tidak tercantum di __slots__ dan instance tidak memiliki __dict__.',
                'Attribute z is not listed in __slots__ and the instance has no __dict__.'
              ),
              t(
                'Python melempar AttributeError karena hanya atribut "x" dan "y" yang dialokasikan.',
                'Python raises AttributeError because only "x" and "y" slots are allocated.'
              ),
              t(
                'Menolak atribut tak terduga juga membantu mendeteksi salah ketik nama atribut sejak dini.',
                'Rejecting unknown attributes also helps catch attribute typos early.'
              )
            ),
          ],
        },
        {
          id: 'py_u14_l3',
          title: t('typing.Protocol & Structural Subtyping', 'typing.Protocol & Structural Subtyping'),
          subtitle: t(
            'Menulis kontrak antarmuka fleksibel tanpa hierarki pewarisan kaku.',
            'Define flexible interface contracts without rigid inheritance hierarchies.'
          ),
          questions: [
            qType(
              'py_u14_l3_q1',
              'python',
              t(
                'Ketik nama kelas induk dari modul typing untuk mendefinisikan protokol struktural.',
                'Type the base class from typing used to define a structural protocol.'
              ),
              ['Protocol'],
              t(
                'Nama kelasnya diawali huruf kapital P, persis dengan nama konsepnya.',
                'The class name starts with a capital P, matching the concept name.'
              ),
              t(
                'Mewarisi typing.Protocol menandai kelas sebagai antarmuka struktural bagi type checker.',
                'Subclassing typing.Protocol marks a class as a structural interface for type checkers.'
              ),
              t(
                'Periksa kapitalisasi: Protocol (bukan protocol atau Interface).',
                'Check capitalization: Protocol (not protocol or Interface).'
              ),
              {
                codePrefix: 'class Storage(',
                codeSuffix: '):\n    def save(self, data: str) -> None: ...',
                placeholder: 'Protocol',
                helperChips: ['Protocol', 'ABC', 'Generic'],
              }
            ),
            qArrange(
              'py_u14_l3_q2',
              t(
                'Susun impor Protocol dan runtime_checkable dari modul typing.',
                'Arrange the import of Protocol and runtime_checkable from typing.'
              ),
              ['from', 'typing', 'import', 'Protocol, runtime_checkable'],
              t(
                'Keduanya tersedia di modul standar typing sejak Python 3.8.',
                'Both symbols live in the standard typing module since Python 3.8.'
              ),
              t(
                'from typing import Protocol, runtime_checkable memungkinkan kontrak statis dan cek isinstance.',
                'from typing import Protocol, runtime_checkable enables static contracts and isinstance checks.'
              ),
              t(
                'Gunakan urutan standar: from typing import <simbol>.',
                'Use standard Python import order: from typing import <symbols>.'
              )
            ),
            qBug(
              'py_u14_l3_q3',
              t(
                'Ketuk baris yang gagal di runtime karena Protocol belum ditandai @runtime_checkable.',
                'Tap the line that fails at runtime because the Protocol lacks @runtime_checkable.'
              ),
              [
                'from typing import Protocol',
                'class Closable(Protocol):',
                '    def close(self) -> None: ...',
                'class FileObj:',
                '    def close(self) -> None: pass',
                'print(isinstance(FileObj(), Closable))',
              ],
              5,
              t(
                'Secara default, isinstance() terhadap Protocol memicu TypeError di runtime.',
                'By default, isinstance() against a Protocol raises TypeError at runtime.'
              ),
              t(
                'Baris 6 memicu TypeError kecuali Closable diberi dekorator @runtime_checkable.',
                'Line 6 raises TypeError unless Closable is decorated with @runtime_checkable.'
              ),
              t(
                'Tambahkan @runtime_checkable di atas Protocol bila butuh pemeriksaan isinstance() saat runtime.',
                'Add @runtime_checkable above a Protocol whenever runtime isinstance() checks are needed.'
              )
            ),
            qBool(
              'py_u14_l3_q4',
              t(
                'Evaluasi apakah kelas harus mewarisi Protocol secara eksplisit agar cocok secara statis.',
                'Evaluate whether a class must explicitly inherit from a Protocol to match it statically.'
              ),
              t(
                'Dengan typing.Protocol, sebuah kelas tetap lolos cek tipe tanpa perlu menulis class Foo(MyProtocol).',
                'With typing.Protocol, a class satisfies the type check without writing class Foo(MyProtocol).'
              ),
              true,
              t(
                'Itulah inti structural subtyping (static duck typing): yang diperiksa adalah bentuk metode.',
                'That is the core of structural subtyping (static duck typing): only method shape matters.'
              ),
              t(
                'Benar! Selama nama metode dan signature cocok, kelas otomatis memenuhi Protocol tersebut.',
                'True! As long as method names and signatures match, the class satisfies the Protocol.'
              ),
              t(
                'Tidak seperti ABC nominal, Protocol tidak memaksa hubungan pewarisan langsung.',
                'Unlike nominal ABCs, Protocol does not require explicit inheritance.'
              )
            ),
            qMulti(
              'py_u14_l3_q5',
              t(
                'Pilih SEMUA alasan memilih typing.Protocol dibanding ABC (Abstract Base Class).',
                'Select ALL reasons to choose typing.Protocol over an ABC (Abstract Base Class).'
              ),
              [
                ['a', 'Menerima kelas pihak ketiga tanpa mengubah pewarisannya', 'Accepts third-party classes without modifying inheritance'],
                ['b', 'Mengurangi keterikatan (coupling) antar modul', 'Reduces coupling between modules'],
                ['c', 'Otomatis menyediakan implementasi metode konkret', 'Automatically shares concrete method implementations'],
                ['d', 'Memudahkan pembuatan objek tiruan (fake) saat unit test', 'Makes lightweight test fakes easy to create'],
              ],
              ['a', 'b', 'd'],
              t(
                'Protocol unggul untuk kontrak longgar dan kelas eksternal; ABC cocok bila berbagi kode dasar.',
                'Protocol shines for loose contracts and external types; ABC fits shared base logic.'
              ),
              t(
                'Protocol mendukung kelas pihak ketiga, menjaga modul decoupled, dan memudahkan stub testing.',
                'Protocol works with third-party classes, keeps modules decoupled, and simplifies test fakes.'
              ),
              t(
                'Jika butuh berbagi implementasi metode dasar, gunakan ABC; Protocol berfokus pada kontrak bentuk.',
                'Use an ABC when sharing concrete base methods; Protocol focuses on structural contracts.'
              )
            ),
          ],
        },
        {
          id: 'py_u14_l4',
          title: t('Ujian Unit: Dataclass, Protocol & Slots', 'Unit Checkpoint: Dataclasses, Protocols & Slots'),
          subtitle: t(
            'Gabungkan model data imutabel, slots, dan kontrak Protocol yang rapi.',
            'Combine immutable data models, slots, and clean Protocol contracts.'
          ),
          questions: [
            qMatch(
              'py_u14_l4_q1',
              t(
                'Cocokkan konsep pemodelan Python dengan kasus penggunaan terbaiknya.',
                'Match each Python modeling tool with its best use case.'
              ),
              [
                ['@dataclass(frozen=True)', 'Value object imutabel', 'Immutable value object'],
                ['__slots__', 'Hemat RAM jutaan objek', 'Memory efficiency for many objects'],
                ['typing.Protocol', 'Kontrak duck typing statis', 'Static duck-typing contract'],
                ['default_factory', 'Inisialisasi field mutable aman', 'Safe mutable field initialization'],
              ],
              t(
                'Kaitkan setiap fitur dengan masalah utama yang diselesaikannya.',
                'Connect each feature to the specific engineering problem it solves.'
              ),
              t(
                'Kombinasi dataclass, slots, dan Protocol menghasilkan kode Python yang ekspresif sekaligus efisien.',
                'Combining dataclass, slots, and Protocol yields expressive yet efficient Python code.'
              ),
              t(
                'Tinjau kembali fungsi masing-masing alat agar tepat memilih saat merancang sistem.',
                'Review each tool role so you pick the right abstraction when designing models.'
              )
            ),
            qPredict(
              'py_u14_l4_q2',
              t(
                'Apa output dari potongan kode menggunakan dataclasses.replace() ini?',
                'What does this snippet using dataclasses.replace() print?'
              ),
              'from dataclasses import dataclass, replace\n@dataclass(frozen=True)\nclass Conf:\n    port: int = 8000\nc1 = Conf()\nc2 = replace(c1, port=9000)\nprint(c1.port, c2.port)',
              ['8000 9000', '9000 9000', '8000 8000', 'FrozenInstanceError'],
              '8000 9000',
              t(
                'replace() membuat salinan baru dengan perubahan tanpa memodifikasi instance asli.',
                'replace() returns a new copy with updated fields without mutating the original.'
              ),
              t(
                'c1 tetap bernilai port 8000, sedangkan c2 adalah instance baru dengan port 9000.',
                'c1 retains port 8000 while c2 is a brand-new instance with port 9000.'
              ),
              t(
                'replace() adalah cara idiomatik memperbarui frozen dataclass secara imutabel.',
                'replace() is the idiomatic way to derive updated copies of frozen dataclasses.'
              )
            ),
            qBug(
              'py_u14_l4_q3',
              t(
                'Ketuk baris yang melanggar aturan urutan field pada @dataclass.',
                'Tap the line that violates @dataclass field ordering rules.'
              ),
              [
                'from dataclasses import dataclass',
                '@dataclass',
                'class Task:',
                '    done: bool = False',
                '    title: str',
              ],
              4,
              t(
                'Field tanpa nilai default tidak boleh diletakkan setelah field yang memiliki default.',
                'A field without a default value cannot follow a field that has a default.'
              ),
              t(
                'Baris 5 memicu TypeError karena title tanpa default berada setelah done = False.',
                'Line 5 raises TypeError because non-default title follows done = False.'
              ),
              t(
                'Letakkan field wajib di atas field ber-default, atau aktifkan kw_only=True.',
                'Place required fields before defaulted fields, or enable kw_only=True.'
              )
            ),
            qType(
              'py_u14_l4_q4',
              'python',
              t(
                'Ketik dekorator untuk menjadikan sebuah Protocol dapat dicek dengan isinstance() di runtime.',
                'Type the decorator that enables runtime isinstance() checks on a Protocol.'
              ),
              ['@runtime_checkable'],
              t(
                'Gabungan kata runtime dan checkable dengan garis bawah dan awalan @.',
                'Combine runtime and checkable with an underscore and a leading @.'
              ),
              t(
                '@runtime_checkable mengizinkan isinstance(obj, MyProtocol) memeriksa keberadaan atribut/metode.',
                '@runtime_checkable lets isinstance(obj, MyProtocol) verify method/attribute presence.'
              ),
              t(
                'Periksa ejaan: @runtime_checkable (dengan huruf e di checkable).',
                'Check spelling: @runtime_checkable (with an e in checkable).'
              ),
              {
                codeSuffix: '\nclass Reader(Protocol):\n    def read(self) -> str: ...',
                placeholder: '@runtime_checkable',
                helperChips: ['@', 'runtime_checkable'],
              }
            ),
            qMulti(
              'py_u14_l4_q5',
              t(
                'Pilih SEMUA syarat agar instance @dataclass dapat dipakai sebagai kunci dict atau anggota set.',
                'Select ALL conditions needed for a @dataclass instance to be used as a dict key or set member.'
              ),
              [
                ['a', 'Menetapkan frozen=True pada @dataclass', 'Setting frozen=True on @dataclass'],
                ['b', 'Semua field-nya bertipe hashable (seperti str, int, tuple)', 'All fields are hashable types (str, int, tuple)'],
                ['c', 'Memiliki field bertipe list mutable', 'Containing a mutable list field'],
                ['d', 'Menjaga eq=True (nilai bawaan)', 'Keeping eq=True (the default)'],
              ],
              ['a', 'b', 'd'],
              t(
                'Objek hashable di Python harus imutabel, mendukung __eq__, dan seluruh komponennya hashable.',
                'Hashable objects in Python must be immutable, support __eq__, and hold hashable fields.'
              ),
              t(
                'frozen=True + eq=True menghasilkan __hash__ otomatis, asalkan tidak ada field mutable seperti list.',
                'frozen=True + eq=True auto-generates __hash__ provided no unhashable field like list exists.'
              ),
              t(
                'Ganti list menjadi tuple bila ingin frozen dataclass tetap bisa di-hash.',
                'Use tuple instead of list if a frozen dataclass must remain hashable.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'py_u15',
      title: t('Concurrency & Ekosistem', 'Concurrency & Ecosystem'),
      description: t(
        'Pilih ThreadPoolExecutor vs ProcessPoolExecutor secara tepat, isolasi proyek memakai venv, dan konfigurasi pyproject.toml.',
        'Pick ThreadPoolExecutor vs ProcessPoolExecutor wisely, isolate projects with venv, and configure pyproject.toml.'
      ),
      cheatTitle: t(
        'Ringkasan Python Unit 15: Concurrency & Ekosistem',
        'Python Unit 15 Cheat Sheet: Concurrency & Ecosystem'
      ),
      rules: [
        {
          title: t('ThreadPoolExecutor untuk I/O', 'ThreadPoolExecutor for I/O'),
          description: t(
            'Gunakan thread pool untuk tugas menunggu I/O seperti file atau permintaan HTTP.',
            'Use a thread pool for I/O-bound workloads like files or HTTP requests.'
          ),
          syntax: 'with ThreadPoolExecutor(max_workers=4) as pool:',
        },
        {
          title: t('ProcessPoolExecutor untuk CPU', 'ProcessPoolExecutor for CPU'),
          description: t(
            'ProcessPoolExecutor melewati GIL dengan proses terpisah untuk komputasi berat CPU.',
            'ProcessPoolExecutor bypasses the GIL with separate processes for CPU-bound work.'
          ),
          syntax: 'with ProcessPoolExecutor() as pool:\n    res = list(pool.map(fn, items))',
        },
        {
          title: t('Isolasi Proyek dengan venv', 'Project Isolation with venv'),
          description: t(
            'Modul venv membuat lingkungan Python terisolasi agar dependensi antar proyek tidak bentrok.',
            'The venv module creates an isolated Python environment to avoid dependency conflicts.'
          ),
          syntax: 'python -m venv .venv',
        },
        {
          title: t('Standar pyproject.toml', 'Standard pyproject.toml'),
          description: t(
            'pyproject.toml (PEP 621) menyatukan metadata proyek, dependensi, dan konfigurasi tool.',
            'pyproject.toml (PEP 621) centralizes project metadata, dependencies, and tool settings.'
          ),
          syntax: '[project]\nname = "bitloop-cli"\nversion = "1.0.0"',
        },
      ],
      exampleTitle: t('Eksekusi Paralel dengan Pool', 'Parallel Execution with Pool'),
      exampleCode:
        'from concurrent.futures import ThreadPoolExecutor\n\ndef double(n: int) -> int:\n    return n * 2\n\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    out = list(pool.map(double, [1, 2, 3]))\nprint(out)',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'py_u15_l1',
          title: t('ThreadPoolExecutor & Future', 'ThreadPoolExecutor & Futures'),
          subtitle: t(
            'Menjalankan banyak pekerjaan I/O secara bersamaan dengan API concurrent.futures.',
            'Run concurrent I/O tasks cleanly with the concurrent.futures API.'
          ),
          questions: [
            qArrange(
              'py_u15_l1_q1',
              t(
                'Susun impor ThreadPoolExecutor dari modul concurrent.futures.',
                'Arrange the import for ThreadPoolExecutor from concurrent.futures.'
              ),
              ['from', 'concurrent.futures', 'import', 'ThreadPoolExecutor'],
              t(
                'Modul pustaka standar untuk executor pool adalah concurrent.futures.',
                'The standard library module for executor pools is concurrent.futures.'
              ),
              t(
                'from concurrent.futures import ThreadPoolExecutor menyediakan pool thread berbasis context manager.',
                'from concurrent.futures import ThreadPoolExecutor gives a context-managed thread pool.'
              ),
              t(
                'Perhatikan tanda titik antara concurrent dan futures.',
                'Notice the dot separating concurrent and futures.'
              )
            ),
            qFill(
              'py_u15_l1_q2',
              t(
                'Lengkapi metode pada objek Future untuk mengambil hasil eksekusi tugas.',
                'Complete the Future method that retrieves the task result.'
              ),
              'future = pool.submit(fetch_data, 7)\nvalue = future.',
              '()',
              ['result', 'value', 'await', 'join'],
              'result',
              t(
                'Metode ini memblokir hingga pekerjaan selesai lalu mengembalikan nilai fungsi.',
                'This method waits until the task finishes and returns the function output.'
              ),
              t(
                'future.result() mengambil nilai balik atau melempar ulang exception yang terjadi di worker.',
                'future.result() returns the computed value or re-raises any worker exception.'
              ),
              t(
                'Di concurrent.futures, gunakan future.result() (bukan .value() atau .join()).',
                'In concurrent.futures, call future.result() rather than .value() or .join().'
              )
            ),
            qPredict(
              'py_u15_l1_q3',
              t(
                'Apa output dari pool.map() pada potongan ThreadPoolExecutor berikut?',
                'What does pool.map() output in this ThreadPoolExecutor snippet?'
              ),
              'from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(2) as p:\n    res = list(p.map(lambda x: x + 1, [3, 1, 2]))\nprint(res)',
              ['[4, 2, 3]', '[2, 3, 4]', '[3, 1, 2]', 'Generator'],
              '[4, 2, 3]',
              t(
                'pool.map() selalu mempertahankan urutan hasil sesuai urutan input aslinya.',
                'pool.map() always preserves result order matching the original input order.'
              ),
              t(
                'Meskipun thread selesai di waktu berbeda, pool.map() mengembalikan [4, 2, 3] sesuai [3, 1, 2].',
                'Even if threads finish out of order, pool.map() yields [4, 2, 3] matching [3, 1, 2].'
              ),
              t(
                'Jika ingin hasil berdasarkan siapa yang selesai lebih dulu, gunakan as_completed().',
                'Use as_completed() if you want results in completion order instead of input order.'
              )
            ),
            qBool(
              'py_u15_l1_q4',
              t(
                'Evaluasi kesesuaian ThreadPoolExecutor untuk operasi I/O jaringan atau pembacaan disk.',
                'Evaluate whether ThreadPoolExecutor fits network I/O or disk-reading workloads.'
              ),
              t(
                'ThreadPoolExecutor efektif untuk tugas I/O-bound karena thread melepas GIL saat menunggu I/O.',
                'ThreadPoolExecutor is effective for I/O-bound tasks because threads release the GIL while waiting.'
              ),
              true,
              t(
                'GIL hanya mengunci eksekusi bytecode CPU Python, bukan waktu tunggu socket atau file.',
                'The GIL only serializes Python bytecode execution, not socket or file wait time.'
              ),
              t(
                'Benar! Saat satu thread menunggu respons I/O, thread lain dapat langsung bekerja.',
                'True! While one thread waits on I/O, other threads run concurrently.'
              ),
              t(
                'Untuk komputasi murni Python yang berat CPU, pilih ProcessPoolExecutor, bukan thread.',
                'For heavy pure-Python CPU computation, choose ProcessPoolExecutor instead of threads.'
              )
            ),
            qType(
              'py_u15_l1_q5',
              'python',
              t(
                'Ketik metode pool yang mengirim satu tugas dan langsung mengembalikan objek Future.',
                'Type the pool method that schedules one callable and returns a Future immediately.'
              ),
              ['pool.submit(work, 5)'],
              t(
                'Gunakan pool.submit diikuti fungsi work dan argumen 5.',
                'Use pool.submit with the function work and argument 5.'
              ),
              t(
                'pool.submit(work, 5) menjadwalkan work(5) secara asinkron dan mengembalikan Future.',
                'pool.submit(work, 5) schedules work(5) asynchronously and returns a Future.'
              ),
              t(
                'Jangan panggil work(5) langsung di dalam submit; pisahkan fungsi dan argumennya dengan koma.',
                'Do not call work(5) inside submit; pass the function and argument separated by a comma.'
              ),
              {
                codePrefix: 'fut = ',
                placeholder: 'pool.submit(work, 5)',
                helperChips: ['pool.', 'submit', '(', 'work', ',', '5', ')'],
              }
            ),
          ],
        },
        {
          id: 'py_u15_l2',
          title: t('ProcessPoolExecutor & CPU-Bound', 'ProcessPoolExecutor & CPU-Bound'),
          subtitle: t(
            'Memanfaatkan banyak core CPU sekaligus melewati batasan GIL.',
            'Leverage multiple CPU cores and bypass the GIL safely.'
          ),
          questions: [
            qBug(
              'py_u15_l2_q1',
              t(
                'Ketuk baris yang membuat tugas langsung dieksekusi di thread utama alih-alih dikirim ke worker.',
                'Tap the line that executes the task eagerly on the main process instead of submitting it.'
              ),
              [
                'from concurrent.futures import ProcessPoolExecutor',
                'def calc(n): return n * n',
                'if __name__ == "__main__":',
                '    with ProcessPoolExecutor() as pool:',
                '        fut = pool.submit(calc(9))',
              ],
              4,
              t(
                'pool.submit menerima objek fungsi (calc) dan argumennya terpisah, bukan hasil panggilan calc(9).',
                'pool.submit expects the callable (calc) and its args separately, not calc(9).'
              ),
              t(
                'Baris 5 memanggil calc(9) dulu lalu mengirim angka 81 ke submit; seharusnya pool.submit(calc, 9).',
                'Line 5 invokes calc(9) first and passes 81 to submit; it must be pool.submit(calc, 9).'
              ),
              t(
                'Selalu kirim referensi fungsi dan argumen terpisah: pool.submit(calc, 9).',
                'Always pass the function reference and arguments separately: pool.submit(calc, 9).'
              )
            ),
            qMatch(
              'py_u15_l2_q2',
              t(
                'Cocokkan jenis beban kerja dengan alat konkurensi Python yang paling tepat.',
                'Match each workload type with the most suitable Python concurrency tool.'
              ),
              [
                ['Kompresi gambar berat', 'ProcessPoolExecutor', 'ProcessPoolExecutor'],
                ['50 request HTTP paralel', 'asyncio atau ThreadPool', 'asyncio or ThreadPool'],
                ['Akses berkas blocking lama', 'ThreadPoolExecutor', 'ThreadPoolExecutor'],
                ['Kunci bytecode CPython', 'GIL (Global Interpreter Lock)', 'GIL (Global Interpreter Lock)'],
              ],
              t(
                'Bedakan beban berat CPU (butuh banyak core) dari beban menunggu I/O.',
                'Distinguish CPU-heavy work (needs multiple cores) from I/O waiting.'
              ),
              t(
                'ProcessPoolExecutor cocok untuk tugas CPU-bound, sedangkan thread/asyncio unggul di I/O-bound.',
                'ProcessPoolExecutor fits CPU-bound work, whereas threads and asyncio excel at I/O-bound tasks.'
              ),
              t(
                'Ingat: CPython GIL membatasi satu thread CPU Python sekaligus, sehingga CPU-bound butuh proses terpisah.',
                'Remember: the CPython GIL runs one Python bytecode thread at a time, so CPU work needs processes.'
              )
            ),
            qMulti(
              'py_u15_l2_q3',
              t(
                'Pilih SEMUA syarat penting saat memakai ProcessPoolExecutor di Windows dan macOS.',
                'Select ALL key requirements when using ProcessPoolExecutor on Windows and macOS.'
              ),
              [
                ['a', 'Bungkus entry point dengan if __name__ == "__main__":', 'Guard the entry point with if __name__ == "__main__":'],
                ['b', 'Fungsi dan argumen harus bisa di-pickle (top-level)', 'Functions and arguments must be picklable (top-level)'],
                ['c', 'Wajib memakai lambda lokal di dalam pool.map()', 'Must pass local lambdas into pool.map()'],
                ['d', 'Tutup pool rapi dengan blok with', 'Cleanly shut down the pool with a with block'],
              ],
              ['a', 'b', 'd'],
              t(
                'Mode spawn mengimpor ulang modul di proses anak dan mengirim data lewat pickle.',
                'The spawn start method re-imports the module in child processes and pickles tasks.'
              ),
              t(
                'Penjaga __main__, objek picklable, dan blok with mencegah spawn tak terbatas dan error pickle.',
                'A __main__ guard, picklable top-level callables, and with blocks prevent spawn loops and pickle errors.'
              ),
              t(
                'Fungsi lambda tidak bisa di-pickle lintas proses; definisikan fungsi top-level dengan def.',
                'Lambda functions cannot be pickled across processes; define a top-level function with def.'
              )
            ),
            qFill(
              'py_u15_l2_q4',
              t(
                'Lengkapi penjaga wajib sebelum membuat ProcessPoolExecutor agar proses anak tidak spawn berulang.',
                'Complete the required guard before starting ProcessPoolExecutor to prevent recursive spawning.'
              ),
              'if __name__ == "',
              '":\n    run_pool()',
              ['__main__', 'main', '__init__', '__worker__'],
              '__main__',
              t(
                'Saat file dijalankan langsung, Python mengisi __name__ dengan string dunder main.',
                'When a script runs directly, Python sets __name__ to the dunder main string.'
              ),
              t(
                'if __name__ == "__main__": memastikan hanya proses utama yang membuat ProcessPoolExecutor.',
                'if __name__ == "__main__": ensures only the parent process spawns the ProcessPoolExecutor.'
              ),
              t(
                'Pastikan memakai dua garis bawah di kedua sisi: "__main__".',
                'Make sure to include double underscores on both sides: "__main__".'
              )
            ),
            qPredict(
              'py_u15_l2_q5',
              t(
                'Apa output dari potongan berikut karena setiap proses anak memiliki memori terpisah?',
                'What does this snippet print given that child processes have isolated memory?'
              ),
              'count = 0\ndef bump(_):\n    global count\n    count += 1\n    return count\n# dijalankan di 2 proses anak\nprint(count)',
              ['0', '2', '1', 'NameError'],
              '0',
              t(
                'Proses anak tidak berbagi variabel global secara langsung dengan proses induk.',
                'Child processes do not share global variables in memory with the parent process.'
              ),
              t(
                'Variabel count di proses induk tetap 0 karena perubahan hanya terjadi di memori proses anak.',
                'count in the parent remains 0 because mutations happen only inside each child process memory.'
              ),
              t(
                'Untuk mengumpulkan hasil dari ProcessPoolExecutor, ambil nilai return dari Future atau pool.map().',
                'To collect results from ProcessPoolExecutor, read return values from Futures or pool.map().'
              )
            ),
          ],
        },
        {
          id: 'py_u15_l3',
          title: t('venv & pyproject.toml', 'venv & pyproject.toml'),
          subtitle: t(
            'Mengisolasi dependensi proyek dan menulis konfigurasi paket standar PEP 621.',
            'Isolate project dependencies and write standard PEP 621 package metadata.'
          ),
          questions: [
            qType(
              'py_u15_l3_q1',
              'python',
              t(
                'Ketik perintah terminal untuk membuat lingkungan virtual di folder .venv memakai modul bawaan.',
                'Type the command to create a virtual environment in .venv using the built-in module.'
              ),
              ['python -m venv .venv', 'python3 -m venv .venv'],
              t(
                'Gunakan bendera -m venv diikuti nama direktori target .venv.',
                'Use the -m venv flag followed by the target directory .venv.'
              ),
              t(
                'python -m venv .venv membuat salinan interpreter terisolasi lengkap dengan pip sendiri.',
                'python -m venv .venv creates an isolated interpreter environment with its own pip.'
              ),
              t(
                'Periksa urutan perintah: python -m venv .venv.',
                'Check command order: python -m venv .venv.'
              ),
              {
                placeholder: 'python -m venv .venv',
                helperChips: ['python', '-m', 'venv', '.venv'],
              }
            ),
            qArrange(
              'py_u15_l3_q2',
              t(
                'Susun bagian dasar [project] pada berkas pyproject.toml.',
                'Arrange the basic [project] section of a pyproject.toml file.'
              ),
              ['[project]', 'name = "app"', 'version = "1.0.0"', 'requires-python = ">=3.11"'],
              t(
                'Awali dengan header tabel [project], diikuti pasangan kunci = nilai.',
                'Start with the [project] table header, followed by key = value pairs.'
              ),
              t(
                'Tabel [project] dalam pyproject.toml mengikuti spesifikasi standar PEP 621.',
                'The [project] table in pyproject.toml follows the standard PEP 621 specification.'
              ),
              t(
                'Header [project] harus berada di baris paling atas sebelum field name dan version.',
                'The [project] header must come first before name and version fields.'
              )
            ),
            qBug(
              'py_u15_l3_q3',
              t(
                'Ketuk baris yang keliru secara format TOML pada berkas pyproject.toml ini.',
                'Tap the line with invalid TOML syntax in this pyproject.toml snippet.'
              ),
              [
                '[project]',
                'name = "tracker"',
                'version = "0.2.0"',
                'dependencies = ["httpx", "pydantic",]',
                'requires-python: ">=3.11"',
              ],
              4,
              t(
                'TOML memakai tanda sama dengan (=) untuk menetapkan nilai, bukan titik dua (:).',
                'TOML assigns values with an equals sign (=), not a YAML-style colon (:).'
              ),
              t(
                'Baris 5 memakai titik dua seperti YAML; di TOML harus requires-python = ">=3.11".',
                'Line 5 uses a YAML colon; valid TOML requires requires-python = ">=3.11".'
              ),
              t(
                'Ingat perbedaan sintaks TOML dan YAML: TOML selalu menggunakan kunci = nilai.',
                'Remember TOML vs YAML syntax: TOML always uses key = value.'
              )
            ),
            qBool(
              'py_u15_l3_q4',
              t(
                'Evaluasi praktik memasukkan folder .venv ke dalam repositori Git.',
                'Evaluate the practice of committing the .venv directory to a Git repository.'
              ),
              t(
                'Folder .venv sebaiknya ditambahkan ke .gitignore dan tidak di-commit ke repositori Git.',
                'The .venv folder should be listed in .gitignore and never committed to Git.'
              ),
              true,
              t(
                'Lingkungan virtual berisi biner spesifik OS dan dapat dibuat ulang dari pyproject.toml.',
                'Virtual environments contain OS-specific binaries and are reproducible from pyproject.toml.'
              ),
              t(
                'Benar! Commit pyproject.toml atau lockfile, lalu abaikan .venv melalui .gitignore.',
                'True! Commit pyproject.toml or lockfiles, and ignore .venv in .gitignore.'
              ),
              t(
                'Jangan simpan .venv di Git karena ukurannya besar dan tidak portabel antar sistem operasi.',
                'Never track .venv in Git because it is huge and non-portable across operating systems.'
              )
            ),
            qMulti(
              'py_u15_l3_q5',
              t(
                'Pilih SEMUA hal yang lazim dikonfigurasi di dalam pyproject.toml modern.',
                'Select ALL items commonly configured inside a modern pyproject.toml.'
              ),
              [
                ['a', 'Metadata paket dan daftar dependencies', 'Package metadata and dependencies'],
                ['b', 'Konfigurasi tool seperti [tool.pytest] dan [tool.ruff]', 'Tool settings like [tool.pytest] and [tool.ruff]'],
                ['c', 'Backend build di bagian [build-system]', 'Build backend under [build-system]'],
                ['d', 'Kata sandi produksi dan API key rahasia', 'Production passwords and secret API keys'],
              ],
              ['a', 'b', 'c'],
              t(
                'pyproject.toml di-commit ke Git sehingga tidak boleh berisi kredensial rahasia.',
                'pyproject.toml is committed to Git and must never hold secret credentials.'
              ),
              t(
                'pyproject.toml menyatukan [build-system], [project], dan tabel [tool.*] dalam satu berkas.',
                'pyproject.toml unifies [build-system], [project], and [tool.*] tables in one file.'
              ),
              t(
                'Simpan rahasia di variabel lingkungan (.env lokal yang diabaikan Git), bukan di pyproject.toml.',
                'Store secrets in environment variables (gitignored local .env), never in pyproject.toml.'
              )
            ),
          ],
        },
        {
          id: 'py_u15_l4',
          title: t('Ujian Unit: Concurrency & Ekosistem', 'Unit Checkpoint: Concurrency & Ecosystem'),
          subtitle: t(
            'Verifikasi kemampuan memilih executor yang tepat dan menata proyek Python modern.',
            'Verify your ability to pick the right executor and structure modern Python projects.'
          ),
          questions: [
            qMatch(
              'py_u15_l4_q1',
              t(
                'Cocokkan bagian atau alat ekosistem Python dengan perannya.',
                'Match each Python ecosystem component with its role.'
              ),
              [
                ['venv', 'Isolasi dependensi per proyek', 'Per-project dependency isolation'],
                ['pyproject.toml', 'Deklarasi metadata & build', 'Metadata and build declaration'],
                ['ThreadPoolExecutor', 'Konkurensi I/O-bound', 'I/O-bound concurrency'],
                ['ProcessPoolExecutor', 'Paralelisme multi-core CPU', 'Multi-core CPU parallelism'],
              ],
              t(
                'Hubungkan alat proyek dengan tugas isolasi/konfigurasi dan pool dengan jenis beban kerja.',
                'Link project tools to isolation/config and pools to their target workload.'
              ),
              t(
                'Memahami ekosistem dan model konkurensi memastikan aplikasi Python siap produksi.',
                'Mastering ecosystem tools and concurrency models prepares Python apps for production.'
              ),
              t(
                'Periksa kembali perbedaan ThreadPool (I/O) dan ProcessPool (CPU).',
                'Review ThreadPool (I/O) versus ProcessPool (CPU) once more.'
              )
            ),
            qPredict(
              'py_u15_l4_q2',
              t(
                'Apa output dari pemanggilan as_completed() pada contoh berikut?',
                'What does this snippet using submit() and result() print?'
              ),
              'from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(2) as p:\n    f1 = p.submit(pow, 2, 3)\n    f2 = p.submit(pow, 3, 2)\n    print(f1.result() + f2.result())',
              ['17', '12', '15', '18'],
              '17',
              t(
                'pow(2, 3) adalah 2 pangkat 3 (= 8), dan pow(3, 2) adalah 3 pangkat 2 (= 9).',
                'pow(2, 3) computes 2 cubed (8), and pow(3, 2) computes 3 squared (9).'
              ),
              t(
                'f1.result() bernilai 8 dan f2.result() bernilai 9, sehingga 8 + 9 mencetak 17.',
                'f1.result() returns 8 and f2.result() returns 9, so 8 + 9 prints 17.'
              ),
              t(
                'Hitung masing-masing pow(base, exp): 2**3 = 8 dan 3**2 = 9.',
                'Evaluate each pow(base, exp): 2**3 = 8 and 3**2 = 9.'
              )
            ),
            qBug(
              'py_u15_l4_q3',
              t(
                'Ketuk baris yang menyebabkan kebocoran thread karena pool tidak ditutup.',
                'Tap the line that risks leaking worker threads because the pool is never shut down.'
              ),
              [
                'from concurrent.futures import ThreadPoolExecutor',
                'def run_jobs():',
                '    pool = ThreadPoolExecutor(max_workers=4)',
                '    fut = pool.submit(len, "bitloop")',
                '    return fut.result()',
              ],
              2,
              t(
                'Pembuatan ThreadPoolExecutor tanpa blok with atau shutdown() meninggalkan worker aktif.',
                'Creating ThreadPoolExecutor without a with block or shutdown() leaves workers alive.'
              ),
              t(
                'Baris 3 tidak memakai blok with sehingga pool.shutdown() tidak pernah dipanggil.',
                'Line 3 omits a with block, so pool.shutdown() is never invoked automatically.'
              ),
              t(
                'Selalu bungkus executor dengan blok with ThreadPoolExecutor(...) as pool:.',
                'Always wrap executors in a with ThreadPoolExecutor(...) as pool: block.'
              )
            ),
            qType(
              'py_u15_l4_q4',
              'python',
              t(
                'Ketik nama kunci TOML di bawah [project] untuk mendaftarkan paket yang dibutuhkan aplikasi.',
                'Type the TOML key under [project] that lists required runtime packages.'
              ),
              ['dependencies'],
              t(
                'Kata bahasa Inggris berbentuk jamak untuk daftar pustaka ketergantungan proyek.',
                'The plural English word for required project libraries.'
              ),
              t(
                'dependencies = ["requests>=2.31"] adalah kunci resmi PEP 621 di pyproject.toml.',
                'dependencies = ["requests>=2.31"] is the official PEP 621 key in pyproject.toml.'
              ),
              t(
                'Periksa ejaan: dependencies (bukan requires atau packages).',
                'Check spelling: dependencies (not requires or packages).'
              ),
              {
                codePrefix: '[project]\n',
                codeSuffix: ' = ["httpx>=0.27"]',
                placeholder: 'dependencies',
                helperChips: ['dependencies', 'version', 'name'],
              }
            ),
            qMulti(
              'py_u15_l4_q5',
              t(
                'Pilih SEMUA pernyataan yang benar mengenai concurrent.futures.',
                'Select ALL true statements about concurrent.futures.'
              ),
              [
                ['a', 'ThreadPoolExecutor dan ProcessPoolExecutor berbagi API submit/map yang sama', 'ThreadPoolExecutor and ProcessPoolExecutor share the same submit/map API'],
                ['b', 'Keluar dari blok with menunggu seluruh tugas selesai (shutdown(wait=True))', 'Exiting a with block waits for pending tasks (shutdown(wait=True))'],
                ['c', 'Exception dari worker hilang diam-diam meski future.result() dipanggil', 'Worker exceptions vanish silently even when future.result() is called'],
                ['d', 'max_workers membatasi jumlah worker bersamaan di pool', 'max_workers caps the number of concurrent workers in the pool'],
              ],
              ['a', 'b', 'd'],
              t(
                'Exception di dalam worker disimpan di objek Future dan dilempar saat .result() dipanggil.',
                'Worker exceptions are captured on the Future and re-raised when .result() is called.'
              ),
              t(
                'API seragam, shutdown otomatis oleh with, dan kontrol max_workers adalah kekuatan concurrent.futures.',
                'A unified API, automatic with shutdown, and max_workers throttling define concurrent.futures.'
              ),
              t(
                'Ingat bahwa future.result() selalu melempar ulang error yang terjadi di dalam worker.',
                'Remember that future.result() always propagates exceptions raised inside a worker.'
              )
            ),
          ],
        },
      ],
    }),
    buildUnit({
      id: 'py_u16',
      title: t('Ujian Final Python', 'Python Final Exam'),
      description: t(
        'Tantangan akhir lintas seluruh 16 unit Python: struktur data, generator, async, I/O, dataclass, Protocol, dan konkurensi.',
        'Comprehensive final challenge across all 16 Python units: data structures, generators, async, I/O, dataclasses, Protocols, and concurrency.'
      ),
      cheatTitle: t(
        'Ringkasan Final Python: Pola Produksi',
        'Python Final Cheat Sheet: Production Patterns'
      ),
      rules: [
        {
          title: t('Data Model Imutabel', 'Immutable Data Models'),
          description: t(
            'Gabungkan frozen=True dan slots=True untuk value object aman dan ringan.',
            'Combine frozen=True and slots=True for safe, memory-lean value objects.'
          ),
          syntax: '@dataclass(frozen=True, slots=True)\nclass Event: id: int',
        },
        {
          title: t('I/O Aman & Portabel', 'Safe Portable I/O'),
          description: t(
            'Gunakan pathlib.Path bersama blok with dan encoding="utf-8".',
            'Pair pathlib.Path with with blocks and explicit encoding="utf-8".'
          ),
          syntax: 'with Path("out.json").open("w", encoding="utf-8") as f:',
        },
        {
          title: t('Kontrak Struktural', 'Structural Contracts'),
          description: t(
            'Definisikan typing.Protocol untuk dependensi longgar yang mudah diuji.',
            'Define typing.Protocol for loosely coupled, easily testable dependencies.'
          ),
          syntax: 'class Repo(Protocol):\n    def get(self, k: str) -> str: ...',
        },
        {
          title: t('Konkurensi Tepat Sasaran', 'Right-Sized Concurrency'),
          description: t(
            'Pilih asyncio/ThreadPool untuk I/O-bound dan ProcessPool untuk CPU-bound.',
            'Choose asyncio/ThreadPool for I/O-bound work and ProcessPool for CPU-bound work.'
          ),
          syntax: 'with ThreadPoolExecutor(max_workers=4) as pool:',
        },
      ],
      exampleTitle: t('Arsitektur Ringkas Python Produksi', 'Compact Production Python Architecture'),
      exampleCode:
        'from dataclasses import dataclass\nfrom pathlib import Path\nimport json\n\n@dataclass(frozen=True, slots=True)\nclass Job:\n    name: str\n\nraw = json.dumps({"name": "sync"})\njob = Job(**json.loads(raw))\nprint(job.name)',
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'py_u16_l1',
          title: t('Final Bagian 1: Inti & Struktur Data', 'Final Part 1: Core & Data Structures'),
          subtitle: t(
            'Menguji penguasaan comprehension, slicing, scope, dan OOP Python.',
            'Test mastery of comprehensions, slicing, scoping, and Python OOP.'
          ),
          questions: [
            qPredict(
              'py_u16_l1_q1',
              t(
                'Apa output dari dictionary comprehension berikut?',
                'What does this dictionary comprehension print?'
              ),
              'nums = [1, 2, 3, 4]\nevens = {n: n * n for n in nums if n % 2 == 0}\nprint(evens)',
              ['{2: 4, 4: 16}', '{1: 1, 3: 9}', '[4, 16]', '{2: 2, 4: 4}'],
              '{2: 4, 4: 16}',
              t(
                'Filter if n % 2 == 0 hanya mengambil angka genap 2 dan 4 lalu memetakan ke kuadratnya.',
                'The filter if n % 2 == 0 keeps only even numbers 2 and 4 and maps them to their squares.'
              ),
              t(
                'Untuk n=2 hasilnya 2:4 dan untuk n=4 hasilnya 4:16, sehingga terbentuk {2: 4, 4: 16}.',
                'For n=2 it yields 2:4 and for n=4 it yields 4:16, producing {2: 4, 4: 16}.'
              ),
              t(
                'Periksa kondisi filter genap (n % 2 == 0) dan bentuk nilai kuadrat (n * n).',
                'Check both the even filter (n % 2 == 0) and the squared value expression (n * n).'
              )
            ),
            qBug(
              'py_u16_l1_q2',
              t(
                'Ketuk baris yang menyimpan jebakan mutable default argument pada fungsi Python.',
                'Tap the line containing Python classic mutable default argument trap.'
              ),
              [
                'def add_tag(tag, bucket=[]):',
                '    bucket.append(tag)',
                '    return bucket',
                'print(add_tag("a"))',
                'print(add_tag("b"))',
              ],
              0,
              t(
                'Nilai default [] dievaluasi satu kali saat fungsi didefinisikan, bukan tiap kali dipanggil.',
                'Default [] is evaluated once at function definition time, not on every call.'
              ),
              t(
                'Baris 1 berbagi list yang sama di semua panggilan; gunakan bucket=None lalu buat list baru.',
                'Line 1 shares one list across calls; use bucket=None and initialize a new list inside.'
              ),
              t(
                'Pola aman di Python: def add_tag(tag, bucket=None): bucket = [] if bucket is None else bucket.',
                'Safe Python idiom: def add_tag(tag, bucket=None): bucket = [] if bucket is None else bucket.'
              )
            ),
            qArrange(
              'py_u16_l1_q3',
              t(
                'Susun ekspresi unpacking yang memisahkan elemen pertama dan sisa elemen list.',
                'Arrange the unpacking statement separating the first item and remaining items.'
              ),
              ['head,', '*tail', '=', '[10, 20, 30, 40]'],
              t(
                'Gunakan operator bintang (*) di depan variabel penampung sisa elemen.',
                'Place the star (*) operator before the variable capturing remaining elements.'
              ),
              t(
                'head, *tail = [10, 20, 30, 40] mengisi head = 10 dan tail = [20, 30, 40].',
                'head, *tail = [10, 20, 30, 40] binds head = 10 and tail = [20, 30, 40].'
              ),
              t(
                'Pastikan tanda koma memisahkan head dan *tail sebelum tanda sama dengan.',
                'Ensure a comma separates head and *tail before the equals sign.'
              )
            ),
            qBool(
              'py_u16_l1_q4',
              t(
                'Evaluasi perbedaan operator == dan is di Python.',
                'Evaluate the difference between == and is in Python.'
              ),
              t(
                'Operator is membandingkan identitas objek di memori, sedangkan == membandingkan kesamaan nilai.',
                'The is operator checks object identity in memory, whereas == checks value equality.'
              ),
              true,
              t(
                'Gunakan is untuk perbandingan dengan None, dan == untuk membandingkan nilai string atau angka.',
                'Use is when comparing against None, and == for comparing string or numeric values.'
              ),
              t(
                'Benar! Dua list [1, 2] yang berbeda bernilai True dengan == tetapi False dengan is.',
                'True! Two distinct [1, 2] lists are equal with == but False with is.'
              ),
              t(
                'Jangan gunakan is untuk membandingkan string atau bilangan besar karena hasil interning tidak dijamin.',
                'Never use is for general strings or numbers because interning is not guaranteed.'
              )
            ),
            qType(
              'py_u16_l1_q5',
              'python',
              t(
                'Ketik ekspresi slicing untuk membalik urutan string s.',
                'Type the slicing expression that reverses string s.'
              ),
              ['s[::-1]'],
              t(
                'Gunakan step negatif -1 tanpa batas awal dan akhir pada slice.',
                'Use a negative step of -1 with omitted start and stop indices.'
              ),
              t(
                's[::-1] melangkah mundur dari akhir ke awal sehingga menghasilkan salinan string terbalik.',
                's[::-1] steps backward from end to start, returning a reversed copy of the string.'
              ),
              t(
                'Format slice lengkap adalah [start:stop:step], jadi membalik urutan adalah [::-1].',
                'Full slice syntax is [start:stop:step], so reversing uses [::-1].'
              ),
              {
                codePrefix: 'rev = ',
                placeholder: 's[::-1]',
                helperChips: ['s', '[', ':', '-1', ']'],
              }
            ),
          ],
        },
        {
          id: 'py_u16_l2',
          title: t('Final Bagian 2: Generator, Async & I/O', 'Final Part 2: Generators, Async & I/O'),
          subtitle: t(
            'Menggabungkan lazy evaluation, korutin asyncio, pathlib, dan context manager.',
            'Combine lazy evaluation, asyncio coroutines, pathlib, and context managers.'
          ),
          questions: [
            qFill(
              'py_u16_l2_q1',
              t(
                'Lengkapi fungsi asyncio untuk menjalankan beberapa korutin secara konkuren bersamaan.',
                'Complete the asyncio call that runs multiple coroutines concurrently.'
              ),
              'results = await asyncio.',
              '(fetch_a(), fetch_b())',
              ['gather', 'run', 'sleep', 'wait_one'],
              'gather',
              t(
                'Fungsi ini mengumpulkan hasil seluruh korutin dalam satu list sesuai urutan.',
                'This function collects results from all passed coroutines in order.'
              ),
              t(
                'await asyncio.gather(fetch_a(), fetch_b()) menjalankan keduanya bersamaan di event loop.',
                'await asyncio.gather(fetch_a(), fetch_b()) runs both concurrently on the event loop.'
              ),
              t(
                'asyncio.run() memulai event loop dari kode sinkron, sedangkan asyncio.gather() menggabungkan tugas.',
                'asyncio.run() starts the event loop from sync code, while asyncio.gather() runs tasks together.'
              )
            ),
            qMatch(
              'py_u16_l2_q2',
              t(
                'Cocokkan mekanisme Python lanjutan dengan tujuan utamanya.',
                'Match each advanced Python mechanism with its primary goal.'
              ),
              [
                ['yield', 'Menghasilkan nilai lazy hemat RAM', 'Yield lazy values with low RAM'],
                ['async / await', 'I/O kooperatif single-thread', 'Single-threaded cooperative I/O'],
                ['with open(...)', 'Penutupan berkas otomatis aman', 'Automatic safe file closing'],
                ['pathlib.Path', 'Manipulasi path lintas OS', 'Cross-platform path handling'],
              ],
              t(
                'Cocokkan tiap kata kunci dengan keunggulan desain yang diberikannya.',
                'Pair each keyword with the architectural strength it provides.'
              ),
              t(
                'Empat pilar ini membentuk tulang punggung pipeline data dan layanan Python modern.',
                'These four pillars form the backbone of modern Python data pipelines and services.'
              ),
              t(
                'Tinjau kembali perbedaan generator (yield) dan korutin (async / await).',
                'Review the distinction between generators (yield) and coroutines (async / await).'
              )
            ),
            qPredict(
              'py_u16_l2_q3',
              t(
                'Apa output dari pemanggilan sum() pada ekspresi generator berikut?',
                'What does calling sum() on this generator expression print?'
              ),
              'g = (x for x in range(1, 5) if x != 3)\nprint(sum(g), sum(g))',
              ['7 0', '7 7', '10 0', '10 10'],
              '7 0',
              t(
                'Generator hanya bisa dikonsumsi sekali; setelah habis, iterasi kedua kosong.',
                'A generator can only be consumed once; a second pass yields nothing.'
              ),
              t(
                'sum(g) pertama menjumlahkan 1 + 2 + 4 = 7, lalu generator habis sehingga sum(g) kedua bernilai 0.',
                'The first sum(g) totals 1 + 2 + 4 = 7, exhausting g so the second sum(g) returns 0.'
              ),
              t(
                'Jika perlu mengiterasi ulang beberapa kali, ubah ke tuple atau list terlebih dahulu.',
                'Convert to a tuple or list first if you need to iterate multiple times.'
              )
            ),
            qBug(
              'py_u16_l2_q4',
              t(
                'Ketuk baris yang keliru karena melupakan kata kunci await pada pemanggilan korutin.',
                'Tap the line that forgets to await a coroutine call.'
              ),
              [
                'import asyncio',
                'async def load():',
                '    return 42',
                'async def main():',
                '    val = load()',
                '    print(val + 1)',
              ],
              4,
              t(
                'Memanggil fungsi async tanpa await hanya mengembalikan objek coroutine, bukan nilainya.',
                'Calling an async function without await returns a coroutine object, not its result.'
              ),
              t(
                'Baris 5 menghasilkan coroutine sehingga baris berikutnya gagal TypeError; tulis val = await load().',
                'Line 5 returns a coroutine object, causing TypeError next; write val = await load().'
              ),
              t(
                'Selalu gunakan await saat memanggil fungsi async def di dalam korutin lain.',
                'Always use await when invoking an async def function inside another coroutine.'
              )
            ),
            qMulti(
              'py_u16_l2_q5',
              t(
                'Pilih SEMUA hal yang benar mengenai blok with dan protokol context manager.',
                'Select ALL true statements about with blocks and the context manager protocol.'
              ),
              [
                ['a', 'Satu pernyataan with bisa membuka beberapa resource sekaligus', 'A single with statement can manage multiple resources'],
                ['b', '__exit__ tetap dipanggil walau terjadi return di dalam blok with', '__exit__ still runs even on an early return inside with'],
                ['c', 'Hanya objek berkas bawaan yang boleh dipakai dengan with', 'Only built-in file objects can be used with with'],
                ['d', 'Dekorator @contextmanager menyederhanakan pembuatan context manager', '@contextmanager simplifies writing custom context managers'],
              ],
              ['a', 'b', 'd'],
              t(
                'Objek apa pun yang mengimplementasikan __enter__ dan __exit__ dapat dipakai bersama with.',
                'Any object implementing __enter__ and __exit__ works with a with statement.'
              ),
              t(
                'with mendukung banyak resource, pembersihan saat early return, serta helper @contextmanager.',
                'with supports multiple resources, cleanup on early returns, and @contextmanager helpers.'
              ),
              t(
                'Context manager tidak terbatas pada file; kunci mutex, koneksi DB, dan timer juga memakainya.',
                'Context managers are not limited to files; locks, DB connections, and timers use them too.'
              )
            ),
          ],
        },
        {
          id: 'py_u16_l3',
          title: t('Final Bagian 3: Typing, Model & Konkurensi', 'Final Part 3: Typing, Models & Concurrency'),
          subtitle: t(
            'Menyatukan dataclass imutabel, Protocol, slots, dan eksekusi paralel.',
            'Unify immutable dataclasses, Protocols, slots, and parallel execution.'
          ),
          questions: [
            qType(
              'py_u16_l3_q1',
              'python',
              t(
                'Ketik dekorator dataclass yang mengaktifkan imutabilitas sekaligus __slots__.',
                'Type the dataclass decorator enabling both immutability and __slots__.'
              ),
              [
                '@dataclass(frozen=True, slots=True)',
                '@dataclass(slots=True, frozen=True)',
              ],
              t(
                'Berikan dua argumen keyword: frozen=True dan slots=True di dalam @dataclass(...).',
                'Pass both frozen=True and slots=True keyword arguments to @dataclass(...).'
              ),
              t(
                '@dataclass(frozen=True, slots=True) menciptakan model data imutabel, hashable, dan hemat RAM.',
                '@dataclass(frozen=True, slots=True) creates an immutable, hashable, memory-lean model.'
              ),
              t(
                'Periksa kapitalisasi True dan koma pemisah antara frozen=True dan slots=True.',
                'Check True capitalization and the comma separating frozen=True and slots=True.'
              ),
              {
                codeSuffix: '\nclass Metric:\n    key: str\n    val: float',
                placeholder: '@dataclass(frozen=True, slots=True)',
                helperChips: ['@dataclass(', 'frozen=True', ', ', 'slots=True', ')'],
              }
            ),
            qArrange(
              'py_u16_l3_q2',
              t(
                'Susun header blok ProcessPoolExecutor untuk menjalankan tugas paralel.',
                'Arrange the ProcessPoolExecutor context manager header for parallel execution.'
              ),
              ['with', 'ProcessPoolExecutor()', 'as', 'pool:'],
              t(
                'Bungkus ProcessPoolExecutor() di dalam pernyataan with ... as pool:.',
                'Wrap ProcessPoolExecutor() inside a with ... as pool: statement.'
              ),
              t(
                'with ProcessPoolExecutor() as pool: mengelola siklus hidup seluruh proses worker dengan aman.',
                'with ProcessPoolExecutor() as pool: manages worker process lifecycles safely.'
              ),
              t(
                'Gunakan pola baku context manager: with <Executor>() as <nama>:.',
                'Follow the standard context manager syntax: with <Executor>() as <name>:.'
              )
            ),
            qPredict(
              'py_u16_l3_q3',
              t(
                'Apa output dari potongan kode @dataclass dengan __post_init__ ini?',
                'What does this @dataclass snippet with __post_init__ print?'
              ),
              'from dataclasses import dataclass\n@dataclass\nclass User:\n    name: str\n    def __post_init__(self):\n        self.name = self.name.strip()\nprint(User("  Ada ").name)',
              ['Ada', '  Ada ', 'None', 'AttributeError'],
              'Ada',
              t(
                '__post_init__ otomatis dipanggil tepat setelah __init__ bawaan @dataclass selesai.',
                '__post_init__ runs automatically right after the generated __init__ finishes.'
              ),
              t(
                'strip() menghapus spasi di awal dan akhir "  Ada " sehingga atribut name menjadi "Ada".',
                'strip() trims leading and trailing spaces from "  Ada ", leaving "Ada".'
              ),
              t(
                'Manfaatkan __post_init__ untuk validasi atau normalisasi nilai pada dataclass.',
                'Use __post_init__ for validation or normalization inside dataclasses.'
              )
            ),
            qBool(
              'py_u16_l3_q4',
              t(
                'Evaluasi pernyataan tentang perbedaan ThreadPoolExecutor dan ProcessPoolExecutor.',
                'Evaluate this statement comparing ThreadPoolExecutor and ProcessPoolExecutor.'
              ),
              t(
                'Untuk tugas enkripsi CPU murni di CPython standar, ProcessPoolExecutor umumnya lebih cepat daripada ThreadPoolExecutor.',
                'For pure-Python CPU-heavy work in standard CPython, ProcessPoolExecutor generally outperforms ThreadPoolExecutor.'
              ),
              true,
              t(
                'Setiap proses memiliki interpreter dan GIL sendiri sehingga bisa memakai banyak core CPU.',
                'Each process has its own interpreter and GIL, enabling true multi-core CPU execution.'
              ),
              t(
                'Benar! ProcessPoolExecutor mengeksekusi bytecode Python paralel di beberapa core CPU.',
                'True! ProcessPoolExecutor executes Python bytecode in parallel across CPU cores.'
              ),
              t(
                'Ingat: GIL membatasi thread pada tugas CPU Python murni, sedangkan proses terbebas darinya.',
                'Remember: the GIL limits threads on pure-Python CPU work, whereas separate processes bypass it.'
              )
            ),
            qMulti(
              'py_u16_l3_q5',
              t(
                'Pilih SEMUA komponen yang memperkuat kualitas kode Python produksi.',
                'Select ALL practices that strengthen production-grade Python code.'
              ),
              [
                ['a', 'Anotasi tipe lengkap dan kontrak typing.Protocol', 'Full type annotations and typing.Protocol contracts'],
                ['b', 'Isolasi dependensi melalui venv dan pyproject.toml', 'Dependency isolation via venv and pyproject.toml'],
                ['c', 'Menangkap semua error memakai except: pass tanpa log', 'Swallowing all errors with bare except: pass'],
                ['d', 'Memakai @dataclass(frozen=True) untuk data transfer imutabel', 'Using @dataclass(frozen=True) for immutable DTOs'],
              ],
              ['a', 'b', 'd'],
              t(
                'Bare except: pass menyembunyikan bug fatal dan bahkan menangkap KeyboardInterrupt.',
                'Bare except: pass hides critical bugs and even swallows KeyboardInterrupt.'
              ),
              t(
                'Typing ketat, isolasi paket modern, dan model data imutabel adalah fondasi Python profesional.',
                'Strict typing, modern package isolation, and immutable data models anchor professional Python.'
              ),
              t(
                'Selalu tangkap tipe exception spesifik dan catat error secara terstruktur.',
                'Always catch specific exception types and log errors cleanly.'
              )
            ),
          ],
        },
        {
          id: 'py_u16_l4',
          title: t('Ujian Final Boss Python', 'Python Final Boss Exam'),
          subtitle: t(
            'Selesaikan 5 tantangan pamungkas untuk menamatkan seluruh jalur Python!',
            'Conquer 5 ultimate challenges to graduate from the complete Python track!'
          ),
          questions: [
            qMatch(
              'py_u16_l4_q1',
              t(
                'Cocokkan skenario produksi dengan solusi Python paling idiomatik.',
                'Match each production scenario with the most idiomatic Python solution.'
              ),
              [
                ['Membaca 10GB log baris demi baris', 'Generator (yield) + with open', 'Generator (yield) + with open'],
                ['Kontrak layanan tanpa pewarisan', 'typing.Protocol', 'typing.Protocol'],
                ['Jutaan titik koordinat imutabel', '@dataclass(frozen=True, slots=True)', '@dataclass(frozen=True, slots=True)'],
                ['Komputasi matriks paralel multi-core', 'ProcessPoolExecutor', 'ProcessPoolExecutor'],
              ],
              t(
                'Hubungkan kendala memori, decoupling, imutabilitas, dan CPU dengan alat yang tepat.',
                'Connect memory limits, decoupling, immutability, and CPU work to the right tool.'
              ),
              t(
                'Memilih abstraksi yang pas menentukan kecepatan, kestabilan, dan kemudahan rawat aplikasi.',
                'Picking the right abstraction governs application speed, stability, and maintainability.'
              ),
              t(
                'Periksa kembali: streaming file besar butuh generator, sedangkan CPU multi-core butuh proses.',
                'Review: large file streaming calls for generators, while multi-core CPU calls for processes.'
              )
            ),
            qPredict(
              'py_u16_l4_q2',
              t(
                'Apa output gabungan JSON, dataclass, dan unpacking kamus berikut?',
                'What does combining JSON parsing, dataclass, and dict unpacking print?'
              ),
              'import json\nfrom dataclasses import dataclass\n@dataclass(frozen=True)\nclass Cfg:\n    host: str\n    port: int\nc = Cfg(**json.loads(\'{"host":"db","port":5432}\'))\nprint(f"{c.host}:{c.port}")',
              ['db:5432', 'host:port', 'TypeError', '5432:db'],
              'db:5432',
              t(
                'Operator ** membongkar kunci kamus hasil json.loads() menjadi argumen keyword Cfg.',
                'The ** operator unpacks keys from json.loads() into keyword arguments for Cfg.'
              ),
              t(
                'Cfg(host="db", port=5432) tercipta rapi dan f-string mencetak "db:5432".',
                'Cfg(host="db", port=5432) is constructed cleanly and the f-string prints "db:5432".'
              ),
              t(
                'Pastikan nama kunci JSON cocok dengan nama field dataclass saat memakai unpacking **.',
                'Ensure JSON keys match dataclass field names when using ** unpacking.'
              )
            ),
            qBug(
              'py_u16_l4_q3',
              t(
                'Ketuk baris yang menyebabkan bug karena memakai mutable default pada @dataclass.',
                'Tap the line containing a mutable default bug in this @dataclass.'
              ),
              [
                'from dataclasses import dataclass',
                '@dataclass(slots=True)',
                'class Batch:',
                '    name: str',
                '    errors: list[str] = []',
              ],
              4,
              t(
                'Field bertipe list di @dataclass tidak boleh diberi nilai default [] secara langsung.',
                'A list field in a @dataclass cannot directly use [] as its default value.'
              ),
              t(
                'Baris 5 memicu ValueError; ganti dengan field(default_factory=list).',
                'Line 5 raises ValueError; replace it with field(default_factory=list).'
              ),
              t(
                'Gunakan field(default_factory=list) agar setiap instance Batch memiliki list error terpisah.',
                'Use field(default_factory=list) so each Batch instance gets its own error list.'
              )
            ),
            qType(
              'py_u16_l4_q4',
              'python',
              t(
                'Ketik perintah lengkap untuk mengurai string JSON text dengan modul json.',
                'Type the complete expression to parse JSON string text with the json module.'
              ),
              ['json.loads(text)'],
              t(
                'Panggil json.loads() dengan variabel text di dalam tanda kurung.',
                'Call json.loads() with the variable text inside parentheses.'
              ),
              t(
                'json.loads(text) mengubah string JSON menjadi struktur data native Python.',
                'json.loads(text) converts a JSON string into native Python data structures.'
              ),
              t(
                'Pastikan memakai loads (dengan s) karena input berupa string, bukan file handle.',
                'Make sure to use loads (with s) since the input is a string, not a file handle.'
              ),
              {
                codePrefix: 'payload = ',
                placeholder: 'json.loads(text)',
                helperChips: ['json.', 'loads(', 'text', ')'],
              }
            ),
            qMulti(
              'py_u16_l4_q5',
              t(
                'Pilih SEMUA langkah wajib dalam merilis paket Python yang bersih dan dapat direproduksi.',
                'Select ALL essential steps for releasing a clean, reproducible Python package.'
              ),
              [
                ['a', 'Deklarasikan metadata dan dependensi di pyproject.toml', 'Declare metadata and dependencies in pyproject.toml'],
                ['b', 'Kembangkan di dalam lingkungan virtual venv terisolasi', 'Develop inside an isolated venv virtual environment'],
                ['c', 'Sertakan unit test dan pemeriksaan tipe statis di CI', 'Run unit tests and static type checks in CI'],
                ['d', 'Commit folder .venv dan __pycache__ agar pengguna cepat memasang', 'Commit .venv and __pycache__ so users install faster'],
              ],
              ['a', 'b', 'c'],
              t(
                'Artefak lokal seperti .venv dan __pycache__ selalu diabaikan oleh .gitignore.',
                'Local artifacts like .venv and __pycache__ must always be excluded via .gitignore.'
              ),
              t(
                'pyproject.toml, venv terisolasi, serta uji otomatis dan type checking adalah standar rilis Python.',
                'pyproject.toml, isolated venvs, and automated tests plus type checking form the Python release standard.'
              ),
              t(
                'Jangan pernah commit .venv atau __pycache__ ke Git; keduanya dibangun ulang sesuai target OS.',
                'Never commit .venv or __pycache__ to Git; both are generated per target environment.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

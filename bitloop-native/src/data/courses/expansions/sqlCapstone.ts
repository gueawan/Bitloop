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

export const sqlCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'JSONB, Partisi & Keamanan SQL',
    'JSONB, Partitioning & SQL Security'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari SELECT & JOIN hingga Window Functions, Recursive CTE, EXPLAIN ANALYZE, Materialized Views, Trigger, dan Ujian Final.',
    '16 complete units (80 levels): from SELECT & JOIN to Window Functions, Recursive CTEs, EXPLAIN ANALYZE, Materialized Views, Triggers, and the Final Exam.'
  ),
  capstoneUnits: [
    // =========================================================================
    // UNIT 13: Recursive CTE & Data Hierarkis
    // =========================================================================
    buildUnit({
      id: 'sql_u13',
      title: t('Recursive CTE & Data Hierarkis', 'Recursive CTEs & Hierarchical Data'),
      description: t(
        'Telusuri pohon kategori, struktur organisasi, dan graf memakai WITH RECURSIVE, anchor member, UNION ALL, serta penjaga siklus.',
        'Traverse category trees, org charts, and graphs using WITH RECURSIVE, anchor members, UNION ALL, and cycle guards.'
      ),
      cheatTitle: t(
        'Ringkasan SQL Unit 13: Recursive CTE & Pohon',
        'SQL Unit 13 Cheat Sheet: Recursive CTEs & Trees'
      ),
      rules: [
        {
          title: t('Struktur WITH RECURSIVE & Anchor', 'WITH RECURSIVE & Anchor Member'),
          description: t(
            'Awali CTE rekursif dengan anchor member (titik akar) lalu sambungkan bagian rekursif memakai UNION ALL.',
            'Begin a recursive CTE with an anchor member (root rows) and join the recursive step via UNION ALL.'
          ),
          syntax: 'WITH RECURSIVE org AS (\n  SELECT id, manager_id, 0 AS depth\n  FROM staff WHERE manager_id IS NULL\n)',
        },
        {
          title: t('Penelusuran Pohon dengan UNION ALL', 'Tree Traversal with UNION ALL'),
          description: t(
            'Pada bagian rekursif, JOIN tabel asli ke CTE itu sendiri untuk melangkah turun satu tingkat setiap iterasi.',
            'In the recursive member, JOIN the base table to the CTE itself to descend one level per iteration.'
          ),
          syntax: 'UNION ALL\nSELECT s.id, s.manager_id, o.depth + 1\nFROM staff s JOIN org o ON s.manager_id = o.id',
        },
        {
          title: t('Penjaga Kedalaman & Siklus (Cycle Guard)', 'Depth & Cycle Guard Protection'),
          description: t(
            'Batasi kedalaman (WHERE depth < 10) atau lacak jalur path/CYCLE agar graf berputar tidak menjadi loop tak terbatas.',
            'Cap depth (WHERE depth < 10) or track visited paths/CYCLE so cyclic graphs never loop forever.'
          ),
          syntax: 'WHERE o.depth < 10\n  AND NOT (s.id = ANY(o.path))',
        },
        {
          title: t('Membangun Jalur Breadcrumb Pohon', 'Building Tree Breadcrumb Paths'),
          description: t(
            'Rangkai nama node dari akar ke daun di tiap langkah rekursif untuk menghasilkan breadcrumb kategori.',
            'Concatenate node names from root to leaf on each step to build readable category breadcrumbs.'
          ),
          syntax: "SELECT o.path || ' > ' || c.name AS trail\nFROM categories c JOIN tree o ON c.parent_id = o.id;",
        },
      ],
      exampleTitle: t('Penelusuran Struktur Organisasi Aman Siklus', 'Cycle-Safe Org Chart Traversal'),
      exampleCode:
        'WITH RECURSIVE org AS (\n  SELECT id, name, 0 AS depth, ARRAY[id] AS seen\n  FROM staff WHERE manager_id IS NULL\n  UNION ALL\n  SELECT s.id, s.name, o.depth + 1, o.seen || s.id\n  FROM staff s JOIN org o ON s.manager_id = o.id\n  WHERE o.depth < 8 AND NOT (s.id = ANY(o.seen))\n)\nSELECT id, name, depth FROM org;',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'sql_u13_l1',
          title: t('Anatomi WITH RECURSIVE & Anchor Member', 'Anatomy of WITH RECURSIVE & Anchor'),
          subtitle: t(
            'Pahami peran anchor member, UNION ALL, dan self-reference dalam CTE rekursif.',
            'Master anchor members, UNION ALL, and self-referencing recursive steps.'
          ),
          questions: [
            qArrange(
              'sql_u13_l1_q1',
              t(
                'Susun Recursive CTE sederhana yang menghasilkan deret angka 1 sampai 5.',
                'Arrange a simple Recursive CTE generating numbers from 1 through 5.'
              ),
              ['WITH RECURSIVE nums(n) AS (', 'SELECT 1', 'UNION ALL', 'SELECT n + 1 FROM nums WHERE n < 5', ') SELECT n FROM nums;'],
              t(
                'Urutannya selalu: WITH RECURSIVE, anchor SELECT 1, UNION ALL, langkah rekursif, lalu kueri akhir.',
                'Order is always: WITH RECURSIVE header, anchor SELECT 1, UNION ALL, recursive step, then outer SELECT.'
              ),
              t(
                'Anchor menghasilkan 1, lalu tiap iterasi menambahkan 1 sampai kondisi n < 5 berhenti di angka 5.',
                'The anchor seeds 1, then each step adds 1 until WHERE n < 5 stops cleanly at 5.'
              ),
              t(
                'Pastikan SELECT 1 mendahului UNION ALL, dan kondisi berhenti WHERE n < 5 berada di bagian rekursif.',
                'Ensure SELECT 1 precedes UNION ALL, and the stopping condition WHERE n < 5 sits in the recursive step.'
              )
            ),
            qFill(
              'sql_u13_l1_q2',
              t(
                'Lengkapi kata kunci setelah WITH agar CTE diizinkan merujuk pada namanya sendiri.',
                'Complete the keyword after WITH that allows a CTE to reference itself.'
              ),
              'WITH ',
              ' tree AS (SELECT id FROM nodes WHERE parent_id IS NULL UNION ALL SELECT n.id FROM nodes n JOIN tree t ON n.parent_id = t.id) SELECT * FROM tree;',
              ['RECURSIVE', 'LOOP', 'REPEAT', 'HIERARCHY'],
              'RECURSIVE',
              t(
                'Kata kunci standar SQL untuk mengaktifkan evaluasi CTE berulang.',
                'The standard SQL keyword enabling recursive CTE evaluation.'
              ),
              t(
                'WITH RECURSIVE memberi tahu database bahwa definisi CTE boleh melakukan self-join ke dirinya sendiri.',
                'WITH RECURSIVE tells the database engine that the CTE definition may reference itself.'
              ),
              t(
                'SQL standar tidak mengenal WITH LOOP atau WITH REPEAT; gunakan WITH RECURSIVE.',
                'Standard SQL has no WITH LOOP or WITH REPEAT; always write WITH RECURSIVE.'
              )
            ),
            qType(
              'sql_u13_l1_q3',
              'sql',
              t(
                'Ketik klausa penghubung standar antara anchor member dan recursive member tanpa deduplikasi tambahan.',
                'Type the standard set operator joining an anchor member and recursive member without deduplication.'
              ),
              ['UNION ALL'],
              t(
                'Dua kata huruf besar: UNION diikuti ALL agar baris tidak disortir ulang tiap iterasi.',
                'Two words: UNION followed by ALL so intermediate rows are not deduplicated each step.'
              ),
              t(
                'UNION ALL lebih cepat daripada UNION pada penelusuran pohon karena tidak perlu menyimpan tabel hash deduplikasi.',
                'UNION ALL is faster than UNION on trees because it avoids deduplication overhead at each step.'
              ),
              t(
                'Tulis UNION ALL dengan dua kata lengkap (bukan hanya UNION atau JOIN).',
                'Write UNION ALL in full rather than plain UNION or JOIN.'
              ),
              { placeholder: 'UNION ...' }
            ),
            qPredict(
              'sql_u13_l1_q4',
              t(
                'Berapa baris yang dihasilkan oleh Recursive CTE berikut?',
                'How many rows are returned by this Recursive CTE?'
              ),
              'WITH RECURSIVE seq(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM seq WHERE n < 4\n)\nSELECT n FROM seq;',
              ['4 baris (1, 2, 3, 4)', '3 baris (1, 2, 3)', '5 baris (1, 2, 3, 4, 5)', 'Loop tak terbatas'],
              '4 baris (1, 2, 3, 4)',
              t(
                'Saat n = 3, syarat n < 4 benar sehingga menghasilkan 3 + 1 = 4. Saat n = 4, n < 4 salah dan berhenti.',
                'At n = 3, n < 4 holds and produces 4. At n = 4, n < 4 is false and recursion stops.'
              ),
              t(
                'Iterasi menghasilkan nilai 1 (anchor), 2, 3, dan 4 sebelum kondisi berhenti mengakhiri rekursi.',
                'Iterations emit 1 (anchor), 2, 3, and 4 before the termination predicate stops recursion.'
              ),
              t(
                'Hati-hati pada batas: ketika n = 3 masih lolos WHERE n < 4 dan menghasilkan baris n + 1 = 4.',
                'Watch the off-by-one: n = 3 still satisfies n < 4 and emits n + 1 = 4.'
              )
            ),
            qBool(
              'sql_u13_l1_q5',
              t(
                'Evaluasi pernyataan berikut mengenai struktur wajib sebuah Recursive CTE di SQL.',
                'Evaluate this statement about the mandatory structure of a SQL Recursive CTE.'
              ),
              t(
                'Anchor member (bagian non-rekursif pertama) tidak boleh merujuk nama CTE itu sendiri dan dijalankan tepat satu kali di awal.',
                'The anchor member (first non-recursive query) must not reference the CTE itself and runs once at the start.'
              ),
              true,
              t(
                'Anchor member berfungsi sebagai baris benih awal (base case) sebelum langkah rekursif dimulai.',
                'The anchor member acts as the initial seed set (base case) before recursion begins.'
              ),
              t(
                'Benar! Tanpa anchor member yang independen, rekursi tidak memiliki titik awal untuk diolah.',
                'True! Without an independent anchor member, recursion has no starting rows to expand.'
              ),
              t(
                'Pernyataan ini benar: anchor member menyediakan baris awal (misalnya WHERE manager_id IS NULL).',
                'This statement is true: the anchor member seeds the root rows (such as WHERE manager_id IS NULL).'
              )
            ),
          ],
        },
        {
          id: 'sql_u13_l2',
          title: t('Menelusuri Pohon & Struktur Organisasi', 'Traversing Trees & Org Charts'),
          subtitle: t(
            'Hitung kedalaman level, kumpulkan bawahan, dan susun jalur kategori berjenjang.',
            'Compute node depth, fetch subtrees, and build breadcrumb trails for hierarchies.'
          ),
          questions: [
            qBug(
              'sql_u13_l2_q1',
              t(
                'Ketuk baris yang kondisi JOIN rekursifnya terbalik sehingga tidak menemukan bawahan dari manajer.',
                'Tap the line whose recursive JOIN condition is reversed and fails to descend from managers to reports.'
              ),
              [
                'WITH RECURSIVE org AS (',
                '  SELECT id, manager_id, 0 AS lvl FROM staff WHERE manager_id IS NULL',
                '  UNION ALL',
                '  SELECT s.id, s.manager_id, o.lvl + 1',
                '  FROM staff s JOIN org o ON s.id = o.manager_id',
                ') SELECT * FROM org;',
              ],
              4,
              t(
                'Untuk turun dari manajer (o) ke bawahan (s), kolom s.manager_id harus cocok dengan o.id.',
                'To walk down from manager (o) to direct report (s), s.manager_id must equal o.id.'
              ),
              t(
                'Baris 5 menulis s.id = o.manager_id (berjalan ke atas); untuk turun ke bawahan seharusnya s.manager_id = o.id.',
                'Line 5 writes s.id = o.manager_id (walking upward); descending to reports requires s.manager_id = o.id.'
              ),
              t(
                'Periksa arah relasi parent-child: child.manager_id = parent.id berjalan turun dari akar ke daun.',
                'Check parent-child join direction: child.manager_id = parent.id walks downward from root to leaves.'
              )
            ),
            qMatch(
              'sql_u13_l2_q2',
              t(
                'Cocokkan elemen penelusuran pohon SQL dengan perannya.',
                'Match each SQL tree-traversal piece with its role.'
              ),
              [
                ['WHERE parent_id IS NULL', 'Memilih node akar pada anchor member', 'Selects root nodes in the anchor member'],
                ['o.depth + 1', 'Menghitung tingkat kedalaman tiap cabang', 'Computes the depth level of each child'],
                ['ON c.parent_id = o.id', 'Menghubungkan node anak ke induk saat ini', 'Joins child rows to the current parent'],
                ["o.path || '/' || c.slug", 'Menyusun jalur breadcrumb dari akar ke daun', 'Builds a breadcrumb path from root to leaf'],
              ],
              t(
                'Pahami bagaimana setiap baris dalam Recursive CTE membentuk pohon kategori lengkap.',
                'Connect how each expression in a Recursive CTE contributes to the full category tree.'
              ),
              t(
                'Kombinasi anchor akar, increment depth, join parent-child, dan path string menyelesaikan mayoritas kueri hierarki.',
                'Root anchor, depth counter, parent-child join, and breadcrumb path solve most SQL hierarchy tasks.'
              ),
              t(
                'Perhatikan bedanya filter akar (IS NULL), penghitung level (depth + 1), kondisi join, dan penggabungan path.',
                'Distinguish root filter (IS NULL), level counter (depth + 1), join condition, and path concatenation.'
              )
            ),
            qMulti(
              'sql_u13_l2_q3',
              t(
                'Pilih semua kasus penggunaan nyata yang ideal diselesaikan dengan Recursive CTE.',
                'Select all real-world use cases ideally solved with a Recursive CTE.'
              ),
              [
                ['a', 'Menampilkan seluruh bawahan langsung maupun tidak langsung seorang direktur', 'Listing all direct and indirect reports under a director'],
                ['b', 'Menyusun menu kategori e-commerce bertingkat tanpa batas kedalaman tetap', 'Building nested category trees of arbitrary depth'],
                ['c', 'Menghitung komponen bahan baku (Bill of Materials) bersarang', 'Exploding nested parts in a Bill of Materials'],
                ['d', 'Mengambil satu baris berdasarkan primary key id = 5', 'Fetching a single row by primary key id = 5'],
              ],
              ['a', 'b', 'c'],
              t(
                'Pencarian satu baris berdasarkan primary key cukup memakai SELECT ... WHERE id = 5 biasa.',
                'A single primary-key lookup only needs a simple SELECT ... WHERE id = 5.'
              ),
              t(
                'Struktur organisasi, pohon kategori, dan Bill of Materials memiliki kedalaman dinamis yang cocok untuk WITH RECURSIVE.',
                'Org charts, nested categories, and Bills of Materials have dynamic depth suited to WITH RECURSIVE.'
              ),
              t(
                'Jangan gunakan rekursi untuk lookup sederhana satu baris; pilih tiga skenario data hierarkis.',
                'Skip recursion for trivial primary-key lookups; choose the three hierarchical use cases.'
              )
            ),
            qType(
              'sql_u13_l2_q4',
              'sql',
              t(
                'Ketik kondisi WHERE untuk memilih node akar pada tabel categories yang memiliki kolom parent_id.',
                'Type the WHERE clause selecting root nodes in categories using column parent_id.'
              ),
              ['WHERE parent_id IS NULL', 'WHERE parent_id IS NULL;'],
              t(
                'Node akar tidak memiliki induk, sehingga parent_id bernilai NULL (gunakan IS NULL).',
                'Root nodes have no parent, so parent_id is NULL (use IS NULL).'
              ),
              t(
                'WHERE parent_id IS NULL adalah kondisi anchor baku untuk memulai penelusuran dari puncak pohon.',
                'WHERE parent_id IS NULL is the standard anchor predicate to start at the top of a tree.'
              ),
              t(
                'Ingat di SQL selalu gunakan IS NULL, bukan = NULL.',
                'Remember SQL always requires IS NULL, never = NULL.'
              ),
              { placeholder: 'WHERE parent_id ...' }
            ),
            qFill(
              'sql_u13_l2_q5',
              t(
                'Lengkapi kolom hitungan kedalaman pada bagian rekursif agar tiap tingkat turun bertambah 1.',
                'Complete the depth expression in the recursive step so each child level increments by 1.'
              ),
              'SELECT c.id, c.name, ',
              ' AS depth FROM categories c JOIN tree t ON c.parent_id = t.id',
              ['t.depth + 1', 'c.depth + 1', '0', 'COUNT(*)'],
              't.depth + 1',
              t(
                'Nilai depth sebelumnya berasal dari alias CTE induk (t), bukan dari tabel dasar c.',
                'The previous level depth comes from the CTE alias (t), not the base table c.'
              ),
              t(
                't.depth + 1 menaikkan kedalaman secara akurat (akar 0 -> anak 1 -> cucu 2).',
                't.depth + 1 accurately increments depth from root (0) to child (1) to grandchild (2).'
              ),
              t(
                'Tabel categories tidak menyimpan kolom depth; ambil t.depth dari CTE lalu tambah 1.',
                'The base table categories has no depth column; increment t.depth from the CTE.'
              )
            ),
          ],
        },
        {
          id: 'sql_u13_l3',
          title: t('Mencegah Loop Tak Terbatas & Cycle Guard', 'Preventing Infinite Loops & Cycle Guards'),
          subtitle: t(
            'Lindungi kueri rekursif dari data korup berbentuk siklus dengan batas depth dan array path.',
            'Protect recursive queries from cyclic data using depth caps, visited arrays, and CYCLE.'
          ),
          questions: [
            qPredict(
              'sql_u13_l3_q1',
              t(
                'Apa risiko fatal jika data tabel graf memiliki siklus (A -> B -> A) dan Recursive CTE memakai UNION ALL tanpa penjaga siklus?',
                'What happens if graph data has a cycle (A -> B -> A) and a Recursive CTE uses UNION ALL with no cycle guard?'
              ),
              'WITH RECURSIVE g AS (\n  SELECT src, dst FROM edges WHERE src = 1\n  UNION ALL\n  SELECT e.src, e.dst FROM edges e JOIN g ON e.src = g.dst\n)\nSELECT * FROM g;',
              [
                'Kueri berputar tanpa henti hingga kehabisan memori atau terkena timeout batas rekursi',
                'SQL otomatis menghapus siklus dan mengembalikan 2 baris',
                'UNION ALL otomatis mendeteksi duplikat dan berhenti',
                'Kueri langsung mengembalikan 0 baris',
              ],
              'Kueri berputar tanpa henti hingga kehabisan memori atau terkena timeout batas rekursi',
              t(
                'UNION ALL tidak menyaring baris yang sudah pernah dikunjungi.',
                'UNION ALL never deduplicates previously visited rows.'
              ),
              t(
                'Tanpa batas kedalaman, array path visited, atau klausa CYCLE, siklus A -> B -> A membuat UNION ALL terus berputar.',
                'Without a depth cap, visited array, or CYCLE clause, an A -> B -> A cycle loops indefinitely under UNION ALL.'
              ),
              t(
                'UNION (tanpa ALL) memang menghentikan duplikat identik, tetapi UNION ALL membutuhkan penjaga siklus eksplisit.',
                'Plain UNION can stop identical duplicate rows, whereas UNION ALL strictly needs an explicit cycle guard.'
              )
            ),
            qBug(
              'sql_u13_l3_q2',
              t(
                'Ketuk baris yang lupa menuliskan syarat penghenti sehingga CTE rekursif berputar tak terbatas.',
                'Tap the line missing a stopping condition, causing infinite recursion.'
              ),
              [
                'WITH RECURSIVE counter(n) AS (',
                '  SELECT 1',
                '  UNION ALL',
                '  SELECT n + 1 FROM counter',
                ') SELECT n FROM counter;',
              ],
              3,
              t(
                'Periksa bagian rekursif pada baris 4; tidak ada klausa WHERE untuk membatasi nilai n.',
                'Look at the recursive member on line 4; there is no WHERE clause bounding n.'
              ),
              t(
                'Baris 4 terus menambahkan n + 1 tanpa henti; tambahkan WHERE n < 100 untuk menghentikan rekursi.',
                'Line 4 increments n + 1 forever; add a stopping guard like WHERE n < 100.'
              ),
              t(
                'Setiap langkah rekursif yang menggunakan UNION ALL wajib memiliki kondisi penghenti yang pasti tercapai.',
                'Every recursive step with UNION ALL must include a guaranteed termination condition.'
              )
            ),
            qArrange(
              'sql_u13_l3_q3',
              t(
                'Susun penjaga siklus PostgreSQL memakai batas depth < 10 dan pengecekan array path.',
                'Arrange a PostgreSQL cycle guard combining depth < 10 and an array membership check.'
              ),
              ['WHERE', 'o.depth < 10', 'AND', 'NOT (s.id = ANY(o.path))'],
              t(
                'Gabungkan batas kedalaman o.depth < 10 dengan AND lalu negasi pengecekan array NOT (...).',
                'Combine the depth cap o.depth < 10 with AND followed by the negated array check NOT (...).'
              ),
              t(
                'WHERE o.depth < 10 AND NOT (s.id = ANY(o.path)) mencegah kunjungan ulang node sekaligus membatasi tinggi pohon.',
                'WHERE o.depth < 10 AND NOT (s.id = ANY(o.path)) blocks revisiting nodes and caps traversal depth.'
              ),
              t(
                'Urutkan mulai dari WHERE, kondisi depth, operator AND, lalu NOT (s.id = ANY(o.path)).',
                'Order from WHERE, depth check, AND, then NOT (s.id = ANY(o.path)).'
              )
            ),
            qBool(
              'sql_u13_l3_q4',
              t(
                'Evaluasi pernyataan mengenai klausa CYCLE standar SQL (PostgreSQL 14+) pada Recursive CTE.',
                'Evaluate this statement about the standard SQL CYCLE clause (PostgreSQL 14+) on Recursive CTEs.'
              ),
              t(
                'Klausa CYCLE id SET is_cycle USING path secara otomatis menandai baris yang membentuk siklus dan menghentikan perulangan pada cabang tersebut.',
                'The CYCLE id SET is_cycle USING path clause automatically flags cyclic rows and stops recursing down that branch.'
              ),
              true,
              t(
                'SQL:1999 dan PostgreSQL 14+ menyediakan sintaks CYCLE bawaan untuk deteksi siklus deklaratif.',
                'SQL:1999 and PostgreSQL 14+ offer built-in CYCLE syntax for declarative cycle detection.'
              ),
              t(
                'Benar! Klausa CYCLE jauh lebih ringkas dan tidak rawan kesalahan dibanding menulis logika array path manual.',
                'True! The built-in CYCLE clause is cleaner and less error-prone than hand-rolling visited arrays.'
              ),
              t(
                'Pernyataan ini benar: CYCLE melacak jalur kunjungan otomatis dan menghentikan cabang saat node berulang.',
                'This is true: CYCLE tracks visited keys automatically and halts recursion when a node repeats.'
              )
            ),
            qMulti(
              'sql_u13_l3_q5',
              t(
                'Pilih semua cara efektif untuk mengamankan Recursive CTE di produksi.',
                'Select all effective ways to safeguard a Recursive CTE in production.'
              ),
              [
                ['a', 'Menambahkan batas kedalaman eksplisit seperti WHERE depth < 20', 'Adding an explicit depth limit such as WHERE depth < 20'],
                ['b', 'Melacak ID yang sudah dikunjungi dengan array path atau klausa CYCLE', 'Tracking visited IDs with a path array or CYCLE clause'],
                ['c', 'Memasang indeks pada kolom parent_id atau manager_id untuk mempercepat tiap JOIN', 'Indexing parent_id or manager_id to speed up each recursive JOIN'],
                ['d', 'Menghapus semua klausa WHERE agar kueri selalu berjalan lebih cepat', 'Removing all WHERE clauses so the query runs faster'],
              ],
              ['a', 'b', 'c'],
              t(
                'Menghapus klausa WHERE justru memicu scan penuh dan potensi loop tak terbatas.',
                'Dropping WHERE clauses invites full scans and infinite recursion.'
              ),
              t(
                'Batas kedalaman, deteksi siklus, dan indeks pada foreign key induk menjaga Recursive CTE tetap cepat dan aman.',
                'Depth caps, cycle detection, and an index on the parent foreign key keep Recursive CTEs fast and safe.'
              ),
              t(
                'Opsi D berbahaya bagi produksi; pilih tiga teknik pengamanan dan optimasi yang tepat.',
                'Option D is hazardous in production; pick the three defensive and indexing techniques.'
              )
            ),
          ],
        },
        {
          id: 'sql_u13_l4',
          title: t('Ujian Unit 13: Recursive CTE', 'Unit 13 Checkpoint: Recursive CTEs'),
          subtitle: t(
            'Uji penguasaan WITH RECURSIVE, penelusuran pohon, dan perlindungan siklus.',
            'Verify your mastery of WITH RECURSIVE, tree traversal, and cycle protection.'
          ),
          questions: [
            qMatch(
              'sql_u13_l4_q1',
              t(
                'Cocokkan istilah Recursive CTE dengan definisinya.',
                'Match each Recursive CTE term with its definition.'
              ),
              [
                ['Anchor member', 'Kueri awal penentu node akar tanpa self-reference', 'Initial non-recursive query seeding root rows'],
                ['Recursive member', 'Kueri kedua yang melakukan JOIN ke CTE sendiri', 'Second query joining back to the CTE itself'],
                ['UNION ALL', 'Menggabungkan hasil tiap iterasi tanpa sort dedup', 'Combines iteration results without dedup sorting'],
                ['Cycle guard', 'Penjaga agar graf berputar tidak loop selamanya', 'Guard stopping cyclic graphs from looping forever'],
              ],
              t(
                'Hubungkan keempat komponen utama dari setiap Recursive CTE yang sehat.',
                'Link the four core parts of every well-engineered Recursive CTE.'
              ),
              t(
                'Dengan menguasai keempat komponen ini, kamu dapat memodelkan dan mengkueri data hierarkis apa pun di SQL.',
                'Mastering these four parts lets you query any hierarchical or graph structure cleanly in SQL.'
              ),
              t(
                'Tinjau kembali: anchor untuk akar, recursive member untuk langkah turun, UNION ALL untuk gabung, cycle guard untuk keamanan.',
                'Review: anchor for roots, recursive member for stepping, UNION ALL for combining, cycle guard for safety.'
              )
            ),
            qType(
              'sql_u13_l4_q2',
              'sql',
              t(
                'Ketik pembuka CTE rekursif bernama tree (cukup sampai tanda buka kurung).',
                'Type the recursive CTE header named tree up through the opening parenthesis.'
              ),
              ['WITH RECURSIVE tree AS (', 'WITH RECURSIVE tree AS('],
              t(
                'Gunakan pola WITH RECURSIVE <nama> AS (.',
                'Use the pattern WITH RECURSIVE <name> AS (.'
              ),
              t(
                'WITH RECURSIVE tree AS ( membuka definisi CTE rekursif bernama tree.',
                'WITH RECURSIVE tree AS ( opens a recursive CTE definition named tree.'
              ),
              t(
                'Pastikan menyertakan kata kunci RECURSIVE dan AS sebelum kurung buka.',
                'Make sure to include both RECURSIVE and AS before the opening parenthesis.'
              ),
              { placeholder: 'WITH RECURSIVE ...' }
            ),
            qBug(
              'sql_u13_l4_q3',
              t(
                'Ketuk baris yang lupa menuliskan kata kunci RECURSIVE padahal CTE merujuk ke dirinya sendiri.',
                'Tap the line missing the RECURSIVE keyword even though the CTE references itself.'
              ),
              [
                'WITH tree AS (',
                '  SELECT id, parent_id FROM cats WHERE parent_id IS NULL',
                '  UNION ALL',
                '  SELECT c.id, c.parent_id FROM cats c JOIN tree t ON c.parent_id = t.id',
                ') SELECT * FROM tree;',
              ],
              0,
              t(
                'Di PostgreSQL, SQLite, dan MySQL, CTE yang merujuk namanya sendiri wajib memakai kata kunci tambahan setelah WITH.',
                'In PostgreSQL, SQLite, and MySQL, self-referencing CTEs require an extra keyword right after WITH.'
              ),
              t(
                'Baris 1 hanya menulis WITH tree AS (; seharusnya WITH RECURSIVE tree AS (.',
                'Line 1 writes WITH tree AS (; it must be WITH RECURSIVE tree AS (.'
              ),
              t(
                'Tanpa kata kunci RECURSIVE, parser tidak mengenali tabel tree di dalam definisinya sendiri.',
                'Without RECURSIVE, the SQL parser rejects references to tree inside its own body.'
              )
            ),
            qPredict(
              'sql_u13_l4_q4',
              t(
                'Jika CEO (id=1, manager_id=NULL) membawahi VP (id=2, manager_id=1) dan VP membawahi Lead (id=3, manager_id=2), berapa nilai depth untuk Lead?',
                'If CEO (id=1) manages VP (id=2) who manages Lead (id=3), what is depth for Lead?'
              ),
              'WITH RECURSIVE org AS (\n  SELECT id, 0 AS depth FROM staff WHERE manager_id IS NULL\n  UNION ALL\n  SELECT s.id, o.depth + 1 FROM staff s JOIN org o ON s.manager_id = o.id\n)\nSELECT id, depth FROM org;',
              ['2', '1', '3', '0'],
              '2',
              t(
                'Hitung dari CEO = 0, lalu VP = 0 + 1, lalu Lead = VP + 1.',
                'Count from CEO = 0, then VP = 0 + 1, then Lead = VP + 1.'
              ),
              t(
                'CEO memiliki depth 0, VP memiliki depth 1, dan Lead berada di depth 2.',
                'CEO sits at depth 0, VP at depth 1, and Lead at depth 2.'
              ),
              t(
                'Karena anchor memulai depth dari 0 (bukan 1), dua langkah ke bawah menghasilkan depth 2.',
                'Since the anchor starts depth at 0 (not 1), two hops down yield depth 2.'
              )
            ),
            qMulti(
              'sql_u13_l4_q5',
              t(
                'Pilih semua persyaratan teknis yang wajib dipenuhi agar Recursive CTE valid dieksekusi.',
                'Select all technical rules a Recursive CTE must satisfy to run validly.'
              ),
              [
                ['a', 'Anchor member dan recursive member harus memiliki jumlah dan tipe kolom yang serasi', 'Anchor and recursive members must return the same number of compatible columns'],
                ['b', 'Anchor member dan recursive member dihubungkan oleh UNION ALL atau UNION', 'Anchor and recursive members are combined via UNION ALL or UNION'],
                ['c', 'Memiliki kondisi penghenti agar rekursi selesai pada data nyata', 'Includes a termination condition so recursion finishes on real data'],
                ['d', 'Wajib memakai GROUP BY di dalam bagian rekursif', 'Must always use GROUP BY inside the recursive member'],
              ],
              ['a', 'b', 'c'],
              t(
                'Sebagian besar mesin SQL justru melarang fungsi agregat/GROUP BY langsung di dalam recursive member.',
                'Most SQL engines actually forbid aggregates/GROUP BY directly inside the recursive member.'
              ),
              t(
                'Keselarasan kolom, penghubung UNION ALL/UNION, dan kondisi berhenti adalah syarat fundamental Recursive CTE.',
                'Matching column lists, UNION ALL/UNION linkage, and a stopping condition are fundamental CTE rules.'
              ),
              t(
                'GROUP BY diletakkan di kueri SELECT luar setelah CTE selesai, bukan di dalam recursive member.',
                'Put GROUP BY in the outer SELECT after the CTE finishes, not inside the recursive member.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 14: Query Plan & Optimasi Indeks
    // =========================================================================
    buildUnit({
      id: 'sql_u14',
      title: t('Query Plan & Optimasi Indeks', 'Query Plans & Index Optimization'),
      description: t(
        'Baca rencana eksekusi EXPLAIN ANALYZE, rancang composite index, covering index INCLUDE, partial index WHERE, dan hindari Seq Scan mahal.',
        'Read EXPLAIN ANALYZE plans, design composite indexes, INCLUDE covering indexes, partial WHERE indexes, and avoid costly Seq Scans.'
      ),
      cheatTitle: t(
        'Ringkasan SQL Unit 14: EXPLAIN & Indeks Lanjut',
        'SQL Unit 14 Cheat Sheet: EXPLAIN & Advanced Indexes'
      ),
      rules: [
        {
          title: t('Mengukur Rencana Eksekusi EXPLAIN ANALYZE', 'Measuring Plans with EXPLAIN ANALYZE'),
          description: t(
            'EXPLAIN ANALYZE benar-benar menjalankan kueri lalu menampilkan tipe scan, baris aktual, dan waktu eksekusi.',
            'EXPLAIN ANALYZE executes the query and reports actual scan types, row counts, and execution time.'
          ),
          syntax: 'EXPLAIN ANALYZE\nSELECT id FROM orders WHERE user_id = 42;',
        },
        {
          title: t('Urutan Kolom Composite Index (Leftmost Prefix)', 'Composite Index Order (Leftmost Prefix)'),
          description: t(
            'Letakkan kolom filter kesetaraan (=) terlebih dahulu baru kolom rentang (>, BETWEEN) atau ORDER BY.',
            'Place equality (=) filter columns first, followed by range (>, BETWEEN) or ORDER BY columns.'
          ),
          syntax: 'CREATE INDEX idx_ord_user_date\nON orders (user_id, created_at);',
        },
        {
          title: t('Covering Index dengan INCLUDE', 'Covering Indexes with INCLUDE'),
          description: t(
            'Sertakan kolom non-kunci via INCLUDE agar kueri cukup membaca indeks (Index Only Scan) tanpa menyentuh tabel.',
            'Attach non-key columns via INCLUDE so queries run as Index Only Scans without heap lookups.'
          ),
          syntax: 'CREATE INDEX idx_ord_cov\nON orders (user_id) INCLUDE (total);',
        },
        {
          title: t('Partial Index dengan Klausa WHERE', 'Partial Indexes with WHERE'),
          description: t(
            'Indeks sebagian hanya mengindeks baris relevan (misal status pending) agar ukuran indeks kecil dan penulisan cepat.',
            'A partial index indexes only matching rows (like pending orders), keeping indexes small and writes fast.'
          ),
          syntax: "CREATE INDEX idx_pending\nON orders (created_at) WHERE status = 'pending';",
        },
      ],
      exampleTitle: t('Analisis Plan & Strategi Indeks Produksi', 'Plan Analysis & Production Indexing'),
      exampleCode:
        "CREATE INDEX idx_active_orders\nON orders (user_id, created_at DESC)\nINCLUDE (total)\nWHERE status = 'paid';\n\nEXPLAIN ANALYZE\nSELECT created_at, total FROM orders\nWHERE user_id = 7 AND status = 'paid'\nORDER BY created_at DESC LIMIT 10;",
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'sql_u14_l1',
          title: t('Membaca EXPLAIN ANALYZE & Scan Types', 'Reading EXPLAIN ANALYZE & Scan Types'),
          subtitle: t(
            'Bedakan Seq Scan, Index Scan, dan Index Only Scan serta hindari anti-pattern pemecah indeks.',
            'Tell Seq Scan, Index Scan, and Index Only Scan apart and avoid index-breaking expressions.'
          ),
          questions: [
            qArrange(
              'sql_u14_l1_q1',
              t(
                'Susun perintah untuk mengukur rencana eksekusi aktual dan durasi kueri pencarian pesanan milik user_id = 9.',
                'Arrange the statement measuring actual execution plan and timing for user_id = 9 orders.'
              ),
              ['EXPLAIN ANALYZE', 'SELECT id, total', 'FROM orders', 'WHERE user_id = 9;'],
              t(
                'Awali kueri SELECT dengan EXPLAIN ANALYZE untuk memperoleh waktu eksekusi aktual.',
                'Prefix the SELECT query with EXPLAIN ANALYZE to inspect actual execution metrics.'
              ),
              t(
                'EXPLAIN ANALYZE mengeksekusi kueri dan menampilkan apakah planner memakai Seq Scan atau Index Scan.',
                'EXPLAIN ANALYZE runs the query and reveals whether the planner used a Seq Scan or Index Scan.'
              ),
              t(
                'Urutkan mulai dari EXPLAIN ANALYZE, diikuti SELECT id, total, FROM orders, lalu WHERE user_id = 9;.',
                'Order from EXPLAIN ANALYZE, then SELECT id, total, FROM orders, and WHERE user_id = 9;.'
              )
            ),
            qFill(
              'sql_u14_l1_q2',
              t(
                'Lengkapi perintah agar PostgreSQL tidak hanya memperkirakan rencana, melainkan mengukur waktu dan baris aktual.',
                'Complete the command so PostgreSQL measures actual timings and row counts, not only estimates.'
              ),
              'EXPLAIN ',
              ' SELECT * FROM events WHERE user_id = 12;',
              ['ANALYZE', 'MEASURE', 'BENCHMARK', 'ACTUAL'],
              'ANALYZE',
              t(
                'Kata kunci tujuh huruf yang selalu dipasangkan dengan EXPLAIN untuk eksekusi nyata.',
                'The seven-letter keyword paired with EXPLAIN for actual execution statistics.'
              ),
              t(
                'EXPLAIN saja hanya menampilkan estimasi planner, sedangkan EXPLAIN ANALYZE menjalankan kueri dan mencetak durasi nyata.',
                'Plain EXPLAIN prints planner estimates only, whereas EXPLAIN ANALYZE runs the query and prints real timings.'
              ),
              t(
                'Gunakan EXPLAIN ANALYZE (bukan MEASURE atau BENCHMARK); hati-hati jika menjalankan pada UPDATE/DELETE tanpa ROLLBACK.',
                'Use EXPLAIN ANALYZE (not MEASURE or BENCHMARK); wrap write queries in a transaction with ROLLBACK when testing.'
              )
            ),
            qType(
              'sql_u14_l1_q3',
              'sql',
              t(
                'Ketik dua kata kunci SQL untuk melihat rencana eksekusi beserta waktu aktual sebuah kueri.',
                'Type the two SQL keywords that display both the query plan and actual runtime timings.'
              ),
              ['EXPLAIN ANALYZE'],
              t(
                'Gabungkan EXPLAIN dan ANALYZE dipisahkan satu spasi.',
                'Combine EXPLAIN and ANALYZE separated by a single space.'
              ),
              t(
                'EXPLAIN ANALYZE adalah alat diagnostik utama untuk memverifikasi apakah indeks benar-benar dipakai.',
                'EXPLAIN ANALYZE is the primary diagnostic tool to verify whether an index is actually used.'
              ),
              t(
                'Periksa ejaan EXPLAIN ANALYZE (ejaan Amerika dengan huruf Z).',
                'Check the spelling EXPLAIN ANALYZE with a Z.'
              ),
              { placeholder: 'EXPLAIN ...' }
            ),
            qPredict(
              'sql_u14_l1_q4',
              t(
                'Mengapa kueri berikut sering gagal memakai B-Tree index pada kolom created_at dan jatuh ke Seq Scan?',
                'Why does this query typically skip a B-Tree index on created_at and fall back to a Seq Scan?'
              ),
              'SELECT id FROM orders\nWHERE EXTRACT(YEAR FROM created_at) = 2026;',
              [
                'Membungkus kolom berindeks dengan fungsi EXTRACT() membuat indeks biasa tidak sargable',
                'Indeks B-Tree tidak mendukung kolom bertipe tanggal atau timestamp',
                'SELECT id harus diganti SELECT * agar indeks aktif',
                'Operator = tidak dapat memakai indeks',
              ],
              'Membungkus kolom berindeks dengan fungsi EXTRACT() membuat indeks biasa tidak sargable',
              t(
                'Sargable berarti Search ARGument ABLE: bandingkan kolom mentah dengan rentang batas, jangan membungkus kolom dengan fungsi.',
                'Sargable means keeping the indexed column bare on one side instead of wrapping it in a function.'
              ),
              t(
                'Tulis ulang menjadi WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\' agar indeks B-Tree langsung terpakai.',
                'Rewrite as a half-open range WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\' to use the B-Tree index.'
              ),
              t(
                'B-Tree mendukung timestamp sepenuhnya; penyebab Seq Scan adalah fungsi EXTRACT() yang membungkus kolom created_at.',
                'B-Trees handle timestamps well; the Seq Scan is caused by wrapping created_at inside EXTRACT().'
              )
            ),
            qBool(
              'sql_u14_l1_q5',
              t(
                'Evaluasi pernyataan mengenai peringatan menjalankan EXPLAIN ANALYZE pada perintah DELETE atau UPDATE.',
                'Evaluate this statement warning about running EXPLAIN ANALYZE on DELETE or UPDATE.'
              ),
              t(
                'Karena EXPLAIN ANALYZE benar-benar mengeksekusi pernyataan SQL, menjalankannya pada DELETE di produksi akan menghapus data kecuali dibungkus BEGIN; ... ROLLBACK;.',
                'Because EXPLAIN ANALYZE actually executes the statement, running it on DELETE modifies data unless wrapped in BEGIN; ... ROLLBACK;.'
              ),
              true,
              t(
                'Perbedaan utama EXPLAIN dan EXPLAIN ANALYZE adalah apakah kueri benar-benar dijalankan.',
                'The defining difference between EXPLAIN and EXPLAIN ANALYZE is real execution.'
              ),
              t(
                'Benar! Selalu bungkus EXPLAIN ANALYZE untuk UPDATE/DELETE di dalam transaksi lalu akhiri dengan ROLLBACK saat pengujian.',
                'True! Always wrap EXPLAIN ANALYZE for UPDATE/DELETE inside BEGIN ... ROLLBACK when testing.'
              ),
              t(
                'Pernyataan ini benar: EXPLAIN ANALYZE benar-benar menjalankan mutasi sehingga perlu ROLLBACK.',
                'This statement is true: EXPLAIN ANALYZE executes writes, so ROLLBACK is essential during testing.'
              )
            ),
          ],
        },
        {
          id: 'sql_u14_l2',
          title: t('Composite Index & Leftmost Prefix', 'Composite Indexes & Leftmost Prefix'),
          subtitle: t(
            'Susun urutan kolom indeks majemuk (equality dulu, baru range) agar planner optimal.',
            'Order multi-column index keys (equality first, range second) for peak planner efficiency.'
          ),
          questions: [
            qBug(
              'sql_u14_l2_q1',
              t(
                'Ketuk baris yang urutan kolom composite index-nya suboptimal untuk filter user_id = ? AND created_at >= ?.',
                'Tap the line whose composite index column order is suboptimal for WHERE user_id = ? AND created_at >= ?.'
              ),
              [
                '-- Pola kueri utama:',
                '-- SELECT * FROM logs WHERE user_id = 5 AND created_at >= NOW() - INTERVAL \'7 days\';',
                'CREATE INDEX idx_logs_bad ON logs (created_at, user_id);',
              ],
              2,
              t(
                'Dalam aturan Equality-then-Range, kolom dengan filter = (user_id) seharusnya berada di kiri kolom rentang (>= created_at).',
                'By the Equality-then-Range rule, equality column (user_id) belongs before range column (created_at).'
              ),
              t(
                'Baris 3 menaruh created_at di depan user_id; ganti menjadi ON logs (user_id, created_at) agar langsung melompat ke rentang tanggal milik user 5.',
                'Line 3 puts created_at before user_id; change it to ON logs (user_id, created_at) to seek directly to user 5.'
              ),
              t(
                'Ingat urutan optimal B-Tree majemuk: kolom kesetaraan (=) dulu di kiri, lalu kolom rentang (>=, BETWEEN).',
                'Remember B-Tree ordering: equality (=) columns on the left, then range (>=, BETWEEN) columns.'
              )
            ),
            qMatch(
              'sql_u14_l2_q2',
              t(
                'Cocokkan jenis scan pada hasil EXPLAIN dengan artinya.',
                'Match each EXPLAIN scan node with its meaning.'
              ),
              [
                ['Seq Scan', 'Membaca seluruh tabel baris demi baris dari awal', 'Reads the entire table sequentially from start to end'],
                ['Index Scan', 'Mencari kunci di indeks lalu mengambil baris ke tabel', 'Looks up keys in the index then fetches rows from the heap'],
                ['Index Only Scan', 'Menjawab kueri langsung dari indeks tanpa baca tabel', 'Answers the query straight from the index without heap reads'],
                ['Bitmap Index Scan', 'Mengumpulkan halaman cocok dari indeks lalu baca terurut', 'Collects matching pages from index(es) for ordered heap reads'],
              ],
              t(
                'Pahami perbedaan biaya I/O antara Seq Scan, Index Scan, dan Index Only Scan.',
                'Compare I/O costs across Seq Scan, Index Scan, Bitmap Index Scan, and Index Only Scan.'
              ),
              t(
                'Mengenali keempat node scan ini membantu kamu segera mendiagnosis penyebab kueri lambat di EXPLAIN ANALYZE.',
                'Recognizing these four scan nodes lets you diagnose slow queries in EXPLAIN ANALYZE immediately.'
              ),
              t(
                'Perhatikan: Index Only Scan tidak perlu kembali ke heap tabel karena semua kolom SELECT sudah ada di indeks.',
                'Note: Index Only Scan avoids table heap fetches because all selected columns live inside the index.'
              )
            ),
            qMulti(
              'sql_u14_l2_q3',
              t(
                'Untuk composite index ON orders (tenant_id, status, created_at), pilih semua filter WHERE yang dapat memanfaatkan awalan kiri (leftmost prefix) indeks tersebut secara langsung.',
                'Given composite index ON orders (tenant_id, status, created_at), select all WHERE filters that directly use its leftmost prefix.'
              ),
              [
                ['a', 'WHERE tenant_id = 3', 'WHERE tenant_id = 3'],
                ['b', "WHERE tenant_id = 3 AND status = 'paid'", "WHERE tenant_id = 3 AND status = 'paid'"],
                ['c', "WHERE tenant_id = 3 AND status = 'paid' AND created_at > '2026-01-01'", "WHERE tenant_id = 3 AND status = 'paid' AND created_at > '2026-01-01'"],
                ['d', "WHERE created_at > '2026-01-01' (tanpa tenant_id dan status)", "WHERE created_at > '2026-01-01' (without tenant_id or status)"],
              ],
              ['a', 'b', 'c'],
              t(
                'B-Tree majemuk diurutkan berdasarkan kolom paling kiri dulu (tenant_id), baru status, lalu created_at.',
                'A composite B-Tree sorts by its leftmost column first (tenant_id), then status, then created_at.'
              ),
              t(
                'Kueri yang menyertakan tenant_id, (tenant_id, status), atau ketiganya memakai leftmost prefix dengan efisien.',
                'Queries filtering by tenant_id, (tenant_id, status), or all three leverage the leftmost prefix cleanly.'
              ),
              t(
                'Menyaring hanya kolom ketiga (created_at) melewati dua kolom awal sehingga tidak memanfaatkan leftmost prefix B-Tree.',
                'Filtering only on the third column (created_at) skips the leading keys and misses the leftmost prefix.'
              )
            ),
            qType(
              'sql_u14_l2_q4',
              'sql',
              t(
                'Ketik pernyataan SQL untuk membuat composite index bernama idx_orders_u_c pada tabel orders kolom (user_id, created_at).',
                'Type the SQL statement creating composite index idx_orders_u_c on orders (user_id, created_at).'
              ),
              ['CREATE INDEX idx_orders_u_c ON orders (user_id, created_at);', 'CREATE INDEX idx_orders_u_c ON orders (user_id, created_at)'],
              t(
                'Gunakan pola CREATE INDEX <nama> ON <tabel> (kol1, kol2);.',
                'Use the pattern CREATE INDEX <name> ON <table> (col1, col2);.'
              ),
              t(
                'Indeks majemuk pada (user_id, created_at) mempercepat kueri riwayat pesanan per pengguna berdasarkan tanggal.',
                'A composite index on (user_id, created_at) accelerates per-user order history queries ordered by date.'
              ),
              t(
                'Periksa urutan kolom (user_id, created_at) dan kata kunci CREATE INDEX ... ON orders.',
                'Check the column order (user_id, created_at) and CREATE INDEX ... ON orders syntax.'
              ),
              { placeholder: 'CREATE INDEX idx_orders_u_c ON ...' }
            ),
            qFill(
              'sql_u14_l2_q5',
              t(
                'Lengkapi filter sargable agar pencarian teks awalan "bit" tetap dapat memakai indeks B-Tree.',
                'Complete the sargable LIKE pattern so a prefix search for "bit" can still use a B-Tree index.'
              ),
              "SELECT name FROM apps WHERE name LIKE '",
              "';",
              ['bit%', '%bit', '%bit%', '_bit%'],
              'bit%',
              t(
                'Wildcard % di depan teks (\'%bit\') memaksa scan penuh; wildcard di belakang (\'bit%\') tetap terurut di indeks.',
                'A leading wildcard (\'%bit\') breaks B-Tree lookup; a trailing wildcard (\'bit%\') stays indexable.'
              ),
              t(
                "LIKE 'bit%' memeriksa rentang awalan huruf 'bit' sehingga B-Tree dapat melakukan pencarian rentang cepat.",
                "LIKE 'bit%' searches a contiguous prefix range that a B-Tree index can scan rapidly."
              ),
              t(
                'Setiap pola yang diawali % atau _ tidak bisa melompat langsung ke kunci B-Tree.',
                'Patterns beginning with % or _ cannot seek directly into a B-Tree index.'
              )
            ),
          ],
        },
        {
          id: 'sql_u14_l3',
          title: t('Covering Index (INCLUDE) & Partial Index', 'Covering Indexes (INCLUDE) & Partial Indexes'),
          subtitle: t(
            'Aktifkan Index Only Scan dengan INCLUDE dan perkecil ukuran indeks lewat partial index WHERE.',
            'Unlock Index Only Scans with INCLUDE and shrink index footprints using partial WHERE indexes.'
          ),
          questions: [
            qPredict(
              'sql_u14_l3_q1',
              t(
                'Jenis scan tercepat apa yang dapat dipilih planner untuk kueri SELECT berikut berkat klausa INCLUDE (total)?',
                'What fastest scan type can the planner choose here thanks to INCLUDE (total)?'
              ),
              'CREATE INDEX idx_ord_cov ON orders (user_id) INCLUDE (total);\nSELECT total FROM orders WHERE user_id = 42;',
              ['Index Only Scan', 'Seq Scan', 'Full Outer Join', 'Cross Join'],
              'Index Only Scan',
              t(
                'Baik kolom filter (user_id) maupun kolom yang diminta SELECT (total) sudah tersedia di dalam struktur indeks.',
                'Both the filter column (user_id) and the projected column (total) are stored inside the index.'
              ),
              t(
                'Karena seluruh data yang dibutuhkan kueri ada di daun indeks, database menjalankan Index Only Scan tanpa membuka halaman tabel.',
                'Because all required columns live in index leaf pages, the engine performs an Index Only Scan with zero heap fetches.'
              ),
              t(
                'Inilah tujuan utama Covering Index (INCLUDE): mengubah Index Scan biasa menjadi Index Only Scan.',
                'Turning a regular Index Scan into an Index Only Scan is the exact goal of an INCLUDE covering index.'
              )
            ),
            qBug(
              'sql_u14_l3_q2',
              t(
                'Ketuk baris yang keliru memakai HAVING alih-alih WHERE saat membuat partial index.',
                'Tap the line wrongly using HAVING instead of WHERE when defining a partial index.'
              ),
              [
                'CREATE INDEX idx_open_tickets',
                'ON tickets (priority, created_at)',
                "HAVING status = 'open';",
              ],
              2,
              t(
                'Sintaks partial index di SQL memakai klausa WHERE, bukan HAVING.',
                'Partial index definitions in SQL use a WHERE predicate, never HAVING.'
              ),
              t(
                "Baris 3 memakai HAVING; ganti menjadi WHERE status = 'open'; agar hanya tiket terbuka yang masuk indeks.",
                "Line 3 writes HAVING; change it to WHERE status = 'open'; to index only open tickets."
              ),
              t(
                'HAVING hanya digunakan untuk menyaring grup setelah GROUP BY, bukan untuk definisi indeks.',
                'HAVING filters grouped aggregates after GROUP BY and is invalid in CREATE INDEX.'
              )
            ),
            qArrange(
              'sql_u14_l3_q3',
              t(
                'Susun definisi partial index bernama idx_active_users pada kolom email hanya untuk baris deleted_at IS NULL.',
                'Arrange a partial index named idx_active_users on email covering only rows where deleted_at IS NULL.'
              ),
              ['CREATE INDEX idx_active_users', 'ON users (email)', 'WHERE deleted_at IS NULL;'],
              t(
                'Urutannya: CREATE INDEX <nama>, ON <tabel> (<kolom>), lalu klausa filter WHERE.',
                'Order: CREATE INDEX <name>, ON <table> (<column>), then the WHERE predicate.'
              ),
              t(
                'Partial index mengecualikan akun yang sudah soft-deleted sehingga ukuran indeks jauh lebih ramping dan cepat.',
                'A partial index excludes soft-deleted rows, keeping the index compact and fast.'
              ),
              t(
                'Pastikan ON users (email) mendahului WHERE deleted_at IS NULL;.',
                'Ensure ON users (email) comes before WHERE deleted_at IS NULL;.'
              )
            ),
            qBool(
              'sql_u14_l3_q4',
              t(
                'Evaluasi pernyataan tentang biaya menambahkan terlalu banyak indeks pada tabel yang sering menerima INSERT/UPDATE.',
                'Evaluate this statement about the tradeoff of adding too many indexes on a write-heavy table.'
              ),
              t(
                'Setiap indeks tambahan mempercepat pembacaan tertentu, tetapi memperlambat INSERT, UPDATE, dan DELETE serta menambah penggunaan ruang penyimpanan.',
                'Each extra index can speed up reads, yet slows down INSERT, UPDATE, and DELETE operations while using extra disk space.'
              ),
              true,
              t(
                'Setiap kali baris diubah, database wajib memperbarui semua indeks terkait di tabel tersebut.',
                'Every row write forces the database to maintain every index attached to that table.'
              ),
              t(
                'Benar! Desain indeks yang baik selalu menyeimbangkan kecepatan baca dengan biaya tulis dan hanya mengindeks kueri nyata.',
                'True! Good indexing balances read speed against write amplification by indexing only real query patterns.'
              ),
              t(
                'Pernyataan ini benar: indeks bukan gratis; terlalu banyak indeks memperlambat transaksi tulis.',
                'This is true: indexes are not free and excessive indexing slows write throughput.'
              )
            ),
            qMulti(
              'sql_u14_l3_q5',
              t(
                'Pilih semua manfaat utama dari Partial Index (CREATE INDEX ... WHERE ...).',
                'Select all core benefits of a Partial Index (CREATE INDEX ... WHERE ...).'
              ),
              [
                ['a', 'Ukuran indeks jauh lebih kecil karena hanya menyimpan sebagian baris yang relevan', 'Much smaller index footprint by storing only relevant rows'],
                ['b', 'Beban tulis lebih rendah karena perubahan baris di luar syarat WHERE tidak menyentuh indeks', 'Lower write overhead because rows outside WHERE skip index updates'],
                ['c', 'Dapat memaksakan keunikan bersyarat, misalnya UNIQUE email hanya untuk akun aktif', 'Can enforce conditional uniqueness, such as UNIQUE email only for active accounts'],
                ['d', 'Menghapus kebutuhan kueri menyertakan syarat WHERE yang cocok saat mencari', 'Removes the need for queries to match the index WHERE condition'],
              ],
              ['a', 'b', 'c'],
              t(
                'Agar planner memakai partial index, klausa WHERE kueri harus menyiratkan kondisi WHERE milik indeks.',
                'For the planner to pick a partial index, the query WHERE clause must imply the index WHERE predicate.'
              ),
              t(
                'Partial index menghemat memori/disk, mengurangi overhead tulis, dan mendukung UNIQUE bersyarat untuk soft-delete.',
                'Partial indexes save memory/disk, cut write cost, and enable conditional UNIQUE constraints for soft deletes.'
              ),
              t(
                'Opsi D salah: kueri tetap harus menyertakan syarat yang cocok agar planner tahu partial index mencakup hasilnya.',
                'Option D is false: queries must include the matching predicate so the planner can safely use the partial index.'
              )
            ),
          ],
        },
        {
          id: 'sql_u14_l4',
          title: t('Ujian Unit 14: Query Plan & Indeks', 'Unit 14 Checkpoint: Query Plans & Indexes'),
          subtitle: t(
            'Uji keahlian membaca EXPLAIN ANALYZE serta merancang composite, covering, dan partial index.',
            'Verify your mastery of EXPLAIN ANALYZE plus composite, covering, and partial indexes.'
          ),
          questions: [
            qMatch(
              'sql_u14_l4_q1',
              t(
                'Cocokkan strategi optimasi SQL dengan masalah kinerja yang dipecahkannya.',
                'Match each SQL optimization strategy with the performance problem it solves.'
              ),
              [
                ['EXPLAIN ANALYZE', 'Mengukur waktu aktual dan melihat tipe scan', 'Measures actual runtime and inspects scan nodes'],
                ['ON t (user_id, created_at)', 'Filter kesetaraan + rentang tanggal cepat', 'Fast equality filter combined with date range'],
                ['INCLUDE (total)', 'Menghindari heap fetch lewat Index Only Scan', 'Avoids heap fetches via Index Only Scan'],
                ["WHERE status = 'pending'", 'Hanya mengindeks sedikit baris antrean aktif', 'Indexes only the small subset of pending rows'],
              ],
              t(
                'Hubungkan masing-masing fitur PostgreSQL/SQL dengan dampak performanya.',
                'Connect each SQL indexing or diagnostics feature with its performance impact.'
              ),
              t(
                'Empat strategi ini merupakan toolkit lengkap engineer database saat melakukan tuning kueri produksi.',
                'These four strategies form a complete database tuning toolkit for production queries.'
              ),
              t(
                'Tinjau kembali: EXPLAIN ANALYZE untuk profil, composite untuk multi-kolom, INCLUDE untuk covering, WHERE untuk partial.',
                'Review: EXPLAIN ANALYZE profiles, composite handles multi-column, INCLUDE covers, WHERE filters partial indexes.'
              )
            ),
            qType(
              'sql_u14_l4_q2',
              'sql',
              t(
                'Ketik klausa tambahan pada CREATE INDEX untuk menyertakan kolom payload amount sebagai covering index.',
                'Type the clause appended to CREATE INDEX to include non-key column amount for a covering index.'
              ),
              ['INCLUDE (amount)', 'INCLUDE (amount);'],
              t(
                'Gunakan kata kunci INCLUDE diikuti nama kolom amount di dalam tanda kurung.',
                'Use the INCLUDE keyword followed by amount in parentheses.'
              ),
              t(
                'INCLUDE (amount) menyimpan nilai amount di leaf node indeks agar SELECT amount cukup memakai Index Only Scan.',
                'INCLUDE (amount) stores amount in index leaf nodes so SELECT amount can run as an Index Only Scan.'
              ),
              t(
                'Periksa penulisan INCLUDE (amount) dengan tanda kurung di sekitar nama kolom.',
                'Check the exact syntax INCLUDE (amount) with parentheses around the column name.'
              ),
              { placeholder: 'INCLUDE (...)' }
            ),
            qBug(
              'sql_u14_l4_q3',
              t(
                'Ketuk baris yang membuat indeks pada kolom email tidak terpakai karena kolom dibungkus fungsi.',
                'Tap the line preventing an index on email from being used because the column is wrapped in a function.'
              ),
              [
                'EXPLAIN ANALYZE',
                'SELECT id, name FROM users',
                "WHERE LOWER(email) = 'budi@mail.com';",
              ],
              2,
              t(
                'Kecuali ada expression index pada LOWER(email), membungkus kolom email di dalam LOWER() memaksa Seq Scan.',
                'Unless an expression index exists on LOWER(email), wrapping email inside LOWER() forces a Seq Scan.'
              ),
              t(
                'Baris 3 membungkus email dalam LOWER(email); buat expression index ON users (LOWER(email)) atau simpan email ter-normalisasi.',
                'Line 3 wraps email in LOWER(email); add an expression index ON users (LOWER(email)) or store normalized lowercase emails.'
              ),
              t(
                'Indeks standar pada (email) tidak cocok langsung dengan ekspresi LOWER(email).',
                'A plain index on (email) does not directly satisfy a LOWER(email) predicate.'
              )
            ),
            qPredict(
              'sql_u14_l4_q4',
              t(
                'Jika sebuah tabel hanya memiliki 20 baris kecil, mengapa planner tetap sering memilih Seq Scan meski ada indeks?',
                'If a table has only 20 tiny rows, why does the planner often choose Seq Scan even when an index exists?'
              ),
              'EXPLAIN ANALYZE\nSELECT * FROM countries WHERE code = \'ID\';',
              [
                'Membaca 1 halaman tabel langsung lebih cepat daripada membuka indeks lalu melompat ke tabel',
                'Indeks rusak secara otomatis pada tabel kecil',
                'SQL melarang indeks pada kolom teks 2 huruf',
                'EXPLAIN ANALYZE selalu mematikan semua indeks',
              ],
              'Membaca 1 halaman tabel langsung lebih cepat daripada membuka indeks lalu melompat ke tabel',
              t(
                'Query planner berbasis biaya (cost-based optimizer) memilih rencana dengan jumlah baca halaman paling sedikit.',
                'A cost-based query planner chooses whichever plan reads the fewest disk/buffer pages.'
              ),
              t(
                'Untuk tabel yang muat dalam 1 halaman 8KB, satu kali Seq Scan lebih murah dibanding membaca halaman indeks plus halaman tabel.',
                'When a table fits inside a single 8KB page, one Seq Scan is cheaper than reading both an index page and a table page.'
              ),
              t(
                'Seq Scan pada tabel sangat kecil adalah keputusan planner yang cerdas, bukan tanda indeks rusak.',
                'A Seq Scan on a tiny table is a smart cost-based choice, not a broken index.'
              )
            ),
            qMulti(
              'sql_u14_l4_q5',
              t(
                'Pilih semua praktik penulisan kueri yang menjaga indeks B-Tree tetap sargable dan efisien.',
                'Select all query writing habits that keep B-Tree indexes sargable and fast.'
              ),
              [
                ['a', "Memakai rentang tanggal created_at >= '2026-01-01' daripada YEAR(created_at) = 2026", "Using date ranges created_at >= '2026-01-01' instead of YEAR(created_at) = 2026"],
                ['b', "Memakai pencarian awalan LIKE 'pro%' daripada LIKE '%pro%'", "Using prefix search LIKE 'pro%' instead of LIKE '%pro%'"],
                ['c', 'Hanya memilih kolom yang diperlukan agar berpeluang Index Only Scan', 'Selecting only needed columns to enable Index Only Scans'],
                ['d', 'Menambahkan fungsi matematis id + 0 = 5 pada setiap WHERE', 'Adding arithmetic id + 0 = 5 inside every WHERE clause'],
              ],
              ['a', 'b', 'c'],
              t(
                'Operasi id + 0 = 5 membungkus kolom berindeks dalam ekspresi sehingga menghalangi pemakaian indeks.',
                'Writing id + 0 = 5 wraps the indexed column in an expression and defeats index lookup.'
              ),
              t(
                'Menjaga kolom tetap murni di sisi kiri operator, menghindari leading wildcard, dan memproyeksikan kolom minimal membuat kueri melesat.',
                'Keeping indexed columns bare, avoiding leading wildcards, and projecting minimal columns keep queries blazing fast.'
              ),
              t(
                'Jangan pernah mengubah kolom berindeks dengan id + 0; pilih tiga kebiasaan sargable.',
                'Never wrap indexed columns in id + 0; choose the three sargable habits.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 15: View, Materialized View & Trigger
    // =========================================================================
    buildUnit({
      id: 'sql_u15',
      title: t('View, Materialized View & Trigger', 'Views, Materialized Views & Triggers'),
      description: t(
        'Abstraksikan kueri rumit dengan CREATE VIEW, simpan hasil agregasi lewat MATERIALIZED VIEW, otomatisasi audit via TRIGGER, dan tangani NULL dengan COALESCE/NULLIF.',
        'Abstract complex queries with CREATE VIEW, cache heavy aggregates in MATERIALIZED VIEWS, automate audits via TRIGGERS, and guard NULLs with COALESCE/NULLIF.'
      ),
      cheatTitle: t(
        'Ringkasan SQL Unit 15: View, MatView & Trigger',
        'SQL Unit 15 Cheat Sheet: Views, MatViews & Triggers'
      ),
      rules: [
        {
          title: t('Tabel Virtual dengan CREATE VIEW', 'Virtual Tables with CREATE VIEW'),
          description: t(
            'View menyimpan definisi SELECT (bukan datanya) sehingga hasil selalu segar mengikuti tabel sumber.',
            'A View stores a SELECT definition (not rows), so querying it always reflects live table data.'
          ),
          syntax: 'CREATE VIEW active_users AS\nSELECT id, name FROM users WHERE active = true;',
        },
        {
          title: t('Cache Agregasi dengan MATERIALIZED VIEW', 'Cached Aggregates with MATERIALIZED VIEW'),
          description: t(
            'Materialized View menyimpan hasil di disk untuk laporan cepat dan diperbarui memakai REFRESH MATERIALIZED VIEW.',
            'A Materialized View stores query results on disk for fast dashboards and updates via REFRESH MATERIALIZED VIEW.'
          ),
          syntax: 'CREATE MATERIALIZED VIEW daily_sales AS\nSELECT day, SUM(total) FROM orders GROUP BY day;',
        },
        {
          title: t('Otomatisasi Event dengan CREATE TRIGGER', 'Event Automation with CREATE TRIGGER'),
          description: t(
            'Trigger menjalankan fungsi secara otomatis BEFORE atau AFTER INSERT, UPDATE, atau DELETE pada tabel.',
            'Triggers fire a function automatically BEFORE or AFTER INSERT, UPDATE, or DELETE on a table.'
          ),
          syntax: 'CREATE TRIGGER trg_audit\nAFTER UPDATE ON orders\nFOR EACH ROW EXECUTE FUNCTION log_change();',
        },
        {
          title: t('Pengaman NULL: COALESCE & NULLIF', 'NULL Guards: COALESCE & NULLIF'),
          description: t(
            'COALESCE(a, b) mengembalikan nilai non-NULL pertama; NULLIF(a, 0) mencegah error pembagian nol.',
            'COALESCE(a, b) returns the first non-NULL value; NULLIF(a, 0) safely prevents divide-by-zero errors.'
          ),
          syntax: 'SELECT COALESCE(nick, name),\n  total / NULLIF(qty, 0) FROM carts;',
        },
      ],
      exampleTitle: t('Laporan Materialized View & Pengaman NULL', 'Materialized View Report & NULL Guards'),
      exampleCode:
        'CREATE MATERIALIZED VIEW course_stats AS\nSELECT course_id,\n  COALESCE(SUM(xp), 0) AS total_xp,\n  SUM(xp) / NULLIF(COUNT(*), 0) AS avg_xp\nFROM attempts\nGROUP BY course_id;\n\nREFRESH MATERIALIZED VIEW course_stats;',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'sql_u15_l1',
          title: t('CREATE VIEW vs MATERIALIZED VIEW', 'CREATE VIEW vs MATERIALIZED VIEW'),
          subtitle: t(
            'Ketahui kapan memakai View virtual yang selalu segar dan kapan menyimpan hasil di Materialized View.',
            'Know when to use a live virtual View versus caching heavy results in a Materialized View.'
          ),
          questions: [
            qArrange(
              'sql_u15_l1_q1',
              t(
                'Susun perintah untuk membuat View bernama paid_orders dari pesanan berstatus paid.',
                'Arrange the SQL statement creating a View named paid_orders for paid orders.'
              ),
              ['CREATE VIEW paid_orders AS', 'SELECT id, user_id, total', 'FROM orders', "WHERE status = 'paid';"],
              t(
                'Mulai dengan CREATE VIEW <nama> AS lalu ikuti kueri SELECT standar.',
                'Start with CREATE VIEW <name> AS followed by a standard SELECT query.'
              ),
              t(
                'CREATE VIEW paid_orders AS menyederhanakan kueri laporan berulang sekaligus menyembunyikan kolom sensitif.',
                'CREATE VIEW paid_orders AS simplifies repeated reporting queries while hiding sensitive columns.'
              ),
              t(
                'Urutkan mulai dari CREATE VIEW paid_orders AS, lalu SELECT ..., FROM orders, dan WHERE status = \'paid\';.',
                'Order from CREATE VIEW paid_orders AS, then SELECT ..., FROM orders, and WHERE status = \'paid\';.'
              )
            ),
            qFill(
              'sql_u15_l1_q2',
              t(
                'Lengkapi perintah untuk memperbarui isi data tersimpan di dalam Materialized View daily_sales.',
                'Complete the command that updates the stored snapshot inside Materialized View daily_sales.'
              ),
              '',
              ' MATERIALIZED VIEW daily_sales;',
              ['REFRESH', 'UPDATE', 'RELOAD', 'SYNC'],
              'REFRESH',
              t(
                'Kata kunci DDL khusus untuk menghitung ulang isi Materialized View.',
                'The dedicated SQL keyword that recomputes a Materialized View snapshot.'
              ),
              t(
                'REFRESH MATERIALIZED VIEW daily_sales; menjalankan ulang definisi kuerinya dan menyimpan snapshot terbaru.',
                'REFRESH MATERIALIZED VIEW daily_sales; reruns its underlying query and stores the fresh snapshot.'
              ),
              t(
                'SQL tidak menggunakan UPDATE atau RELOAD untuk Materialized View; kata kunci standarnya adalah REFRESH.',
                'SQL uses REFRESH (never UPDATE or RELOAD) to rebuild a Materialized View.'
              )
            ),
            qType(
              'sql_u15_l1_q3',
              'sql',
              t(
                'Ketik perintah SQL untuk menyegarkan (refresh) Materialized View bernama sales_summary.',
                'Type the SQL statement to refresh the Materialized View named sales_summary.'
              ),
              ['REFRESH MATERIALIZED VIEW sales_summary;', 'REFRESH MATERIALIZED VIEW sales_summary'],
              t(
                'Gunakan pola REFRESH MATERIALIZED VIEW <nama_view>;.',
                'Follow the pattern REFRESH MATERIALIZED VIEW <view_name>;.'
              ),
              t(
                'REFRESH MATERIALIZED VIEW sales_summary; menyinkronkan cache laporan dengan data transaksi terbaru.',
                'REFRESH MATERIALIZED VIEW sales_summary; brings the cached summary up to date with latest rows.'
              ),
              t(
                'Periksa ejaan ketiga kata kunci REFRESH MATERIALIZED VIEW diikuti sales_summary.',
                'Check the spelling of all three keywords REFRESH MATERIALIZED VIEW followed by sales_summary.'
              ),
              { placeholder: 'REFRESH MATERIALIZED VIEW ...' }
            ),
            qPredict(
              'sql_u15_l1_q4',
              t(
                'Sebuah pesanan baru dimasukkan ke tabel orders. Apa perbedaan hasil saat membaca regular VIEW vs MATERIALIZED VIEW sebelum REFRESH dipanggil?',
                'A new row is inserted into orders. How do a regular VIEW and a MATERIALIZED VIEW differ before REFRESH runs?'
              ),
              '-- regular VIEW: v_orders\n-- materialized VIEW: mv_orders (belum di-refresh)\nINSERT INTO orders (id, total) VALUES (99, 500);',
              [
                'v_orders langsung menampilkan baris 99, sedangkan mv_orders belum menampilkannya sampai di-REFRESH',
                'mv_orders langsung menampilkan baris 99, sedangkan v_orders perlu REFRESH',
                'Keduanya otomatis menampilkan baris 99 tanpa perlu REFRESH',
                'Keduanya tidak menampilkan baris 99',
              ],
              'v_orders langsung menampilkan baris 99, sedangkan mv_orders belum menampilkannya sampai di-REFRESH',
              t(
                'Regular VIEW hanyalah kueri tersimpan yang dieksekusi ulang saat dibaca; Materialized View menyimpan snapshot di disk.',
                'A regular VIEW reruns its query on read; a Materialized View reads its stored disk snapshot.'
              ),
              t(
                'Regular VIEW selalu segar namun menghitung ulang tiap dibaca; Materialized View sangat cepat dibaca tetapi butuh REFRESH terjadwal.',
                'Regular Views stay fresh on every read; Materialized Views read fast from disk until refreshed.'
              ),
              t(
                'Ingat: Materialized View menyimpan data fisik sehingga tertinggal sampai REFRESH MATERIALIZED VIEW dijalankan.',
                'Remember: Materialized Views persist snapshots and remain stale until REFRESH MATERIALIZED VIEW runs.'
              )
            ),
            qBool(
              'sql_u15_l1_q5',
              t(
                'Evaluasi pernyataan mengenai pembuatan indeks pada Materialized View.',
                'Evaluate this statement about creating indexes on a Materialized View.'
              ),
              t(
                'Karena Materialized View menyimpan data fisik di disk, kita dapat membuat indeks langsung di atas kolom Materialized View untuk mempercepat kueri dashboard.',
                'Because a Materialized View stores physical rows on disk, you can create indexes directly on its columns to speed up dashboard queries.'
              ),
              true,
              t(
                'Materialized View berperilaku seperti tabel hasil baca yang tersimpan, termasuk mendukung CREATE INDEX.',
                'A Materialized View behaves like a persisted read table and supports CREATE INDEX.'
              ),
              t(
                'Benar! Menambahkan UNIQUE index pada Materialized View bahkan memungkinkan REFRESH MATERIALIZED VIEW CONCURRENTLY tanpa memblokir pembaca.',
                'True! Adding a UNIQUE index even enables REFRESH MATERIALIZED VIEW CONCURRENTLY without blocking readers.'
              ),
              t(
                'Pernyataan ini benar: Materialized View dapat diindeks persis seperti tabel biasa.',
                'This statement is true: Materialized Views can be indexed just like ordinary tables.'
              )
            ),
          ],
        },
        {
          id: 'sql_u15_l2',
          title: t('Automasi Tabel dengan CREATE TRIGGER', 'Table Automation with CREATE TRIGGER'),
          subtitle: t(
            'Pahami timing BEFORE/AFTER, cakupan FOR EACH ROW, serta risiko tersembunyi trigger.',
            'Understand BEFORE/AFTER timing, FOR EACH ROW granularity, and trigger best practices.'
          ),
          questions: [
            qBug(
              'sql_u15_l2_q1',
              t(
                'Ketuk baris yang keliru memakai kata kunci DURING padahal trigger hanya mendukung BEFORE, AFTER, atau INSTEAD OF.',
                'Tap the line wrongly using DURING instead of a valid trigger timing keyword.'
              ),
              [
                'CREATE TRIGGER trg_stamp',
                'DURING UPDATE ON profiles',
                'FOR EACH ROW',
                'EXECUTE FUNCTION touch_updated_at();',
              ],
              1,
              t(
                'Trigger SQL dieksekusi BEFORE (sebelum) atau AFTER (sesudah) peristiwa tulis, bukan DURING.',
                'SQL triggers fire BEFORE or AFTER a write event (or INSTEAD OF on views), never DURING.'
              ),
              t(
                'Baris 2 seharusnya BEFORE UPDATE ON profiles agar timestamp updated_at dimodifikasi sebelum baris disimpan.',
                'Line 2 should be BEFORE UPDATE ON profiles so updated_at is modified before the row is written.'
              ),
              t(
                'Gunakan BEFORE UPDATE untuk mengubah kolom NEW sebelum tersimpan, atau AFTER UPDATE untuk mencatat log audit.',
                'Use BEFORE UPDATE to modify NEW columns before persistence, or AFTER UPDATE for audit logs.'
              )
            ),
            qMatch(
              'sql_u15_l2_q2',
              t(
                'Cocokkan elemen CREATE TRIGGER dengan fungsinya.',
                'Match each CREATE TRIGGER clause with its role.'
              ),
              [
                ['BEFORE INSERT', 'Memvalidasi atau melengkapi nilai NEW sebelum disimpan', 'Validates or enriches NEW values before saving'],
                ['AFTER DELETE', 'Mencatat jejak audit setelah baris berhasil dihapus', 'Writes an audit entry after a row is deleted'],
                ['FOR EACH ROW', 'Menjalankan fungsi sekali untuk setiap baris terdampak', 'Fires the function once per affected row'],
                ['NEW / OLD', 'Referensi baris baru dan baris lama di dalam trigger', 'References new and previous row values inside a trigger'],
              ],
              t(
                'Bedakan waktu eksekusi (BEFORE/AFTER), granularitas (FOR EACH ROW), dan variabel baris (NEW/OLD).',
                'Distinguish trigger timing (BEFORE/AFTER), granularity (FOR EACH ROW), and row variables (NEW/OLD).'
              ),
              t(
                'Memahami keempat elemen ini memungkinkan penulisan audit log dan timestamp otomatis yang bersih di database.',
                'Mastering these four clauses lets you implement clean database audit logs and auto-timestamps.'
              ),
              t(
                'Ingat: pada INSERT hanya tersedia NEW, pada DELETE hanya OLD, dan pada UPDATE tersedia OLD serta NEW.',
                'Remember: INSERT exposes NEW, DELETE exposes OLD, and UPDATE exposes both OLD and NEW.'
              )
            ),
            qMulti(
              'sql_u15_l2_q3',
              t(
                'Pilih semua peristiwa DML tabel yang dapat memicu sebuah SQL Trigger.',
                'Select all table DML events that can fire a SQL Trigger.'
              ),
              [
                ['a', 'INSERT', 'INSERT'],
                ['b', 'UPDATE', 'UPDATE'],
                ['c', 'DELETE', 'DELETE'],
                ['d', 'SELECT', 'SELECT'],
              ],
              ['a', 'b', 'c'],
              t(
                'Trigger bereaksi terhadap perubahan data (mutasi), bukan terhadap kueri pembacaan SELECT biasa.',
                'Triggers respond to data mutations, not ordinary SELECT reads.'
              ),
              t(
                'INSERT, UPDATE, dan DELETE (serta TRUNCATE di PostgreSQL) dapat memicu trigger; SELECT tidak memicu trigger.',
                'INSERT, UPDATE, and DELETE (plus TRUNCATE in PostgreSQL) can fire triggers; SELECT cannot.'
              ),
              t(
                'SELECT bukan peristiwa pemicu trigger; pilih tiga operasi mutasi DML.',
                'SELECT never fires a table trigger; choose the three DML mutation events.'
              )
            ),
            qType(
              'sql_u15_l2_q4',
              'sql',
              t(
                'Ketik klausa granularitas trigger agar fungsi dipanggil satu kali untuk setiap baris yang berubah.',
                'Type the trigger granularity clause firing the function once per modified row.'
              ),
              ['FOR EACH ROW'],
              t(
                'Tiga kata SQL: FOR EACH diikuti kata ROW (lawan dari STATEMENT).',
                'Three SQL words: FOR EACH followed by ROW (as opposed to STATEMENT).'
              ),
              t(
                'FOR EACH ROW memberi akses ke objek baris NEW dan OLD pada setiap baris yang disisipkan atau diubah.',
                'FOR EACH ROW provides access to NEW and OLD row records for every inserted or updated row.'
              ),
              t(
                'Periksa ejaan ketiga kata FOR EACH ROW dengan benar.',
                'Check the exact spelling of FOR EACH ROW.'
              ),
              { placeholder: 'FOR EACH ...' }
            ),
            qFill(
              'sql_u15_l2_q5',
              t(
                'Pilih waktu trigger yang tepat bila fungsi ingin mengubah nilai NEW.updated_at sebelum baris ditulis ke disk.',
                'Choose the right trigger timing when modifying NEW.updated_at before the row is written.'
              ),
              'CREATE TRIGGER set_ts ',
              ' UPDATE ON notes FOR EACH ROW EXECUTE FUNCTION touch_ts();',
              ['BEFORE', 'AFTER', 'LATER', 'POST'],
              'BEFORE',
              t(
                'Jika trigger berjalan sesudah baris ditulis (AFTER), perubahan pada NEW tidak lagi disimpan.',
                'If the trigger fires AFTER the write, changes to NEW are no longer persisted.'
              ),
              t(
                'BEFORE UPDATE memungkinkan fungsi mengisi NEW.updated_at = NOW() tepat sebelum baris disimpan.',
                'BEFORE UPDATE lets the trigger function set NEW.updated_at = NOW() right before persistence.'
              ),
              t(
                'Untuk memodifikasi nilai kolom baris yang akan disimpan, selalu gunakan BEFORE, bukan AFTER.',
                'To mutate column values on the row being written, always use BEFORE rather than AFTER.'
              )
            ),
          ],
        },
        {
          id: 'sql_u15_l3',
          title: t('Pengaman NULL dengan COALESCE & NULLIF', 'NULL Guards with COALESCE & NULLIF'),
          subtitle: t(
            'Sediakan nilai cadangan bersih dengan COALESCE dan cegah division-by-zero lewat NULLIF.',
            'Provide clean fallback values with COALESCE and prevent division-by-zero via NULLIF.'
          ),
          questions: [
            qPredict(
              'sql_u15_l3_q1',
              t(
                'Apa hasil yang dikembalikan oleh ekspresi SQL dengan COALESCE dan NULLIF berikut?',
                'What value does this combined COALESCE and NULLIF SQL expression return?'
              ),
              'SELECT COALESCE(100 / NULLIF(0, 0), 0) AS rate;',
              ['0', 'Error division by zero', '100', 'NULL'],
              '0',
              t(
                'Evaluasi dari dalam ke luar: NULLIF(0, 0) -> NULL, lalu 100 / NULL -> NULL, lalu COALESCE(NULL, 0).',
                'Evaluate inside out: NULLIF(0, 0) -> NULL, then 100 / NULL -> NULL, then COALESCE(NULL, 0).'
              ),
              t(
                'NULLIF(0, 0) mengubah pembagi 0 menjadi NULL sehingga menghindari error, lalu COALESCE mengganti NULL menjadi 0.',
                'NULLIF(0, 0) turns a zero divisor into NULL to avoid crashing, and COALESCE turns NULL into 0.'
              ),
              t(
                'Pola COALESCE(a / NULLIF(b, 0), 0) adalah idiom paling aman di SQL untuk menghitung rasio.',
                'COALESCE(a / NULLIF(b, 0), 0) is the cleanest SQL idiom for safe division.'
              )
            ),
            qBug(
              'sql_u15_l3_q2',
              t(
                'Ketuk baris yang akan melempar error division by zero ketika kolom visits bernilai 0.',
                'Tap the line that throws a division-by-zero error whenever visits equals 0.'
              ),
              [
                'SELECT page_id,',
                '  COALESCE(title, \'Tanpa Judul\') AS label,',
                '  clicks / visits AS ctr',
                'FROM page_stats;',
              ],
              2,
              t(
                'Periksa operasi pembagian di baris 3; tidak ada perlindungan jika pembagi visits bernilai 0.',
                'Inspect the division on line 3; there is no guard when visits is 0.'
              ),
              t(
                'Baris 3 membagi langsung dengan visits; bungkus menjadi clicks / NULLIF(visits, 0) agar aman saat visits = 0.',
                'Line 3 divides directly by visits; wrap it as clicks / NULLIF(visits, 0) to prevent crashes.'
              ),
              t(
                'COALESCE tidak mencegah pembagian nol jika nilai visits adalah 0 (bukan NULL); gunakan NULLIF(visits, 0).',
                'COALESCE does not protect against 0 (which is non-NULL); wrap the denominator in NULLIF(visits, 0).'
              )
            ),
            qArrange(
              'sql_u15_l3_q3',
              t(
                'Susun ekspresi SELECT yang menampilkan nickname, atau full_name jika nickname NULL, atau \'Tamu\' jika keduanya NULL.',
                'Arrange a SELECT expression returning nickname, else full_name, else \'Tamu\'.'
              ),
              ['SELECT', 'COALESCE(', 'nickname,', 'full_name,', "'Tamu')", 'FROM users;'],
              t(
                'COALESCE mengevaluasi argumennya dari kiri ke kanan dan mengembalikan nilai non-NULL pertama.',
                'COALESCE evaluates arguments left to right and returns the first non-NULL value.'
              ),
              t(
                "COALESCE(nickname, full_name, 'Tamu') mendukung banyak kandidat fallback dalam satu panggilan standar SQL.",
                "COALESCE(nickname, full_name, 'Tamu') chains multiple fallback values cleanly in standard SQL."
              ),
              t(
                "Urutkan prioritas di dalam COALESCE: nickname dulu, lalu full_name, terakhir literal 'Tamu'.",
                "Order the priority inside COALESCE: nickname first, then full_name, and fallback 'Tamu' last."
              )
            ),
            qBool(
              'sql_u15_l3_q4',
              t(
                'Evaluasi pernyataan mengenai nilai kembalian fungsi NULLIF(a, b) di SQL.',
                'Evaluate this statement about what SQL NULLIF(a, b) returns.'
              ),
              t(
                'NULLIF(a, b) mengembalikan NULL jika a = b, dan mengembalikan nilai a jika keduanya berbeda.',
                'NULLIF(a, b) returns NULL when a = b, and returns a when the two values differ.'
              ),
              true,
              t(
                'Contoh: NULLIF(0, 0) menghasilkan NULL, sedangkan NULLIF(5, 0) menghasilkan 5.',
                'Example: NULLIF(0, 0) returns NULL, whereas NULLIF(5, 0) returns 5.'
              ),
              t(
                'Benar! NULLIF juga sangat berguna untuk menormalkan string kosong menjadi NULL lewat NULLIF(TRIM(bio), \'\').',
                'True! NULLIF is also handy for turning blank strings into NULL via NULLIF(TRIM(bio), \'\').'
              ),
              t(
                'Pernyataan ini benar: NULLIF mengembalikan NULL saat sama dan mempertahankan argumen pertama saat berbeda.',
                'This statement is true: NULLIF yields NULL on equality and keeps its first argument otherwise.'
              )
            ),
            qMulti(
              'sql_u15_l3_q5',
              t(
                'Pilih semua hasil yang benar dari pemanggilan fungsi COALESCE dan NULLIF berikut.',
                'Select all accurate results of these COALESCE and NULLIF calls.'
              ),
              [
                ['a', "COALESCE(NULL, 'ID', 'EN') menghasilkan 'ID'", "COALESCE(NULL, 'ID', 'EN') returns 'ID'"],
                ['b', 'NULLIF(10, 10) menghasilkan NULL', 'NULLIF(10, 10) returns NULL'],
                ['c', 'NULLIF(10, 0) menghasilkan 10', 'NULLIF(10, 0) returns 10'],
                ['d', "COALESCE('', 'fallback') menghasilkan 'fallback' di PostgreSQL", "COALESCE('', 'fallback') returns 'fallback' in PostgreSQL"],
              ],
              ['a', 'b', 'c'],
              t(
                "Di PostgreSQL dan SQL standar, string kosong '' BUKAN NULL, sehingga COALESCE('', 'fallback') tetap mengembalikan ''.",
                "In PostgreSQL and standard SQL, empty string '' is NOT NULL, so COALESCE('', 'fallback') returns ''."
              ),
              t(
                'COALESCE mencari nilai non-NULL pertama, sedangkan NULLIF mengubah kecocokan menjadi NULL.',
                'COALESCE picks the first non-NULL value, while NULLIF converts equal values to NULL.'
              ),
              t(
                "Untuk mengganti string kosong dengan fallback, gabungkan keduanya: COALESCE(NULLIF(val, ''), 'fallback').",
                "To treat empty strings as fallback, combine both: COALESCE(NULLIF(val, ''), 'fallback')."
              )
            ),
          ],
        },
        {
          id: 'sql_u15_l4',
          title: t('Ujian Unit 15: View, MatView & Trigger', 'Unit 15 Checkpoint: Views, MatViews & Triggers'),
          subtitle: t(
            'Uji penguasaan View, Materialized View, Trigger, serta COALESCE dan NULLIF.',
            'Verify your mastery of Views, Materialized Views, Triggers, COALESCE, and NULLIF.'
          ),
          questions: [
            qMatch(
              'sql_u15_l4_q1',
              t(
                'Cocokkan objek atau fungsi SQL dengan kegunaan utamanya.',
                'Match each SQL object or function with its primary purpose.'
              ),
              [
                ['CREATE VIEW', 'Kueri tersimpan yang selalu menampilkan data terbaru', 'Saved query always returning live data'],
                ['MATERIALIZED VIEW', 'Snapshot agregasi tersimpan di disk untuk baca cepat', 'Persisted aggregate snapshot for fast reads'],
                ['CREATE TRIGGER', 'Menjalankan fungsi otomatis pada INSERT/UPDATE/DELETE', 'Automatically fires logic on INSERT/UPDATE/DELETE'],
                ['NULLIF(x, 0)', 'Mengubah nilai 0 menjadi NULL agar pembagian aman', 'Turns 0 into NULL for safe division'],
              ],
              t(
                'Bedakan objek virtual (VIEW), cache fisik (MATERIALIZED VIEW), automasi tulis (TRIGGER), dan pengaman NULL.',
                'Separate virtual Views, cached Materialized Views, write Triggers, and NULL guards.'
              ),
              t(
                'Keempat fitur ini membantu kamu menyusun lapisan data yang rapi, cepat, dan tahan error.',
                'These four features let you craft clean, fast, and resilient database layers.'
              ),
              t(
                'Tinjau kembali perbedaan VIEW (selalu segar) dan MATERIALIZED VIEW (snapshot di disk butuh REFRESH).',
                'Review VIEW (always live) versus MATERIALIZED VIEW (disk snapshot requiring REFRESH).'
              )
            ),
            qType(
              'sql_u15_l4_q2',
              'sql',
              t(
                'Ketik ekspresi pembagian aman untuk membagi kolom revenue dengan kolom users memakai NULLIF.',
                'Type the safe division expression dividing revenue by users using NULLIF.'
              ),
              ['revenue / NULLIF(users, 0)'],
              t(
                'Bungkus penyebut users dengan NULLIF(users, 0).',
                'Wrap the denominator users inside NULLIF(users, 0).'
              ),
              t(
                'revenue / NULLIF(users, 0) mengembalikan NULL alih-alih melempar error ketika users bernilai 0.',
                'revenue / NULLIF(users, 0) returns NULL instead of crashing when users equals 0.'
              ),
              t(
                'Pastikan penulisan revenue / NULLIF(users, 0) lengkap dengan koma dan angka 0.',
                'Check the exact syntax revenue / NULLIF(users, 0) including the comma and 0.'
              ),
              { placeholder: 'revenue / NULLIF(...)' }
            ),
            qBug(
              'sql_u15_l4_q3',
              t(
                'Ketuk baris yang keliru memakai REFRESH VIEW pada regular View biasa (bukan Materialized View).',
                'Tap the line mistakenly calling REFRESH on an ordinary virtual View.'
              ),
              [
                'CREATE VIEW top_learners AS',
                '  SELECT name, xp FROM learners WHERE xp >= 500;',
                'REFRESH VIEW top_learners;',
              ],
              2,
              t(
                'Regular View tidak menyimpan snapshot sehingga tidak memiliki perintah REFRESH VIEW.',
                'An ordinary View stores no snapshot and has no REFRESH VIEW command.'
              ),
              t(
                'Baris 3 tidak valid; hanya MATERIALIZED VIEW yang memakai REFRESH MATERIALIZED VIEW.',
                'Line 3 is invalid; only a MATERIALIZED VIEW supports REFRESH MATERIALIZED VIEW.'
              ),
              t(
                'Regular View otomatis menampilkan data terkini setiap kali dibaca melalui SELECT.',
                'A regular View always queries fresh live rows automatically whenever you SELECT from it.'
              )
            ),
            qPredict(
              'sql_u15_l4_q4',
              t(
                'Jika kolom bio bernilai string kosong \'\', apa hasil dari ekspresi berikut di PostgreSQL?',
                'If column bio holds an empty string \'\', what does this expression return in PostgreSQL?'
              ),
              "SELECT COALESCE(NULLIF(bio, ''), 'Belum diisi') AS bio_text FROM profiles;",
              ['Belum diisi', "'' (string kosong)", 'NULL', 'Error sintaks'],
              'Belum diisi',
              t(
                "Evaluasi NULLIF('', '') terlebih dahulu, baru masukkan hasilnya ke COALESCE.",
                "Evaluate NULLIF('', '') first, then pass its result into COALESCE."
              ),
              t(
                "NULLIF('', '') mengembalikan NULL, sehingga COALESCE beralih ke nilai cadangan 'Belum diisi'.",
                "NULLIF('', '') yields NULL, causing COALESCE to return the fallback 'Belum diisi'."
              ),
              t(
                "Tanpa NULLIF, string kosong '' akan lolos dari COALESCE; kombinasi keduanya menangani NULL maupun string kosong.",
                "Without NULLIF, '' passes through COALESCE; combining both handles both NULL and empty strings."
              )
            ),
            qMulti(
              'sql_u15_l4_q5',
              t(
                'Pilih semua praktik bijak saat memakai View, Materialized View, dan Trigger di database produksi.',
                'Select all sound practices for Views, Materialized Views, and Triggers in production databases.'
              ),
              [
                ['a', 'Gunakan View untuk menyederhanakan JOIN kompleks dan membatasi kolom sensitif', 'Use Views to simplify complex JOINs and hide sensitive columns'],
                ['b', 'Jadwalkan REFRESH MATERIALIZED VIEW CONCURRENTLY pada laporan agregasi berat', 'Schedule REFRESH MATERIALIZED VIEW CONCURRENTLY for heavy reporting aggregates'],
                ['c', 'Jaga fungsi Trigger tetap ringkas dan cepat agar tidak memperlambat setiap INSERT/UPDATE', 'Keep Trigger functions small and fast so writes stay responsive'],
                ['d', 'Lakukan panggilan HTTP jaringan lambat di dalam Trigger setiap baris', 'Make slow network HTTP calls inside a per-row Trigger'],
              ],
              ['a', 'b', 'c'],
              t(
                'Memanggil HTTP di dalam Trigger menahan kunci transaksi database selama jaringan menunggu respons.',
                'Making HTTP calls inside a Trigger holds database locks open across slow network waits.'
              ),
              t(
                'View yang rapi, Materialized View terjadwal, dan Trigger ringan menjaga performa serta konsistensi database.',
                'Clean Views, scheduled Materialized Views, and lightweight Triggers keep databases fast and consistent.'
              ),
              t(
                'Jangan pernah taruh panggilan jaringan lambat di dalam Trigger; pilih tiga praktik database terbaik.',
                'Never put slow network calls inside a Trigger; pick the three sound database practices.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 16: Ujian Final SQL (Final Boss)
    // =========================================================================
    buildUnit({
      id: 'sql_u16',
      title: t('Ujian Final SQL', 'SQL Final Exam'),
      description: t(
        'Ujian puncak 16 unit: SELECT, JOIN, Window Functions, ACID, JSONB, Recursive CTE, EXPLAIN ANALYZE, Indeks, Materialized Views, dan Trigger.',
        'Capstone exam across 16 units: SELECT, JOIN, Window Functions, ACID, JSONB, Recursive CTEs, EXPLAIN ANALYZE, Indexes, Materialized Views, and Triggers.'
      ),
      cheatTitle: t(
        'Ringkasan Ujian Final SQL (Unit 1 hingga 16)',
        'SQL Final Exam Cheat Sheet (Units 1 to 16)'
      ),
      rules: [
        {
          title: t('Kueri Analitik: CTE, Window & Rekursif', 'Analytics: CTEs, Windows & Recursion'),
          description: t(
            'Gunakan WITH RECURSIVE untuk pohon dengan penjaga siklus serta Window Functions (OVER) tanpa menyusutkan baris.',
            'Use WITH RECURSIVE with cycle guards for trees and Window Functions (OVER) without collapsing rows.'
          ),
          syntax: 'WITH RECURSIVE org AS (SELECT 1 UNION ALL ...)\nSELECT ROW_NUMBER() OVER (ORDER BY xp DESC);',
        },
        {
          title: t('Tuning Kueri: EXPLAIN & Indeks Tepat', 'Query Tuning: EXPLAIN & Smart Indexes'),
          description: t(
            'Ukur rencana dengan EXPLAIN ANALYZE, taruh equality sebelum range pada composite index, dan pakai INCLUDE/WHERE.',
            'Measure plans via EXPLAIN ANALYZE, put equality before range in composite indexes, and use INCLUDE/WHERE.'
          ),
          syntax: 'EXPLAIN ANALYZE SELECT total FROM orders\nWHERE user_id = 5;',
        },
        {
          title: t('Lapisan Abstraksi: View, MatView & Trigger', 'Abstraction: Views, MatViews & Triggers'),
          description: t(
            'Pisahkan View segar dari Materialized View ber-cache, dan jaga Trigger tetap ringan serta deterministik.',
            'Separate live Views from cached Materialized Views, and keep Triggers fast and deterministic.'
          ),
          syntax: 'REFRESH MATERIALIZED VIEW daily_sales;\nSELECT COALESCE(val, 0);',
        },
        {
          title: t('Keamanan & Integritas Data', 'Security & Data Integrity'),
          description: t(
            'Selalu gunakan parameterized queries untuk cegah SQL injection, transaksi ACID, serta NULLIF/COALESCE.',
            'Always use parameterized queries against SQL injection, ACID transactions, and NULLIF/COALESCE.'
          ),
          syntax: 'SELECT total / NULLIF(qty, 0) FROM sales;',
        },
      ],
      exampleTitle: t('Pola Produksi SQL Lintas Unit', 'Cross-Unit Production SQL Pattern'),
      exampleCode:
        "CREATE INDEX idx_paid_cov\nON orders (user_id, created_at)\nINCLUDE (total) WHERE status = 'paid';\n\nSELECT user_id,\n  COALESCE(SUM(total), 0) AS spent,\n  RANK() OVER (ORDER BY SUM(total) DESC) AS rnk\nFROM orders WHERE status = 'paid'\nGROUP BY user_id;",
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'sql_u16_l1',
          title: t('Final Bagian 1: Relasi, Window & Recursive CTE', 'Final Part 1: JOINs, Windows & Recursive CTEs'),
          subtitle: t(
            'Selesaikan tantangan analitik melibatkan JOIN, agregasi, Window Functions, dan pohon rekursif.',
            'Solve analytical challenges spanning JOINs, aggregations, Window Functions, and recursive trees.'
          ),
          questions: [
            qArrange(
              'sql_u16_l1_q1',
              t(
                'Susun kueri untuk memberi peringkat pelajar berdasarkan xp tertinggi memakai fungsi window DENSE_RANK().',
                'Arrange a query ranking learners by highest xp using window function DENSE_RANK().'
              ),
              ['SELECT name,', 'DENSE_RANK() OVER', '(ORDER BY xp DESC)', 'AS rnk', 'FROM learners;'],
              t(
                'Fungsi window selalu memakai klausa OVER (ORDER BY ...) setelah nama fungsinya.',
                'Window functions always place OVER (ORDER BY ...) right after the function call.'
              ),
              t(
                'DENSE_RANK() OVER (ORDER BY xp DESC) memberi peringkat tanpa melompati angka saat ada skor seri.',
                'DENSE_RANK() OVER (ORDER BY xp DESC) assigns tie-friendly ranks without leaving gaps.'
              ),
              t(
                'Urutkan mulai dari SELECT name,, lalu DENSE_RANK() OVER, (ORDER BY xp DESC), AS rnk, dan FROM learners;.',
                'Order from SELECT name,, then DENSE_RANK() OVER, (ORDER BY xp DESC), AS rnk, and FROM learners;.'
              )
            ),
            qFill(
              'sql_u16_l1_q2',
              t(
                'Lengkapi klausa penggabungan agar semua siswa tetap tampil meskipun belum memiliki catatan di tabel attempts.',
                'Complete the join type so every student appears even with zero rows in attempts.'
              ),
              'SELECT s.name, COUNT(a.id) FROM students s ',
              ' JOIN attempts a ON a.student_id = s.id GROUP BY s.name;',
              ['LEFT', 'INNER', 'RIGHT', 'CROSS'],
              'LEFT',
              t(
                'Kita ingin mempertahankan seluruh baris dari tabel sebelah kiri (students).',
                'We need to preserve every row from the left-hand table (students).'
              ),
              t(
                'LEFT JOIN mempertahankan siswa tanpa percobaan dengan COUNT(a.id) bernilai 0.',
                'LEFT JOIN preserves students with no attempts so COUNT(a.id) evaluates cleanly to 0.'
              ),
              t(
                'INNER JOIN akan membuang siswa yang belum pernah mencoba; gunakan LEFT JOIN.',
                'INNER JOIN drops students without matching attempts; use LEFT JOIN.'
              )
            ),
            qType(
              'sql_u16_l1_q3',
              'sql',
              t(
                'Ketik klausa penyaring grup setelah GROUP BY untuk mengambil hanya kategori dengan COUNT(*) >= 5.',
                'Type the post-GROUP BY filter keeping only categories with COUNT(*) >= 5.'
              ),
              ['HAVING COUNT(*) >= 5', 'HAVING COUNT(*) >= 5;'],
              t(
                'Gunakan kata kunci HAVING diikuti COUNT(*) >= 5.',
                'Use the HAVING keyword followed by COUNT(*) >= 5.'
              ),
              t(
                'HAVING menyaring hasil fungsi agregat setelah baris dikelompokkan oleh GROUP BY.',
                'HAVING filters aggregated groups after GROUP BY computes each group metric.'
              ),
              t(
                'Ingat: WHERE tidak bisa memakai COUNT(*); wajib menggunakan HAVING.',
                'Remember: WHERE cannot evaluate COUNT(*); always use HAVING.'
              ),
              { placeholder: 'HAVING ...' }
            ),
            qPredict(
              'sql_u16_l1_q4',
              t(
                'Berapa baris yang dihasilkan oleh Recursive CTE deret pangkat dua berikut?',
                'How many rows are produced by this doubling Recursive CTE?'
              ),
              'WITH RECURSIVE pow2(v) AS (\n  SELECT 1\n  UNION ALL\n  SELECT v * 2 FROM pow2 WHERE v < 8\n)\nSELECT v FROM pow2;',
              ['4 baris (1, 2, 4, 8)', '3 baris (1, 2, 4)', '5 baris (1, 2, 4, 8, 16)', '8 baris'],
              '4 baris (1, 2, 4, 8)',
              t(
                'Lacak iterasi: 1 -> 2 -> 4 -> 8; saat v = 8, kondisi v < 8 salah dan rekursi berhenti.',
                'Trace the iterations: 1 -> 2 -> 4 -> 8; at v = 8, v < 8 is false so recursion stops.'
              ),
              t(
                'Nilai v = 4 masih memenuhi v < 8 sehingga memproduksi 8, total menjadi 4 baris (1, 2, 4, 8).',
                'v = 4 still passes v < 8 and emits 8, yielding 4 rows total (1, 2, 4, 8).'
              ),
              t(
                'Hitung tiap nilai yang dihasilkan sebelum v mencapai 8: 1, 2, 4, lalu 8 (4 baris).',
                'Count every emitted value until v reaches 8: 1, 2, 4, then 8 (4 rows).'
              )
            ),
            qBool(
              'sql_u16_l1_q5',
              t(
                'Evaluasi pernyataan tentang perbedaan GROUP BY dan Window Function (OVER) di SQL.',
                'Evaluate this statement contrasting GROUP BY and Window Functions (OVER) in SQL.'
              ),
              t(
                'Window Function dengan OVER (PARTITION BY ...) menghitung nilai agregat sambil tetap mempertahankan setiap baris detail asli.',
                'A Window Function with OVER (PARTITION BY ...) computes group metrics while keeping every individual detail row intact.'
              ),
              true,
              t(
                'GROUP BY meringkas banyak baris menjadi satu baris per grup, sedangkan Window Function menambahkan kolom hitungan ke tiap baris.',
                'GROUP BY collapses rows to one per group, while Window Functions attach calculated columns to each row.'
              ),
              t(
                'Benar! Inilah sebabnya Window Function sangat kuat untuk menghitung running total, persentase per kategori, dan ranking.',
                'True! That is why Window Functions shine for running totals, category shares, and rankings.'
              ),
              t(
                'Pernyataan ini benar: OVER() tidak menyusutkan jumlah baris hasil kueri.',
                'This statement is true: OVER() preserves the original row granularity.'
              )
            ),
          ],
        },
        {
          id: 'sql_u16_l2',
          title: t('Final Bagian 2: Indeks, EXPLAIN & Keamanan', 'Final Part 2: Indexes, EXPLAIN & Security'),
          subtitle: t(
            'Optimalkan rencana kueri dan lindungi database dari SQL Injection serta anomali transaksi.',
            'Optimize execution plans and defend databases against SQL Injection and transaction anomalies.'
          ),
          questions: [
            qBug(
              'sql_u16_l2_q1',
              t(
                'Ketuk baris yang rentan terhadap serangan SQL Injection karena menggabungkan input pengguna langsung ke string kueri.',
                'Tap the line vulnerable to SQL Injection by concatenating raw user input into SQL.'
              ),
              [
                '-- Pseudocode handler login backend:',
                'String sql = "SELECT id FROM users WHERE email = \'" + userInput + "\'";',
                '-- Gunakan PreparedStatement dengan parameter placeholder ($1 atau ?)',
              ],
              1,
              t(
                'Menggabungkan userInput langsung ke string SQL memungkinkan penyerang menyuntikkan klausa OR 1=1.',
                'Concatenating userInput directly into SQL allows attackers to inject arbitrary clauses like OR 1=1.'
              ),
              t(
                'Baris 2 sangat rentan SQL Injection; selalu gunakan parameterized query / PreparedStatement dengan placeholder ? atau $1.',
                'Line 2 is vulnerable to SQL Injection; always bind inputs via parameterized queries (? or $1).'
              ),
              t(
                'Parameterized query memisahkan struktur perintah SQL dari data input secara mutlak.',
                'Parameterized queries strictly separate SQL code structure from untrusted input data.'
              )
            ),
            qMatch(
              'sql_u16_l2_q2',
              t(
                'Cocokkan skenario optimasi & keamanan SQL dengan solusi standarnya.',
                'Match each SQL optimization or security scenario with its standard solution.'
              ),
              [
                ['Cegah SQL Injection di aplikasi', 'Parameterized query / PreparedStatement', 'Parameterized query / PreparedStatement'],
                ['Capai Index Only Scan tanpa heap read', 'Covering index dengan INCLUDE (...)', 'Covering index using INCLUDE (...)'],
                ['Hanya indeks baris pesanan aktif', 'Partial index dengan klausa WHERE', 'Partial index with a WHERE clause'],
                ['Upsert atomik saat konflik kunci unik', 'ON CONFLICT (...) DO UPDATE', 'ON CONFLICT (...) DO UPDATE'],
              ],
              t(
                'Hubungkan masing-masing tantangan produksi database dengan pola SQL modernnya.',
                'Connect each production database challenge with its modern SQL pattern.'
              ),
              t(
                'Keempat pola ini melindungi integritas, keamanan, dan kecepatan basis data di skala produksi.',
                'These four patterns protect database security, integrity, and speed at production scale.'
              ),
              t(
                'Tinjau kembali: PreparedStatement untuk keamanan, INCLUDE untuk covering, WHERE untuk partial, ON CONFLICT untuk upsert.',
                'Review: PreparedStatement for security, INCLUDE for covering, WHERE for partial, ON CONFLICT for upsert.'
              )
            ),
            qMulti(
              'sql_u16_l2_q3',
              t(
                'Pilih semua properti inti transaksi ACID pada basis data relasional.',
                'Select all core ACID transaction properties in relational databases.'
              ),
              [
                ['a', 'Atomicity (semua langkah berhasil bersama atau dibatalkan seluruhnya via ROLLBACK)', 'Atomicity (all steps succeed together or roll back completely)'],
                ['b', 'Consistency (transaksi menjaga semua constraint dan integritas skema tetap sah)', 'Consistency (transactions preserve all constraints and schema invariants)'],
                ['c', 'Isolation & Durability (transaksi konkuren tidak saling merusak dan hasil COMMIT bertahan)', 'Isolation & Durability (concurrent transactions stay isolated and committed writes persist)'],
                ['d', 'Auto-Indexing (database otomatis menebak semua partial index tanpa DDL)', 'Auto-Indexing (database guesses every partial index without DDL)'],
              ],
              ['a', 'b', 'c'],
              t(
                'ACID adalah singkatan dari Atomicity, Consistency, Isolation, dan Durability.',
                'ACID stands for Atomicity, Consistency, Isolation, and Durability.'
              ),
              t(
                'Jaminan ACID memastikan transfer saldo, pembaruan stok, dan mutasi multi-tabel tetap konsisten bahkan saat sistem mati mendadak.',
                'ACID guarantees keep balance transfers, inventory updates, and multi-table writes consistent even across crashes.'
              ),
              t(
                'Auto-Indexing bukan bagian dari ACID; pilih tiga opsi yang mendeskripsikan Atomicity, Consistency, Isolation, dan Durability.',
                'Auto-Indexing is not part of ACID; select the three options describing Atomicity, Consistency, Isolation, and Durability.'
              )
            ),
            qType(
              'sql_u16_l2_q4',
              'sql',
              t(
                'Ketik perintah SQL untuk membatalkan semua perubahan dalam transaksi aktif saat terjadi kegagalan.',
                'Type the SQL command that aborts and undoes all changes in the current transaction.'
              ),
              ['ROLLBACK;', 'ROLLBACK'],
              t(
                'Satu kata kunci transaksi SQL yang merupakan lawan dari COMMIT.',
                'The single SQL transaction keyword opposite to COMMIT.'
              ),
              t(
                'ROLLBACK; mengembalikan seluruh tabel ke keadaan bersih sebelum BEGIN transaksi dimulai.',
                'ROLLBACK; restores every touched table to its clean state before BEGIN started.'
              ),
              t(
                'Tulis ROLLBACK; (bukan UNDO atau REVERT).',
                'Write ROLLBACK; (never UNDO or REVERT).'
              ),
              { placeholder: 'ROLLBACK;' }
            ),
            qFill(
              'sql_u16_l2_q5',
              t(
                'Lengkapi operator JSONB PostgreSQL untuk mengekstrak field "tier" langsung sebagai teks (TEXT).',
                'Complete the PostgreSQL JSONB operator extracting the "tier" key directly as plain TEXT.'
              ),
              "SELECT payload ",
              " 'tier' FROM accounts;",
              ['->>', '->', '::', '=>'],
              '->>',
              t(
                'Operator -> mengembalikan JSONB (masih berkutip), sedangkan panah ganda mengembalikan teks murni.',
                'Single arrow -> returns JSONB, while the double-headed arrow returns plain TEXT.'
              ),
              t(
                "payload ->> 'tier' mengekstrak nilai string tanpa tanda kutip JSON agar siap dibandingkan di WHERE.",
                "payload ->> 'tier' extracts an unquoted TEXT value ready for standard WHERE comparisons."
              ),
              t(
                'Gunakan ->> untuk hasil TEXT dan -> ketika ingin tetap menelusuri objek JSONB bersarang.',
                'Use ->> for TEXT output and -> when continuing to traverse nested JSONB objects.'
              )
            ),
          ],
        },
        {
          id: 'sql_u16_l3',
          title: t('Final Bagian 3: View, Trigger & Ketangguhan Data', 'Final Part 3: Views, Triggers & Data Resilience'),
          subtitle: t(
            'Audit View, Materialized View, Trigger, serta logika NULL agar kueri bebas bug tersembunyi.',
            'Audit Views, Materialized Views, Triggers, and NULL logic to eliminate hidden bugs.'
          ),
          questions: [
            qPredict(
              'sql_u16_l3_q1',
              t(
                'Jika tabel scores memiliki 4 baris dengan nilai score: 80, 100, NULL, 60, berapakah hasil COUNT(*) dibanding COUNT(score)?',
                'If scores has 4 rows with score values 80, 100, NULL, 60, what do COUNT(*) and COUNT(score) return?'
              ),
              'SELECT COUNT(*) AS all_rows, COUNT(score) AS scored FROM scores;',
              ['all_rows = 4, scored = 3', 'all_rows = 4, scored = 4', 'all_rows = 3, scored = 3', 'all_rows = 3, scored = 4'],
              'all_rows = 4, scored = 3',
              t(
                'COUNT(*) menghitung seluruh baris termasuk NULL, sedangkan COUNT(kolom) hanya menghitung nilai non-NULL.',
                'COUNT(*) counts every row including NULLs, whereas COUNT(column) skips NULL values.'
              ),
              t(
                'Ada 4 baris total (COUNT(*) = 4) dan 3 baris yang memiliki nilai score bukan NULL (COUNT(score) = 3).',
                'There are 4 total rows (COUNT(*) = 4) and 3 rows with non-NULL score values (COUNT(score) = 3).'
              ),
              t(
                'Ingat perbedaan klasik SQL: COUNT(*) menghitung baris, COUNT(col) mengabaikan NULL.',
                'Remember the classic SQL distinction: COUNT(*) counts rows, COUNT(col) ignores NULLs.'
              )
            ),
            qBug(
              'sql_u16_l3_q2',
              t(
                'Ketuk baris yang lupa menyertakan klausa WHERE pada UPDATE sehingga berisiko menimpa seluruh tabel.',
                'Tap the line missing a WHERE clause on UPDATE, risking overwriting every row in the table.'
              ),
              [
                'BEGIN;',
                'UPDATE accounts',
                "SET status = 'suspended';",
                'COMMIT;',
              ],
              2,
              t(
                'Tanpa klausa WHERE pada perintah UPDATE, setiap akun di tabel accounts akan diubah statusnya.',
                'Without a WHERE clause on UPDATE, every single account in the table becomes suspended.'
              ),
              t(
                "Baris 3 mengakhiri UPDATE tanpa WHERE; tambahkan WHERE id = $1 sebelum titik koma agar hanya akun target yang berubah.",
                "Line 3 ends the UPDATE with no WHERE clause; add WHERE id = $1 before the semicolon."
              ),
              t(
                'Selalu uji syarat WHERE memakai SELECT terlebih dahulu sebelum menjalankan UPDATE atau DELETE di produksi.',
                'Always verify your WHERE predicate with a SELECT before running UPDATE or DELETE in production.'
              )
            ),
            qArrange(
              'sql_u16_l3_q3',
              t(
                'Susun perintah pembuatan Materialized View bernama monthly_rev yang menjumlahkan total per bulan.',
                'Arrange the statement creating Materialized View monthly_rev summing total per month.'
              ),
              ['CREATE MATERIALIZED VIEW monthly_rev AS', 'SELECT month, SUM(total) AS rev', 'FROM invoices', 'GROUP BY month;'],
              t(
                'Awali dengan CREATE MATERIALIZED VIEW <nama> AS lalu tulis kueri agregasi GROUP BY.',
                'Begin with CREATE MATERIALIZED VIEW <name> AS followed by the GROUP BY aggregate query.'
              ),
              t(
                'Materialized View menyimpan hasil agregasi bulanan secara fisik agar dashboard keuangan terbuka instan.',
                'The Materialized View persists monthly totals on disk so finance dashboards load instantaneously.'
              ),
              t(
                'Urutkan mulai dari CREATE MATERIALIZED VIEW monthly_rev AS, lalu SELECT ..., FROM invoices, dan GROUP BY month;.',
                'Order from CREATE MATERIALIZED VIEW monthly_rev AS, then SELECT ..., FROM invoices, and GROUP BY month;.'
              )
            ),
            qBool(
              'sql_u16_l3_q4',
              t(
                'Evaluasi pernyataan tentang urutan eksekusi logis klausa SQL pada sebuah kueri SELECT.',
                'Evaluate this statement about the logical execution order of clauses in a SQL SELECT query.'
              ),
              t(
                'Secara logis, SQL memproses FROM dan WHERE terlebih dahulu sebelum GROUP BY, HAVING, SELECT, ORDER BY, dan LIMIT.',
                'Logically, SQL evaluates FROM and WHERE before GROUP BY, HAVING, SELECT, ORDER BY, and LIMIT.'
              ),
              true,
              t(
                'Inilah sebabnya alias yang didefinisikan di SELECT tidak selalu dapat dipakai di dalam WHERE.',
                'This is why column aliases defined in SELECT cannot generally be referenced inside WHERE.'
              ),
              t(
                'Benar! Memahami urutan eksekusi FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT menjelaskan hampir seluruh aturan sintaks SQL.',
                'True! Knowing FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT explains nearly every SQL clause rule.'
              ),
              t(
                'Pernyataan ini benar: WHERE berjalan lebih awal daripada SELECT dan GROUP BY.',
                'This statement is true: WHERE executes earlier than SELECT and GROUP BY.'
              )
            ),
            qMulti(
              'sql_u16_l3_q5',
              t(
                'Pilih semua ekspresi SQL yang aman dari error maupun nilai tak terduga saat menghadapi NULL atau 0.',
                'Select all SQL expressions that safely handle NULL or zero values without crashing.'
              ),
              [
                ['a', 'WHERE deleted_at IS NULL', 'WHERE deleted_at IS NULL'],
                ['b', "COALESCE(phone, 'N/A')", "COALESCE(phone, 'N/A')"],
                ['c', 'COALESCE(revenue / NULLIF(orders, 0), 0)', 'COALESCE(revenue / NULLIF(orders, 0), 0)'],
                ['d', 'WHERE deleted_at = NULL', 'WHERE deleted_at = NULL'],
              ],
              ['a', 'b', 'c'],
              t(
                'Di logika tiga nilai SQL, perbandingan = NULL menghasilkan UNKNOWN dan tidak pernah mencocokkan baris NULL.',
                'In SQL three-valued logic, = NULL yields UNKNOWN and never matches NULL rows.'
              ),
              t(
                'IS NULL, COALESCE, dan pembagian dengan NULLIF menjaga kueri produksi bersih dan bebas crash.',
                'IS NULL, COALESCE, and NULLIF-guarded division keep production SQL resilient and crash-free.'
              ),
              t(
                'Ganti = NULL menjadi IS NULL; pilih tiga pola pengamanan NULL yang benar.',
                'Replace = NULL with IS NULL; choose the three proper NULL-safe patterns.'
              )
            ),
          ],
        },
        {
          id: 'sql_u16_l4',
          title: t('Ujian Final Boss: SQL', 'Final Boss Exam: SQL'),
          subtitle: t(
            'Taklukkan tantangan terakhir untuk menuntaskan seluruh 16 Unit jalur SQL.',
            'Conquer the final boss exam to complete all 16 units of the SQL track.'
          ),
          questions: [
            qMatch(
              'sql_u16_l4_q1',
              t(
                'Cocokkan teknik SQL lintas unit dengan sintaks utamanya.',
                'Match each cross-unit SQL technique with its signature syntax.'
              ),
              [
                ['Penelusuran hierarki pohon', 'WITH RECURSIVE ... UNION ALL', 'WITH RECURSIVE ... UNION ALL'],
                ['Audit performa kueri nyata', 'EXPLAIN ANALYZE SELECT ...', 'EXPLAIN ANALYZE SELECT ...'],
                ['Indeks tanpa heap lookup', 'CREATE INDEX ... INCLUDE (col)', 'CREATE INDEX ... INCLUDE (col)'],
                ['Pembagian aman dari nol', 'total / NULLIF(count, 0)', 'total / NULLIF(count, 0)'],
              ],
              t(
                'Tinjau sintaks inti dari Unit 13 hingga Unit 15 yang baru saja kamu kuasai.',
                'Review the signature syntax from Units 13 through 15 that you just mastered.'
              ),
              t(
                'Kamu berhasil menghubungkan rekursi, query plan, covering index, dan keamanan NULL dalam satu keutuhan SQL.',
                'You connected recursion, query plans, covering indexes, and NULL safety into cohesive SQL mastery.'
              ),
              t(
                'Periksa kata kunci pada tiap sintaks: WITH RECURSIVE, EXPLAIN ANALYZE, INCLUDE, dan NULLIF.',
                'Check the key tokens on each line: WITH RECURSIVE, EXPLAIN ANALYZE, INCLUDE, and NULLIF.'
              )
            ),
            qType(
              'sql_u16_l4_q2',
              'sql',
              t(
                'Ketik ekspresi SQL untuk mengganti nilai NULL pada kolom discount dengan angka 0 memakai COALESCE.',
                'Type the SQL expression replacing NULL in column discount with 0 using COALESCE.'
              ),
              ['COALESCE(discount, 0)'],
              t(
                'Panggil fungsi COALESCE dengan argumen discount dan 0.',
                'Call COALESCE with arguments discount and 0.'
              ),
              t(
                'COALESCE(discount, 0) memastikan perhitungan harga tidak berubah menjadi NULL saat diskon kosong.',
                'COALESCE(discount, 0) keeps price arithmetic from turning NULL when no discount is set.'
              ),
              t(
                'Periksa ejaan COALESCE(discount, 0) beserta tanda kurung dan komanya.',
                'Check the spelling of COALESCE(discount, 0) with parentheses and comma.'
              ),
              { placeholder: 'COALESCE(...)' }
            ),
            qBug(
              'sql_u16_l4_q3',
              t(
                'Ketuk baris yang melanggar aturan komposit/indeks karena membungkus kolom filter dalam fungsi dan memutus B-Tree scan.',
                'Tap the line breaking B-Tree index usage by wrapping the indexed date column in a function.'
              ),
              [
                'CREATE INDEX idx_inv_date ON invoices (issued_at);',
                'EXPLAIN ANALYZE',
                'SELECT id, total FROM invoices',
                "WHERE DATE_TRUNC('year', issued_at) = '2026-01-01';",
              ],
              3,
              t(
                'Perhatikan klausa WHERE di baris 4: kolom issued_at dibungkus oleh DATE_TRUNC.',
                'Inspect the WHERE clause on line 4: issued_at is wrapped inside DATE_TRUNC.'
              ),
              t(
                "Baris 4 memutus pemakaian idx_inv_date; tulis rentang sargable issued_at >= '2026-01-01' AND issued_at < '2027-01-01'.",
                "Line 4 defeats idx_inv_date; use a sargable range issued_at >= '2026-01-01' AND issued_at < '2027-01-01'."
              ),
              t(
                'Fungsi di atas kolom berindeks menghalangi B-Tree seek kecuali dibuatkan expression index khusus.',
                'Functions around indexed columns block B-Tree seeks unless a matching expression index exists.'
              )
            ),
            qPredict(
              'sql_u16_l4_q4',
              t(
                'Jika sebuah transaksi menjalankan INSERT lalu gagal di langkah kedua dan memanggil ROLLBACK, berapa baris baru yang tersimpan setelah ROLLBACK?',
                'If a transaction runs an INSERT, hits an error on step 2, and executes ROLLBACK, how many new rows remain?'
              ),
              'BEGIN;\nINSERT INTO ledger (id, amount) VALUES (1, 500);\n-- langkah 2 gagal\nROLLBACK;\nSELECT COUNT(*) FROM ledger WHERE id = 1;',
              ['0', '1', '2', 'NULL'],
              '0',
              t(
                'Prinsip Atomicity pada transaksi ACID membatalkan seluruh langkah dalam blok BEGIN ... ROLLBACK.',
                'Atomicity in ACID transactions reverts every write inside the BEGIN ... ROLLBACK block.'
              ),
              t(
                'ROLLBACK membatalkan INSERT baris id = 1 secara tuntas sehingga COUNT(*) mengembalikan 0.',
                'ROLLBACK cleanly undoes the INSERT of id = 1, so COUNT(*) returns 0.'
              ),
              t(
                'Perubahan di dalam transaksi baru permanen setelah COMMIT; ROLLBACK mengembalikannya ke 0 baris baru.',
                'Transactional writes only persist on COMMIT; ROLLBACK reverts the count back to 0.'
              )
            ),
            qMulti(
              'sql_u16_l4_q5',
              t(
                'Pilih semua kompetensi inti engineer SQL modern yang telah kamu tuntaskan hingga Unit 16.',
                'Select all core modern SQL engineering competencies mastered through Unit 16.'
              ),
              [
                ['a', 'Menulis kueri analitik presisi memakai JOIN, CTE, Recursive CTE, dan Window Functions', 'Writing precise analytics with JOINs, CTEs, Recursive CTEs, and Window Functions'],
                ['b', 'Mendiagnosis EXPLAIN ANALYZE dan merancang composite, covering, serta partial index', 'Reading EXPLAIN ANALYZE and designing composite, covering, and partial indexes'],
                ['c', 'Menjaga integritas dan performa lewat transaksi ACID, View, Materialized View, dan NULL guards', 'Ensuring integrity and speed via ACID transactions, Views, Materialized Views, and NULL guards'],
                ['d', 'Menyambungkan input mentah pengguna langsung ke string SQL tanpa parameterisasi', 'Concatenating raw user input directly into SQL strings without parameterization'],
              ],
              ['a', 'b', 'c'],
              t(
                'Menyambungkan input mentah ke string SQL membuka celah SQL Injection fatal.',
                'Concatenating raw user input into SQL strings opens critical SQL Injection vulnerabilities.'
              ),
              t(
                'Selamat! Kamu telah menuntaskan seluruh 16 Unit SQL dari dasar SELECT hingga optimasi dan arsitektur database produksi.',
                'Congratulations! You completed all 16 SQL units from SELECT basics to production query tuning and architecture.'
              ),
              t(
                'Selalu gunakan parameterized queries; pilih tiga kompetensi inti SQL produksi.',
                'Always use parameterized queries; select the three production SQL competencies.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

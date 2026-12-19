import { CourseMasteryPack } from './composeCourse';

export const sqlMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Optimasi Indeks, EXPLAIN & Tuning Query',
    en: 'Index Tuning, EXPLAIN & Query Optimization',
  },
  subtitle: {
    id: '12 Unit lengkap: dari SELECT & JOIN hingga CTE, transaksi ACID, window analytics, JSONB, partisi, keamanan SQL, dan Ujian Final.',
    en: '12 complete units: from SELECT & JOIN to CTEs, ACID transactions, window analytics, JSONB, partitioning, SQL security, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    sql_u1_l1: [
      {
        id: 'sql_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik query SQL untuk mengambil kolom name dari tabel users.',
          en: 'Type the SQL query selecting the name column from the users table.',
        },
        placeholder: 'SELECT name FROM users;',
        acceptedAnswers: ['SELECT name FROM users;', 'SELECT name FROM users'],
        caseInsensitive: true,
        helperChips: ['SELECT', 'name', 'FROM', 'users', ';'],
        conceptHint: {
          id: 'Pola dasar SQL adalah SELECT <kolom> FROM <tabel>;',
          en: 'The core SQL pattern is SELECT <column> FROM <table>;',
        },
        explanation: {
          id: 'SELECT name FROM users; mengambil hanya kolom name sehingga lebih hemat bandwidth dibanding SELECT *.',
          en: 'SELECT name FROM users; fetches only the needed column instead of scanning everything with SELECT *.',
        },
      },
      {
        id: 'sql_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Berapa baris yang dikembalikan jika tabel scores berisi nilai [40, 75, 90, 60]?',
          en: 'How many rows return if the scores table has values [40, 75, 90, 60]?',
        },
        codeSnippet: 'SELECT value FROM scores\nWHERE value >= 60;',
        options: ['3 baris (75, 90, 60)', '2 baris (75, 90)', '4 baris', '1 baris (90)'],
        correctAnswer: '3 baris (75, 90, 60)',
        conceptHint: {
          id: 'Operator >= bersifat inklusif sehingga nilai 60 ikut lolos saringan.',
          en: 'The >= operator is inclusive, so 60 passes the filter.',
        },
        explanation: {
          id: 'Nilai 60, 75, dan 90 semuanya memenuhi syarat >= 60, menghasilkan 3 baris.',
          en: 'Values 60, 75, and 90 all satisfy >= 60, returning 3 rows.',
        },
      },
    ],
    sql_u1_l2: [
      {
        id: 'sql_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Evaluasi pernyataan mengenai perbandingan nilai NULL di SQL.',
          en: 'Evaluate this statement about comparing NULL values in SQL.',
        },
        statement: {
          id: 'Untuk mencari baris yang kolomnya kosong, kita harus menulis WHERE bio IS NULL (bukan WHERE bio = NULL).',
          en: 'To find rows with missing values, write WHERE bio IS NULL (not WHERE bio = NULL).',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'Di SQL, hasil dari ekspresi apa pun yang dibandingkan dengan = NULL adalah UNKNOWN, bukan TRUE.',
          en: 'In SQL three-valued logic, = NULL evaluates to UNKNOWN rather than TRUE.',
        },
        explanation: {
          id: 'Benar! Selalu gunakan IS NULL atau IS NOT NULL saat memeriksa ketiadaan nilai di SQL.',
          en: 'True! Always use IS NULL or IS NOT NULL to check for missing values in SQL.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'sql_u11',
      title: {
        id: 'CTE Rekursif, JSONB & Upsert Modern',
        en: 'Recursive CTEs, JSONB & Modern Upserts',
      },
      description: {
        id: 'Telusuri data hierarki pohon dengan WITH RECURSIVE, kueri data semi-terstruktur JSON, dan tangani konflik insert dengan UPSERT.',
        en: 'Traverse hierarchical trees with WITH RECURSIVE, query JSON data, and handle conflicts cleanly with UPSERT.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 11: Rekursif & Upsert',
          en: 'SQL Unit 11 Cheat Sheet: Recursive CTEs & Upserts',
        },
        rules: [
          {
            title: { id: 'CTE Rekursif (WITH RECURSIVE)', en: 'Recursive CTE (WITH RECURSIVE)' },
            description: {
              id: 'Gabungkan query jangkar (anchor) dengan bagian rekursif via UNION ALL untuk data pohon atau urutan.',
              en: 'Combine an anchor query and recursive step with UNION ALL for trees or series.',
            },
            syntax: 'WITH RECURSIVE seq(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM seq WHERE n < 5\n)\nSELECT * FROM seq;',
          },
          {
            title: { id: 'UPSERT (ON CONFLICT DO UPDATE)', en: 'UPSERT (ON CONFLICT DO UPDATE)' },
            description: {
              id: 'Sisipkan baris baru atau perbarui nilai secara atomik jika kunci unik sudah ada.',
              en: 'Insert a new row or update atomically if a unique key already exists.',
            },
            syntax: 'INSERT INTO progress(user_id, xp) VALUES (1, 50)\nON CONFLICT (user_id) DO UPDATE SET xp = EXCLUDED.xp;',
          },
          {
            title: { id: 'Fungsi Agregasi Kondisional', en: 'Conditional Aggregation' },
            description: {
              id: 'Hitung beberapa metrik sekaligus dalam satu scan tabel memakai SUM(CASE WHEN ...).',
              en: 'Compute multiple filtered metrics in a single table scan using SUM(CASE WHEN ...).',
            },
            syntax: 'SELECT COUNT(*) AS total,\n  SUM(CASE WHEN passed THEN 1 ELSE 0 END) AS ok\nFROM attempts;',
          },
        ],
        exampleTitle: { id: 'Upsert Skor Harian Atomik', en: 'Atomic Daily Score Upsert' },
        exampleCode:
          'INSERT INTO daily_xp (user_id, day, xp)\nVALUES (42, CURRENT_DATE, 25)\nON CONFLICT (user_id, day)\nDO UPDATE SET xp = daily_xp.xp + EXCLUDED.xp;',
      },
      lessons: [
        {
          id: 'sql_u11_l1',
          title: { id: 'WITH RECURSIVE & Data Hierarki', en: 'WITH RECURSIVE & Hierarchies' },
          subtitle: {
            id: 'Menelusuri struktur kategori bersarang, komentar berbalas, dan deret angka di SQL.',
            en: 'Traverse nested categories, threaded comments, and number series in SQL.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'sql_u11_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci agar CTE dapat merujuk dirinya sendiri untuk menelusuri pohon kategori.',
                en: 'Fill in the keyword allowing a CTE to reference itself for tree traversal.',
              },
              codeBefore: 'WITH ',
              codeAfter: ' tree AS (\n  SELECT id, parent_id FROM nodes WHERE parent_id IS NULL\n  UNION ALL\n  SELECT n.id, n.parent_id FROM nodes n JOIN tree t ON n.parent_id = t.id\n)\nSELECT * FROM tree;',
              options: ['RECURSIVE', 'LOOP', 'REPEAT', 'HIERARCHY'],
              correctAnswer: 'RECURSIVE',
              conceptHint: {
                id: 'Standar SQL menggunakan frasa WITH RECURSIVE.',
                en: 'Standard SQL introduces self-referencing CTEs with WITH RECURSIVE.',
              },
              explanation: {
                id: 'WITH RECURSIVE menjalankan anchor member lebih dulu lalu mengulang recursive member sampai tidak ada baris baru.',
                en: 'WITH RECURSIVE runs the anchor query first and iterates the recursive member until no new rows appear.',
              },
            },
            {
              id: 'sql_u11_l1_q2',
              type: 'predict_output',
              prompt: {
                id: 'Angka apa saja yang dihasilkan oleh CTE rekursif berikut?',
                en: 'Which numbers does this recursive CTE produce?',
              },
              codeSnippet: 'WITH RECURSIVE nums(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM nums WHERE n < 4\n)\nSELECT n FROM nums;',
              options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3', '1, 2, 3, 4, 5'],
              correctAnswer: '1, 2, 3, 4',
              conceptHint: {
                id: 'Ketika n = 3, syarat n < 4 masih benar sehingga menghasilkan 3 + 1 = 4, lalu berhenti.',
                en: 'When n = 3, n < 4 holds and produces 4; when n = 4, recursion stops.',
              },
              explanation: {
                id: 'Anchor memberi 1, lalu langkah rekursif menghasilkan 2, 3, dan 4 sebelum WHERE n < 4 menghentikannya.',
                en: 'The anchor seeds 1, and recursive steps emit 2, 3, and 4 before WHERE n < 4 halts.',
              },
            },
            {
              id: 'sql_u11_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai kondisi berhenti pada CTE rekursif.',
                en: 'Evaluate this statement about termination conditions in recursive CTEs.',
              },
              statement: {
                id: 'Tanpa kondisi berhenti (WHERE atau kedalaman maksimum), CTE rekursif pada data ber-siklus dapat berjalan tanpa henti.',
                en: 'Without a termination predicate (WHERE or max depth), a recursive CTE on cyclic data can loop indefinitely.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Selalu sertakan batas depth (misal depth < 20) pada data graf/hierarki dunia nyata.',
                en: 'Always guard real-world hierarchies with a depth bound such as depth < 20.',
              },
              explanation: {
                id: 'Benar! Menyertakan kolom depth dan batas WHERE mencegah infinite recursion pada data rusak.',
                en: 'True! Tracking a depth column with a WHERE limit prevents runaway recursion on cyclic data.',
              },
            },
            {
              id: 'sql_u11_l1_q4',
              type: 'type_code',
              prompt: {
                id: 'Ketik operator gabungan yang biasa dipakai di CTE rekursif tanpa biaya deduplikasi tambahan.',
                en: 'Type the set operator typically used in recursive CTEs without extra deduplication cost.',
              },
              placeholder: 'UNION ALL',
              acceptedAnswers: ['UNION ALL'],
              caseInsensitive: true,
              helperChips: ['UNION', 'ALL', 'INTERSECT'],
              conceptHint: {
                id: 'Tambahkan kata ALL setelah UNION agar baris langsung digabung tanpa sort/hash deduplikasi.',
                en: 'Add ALL after UNION to append rows directly without deduplication.',
              },
              explanation: {
                id: 'UNION ALL lebih cepat daripada UNION karena tidak memeriksa duplikat pada setiap iterasi.',
                en: 'UNION ALL avoids duplicate-removal sorting overhead on every recursive iteration.',
              },
            },
            {
              id: 'sql_u11_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan komponen CTE rekursif dengan perannya.',
                en: 'Match each recursive CTE component to its role.',
              },
              pairs: [
                { id: 'p1', left: 'Anchor Member', right: { id: 'Query awal penghasil baris akar (root)', en: 'Initial query producing root rows' } },
                { id: 'p2', left: 'Recursive Member', right: { id: 'Query yang me-JOIN hasil CTE sebelumnya', en: 'Query joining against prior CTE rows' } },
                { id: 'p3', left: 'UNION ALL', right: { id: 'Menggabungkan anchor dengan hasil iterasi', en: 'Combines anchor rows with iterative rows' } },
                { id: 'p4', left: 'WHERE depth < 10', right: { id: 'Batas pengaman anti infinite loop', en: 'Safety guard against infinite recursion' } },
              ],
              conceptHint: {
                id: 'Anchor dijalankan tepat satu kali, lalu recursive member diulang hingga kosong.',
                en: 'The anchor runs once, then the recursive member repeats until it returns zero rows.',
              },
              explanation: {
                id: 'Memahami empat bagian ini memudahkan penulisan query hierarki yang cepat dan aman.',
                en: 'Understanding these four parts makes hierarchical SQL queries clean and safe.',
              },
            },
          ],
        },
        {
          id: 'sql_u11_l2',
          title: { id: 'UPSERT & Agregasi Kondisional', en: 'UPSERT & Conditional Aggregation' },
          subtitle: {
            id: 'Menghindari race condition insert-or-update dan membuat laporan pivot satu scan.',
            en: 'Avoid insert-or-update race conditions and build single-scan pivot reports.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'sql_u11_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun klausa UPSERT untuk mengabaikan baris jika kolom email sudah ada.',
                en: 'Arrange the UPSERT clause to skip insertion when email already exists.',
              },
              blocks: ['DO NOTHING;', 'ON CONFLICT', '(email)'],
              correctOrder: ['ON CONFLICT', '(email)', 'DO NOTHING;'],
              conceptHint: {
                id: 'Tulis ON CONFLICT diikuti kolom kunci unik, lalu aksinya DO NOTHING.',
                en: 'Follow ON CONFLICT with the unique target column and DO NOTHING.',
              },
              explanation: {
                id: 'ON CONFLICT (email) DO NOTHING membuat insert bersifat idempoten tanpa melempar error duplikat.',
                en: 'ON CONFLICT (email) DO NOTHING makes inserts idempotent without throwing duplicate errors.',
              },
            },
            {
              id: 'sql_u11_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nama tabel virtual yang menampung nilai baru yang ditolak konflik saat UPSERT.',
                en: 'Fill in the virtual table name holding the proposed incoming row values during UPSERT.',
              },
              codeBefore: 'ON CONFLICT (user_id)\nDO UPDATE SET xp = ',
              codeAfter: '.xp;',
              options: ['EXCLUDED', 'NEW', 'INCOMING', 'UPDATED'],
              correctAnswer: 'EXCLUDED',
              conceptHint: {
                id: 'Di PostgreSQL dan SQLite, baris baru yang bentrok dirujuk lewat nama EXCLUDED.',
                en: 'In PostgreSQL and SQLite, the proposed row is referenced via EXCLUDED.',
              },
              explanation: {
                id: 'EXCLUDED.xp merujuk ke nilai xp yang hendak dimasukkan oleh pernyataan INSERT tersebut.',
                en: 'EXCLUDED.xp references the xp value proposed by the INSERT statement.',
              },
            },
            {
              id: 'sql_u11_l2_q3',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil dari fungsi COALESCE(nickname, full_name, "Anonim") bila nickname = NULL dan full_name = "Raka"?',
                en: 'What does COALESCE(nickname, full_name, "Anonim") return when nickname is NULL and full_name is "Raka"?',
              },
              codeSnippet: 'SELECT COALESCE(NULL, \'Raka\', \'Anonim\');',
              options: ['Raka', 'NULL', 'Anonim', 'Error'],
              correctAnswer: 'Raka',
              conceptHint: {
                id: 'COALESCE mengembalikan argumen pertama yang bernilai tidak NULL.',
                en: 'COALESCE returns the very first non-NULL argument in the list.',
              },
              explanation: {
                id: 'Karena argumen pertama NULL dan argumen kedua "Raka" tidak NULL, COALESCE langsung mengembalikan "Raka".',
                en: 'Skipping NULL, COALESCE immediately returns the first non-NULL value: "Raka".',
              },
            },
            {
              id: 'sql_u11_l2_q4',
              type: 'type_code',
              prompt: {
                id: 'Ketik fungsi SQL standar untuk mengembalikan 0 apabila kolom bonus bernilai NULL.',
                en: 'Type the standard SQL expression returning 0 when column bonus is NULL.',
              },
              codePrefix: 'SELECT ',
              codeSuffix: ' FROM players;',
              placeholder: 'COALESCE(bonus, 0)',
              acceptedAnswers: ['COALESCE(bonus, 0)'],
              caseInsensitive: true,
              helperChips: ['COALESCE', '(', 'bonus', ',', '0', ')'],
              conceptHint: {
                id: 'Gunakan fungsi COALESCE(kolom, fallback).',
                en: 'Use standard COALESCE(column, fallback).',
              },
              explanation: {
                id: 'COALESCE(bonus, 0) bersifat portabel di PostgreSQL, MySQL, SQLite, dan SQL Server.',
                en: 'COALESCE(bonus, 0) works portably across PostgreSQL, MySQL, SQLite, and SQL Server.',
              },
            },
            {
              id: 'sql_u11_l2_q5',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai keunggulan UPSERT atomik dibanding SELECT lalu INSERT di kode aplikasi.',
                en: 'Evaluate this statement comparing atomic UPSERT to separate SELECT-then-INSERT app logic.',
              },
              statement: {
                id: 'UPSERT atomik di database mencegah race condition saat dua request bersamaan mencoba membuat kunci unik yang sama.',
                en: 'Atomic database UPSERT prevents race conditions when two concurrent requests try to insert the same unique key.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Antara SELECT dan INSERT terpisah, request lain bisa menyela dan memicu unique constraint violation.',
                en: 'Between a separate SELECT and INSERT, another request can slip in and trigger a unique violation.',
              },
              explanation: {
                id: 'Benar! Menyerahkan resolusi konflik ke satu perintah SQL atomik jauh lebih cepat dan aman.',
                en: 'True! Letting the database resolve conflicts in one atomic command is faster and race-free.',
              },
            },
          ],
        },
        {
          id: 'sql_u11_l3',
          title: { id: 'Data JSON & Window Running Totals', en: 'JSON Data & Running Totals' },
          subtitle: {
            id: 'Menghitung akumulasi berjalan dengan OVER (ORDER BY) dan membaca properti JSON di SQL.',
            en: 'Compute running totals via OVER (ORDER BY) and query JSON fields inside SQL.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'sql_u11_l3_q1',
              type: 'predict_output',
              prompt: {
                id: 'Berapa nilai running_xp pada baris ke-3 jika xp harian berturut-turut adalah 10, 20, 30?',
                en: 'What is running_xp on row 3 if daily xp values are 10, 20, and 30?',
              },
              codeSnippet: 'SELECT day,\n  SUM(xp) OVER (ORDER BY day) AS running_xp\nFROM daily_log;',
              options: ['60', '30', '20', '10'],
              correctAnswer: '60',
              conceptHint: {
                id: 'SUM() OVER (ORDER BY day) menjumlahkan secara kumulatif dari baris pertama hingga baris saat ini.',
                en: 'SUM() OVER (ORDER BY day) accumulates a cumulative sum from row 1 through the current row.',
              },
              explanation: {
                id: 'Baris 1: 10, baris 2: 30, baris 3: 10 + 20 + 30 = 60.',
                en: 'Row 1: 10, row 2: 30, row 3: 10 + 20 + 30 = 60.',
              },
            },
            {
              id: 'sql_u11_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi window untuk mengambil nilai skor hari sebelumnya dalam satu baris laporan.',
                en: 'Fill in the window function that reads the previous row value without a self-join.',
              },
              codeBefore: 'SELECT day, xp, ',
              codeAfter: '(xp) OVER (ORDER BY day) AS prev_xp FROM logs;',
              options: ['LAG', 'LEAD', 'PREV', 'PRIOR'],
              correctAnswer: 'LAG',
              conceptHint: {
                id: 'LAG melihat ke belakang (baris sebelumnya), sedangkan LEAD melihat ke depan.',
                en: 'LAG looks backward to prior rows, while LEAD looks forward.',
              },
              explanation: {
                id: 'LAG(xp) OVER (ORDER BY day) mengambil nilai baris sebelumnya untuk menghitung selisih pertumbuhan.',
                en: 'LAG(xp) OVER (ORDER BY day) fetches the previous row value for period-over-period diffs.',
              },
            },
            {
              id: 'sql_u11_l3_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik klausa window untuk memisahkan peringkat berdasarkan kolom league dan mengurutkan xp tertinggi dulu.',
                en: 'Type the OVER clause partitioning by league and ordering by xp descending.',
              },
              codePrefix: 'RANK() ',
              placeholder: 'OVER (PARTITION BY league ORDER BY xp DESC)',
              acceptedAnswers: ['OVER (PARTITION BY league ORDER BY xp DESC)'],
              caseInsensitive: true,
              helperChips: ['OVER', '(', 'PARTITION BY', 'league', 'ORDER BY', 'xp', 'DESC', ')'],
              conceptHint: {
                id: 'Tulis PARTITION BY league sebelum ORDER BY xp DESC di dalam OVER (...).',
                en: 'Put PARTITION BY league before ORDER BY xp DESC inside OVER (...).',
              },
              explanation: {
                id: 'PARTITION BY league mereset peringkat menjadi 1 untuk setiap liga secara terpisah.',
                en: 'PARTITION BY league restarts rankings at 1 independently for each league.',
              },
            },
            {
              id: 'sql_u11_l3_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai penyimpanan JSONB di database relasional modern.',
                en: 'Evaluate this statement about JSONB storage in modern relational databases.',
              },
              statement: {
                id: 'JSONB menyimpan data JSON dalam format biner terurai yang mendukung indeks GIN agar pencarian key/value tetap cepat.',
                en: 'JSONB stores parsed binary JSON that supports GIN indexes for fast key/value lookups.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Berbeda dengan teks JSON polos, JSONB tidak perlu diparsing ulang setiap kali dibaca.',
                en: 'Unlike plain text JSON, JSONB avoids reparsing on every query and supports indexing.',
              },
              explanation: {
                id: 'Benar! JSONB ideal untuk metadata dinamis, sedangkan kolom inti tetap sebaiknya ternormalisasi.',
                en: 'True! JSONB fits flexible metadata nicely while core relational columns remain normalized.',
              },
            },
            {
              id: 'sql_u11_l3_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA fungsi window SQL yang sah.',
                en: 'Select ALL valid SQL window functions.',
              },
              options: [
                { id: 'a', label: { id: 'ROW_NUMBER()', en: 'ROW_NUMBER()' } },
                { id: 'b', label: { id: 'DENSE_RANK()', en: 'DENSE_RANK()' } },
                { id: 'c', label: { id: 'LAG() dan LEAD()', en: 'LAG() and LEAD()' } },
                { id: 'd', label: { id: 'GROUP_SPLIT()', en: 'GROUP_SPLIT()' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'GROUP_SPLIT bukan fungsi standar window SQL.',
                en: 'GROUP_SPLIT is not a standard SQL window function.',
              },
              explanation: {
                id: 'ROW_NUMBER, DENSE_RANK, LAG, dan LEAD adalah perangkat inti analitik SQL modern.',
                en: 'ROW_NUMBER, DENSE_RANK, LAG, and LEAD are core tools of modern SQL analytics.',
              },
            },
          ],
        },
        {
          id: 'sql_u11_l4',
          title: { id: 'Ujian Unit 11: Analitik & Rekursi SQL', en: 'Unit 11 Checkpoint: Analytics & Recursion' },
          subtitle: {
            id: 'Selesaikan checkpoint CTE rekursif, UPSERT, dan window analytics untuk membuka Unit 12.',
            en: 'Pass the recursive CTE, UPSERT, and window analytics checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa perbedaan peringkat antara RANK() dan DENSE_RANK() saat dua pemain seri di posisi 1 (skor 100, 100, 80)?',
                en: 'What rank does the third player (scores 100, 100, 80) get under DENSE_RANK()?',
              },
              codeSnippet: 'SELECT name, DENSE_RANK() OVER (ORDER BY xp DESC) AS r\nFROM leaderboard;',
              options: ['2 (tidak melompati angka)', '3 (melompati angka 2)', '1', '0'],
              correctAnswer: '2 (tidak melompati angka)',
              conceptHint: {
                id: 'RANK() menghasilkan 1, 1, 3 sedangkan DENSE_RANK() menghasilkan 1, 1, 2.',
                en: 'RANK() gives 1, 1, 3 whereas DENSE_RANK() gives 1, 1, 2.',
              },
              explanation: {
                id: 'DENSE_RANK() menjaga urutan peringkat tetap rapat tanpa jeda angka setelah skor seri.',
                en: 'DENSE_RANK() assigns consecutive ranks with no gaps after ties.',
              },
            },
            {
              id: 'sql_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik fungsi window untuk melihat nilai kolom xp pada baris berikutnya.',
                en: 'Type the window function call reading column xp from the next row.',
              },
              codePrefix: 'SELECT ',
              codeSuffix: ' OVER (ORDER BY day) FROM logs;',
              placeholder: 'LEAD(xp)',
              acceptedAnswers: ['LEAD(xp)'],
              caseInsensitive: true,
              helperChips: ['LEAD', '(', 'xp', ')', 'LAG'],
              conceptHint: {
                id: 'Lawan dari LAG(xp) yang melihat ke depan adalah LEAD(xp).',
                en: 'The forward-looking counterpart to LAG(xp) is LEAD(xp).',
              },
              explanation: {
                id: 'LEAD(xp) membaca baris sesudahnya di dalam jendela terurut.',
                en: 'LEAD(xp) peeks at the next row in the ordered window partition.',
              },
            },
            {
              id: 'sql_u11_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru karena memakai fungsi window langsung di dalam klausa WHERE.',
                en: 'Tap the line that illegally uses a window function directly inside a WHERE clause.',
              },
              codeLines: [
                'SELECT name, xp',
                'FROM users',
                'WHERE ROW_NUMBER() OVER (ORDER BY xp DESC) <= 3;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'WHERE dieksekusi sebelum window function dihitung; bungkus query dengan CTE terlebih dahulu.',
                en: 'WHERE executes before window functions are evaluated; wrap the query in a CTE first.',
              },
              explanation: {
                id: 'Baris 3 tidak valid di SQL standar. Hitung ROW_NUMBER() di dalam CTE lalu saring di query luar.',
                en: 'Line 3 is invalid in standard SQL. Compute ROW_NUMBER() inside a CTE and filter in the outer query.',
              },
            },
            {
              id: 'sql_u11_l4_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai fungsi window dibanding GROUP BY.',
                en: 'Evaluate this statement comparing window functions with GROUP BY.',
              },
              statement: {
                id: 'Fungsi window mempertahankan jumlah baris asli tabel, sedangkan GROUP BY menggabungkan baris menjadi satu baris per grup.',
                en: 'Window functions preserve every original row, whereas GROUP BY collapses rows into one per group.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Inilah sebabnya window function memungkinkan kita melihat detail tiap pemain beserta rata-rata liganya sekaligus.',
                en: 'That is why window functions let you show each player alongside their league average.',
              },
              explanation: {
                id: 'Benar! Window function menambahkan kolom analitik tanpa menghilangkan granularitas baris.',
                en: 'True! Window functions append analytic metrics while keeping individual row detail intact.',
              },
            },
            {
              id: 'sql_u11_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk mengubah string kosong "" menjadi NULL agar aman dari pembagian nol atau tampilan rapi.',
                en: 'Fill in the standard SQL function returning NULL when two expressions are equal.',
              },
              codeBefore: 'SELECT total / ',
              codeAfter: '(count, 0) FROM stats;',
              options: ['NULLIF', 'COALESCE', 'ISNULL', 'IFZERO'],
              correctAnswer: 'NULLIF',
              conceptHint: {
                id: 'NULLIF(count, 0) mengembalikan NULL jika count = 0 sehingga mencegah error division-by-zero.',
                en: 'NULLIF(count, 0) returns NULL when count equals 0, preventing division-by-zero errors.',
              },
              explanation: {
                id: 'NULLIF(a, b) mengembalikan NULL jika a = b, trik klasik SQL untuk mencegah pembagian oleh nol.',
                en: 'NULLIF(a, b) returns NULL when a = b, a classic SQL guard against division by zero.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u12',
      title: {
        id: 'Keamanan SQL, Partisi & Ujian Final SQL',
        en: 'SQL Security, Partitioning & SQL Final Boss',
      },
      description: {
        id: 'Kuasai pertahanan SQL Injection, desain indeks komposit, partisi tabel skala besar, dan taklukkan Ujian Final SQL.',
        en: 'Master SQL Injection defense, composite index design, table partitioning, and conquer the SQL Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 12: Keamanan & Skala Produksi',
          en: 'SQL Unit 12 Cheat Sheet: Security & Production Scale',
        },
        rules: [
          {
            title: { id: 'Query Berparameter (Anti SQL Injection)', en: 'Parameterized Queries (Anti SQL Injection)' },
            description: {
              id: 'Jangan pernah menggabungkan input pengguna ke string SQL; kirim lewat placeholder ($1 / ?).',
              en: 'Never concatenate user input into SQL strings; always bind values through placeholders ($1 / ?).',
            },
            syntax: 'SELECT id, name FROM users WHERE email = $1;',
          },
          {
            title: { id: 'Urutan Kolom Indeks Komposit', en: 'Composite Index Column Order' },
            description: {
              id: 'Taruh kolom filter kesamaan (=) lebih dulu sebelum kolom rentang (> / BETWEEN) atau ORDER BY.',
              en: 'Place equality (=) filter columns first, ahead of range (> / BETWEEN) or ORDER BY columns.',
            },
            syntax: 'CREATE INDEX idx_league_xp ON users (league, xp DESC);',
          },
          {
            title: { id: 'Hindari SELECT * di Produksi', en: 'Avoid SELECT * in Production' },
            description: {
              id: 'Sebutkan kolom eksplisit agar Index-Only Scan tetap bekerja dan skema aman berevolusi.',
              en: 'List explicit columns so Index-Only Scans work and schema additions never break callers.',
            },
            syntax: 'SELECT id, display_name, xp FROM users LIMIT 20;',
          },
        ],
        exampleTitle: { id: 'Migrasi & Indeks Aman', en: 'Safe Schema & Index Migration' },
        exampleCode:
          'BEGIN;\nALTER TABLE users ADD COLUMN IF NOT EXISTS points INTEGER NOT NULL DEFAULT 0;\nCREATE INDEX IF NOT EXISTS idx_users_league_xp ON users (league, xp DESC);\nCOMMIT;',
      },
      lessons: [
        {
          id: 'sql_u12_l1',
          title: { id: 'Pertahanan SQL Injection & Hak Akses', en: 'SQL Injection Defense & Least Privilege' },
          subtitle: {
            id: 'Memisahkan kode SQL dari data pengguna dengan prepared statements dan prinsip least privilege.',
            en: 'Separate SQL code from user data via prepared statements and least-privilege roles.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'sql_u12_l1_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuka celah kritis SQL Injection.',
                en: 'Tap the line that opens a critical SQL Injection vulnerability.',
              },
              codeLines: [
                'const email = req.body.email;',
                'const sql = "SELECT id FROM users WHERE email = \'" + email + "\'";',
                'const rows = await db.query(sql);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Penggabungan string + langsung pada input pengguna memungkinkan penyerang menyisipkan OR 1=1.',
                en: 'String concatenation with user input allows attackers to inject OR 1=1.',
              },
              explanation: {
                id: 'Baris 2 menggabungkan email langsung ke string SQL. Gunakan placeholder: WHERE email = $1 dengan array parameter [email].',
                en: 'Line 2 concatenates email into raw SQL. Use a bound placeholder WHERE email = $1 with [email].',
              },
            },
            {
              id: 'sql_u12_l1_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik query berparameter ($1) untuk mengambil kolom id dari users berdasarkan email.',
                en: 'Type the parameterized query ($1) selecting id from users filtered by email.',
              },
              placeholder: 'SELECT id FROM users WHERE email = $1;',
              acceptedAnswers: ['SELECT id FROM users WHERE email = $1;', 'SELECT id FROM users WHERE email = $1', 'SELECT id FROM users WHERE email = ?;'],
              caseInsensitive: true,
              helperChips: ['SELECT', 'id', 'FROM', 'users', 'WHERE', 'email', '=', '$1', ';'],
              conceptHint: {
                id: 'Gunakan $1 (atau ?) sebagai placeholder nilai tanpa tanda kutip di sekelilingnya.',
                en: 'Use $1 (or ?) as the parameter placeholder without surrounding quotes.',
              },
              explanation: {
                id: 'Driver database mengirim struktur SQL dan nilai parameter $1 terpisah sehingga input mustahil mengubah perintah SQL.',
                en: 'The database driver separates SQL structure from bound $1 data so input can never alter query syntax.',
              },
            },
            {
              id: 'sql_u12_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai prinsip Least Privilege pada akun database aplikasi.',
                en: 'Evaluate this statement about Least Privilege for application database accounts.',
              },
              statement: {
                id: 'Akun database milik layanan web sebaiknya hanya memiliki izin SELECT/INSERT/UPDATE/DELETE seperlunya, bukan hak superuser DROP DATABASE.',
                en: 'A web app database role should hold only the needed SELECT/INSERT/UPDATE/DELETE privileges, not superuser DROP permissions.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Membatasi hak akses memperkecil dampak kerusakan jika kredensial aplikasi bocor.',
                en: 'Restricting privileges minimizes blast radius if app credentials are compromised.',
              },
              explanation: {
                id: 'Benar! Prinsip least privilege adalah lapisan pertahanan penting selain parameterized query.',
                en: 'True! Least privilege provides vital defense-in-depth alongside parameterized queries.',
              },
            },
            {
              id: 'sql_u12_l1_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA langkah pengamanan database SQL yang benar.',
                en: 'Select ALL valid SQL database security measures.',
              },
              options: [
                { id: 'a', label: { id: 'Selalu memakai prepared statement / parameterized query', en: 'Always using prepared / parameterized queries' } },
                { id: 'b', label: { id: 'Memvalidasi daftar kolom ORDER BY dengan allowlist ketat', en: 'Allowlisting dynamic ORDER BY column names' } },
                { id: 'c', label: { id: 'Menggunakan akun superuser root untuk semua query baca', en: 'Using the root superuser account for all read queries' } },
                { id: 'd', label: { id: 'Menerapkan constraint NOT NULL, UNIQUE, dan CHECK di skema', en: 'Enforcing NOT NULL, UNIQUE, and CHECK schema constraints' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Placeholder tidak berlaku untuk nama kolom dinamis di ORDER BY, jadi wajib pakai allowlist.',
                en: 'Bind parameters cannot replace column identifiers in ORDER BY, so use a strict allowlist.',
              },
              explanation: {
                id: 'Parameterized query, allowlist identifier, dan constraint skema menjaga integritas serta keamanan data.',
                en: 'Parameterized queries, identifier allowlists, and schema constraints protect data integrity and security.',
              },
            },
            {
              id: 'sql_u12_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi constraint tabel agar kolom hearts selalu berada antara 0 dan 5.',
                en: 'Fill in the SQL constraint ensuring hearts always stays between 0 and 5.',
              },
              codeBefore: 'hearts INTEGER NOT NULL ',
              codeAfter: ' (hearts >= 0 AND hearts <= 5)',
              options: ['CHECK', 'VERIFY', 'ASSERT', 'RANGE'],
              correctAnswer: 'CHECK',
              conceptHint: {
                id: 'Constraint validasi kondisi boolean pada baris SQL bernama CHECK.',
                en: 'The row-level boolean validation constraint in SQL is named CHECK.',
              },
              explanation: {
                id: 'CHECK (hearts >= 0 AND hearts <= 5) menolak data rusak langsung di lapisan database.',
                en: 'CHECK (hearts >= 0 AND hearts <= 5) rejects invalid values directly at the database layer.',
              },
            },
          ],
        },
        {
          id: 'sql_u12_l2',
          title: { id: 'Indeks Komposit, Partial & Covering Index', en: 'Composite, Partial & Covering Indexes' },
          subtitle: {
            id: 'Merancang indeks cerdas agar query papan peringkat dan filter status berjalan dalam milidetik.',
            en: 'Design targeted indexes so leaderboard and status queries execute in milliseconds.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'sql_u12_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah membuat indeks komposit pada tabel users untuk filter league dan urutan xp menurun.',
                en: 'Arrange the statement creating a composite index on users(league, xp DESC).',
              },
              blocks: ['ON users', 'CREATE INDEX idx_board', '(league, xp DESC);'],
              correctOrder: ['CREATE INDEX idx_board', 'ON users', '(league, xp DESC);'],
              conceptHint: {
                id: 'Kolom kesamaan league ditaruh lebih dulu sebelum kolom pengurutan xp DESC.',
                en: 'Place the equality column league ahead of the sort column xp DESC.',
              },
              explanation: {
                id: 'Indeks (league, xp DESC) memungkinkan query WHERE league = "gold" ORDER BY xp DESC LIMIT 10 langsung memindai 10 entri teratas.',
                en: 'Index (league, xp DESC) lets WHERE league = "gold" ORDER BY xp DESC LIMIT 10 read just the top 10 entries.',
              },
            },
            {
              id: 'sql_u12_l2_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai dampak menambahkan terlalu banyak indeks pada tabel yang sering ditulis.',
                en: 'Evaluate this statement about adding excessive indexes on write-heavy tables.',
              },
              statement: {
                id: 'Setiap indeks tambahan mempercepat pembacaan tertentu tetapi memperlambat INSERT/UPDATE/DELETE karena semua indeks harus ikut diperbarui.',
                en: 'Every extra index speeds specific reads but adds write overhead to INSERT/UPDATE/DELETE because each index must be maintained.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Indeks adalah struktur data B-Tree terpisah yang harus tetap sinkron dengan tabel.',
                en: 'Indexes are separate B-Tree structures that must stay updated on every write.',
              },
              explanation: {
                id: 'Benar! Buat indeks berdasarkan pola query nyata dan verifikasi efektivitasnya dengan EXPLAIN ANALYZE.',
                en: 'True! Index based on real query patterns and verify impact with EXPLAIN ANALYZE.',
              },
            },
            {
              id: 'sql_u12_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa pada Partial Index agar indeks hanya menyimpan baris akun yang aktif.',
                en: 'Fill in the clause creating a Partial Index covering only active rows.',
              },
              codeBefore: 'CREATE INDEX idx_active_users ON users (email) ',
              codeAfter: ' is_active = TRUE;',
              options: ['WHERE', 'WHEN', 'FILTER', 'HAVING'],
              correctAnswer: 'WHERE',
              conceptHint: {
                id: 'Partial index memakai klausa penyaring yang sama dengan SELECT.',
                en: 'Partial indexes use the same row-filtering keyword as SELECT.',
              },
              explanation: {
                id: 'Partial index dengan WHERE is_active = TRUE memperkecil ukuran indeks dan mempercepat penulisan baris nonaktif.',
                en: 'A WHERE is_active = TRUE partial index shrinks index size and avoids indexing inactive rows.',
              },
            },
            {
              id: 'sql_u12_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menghambat penggunaan indeks pada kolom created_at karena membungkus kolom dengan fungsi.',
                en: 'Tap the line that prevents a B-Tree index on created_at from being used (non-sargable predicate).',
              },
              codeLines: [
                'SELECT id, xp',
                'FROM lessons_log',
                'WHERE YEAR(created_at) = 2026;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Memanggil fungsi YEAR(created_at) memaksa full table scan. Gunakan rentang >= dan <.',
                en: 'Wrapping the indexed column in YEAR(created_at) forces a full scan. Use a range predicate instead.',
              },
              explanation: {
                id: 'Baris 3 tidak sargable. Ubah menjadi WHERE created_at >= "2026-01-01" AND created_at < "2027-01-01".',
                en: 'Line 3 is non-sargable. Rewrite as created_at >= "2026-01-01" AND created_at < "2027-01-01".',
              },
            },
            {
              id: 'sql_u12_l2_q5',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah SQL untuk melihat rencana eksekusi sekaligus waktu nyata query SELECT * FROM users.',
                en: 'Type the SQL command showing both the execution plan and real runtime stats for SELECT * FROM users.',
              },
              placeholder: 'EXPLAIN ANALYZE SELECT * FROM users;',
              acceptedAnswers: ['EXPLAIN ANALYZE SELECT * FROM users;', 'EXPLAIN ANALYZE SELECT * FROM users'],
              caseInsensitive: true,
              helperChips: ['EXPLAIN', 'ANALYZE', 'SELECT', '*', 'FROM', 'users', ';'],
              conceptHint: {
                id: 'Awali query dengan dua kata kunci: EXPLAIN ANALYZE.',
                en: 'Prefix the query with two keywords: EXPLAIN ANALYZE.',
              },
              explanation: {
                id: 'EXPLAIN ANALYZE menunjukkan apakah database memakai Index Scan atau Seq Scan beserta durasi riilnya.',
                en: 'EXPLAIN ANALYZE reveals Index Scan vs Seq Scan choices along with actual execution timings.',
              },
            },
          ],
        },
        {
          id: 'sql_u12_l3',
          title: { id: 'Migrasi Aman, Partisi & Paginasi Keyset', en: 'Safe Migrations, Partitioning & Keyset Pagination' },
          subtitle: {
            id: 'Menghindari OFFSET lambat pada tabel jutaan baris dan menjalankan migrasi skema aman.',
            en: 'Replace slow deep OFFSET pagination with keyset cursors and run safe schema migrations.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'sql_u12_l3_q1',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai Keyset (Cursor) Pagination dibanding OFFSET besar.',
                en: 'Evaluate this statement comparing Keyset (Cursor) Pagination against large OFFSET.',
              },
              statement: {
                id: 'Keyset pagination (WHERE id > last_id LIMIT 20) jauh lebih konsisten dan cepat daripada OFFSET 100000 LIMIT 20.',
                en: 'Keyset pagination (WHERE id > last_id LIMIT 20) stays consistently fast compared to OFFSET 100000 LIMIT 20.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'OFFSET 100000 tetap harus memindai lalu membuang 100.000 baris pertama.',
                en: 'OFFSET 100000 still scans and discards the first 100,000 rows.',
              },
              explanation: {
                id: 'Benar! Keyset pagination langsung melompat via indeks ke posisi terakhir dalam waktu O(log n).',
                en: 'True! Keyset pagination jumps directly via the index to the cursor in O(log n) time.',
              },
            },
            {
              id: 'sql_u12_l3_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah SQL untuk membatalkan semua perubahan dalam transaksi aktif saat terjadi error.',
                en: 'Type the SQL command reverting all changes in an active transaction on error.',
              },
              placeholder: 'ROLLBACK;',
              acceptedAnswers: ['ROLLBACK;', 'ROLLBACK'],
              caseInsensitive: true,
              helperChips: ['ROLLBACK', 'COMMIT', 'BEGIN', ';'],
              conceptHint: {
                id: 'Pasangan dari COMMIT untuk mengembalikan kondisi awal sebelum BEGIN.',
                en: 'The counterpart to COMMIT that restores state to before BEGIN.',
              },
              explanation: {
                id: 'ROLLBACK membatalkan seluruh perubahan di transaksi berjalan demi menjaga atomisitas ACID.',
                en: 'ROLLBACK undoes every change in the current transaction, preserving ACID atomicity.',
              },
            },
            {
              id: 'sql_u12_l3_q3',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan huruf akronim transaksi ACID dengan artinya.',
                en: 'Match each letter of the ACID transaction guarantee to its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'Atomicity', right: { id: 'Semua berhasil bersama atau batal semua', en: 'All operations succeed together or none do' } },
                { id: 'p2', left: 'Consistency', right: { id: 'Semua constraint dan aturan skema tetap valid', en: 'All schema constraints and invariants stay valid' } },
                { id: 'p3', left: 'Isolation', right: { id: 'Transaksi bersamaan tidak saling merusak state', en: 'Concurrent transactions do not corrupt each other' } },
                { id: 'p4', left: 'Durability', right: { id: 'Data yang sudah COMMIT bertahan walau listrik padam', en: 'Committed data survives crashes and restarts' } },
              ],
              conceptHint: {
                id: 'Keempat properti ini menjamin transaksi keuangan atau poin tidak pernah terpotong setengah jalan.',
                en: 'These four properties guarantee point or financial transfers never apply halfway.',
              },
              explanation: {
                id: 'ACID adalah fondasi keandalan database relasional modern untuk data bernilai tinggi.',
                en: 'ACID is the reliability bedrock of modern relational databases.',
              },
            },
            {
              id: 'sql_u12_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa migrasi agar penambahan kolom tidak gagal jika skrip dijalankan ulang.',
                en: 'Fill in the idempotent guard so adding a column succeeds safely on reruns.',
              },
              codeBefore: 'ALTER TABLE users ADD COLUMN ',
              codeAfter: ' avatar_gender TEXT;',
              options: ['IF NOT EXISTS', 'OR REPLACE', 'IF MISSING', 'SAFE'],
              correctAnswer: 'IF NOT EXISTS',
              conceptHint: {
                id: 'Klausa standar 3 kata: IF NOT EXISTS.',
                en: 'Use the standard 3-word guard: IF NOT EXISTS.',
              },
              explanation: {
                id: 'ADD COLUMN IF NOT EXISTS membuat migrasi aman dijalankan ulang tanpa error kolom ganda.',
                en: 'ADD COLUMN IF NOT EXISTS makes schema migrations idempotent and rerun-safe.',
              },
            },
            {
              id: 'sql_u12_l3_q5',
              type: 'predict_output',
              prompt: {
                id: 'Apa manfaat utama mempartisi tabel log bernilai 100 juta baris berdasarkan rentang bulan (RANGE PARTITION)?',
                en: 'What is the primary benefit of range-partitioning a 100-million-row log table by month?',
              },
              codeSnippet: 'CREATE TABLE logs (id BIGINT, created_at DATE)\nPARTITION BY RANGE (created_at);',
              options: [
                'Query bulan tertentu hanya memindai partisi bulan itu (partition pruning)',
                'Menghapus kebutuhan PRIMARY KEY',
                'Mengubah semua kolom menjadi tipe teks',
                'Menjalankan query tanpa klausa WHERE',
              ],
              correctAnswer: 'Query bulan tertentu hanya memindai partisi bulan itu (partition pruning)',
              conceptHint: {
                id: 'Planner langsung melewatkan partisi bulan lain dan memudahkan pembersihan data lama dengan DROP partisi.',
                en: 'The planner skips unrelated months and lets you drop old partitions instantly.',
              },
              explanation: {
                id: 'Partition pruning memangkas area scan dan membuat arsip/hapus data lama sangat cepat.',
                en: 'Partition pruning narrows scan scope dramatically and makes archiving old data instant.',
              },
            },
          ],
        },
        {
          id: 'sql_u12_l4',
          title: { id: 'Ujian Final Mastery: SQL', en: 'Final Mastery Boss: SQL' },
          subtitle: {
            id: 'Ujian puncak lintas JOIN, CTE, window analytics, indeks, transaksi ACID, dan keamanan SQL.',
            en: 'Ultimate exam spanning JOINs, CTEs, window analytics, indexing, ACID transactions, and SQL security.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'sql_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Urutan eksekusi logis klausa SQL yang benar saat engine mengevaluasi query SELECT adalah?',
                en: 'What is the logical execution order of clauses in a SQL SELECT query?',
              },
              codeSnippet: 'SELECT league, COUNT(*) AS total\nFROM users\nWHERE xp > 0\nGROUP BY league\nHAVING COUNT(*) >= 5\nORDER BY total DESC;',
              options: [
                'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
                'SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY',
                'WHERE -> FROM -> SELECT -> GROUP BY -> ORDER BY -> HAVING',
                'FROM -> SELECT -> WHERE -> HAVING -> GROUP BY -> ORDER BY',
              ],
              correctAnswer: 'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
              conceptHint: {
                id: 'Database selalu menentukan sumber tabel (FROM) dan menyaring baris (WHERE) jauh sebelum SELECT.',
                en: 'The engine always resolves FROM and WHERE well before evaluating SELECT projections.',
              },
              explanation: {
                id: 'Urutan logis inilah alasan alias di SELECT bisa dipakai di ORDER BY tetapi belum dikenal di WHERE.',
                en: 'This logical order explains why SELECT aliases work in ORDER BY but are unavailable in WHERE.',
              },
            },
            {
              id: 'sql_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik query untuk menghitung jumlah pengguna unik di kolom user_id dari tabel submissions.',
                en: 'Type the query counting distinct user_id values from table submissions.',
              },
              placeholder: 'SELECT COUNT(DISTINCT user_id) FROM submissions;',
              acceptedAnswers: ['SELECT COUNT(DISTINCT user_id) FROM submissions;', 'SELECT COUNT(DISTINCT user_id) FROM submissions'],
              caseInsensitive: true,
              helperChips: ['SELECT', 'COUNT', '(', 'DISTINCT', 'user_id', ')', 'FROM', 'submissions', ';'],
              conceptHint: {
                id: 'Letakkan kata kunci DISTINCT di dalam COUNT(...).',
                en: 'Place the DISTINCT keyword inside COUNT(...).',
              },
              explanation: {
                id: 'COUNT(DISTINCT user_id) menghitung setiap pengguna satu kali meski ia mengirim banyak submission.',
                en: 'COUNT(DISTINCT user_id) counts each unique user once regardless of duplicate rows.',
              },
            },
            {
              id: 'sql_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik SQL produksi yang sangat direkomendasikan.',
                en: 'Select ALL strongly recommended production SQL practices.',
              },
              options: [
                { id: 'a', label: { id: 'Memakai parameterized query untuk semua input pengguna', en: 'Using parameterized queries for all user input' } },
                { id: 'b', label: { id: 'Menyertakan kolom eksplisit daripada SELECT *', en: 'Listing explicit columns instead of SELECT *' } },
                { id: 'c', label: { id: 'Menggunakan WHERE kolom = NULL untuk mencari nilai kosong', en: 'Using WHERE col = NULL to detect empty values' } },
                { id: 'd', label: { id: 'Membungkus perubahan multi-tabel dengan BEGIN ... COMMIT', en: 'Wrapping multi-table writes in BEGIN ... COMMIT' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Selalu gunakan IS NULL untuk nilai kosong, bukan = NULL.',
                en: 'Always test missing values with IS NULL, never = NULL.',
              },
              explanation: {
                id: 'Query berparameter, proyeksi kolom eksplisit, dan transaksi ACID menjaga aplikasi cepat dan aman.',
                en: 'Parameterized queries, explicit columns, and ACID transactions keep data fast and trustworthy.',
              },
            },
            {
              id: 'sql_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru karena menyaring hasil agregasi COUNT(*) memakai WHERE alih-alih HAVING.',
                en: 'Tap the line that wrongly filters an aggregate COUNT(*) with WHERE instead of HAVING.',
              },
              codeLines: [
                'SELECT league, COUNT(*) AS members',
                'FROM users',
                'WHERE COUNT(*) > 10',
                'GROUP BY league;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Fungsi agregat seperti COUNT(*) atau SUM() hanya boleh disaring setelah GROUP BY memakai HAVING.',
                en: 'Aggregate expressions like COUNT(*) must be filtered after GROUP BY using HAVING.',
              },
              explanation: {
                id: 'Baris 3 tidak valid; pindahkan syarat agregat ke setelah GROUP BY sebagai HAVING COUNT(*) > 10.',
                en: 'Line 3 is invalid; place aggregate filters after GROUP BY as HAVING COUNT(*) > 10.',
              },
            },
            {
              id: 'sql_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Pertanyaan penutup! Evaluasi pernyataan mengenai penguasaan SQL modern.',
                en: 'Final question! Evaluate this statement about modern SQL mastery.',
              },
              statement: {
                id: 'Menggabungkan desain skema ternormalisasi, indeks yang tepat, CTE/Window, dan query berparameter menghasilkan sistem data yang tangguh.',
                en: 'Combining clean schemas, targeted indexes, CTEs/Windows, and parameterized queries builds resilient data systems.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Semua pilar tersebut menjaga performa, keamanan, dan akurasi data jangka panjang.',
                en: 'These pillars safeguard long-term performance, security, and data accuracy.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menaklukkan seluruh 12 Unit jalur penguasaan SQL di Bitloop.',
                en: 'True! Congratulations on conquering all 12 units of the SQL mastery path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

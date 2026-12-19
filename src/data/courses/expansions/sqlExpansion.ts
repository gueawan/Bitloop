import { CourseExpansionPack } from './composeCourse';

export const sqlExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari SELECT & WHERE hingga GROUP BY, JOIN, CTE, transaksi ACID, analitik, dan Ujian Final.',
    en: 'From SELECT & WHERE to GROUP BY, JOINs, CTEs, ACID transactions, analytics, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    sql_u1: {
      id: 'sql_u1_l2b',
      title: { id: 'LIKE, IN, BETWEEN & IS NULL', en: 'LIKE, IN, BETWEEN & IS NULL' },
      subtitle: {
        id: 'Menyaring pola teks, daftar nilai, rentang angka, serta menangani nilai NULL dengan benar.',
        en: 'Filter text patterns, value lists, numeric ranges, and handle NULL values accurately.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'sql_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun query untuk mencari siswa yang kolom email-nya masih kosong (NULL).',
            en: 'Arrange the query to find students whose email column is NULL.',
          },
          blocks: ['SELECT', 'name', 'FROM', 'students', 'WHERE', 'email', 'IS NULL;'],
          correctOrder: ['SELECT', 'name', 'FROM', 'students', 'WHERE', 'email', 'IS NULL;'],
          conceptHint: {
            id: 'Di SQL, pemeriksaan nilai NULL selalu memakai IS NULL, bukan tanda =.',
            en: 'In SQL, checking for NULL always uses IS NULL, never the = operator.',
          },
          explanation: {
            id: 'WHERE email IS NULL mengambil semua baris yang belum memiliki alamat email.',
            en: 'WHERE email IS NULL returns every row missing an email address.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah SELECT name FROM students WHERE email IS NULL;.',
            en: 'The valid query is SELECT name FROM students WHERE email IS NULL;.',
          },
        },
        {
          id: 'sql_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih operator pola teks untuk mencari semua kursus yang diawali kata "Py".',
            en: 'Choose the pattern-matching operator to find courses starting with "Py".',
          },
          codeBefore: 'SELECT title FROM courses WHERE title ',
          codeAfter: " 'Py%';",
          options: ['LIKE', 'MATCH', 'REGEX', 'IN'],
          correctAnswer: 'LIKE',
          conceptHint: {
            id: 'Operator SQL standar yang dipasangkan dengan wildcard % dan _ adalah LIKE.',
            en: 'The standard SQL operator paired with % and _ wildcards is LIKE.',
          },
          explanation: {
            id: "LIKE 'Py%' cocok dengan 'Python' atau 'PyTorch' karena % mewakili nol atau banyak karakter.",
            en: "LIKE 'Py%' matches 'Python' or 'PyTorch' since % represents zero or more characters.",
          },
          mistake_diagnosis: {
            id: 'Operator IN dipakai untuk daftar nilai tetap, sedangkan pola % memakai LIKE.',
            en: 'IN checks fixed value lists, whereas % wildcard patterns use LIKE.',
          },
        },
        {
          id: 'sql_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang keliru memeriksa nilai NULL memakai operator =.',
            en: 'Tap the line wrongly testing NULL using the = operator.',
          },
          codeLines: [
            'SELECT id, username',
            'FROM users',
            'WHERE deleted_at = NULL',
            'LIMIT 20;',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Ekspresi `deleted_at = NULL` selalu mengevaluasi UNKNOWN sehingga mengembalikan nol baris.',
            en: '`deleted_at = NULL` evaluates to UNKNOWN and returns zero rows.',
          },
          explanation: {
            id: 'Ganti menjadi `WHERE deleted_at IS NULL` agar baris aktif berhasil ditemukan.',
            en: 'Change it to `WHERE deleted_at IS NULL` so active rows are returned.',
          },
          mistake_diagnosis: {
            id: 'Periksa baris `WHERE deleted_at = NULL` yang seharusnya memakai `IS NULL`.',
            en: 'Look at `WHERE deleted_at = NULL`, which must be `IS NULL`.',
          },
        },
        {
          id: 'sql_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan operator WHERE SQL dengan fungsinya.',
            en: 'Match each SQL WHERE operator with what it filters.',
          },
          pairs: [
            { id: 'p1', left: "lang IN ('python', 'sql')", right: { id: "Cocok dengan salah satu nilai dalam daftar", en: "Matches any value inside the specified list" } },
            { id: 'p2', left: 'xp BETWEEN 100 AND 500', right: { id: "Cocok pada rentang inklusif awal hingga akhir", en: "Matches values in an inclusive start-to-end range" } },
            { id: 'p3', left: 'COALESCE(nick, name)', right: { id: "Mengembalikan nilai pertama yang tidak NULL", en: "Returns the first non-NULL expression" } },
          ],
          conceptHint: {
            id: 'IN untuk daftar, BETWEEN untuk rentang inklusif, COALESCE untuk cadangan NULL.',
            en: 'IN checks a list, BETWEEN checks an inclusive range, COALESCE handles NULL fallbacks.',
          },
          explanation: {
            id: 'IN, BETWEEN, dan COALESCE membuat query penyaringan jauh lebih ringkas dan mudah dibaca.',
            en: 'IN, BETWEEN, and COALESCE keep filter queries concise and expressive.',
          },
          mistake_diagnosis: {
            id: 'COALESCE memilih argumen non-NULL pertama, bukan menyaring rentang angka.',
            en: 'COALESCE returns the first non-NULL expression rather than testing a range.',
          },
        },
        {
          id: 'sql_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan kata kunci ini untuk menampilkan daftar nama kota unik tanpa duplikat.',
            en: 'Use this keyword to return unique city names without duplicates.',
          },
          codeBefore: 'SELECT ',
          codeAfter: ' city FROM learners;',
          options: ['DISTINCT', 'UNIQUE', 'ONLY', 'SINGLE'],
          correctAnswer: 'DISTINCT',
          conceptHint: {
            id: 'Di klausa SELECT, penghapusan baris duplikat memakai kata kunci DISTINCT.',
            en: 'Inside SELECT, deduplicating result rows uses the DISTINCT keyword.',
          },
          explanation: {
            id: 'SELECT DISTINCT city hanya mengembalikan setiap nama kota satu kali.',
            en: 'SELECT DISTINCT city emits each distinct city name exactly once.',
          },
          mistake_diagnosis: {
            id: 'UNIQUE dipakai pada constraint tabel; query SELECT memakai DISTINCT.',
            en: 'UNIQUE is a table constraint; SELECT queries use DISTINCT.',
          },
        },
      ],
    },
    sql_u2: {
      id: 'sql_u2_l2b',
      title: { id: 'HAVING, CASE WHEN & Agregasi Kondisional', en: 'HAVING, CASE WHEN & Conditional Aggregates' },
      subtitle: {
        id: 'Menyaring hasil grup dengan HAVING dan membuat label dinamis memakai CASE WHEN.',
        en: 'Filter grouped aggregates with HAVING and compute dynamic labels with CASE WHEN.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'sql_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun query untuk menampilkan bahasa dengan rata-rata skor di atas 80.',
            en: 'Arrange the query showing languages with an average score above 80.',
          },
          blocks: ['SELECT lang, AVG(score)', 'FROM results', 'GROUP BY lang', 'HAVING AVG(score) > 80;'],
          correctOrder: ['SELECT lang, AVG(score)', 'FROM results', 'GROUP BY lang', 'HAVING AVG(score) > 80;'],
          conceptHint: {
            id: 'Klausa penyaring hasil agregasi GROUP BY adalah HAVING, diletakkan sesudah GROUP BY.',
            en: 'HAVING filters grouped aggregates and comes directly after GROUP BY.',
          },
          explanation: {
            id: 'WHERE menyaring baris sebelum dikelompokkan, sedangkan HAVING menyaring grup setelah agregasi.',
            en: 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.',
          },
          mistake_diagnosis: {
            id: 'Letakkan `GROUP BY lang` sebelum `HAVING AVG(score) > 80;`.',
            en: 'Place `GROUP BY lang` before `HAVING AVG(score) > 80;`.',
          },
        },
        {
          id: 'sql_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi ekspresi CASE WHEN untuk mengelompokkan XP pengguna ke tingkat Master atau Pemula.',
            en: 'Complete the CASE WHEN expression classifying user XP as Master or Pemula.',
          },
          codeBefore: "SELECT name,\n  CASE WHEN xp >= 500 THEN 'Master' ELSE 'Pemula' ",
          codeAfter: ' AS tier\nFROM users;',
          options: ['END', 'DONE', 'CLOSE', 'FI'],
          correctAnswer: 'END',
          conceptHint: {
            id: 'Setiap blok CASE WHEN di SQL wajib ditutup dengan kata kunci END.',
            en: 'Every SQL CASE WHEN expression must terminate with the END keyword.',
          },
          explanation: {
            id: 'CASE WHEN ... THEN ... ELSE ... END memungkinkan logika percabangan langsung di dalam SELECT.',
            en: 'CASE WHEN ... THEN ... ELSE ... END embeds conditional logic directly inside SQL queries.',
          },
          mistake_diagnosis: {
            id: 'SQL menutup blok CASE dengan END, bukan DONE atau CLOSE.',
            en: 'SQL closes CASE expressions with END, not DONE or CLOSE.',
          },
        },
        {
          id: 'sql_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang keliru meletakkan fungsi agregasi COUNT(*) di dalam klausa WHERE.',
            en: 'Tap the line illegally placing aggregate function COUNT(*) inside a WHERE clause.',
          },
          codeLines: [
            'SELECT course_id, COUNT(*) AS total',
            'FROM completions',
            'WHERE COUNT(*) >= 5',
            'GROUP BY course_id;',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Fungsi agregasi seperti COUNT(*) atau SUM() tidak boleh dipakai di WHERE.',
            en: 'Aggregate functions like COUNT(*) or SUM() are forbidden inside WHERE.',
          },
          explanation: {
            id: 'Pindahkan syarat `COUNT(*) >= 5` menjadi `HAVING COUNT(*) >= 5` setelah GROUP BY.',
            en: 'Move `COUNT(*) >= 5` into `HAVING COUNT(*) >= 5` after GROUP BY.',
          },
          mistake_diagnosis: {
            id: 'Baris `WHERE COUNT(*) >= 5` ditolak SQL karena WHERE berjalan sebelum GROUP BY.',
            en: '`WHERE COUNT(*) >= 5` fails because WHERE runs prior to GROUP BY.',
          },
        },
        {
          id: 'sql_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan urutan eksekusi logis query SQL dengan klausa yang tepat.',
            en: 'Match each logical SQL execution phase with its clause.',
          },
          pairs: [
            { id: 'p1', left: 'WHERE', right: { id: "Menyaring baris mentah sebelum GROUP BY", en: "Filters raw table rows before GROUP BY" } },
            { id: 'p2', left: 'HAVING', right: { id: "Menyaring grup sesudah fungsi agregasi", en: "Filters grouped buckets after aggregation" } },
            { id: 'p3', left: 'ORDER BY ... LIMIT', right: { id: "Mengurutkan dan membatasi hasil akhir", en: "Sorts and caps the final output rows" } },
          ],
          conceptHint: {
            id: 'Ingat urutan SQL: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
            en: 'Remember logical order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
          },
          explanation: {
            id: 'Memahami urutan eksekusi logis menjelaskan mengapa alias SELECT boleh dipakai di ORDER BY tetapi tidak di WHERE.',
            en: 'Knowing logical execution order explains why SELECT aliases work in ORDER BY but not WHERE.',
          },
          mistake_diagnosis: {
            id: 'WHERE selalu dievaluasi sebelum GROUP BY; HAVING dievaluasi sesudahnya.',
            en: 'WHERE always executes before GROUP BY, while HAVING executes after grouping.',
          },
        },
        {
          id: 'sql_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Hitung hanya jumlah pelajaran yang berstatus bintang 3 menggunakan agregasi kondisional.',
            en: 'Count only 3-star completions using a conditional SUM expression.',
          },
          codeBefore: 'SELECT ',
          codeAfter: '(CASE WHEN stars = 3 THEN 1 ELSE 0 END) AS perfect_runs\nFROM completions;',
          options: ['SUM', 'MAX', 'AVG', 'MIN'],
          correctAnswer: 'SUM',
          conceptHint: {
            id: 'Menjumlahkan angka 1 untuk baris cocok dan 0 untuk lainnya menghasilkan hitungan total.',
            en: 'Summing 1 for matching rows and 0 otherwise gives an exact conditional count.',
          },
          explanation: {
            id: 'SUM(CASE WHEN ... THEN 1 ELSE 0 END) bekerja di semua dialek SQL (PostgreSQL, MySQL, SQLite).',
            en: 'SUM(CASE WHEN ... THEN 1 ELSE 0 END) is portable across PostgreSQL, MySQL, and SQLite.',
          },
          mistake_diagnosis: {
            id: 'MAX hanya mengembalikan 1, bukan jumlah seluruh baris yang cocok; gunakan SUM.',
            en: 'MAX would only return 1 rather than the total count; use SUM.',
          },
        },
      ],
    },
    sql_u3: {
      id: 'sql_u3_l2b',
      title: { id: 'LEFT JOIN, Anti-Join & Self Join', en: 'LEFT JOIN, Anti-Joins & Self Joins' },
      subtitle: {
        id: 'Menemukan data tanpa pasangan memakai LEFT JOIN + IS NULL dan menggabungkan tabel ke dirinya sendiri.',
        en: 'Find unmatched records with LEFT JOIN + IS NULL and join hierarchical tables to themselves.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'sql_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun anti-join untuk mencari pengguna yang belum pernah menyelesaikan satu pun pelajaran.',
            en: 'Arrange the anti-join finding users with zero completed lessons.',
          },
          blocks: ['SELECT u.name', 'FROM users u', 'LEFT JOIN completions c', 'ON c.user_id = u.id', 'WHERE c.user_id IS NULL;'],
          correctOrder: ['SELECT u.name', 'FROM users u', 'LEFT JOIN completions c', 'ON c.user_id = u.id', 'WHERE c.user_id IS NULL;'],
          conceptHint: {
            id: 'LEFT JOIN mempertahankan semua users, lalu WHERE c.user_id IS NULL menyaring yang tidak berpasangan.',
            en: 'LEFT JOIN keeps all users, then WHERE c.user_id IS NULL isolates those with no match.',
          },
          explanation: {
            id: 'Pola LEFT JOIN ... WHERE right.id IS NULL (anti-join) adalah teknik wajib analisis relasional.',
            en: 'LEFT JOIN ... WHERE right.id IS NULL is the classic relational anti-join pattern.',
          },
          mistake_diagnosis: {
            id: 'Urutannya: SELECT u.name -> FROM users u -> LEFT JOIN completions c -> ON ... -> WHERE c.user_id IS NULL;.',
            en: 'Order: SELECT -> FROM -> LEFT JOIN -> ON -> WHERE c.user_id IS NULL;.',
          },
        },
        {
          id: 'sql_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Gabungkan hasil dua query SELECT yang memiliki kolom sama sekaligus menghapus baris duplikat.',
            en: 'Combine rows from two identically shaped SELECT queries while deduplicating matches.',
          },
          codeBefore: 'SELECT id FROM active_users\n',
          codeAfter: '\nSELECT id FROM trial_users;',
          options: ['UNION', 'JOIN', 'MERGE', 'CONCAT'],
          correctAnswer: 'UNION',
          conceptHint: {
            id: 'UNION menumpuk baris vertikal tanpa duplikat (sedangkan UNION ALL menyertakan duplikat).',
            en: 'UNION stacks rows vertically and removes duplicates (UNION ALL keeps duplicates).',
          },
          explanation: {
            id: 'UNION menggabungkan himpunan baris dari dua tabel berbeda ke dalam satu hasil kolom yang sama.',
            en: 'UNION merges compatible result sets vertically into one deduplicated output.',
          },
          mistake_diagnosis: {
            id: 'JOIN menggabungkan kolom secara horizontal; menumpuk baris vertikal memakai UNION.',
            en: 'JOIN combines columns horizontally; stacking rows vertically uses UNION.',
          },
        },
        {
          id: 'sql_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang diam-diam mengubah LEFT JOIN menjadi INNER JOIN karena menyaring tabel kanan di WHERE.',
            en: 'Tap the line that accidentally turns a LEFT JOIN into an INNER JOIN by filtering the right table in WHERE.',
          },
          codeLines: [
            'SELECT u.name, c.xp',
            'FROM users u',
            'LEFT JOIN completions c ON c.user_id = u.id',
            'WHERE c.xp > 30;',
          ],
          bugLineIndex: 3,
          conceptHint: {
            id: 'Baris user tanpa completion punya c.xp = NULL, sehingga WHERE c.xp > 30 langsung membuang mereka.',
            en: 'Unmatched users have c.xp = NULL, so WHERE c.xp > 30 discards them immediately.',
          },
          explanation: {
            id: 'Pindahkan `AND c.xp > 30` ke dalam klausa `ON` agar user tanpa completion tetap tampil dengan NULL.',
            en: 'Move `AND c.xp > 30` into the `ON` clause to preserve unmatched users.',
          },
          mistake_diagnosis: {
            id: 'Syarat `WHERE c.xp > 30;` menghapus semua baris NULL hasil LEFT JOIN.',
            en: '`WHERE c.xp > 30;` eliminates the NULL rows preserved by LEFT JOIN.',
          },
        },
        {
          id: 'sql_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan jenis operasi penggabungan SQL dengan perilakunya.',
            en: 'Match each SQL combining operation with its output behavior.',
          },
          pairs: [
            { id: 'p1', left: 'INNER JOIN', right: { id: "Hanya baris yang cocok di kedua tabel", en: "Only rows matching in both tables" } },
            { id: 'p2', left: 'LEFT JOIN', right: { id: "Semua baris tabel kiri plus padanan kanan jika ada", en: "All left rows plus matching right rows when present" } },
            { id: 'p3', left: 'UNION ALL', right: { id: "Menumpuk dua hasil SELECT tanpa membuang duplikat", en: "Stacks two SELECT result sets preserving duplicates" } },
          ],
          conceptHint: {
            id: 'UNION ALL lebih cepat daripada UNION karena tidak perlu proses deduplikasi/sortir.',
            en: 'UNION ALL skips deduplication sorting and stacks all rows from both queries.',
          },
          explanation: {
            id: 'Pilih UNION ALL bila Anda yakin tidak ada duplikat atau ingin menghitung semua baris.',
            en: 'Prefer UNION ALL when duplicates are impossible or should be preserved for speed.',
          },
          mistake_diagnosis: {
            id: 'LEFT JOIN mempertahankan semua baris kiri; INNER JOIN hanya mengambil irisan keduanya.',
            en: 'LEFT JOIN keeps all left rows; INNER JOIN keeps only overlapping matches.',
          },
        },
        {
          id: 'sql_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Lengkapi self-join untuk menampilkan setiap karyawan bersama nama manajernya dari tabel yang sama.',
            en: 'Complete the self-join linking each employee to their manager inside the same table.',
          },
          codeBefore: 'SELECT e.name, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON ',
          codeAfter: ';',
          options: ['e.manager_id = m.id', 'e.id = m.id', 'e.name = m.name', 'e.manager_id = m.manager_id'],
          correctAnswer: 'e.manager_id = m.id',
          conceptHint: {
            id: 'Hubungkan kolom manager_id milik karyawan (e) ke kolom id milik manajer (m).',
            en: 'Match the employee foreign key e.manager_id to the manager primary key m.id.',
          },
          explanation: {
            id: 'Alias e dan m memungkinkan satu tabel berperan ganda dalam hierarki induk-anak.',
            en: 'Aliases e and m let one table join to itself for parent-child hierarchies.',
          },
          mistake_diagnosis: {
            id: 'e.id = m.id hanya memasangkan setiap orang dengan dirinya sendiri.',
            en: 'e.id = m.id simply joins every employee to themselves.',
          },
        },
      ],
    },
    sql_u4: {
      id: 'sql_u4_l2b',
      title: { id: 'LAG, LEAD & Running Total Window', en: 'LAG, LEAD & Running Total Windows' },
      subtitle: {
        id: 'Menghitung akumulasi berjalan SUM() OVER dan membandingkan baris sebelumnya dengan LAG().',
        en: 'Compute running totals with SUM() OVER and compare prior rows using LAG().',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'sql_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun fungsi jendela untuk menghitung akumulasi XP harian (running total).',
            en: 'Arrange the window expression computing a cumulative daily XP running total.',
          },
          blocks: ['SUM(xp)', 'OVER', '(', 'ORDER BY day', ')', 'AS running_xp'],
          correctOrder: ['SUM(xp)', 'OVER', '(', 'ORDER BY day', ')', 'AS running_xp'],
          conceptHint: {
            id: 'SUM(xp) diikuti OVER (ORDER BY day) otomatis menjumlahkan secara kumulatif.',
            en: 'SUM(xp) followed by OVER (ORDER BY day) accumulates a running total.',
          },
          explanation: {
            id: 'Window function menghitung agregasi tanpa menciutkan jumlah baris seperti GROUP BY.',
            en: 'Window functions compute aggregates while preserving every individual row.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah SUM(xp) OVER ( ORDER BY day ) AS running_xp.',
            en: 'The valid expression is SUM(xp) OVER ( ORDER BY day ) AS running_xp.',
          },
        },
        {
          id: 'sql_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih fungsi jendela untuk membaca nilai XP pada baris hari sebelumnya tanpa self-join.',
            en: 'Choose the window function that reads XP from the previous day row without a self-join.',
          },
          codeBefore: 'SELECT day, xp, ',
          codeAfter: '(xp) OVER (ORDER BY day) AS prev_xp\nFROM daily_logs;',
          options: ['LAG', 'LEAD', 'PREV', 'PRIOR'],
          correctAnswer: 'LAG',
          conceptHint: {
            id: 'LAG melihat mundur ke baris sebelumnya; LEAD mengintip maju ke baris berikutnya.',
            en: 'LAG looks backward to a prior row; LEAD peeks forward to a subsequent row.',
          },
          explanation: {
            id: 'LAG(xp) memudahkan perhitungan pertumbuhan harian (xp - prev_xp) dalam satu lintasan tabel.',
            en: 'LAG(xp) computes day-over-day growth in a single table scan.',
          },
          mistake_diagnosis: {
            id: 'PREV bukan fungsi standar SQL; gunakan LAG untuk baris sebelumnya.',
            en: 'PREV is not standard SQL; use LAG for previous rows and LEAD for next rows.',
          },
        },
        {
          id: 'sql_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang keliru memfilter hasil fungsi jendela RANK() langsung di klausa WHERE.',
            en: 'Tap the line illegally filtering a RANK() window function directly inside WHERE.',
          },
          codeLines: [
            'SELECT user_id, xp,',
            '  RANK() OVER (ORDER BY xp DESC) AS rnk',
            'FROM leaderboard',
            'WHERE RANK() OVER (ORDER BY xp DESC) <= 3;',
          ],
          bugLineIndex: 3,
          conceptHint: {
            id: 'Window function baru dievaluasi setelah WHERE; bungkus dalam CTE terlebih dahulu untuk menyaring rnk <= 3.',
            en: 'Window functions run after WHERE; wrap the query in a CTE before filtering rnk <= 3.',
          },
          explanation: {
            id: 'Bungkus query dalam `WITH ranked AS (...) SELECT * FROM ranked WHERE rnk <= 3;` agar valid.',
            en: 'Wrap inside `WITH ranked AS (...) SELECT * FROM ranked WHERE rnk <= 3;` for valid SQL.',
          },
          mistake_diagnosis: {
            id: 'Klausa WHERE tidak mengizinkan fungsi jendela `RANK() OVER (...)`.',
            en: 'The WHERE clause forbids window functions like `RANK() OVER (...)`.',
          },
        },
        {
          id: 'sql_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan fungsi ranking jendela SQL dengan cara kerjanya saat ada nilai seri (tie).',
            en: 'Match each SQL ranking window function with how it handles ties.',
          },
          pairs: [
            { id: 'p1', left: 'ROW_NUMBER()', right: { id: "Selalu unik 1, 2, 3, 4 meski nilainya sama", en: "Always unique 1, 2, 3, 4 even on tied values" } },
            { id: 'p2', left: 'RANK()', right: { id: "Melompati peringkat setelah seri: 1, 1, 3", en: "Skips rank numbers after ties: 1, 1, 3" } },
            { id: 'p3', left: 'DENSE_RANK()', right: { id: "Tanpa lompatan peringkat setelah seri: 1, 1, 2", en: "No rank gaps after ties: 1, 1, 2" } },
          ],
          conceptHint: {
            id: 'DENSE berarti rapat tanpa celah angka (1, 1, 2), sedangkan RANK melompat (1, 1, 3).',
            en: 'DENSE_RANK leaves no gaps (1, 1, 2); RANK skips numbers (1, 1, 3).',
          },
          explanation: {
            id: 'Memilih ROW_NUMBER, RANK, atau DENSE_RANK penting agar papan peringkat tampil sesuai aturan.',
            en: 'Choosing between ROW_NUMBER, RANK, and DENSE_RANK ensures leaderboards behave as intended.',
          },
          mistake_diagnosis: {
            id: 'ROW_NUMBER tidak pernah menghasilkan nomor kembar meskipun nilainya seri.',
            en: 'ROW_NUMBER assigns strictly distinct numbers even when values tie.',
          },
        },
        {
          id: 'sql_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pisahkan perhitungan peringkat per masing-masing bahasa kursus di dalam OVER().',
            en: 'Reset ranking numbers separately for each course language inside OVER().',
          },
          codeBefore: 'ROW_NUMBER() OVER (',
          codeAfter: ' BY language ORDER BY xp DESC)',
          options: ['PARTITION', 'GROUP', 'SPLIT', 'WINDOW'],
          correctAnswer: 'PARTITION',
          conceptHint: {
            id: 'Padanan GROUP BY di dalam fungsi jendela OVER(...) adalah PARTITION BY.',
            en: 'The window equivalent of GROUP BY inside OVER(...) is PARTITION BY.',
          },
          explanation: {
            id: 'PARTITION BY language menghitung peringkat #1, #2, #3 terpisah untuk Python, SQL, Java, dan lainnya.',
            en: 'PARTITION BY language computes top ranks independently within each language.',
          },
          mistake_diagnosis: {
            id: 'Di dalam OVER(), gunakan PARTITION BY, bukan GROUP BY.',
            en: 'Inside OVER(), SQL requires PARTITION BY rather than GROUP BY.',
          },
        },
      ],
    },
    sql_u5: {
      id: 'sql_u5_l2b',
      title: { id: 'Composite Index, Foreign Key & ON DELETE', en: 'Composite Indexes, Foreign Keys & ON DELETE' },
      subtitle: {
        id: 'Memahami urutan kolom composite index serta integritas referensial ON DELETE CASCADE.',
        en: 'Understand composite index column order and referential integrity with ON DELETE CASCADE.',
      },
      xpReward: 40,
      gemReward: 15,
      questions: [
        {
          id: 'sql_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun pembuatan composite index pada kolom (user_id, created_at) di tabel logs.',
            en: 'Arrange the blocks to create a composite index on (user_id, created_at) of logs.',
          },
          blocks: ['CREATE INDEX', 'idx_logs_user_date', 'ON', 'logs', '(user_id, created_at);'],
          correctOrder: ['CREATE INDEX', 'idx_logs_user_date', 'ON', 'logs', '(user_id, created_at);'],
          conceptHint: {
            id: 'Sintaksnya: CREATE INDEX nama_index ON nama_tabel (kolom1, kolom2);.',
            en: 'Syntax: CREATE INDEX index_name ON table_name (col1, col2);.',
          },
          explanation: {
            id: 'Composite index (user_id, created_at) sangat cepat untuk query `WHERE user_id = ? ORDER BY created_at`.',
            en: 'Composite index (user_id, created_at) accelerates `WHERE user_id = ? ORDER BY created_at`.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah CREATE INDEX idx_logs_user_date ON logs (user_id, created_at);.',
            en: 'The valid DDL is CREATE INDEX idx_logs_user_date ON logs (user_id, created_at);.',
          },
        },
        {
          id: 'sql_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan aksi referensial agar saat user dihapus, baris progres anaknya ikut terhapus otomatis.',
            en: 'Add the referential action so deleting a user automatically deletes their child progress rows.',
          },
          codeBefore: 'user_id INT REFERENCES users(id) ON DELETE ',
          codeAfter: ',',
          options: ['CASCADE', 'DROP', 'REMOVE', 'CLEAR'],
          correctAnswer: 'CASCADE',
          conceptHint: {
            id: 'Standar SQL untuk meneruskan penghapusan dari tabel induk ke tabel anak adalah CASCADE.',
            en: 'Standard SQL propagates parent row deletion to child rows via CASCADE.',
          },
          explanation: {
            id: 'ON DELETE CASCADE mencegah data yatim (orphan rows) di tabel relasi.',
            en: 'ON DELETE CASCADE guarantees no orphaned child records remain.',
          },
          mistake_diagnosis: {
            id: 'Opsi valid SQL untuk ON DELETE antara lain CASCADE, SET NULL, dan RESTRICT.',
            en: 'Valid SQL ON DELETE actions include CASCADE, SET NULL, and RESTRICT.',
          },
        },
        {
          id: 'sql_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang menghambat pemakaian B-Tree index karena membungkus kolom berindeks dengan fungsi.',
            en: 'Tap the line preventing B-Tree index usage by wrapping the indexed column in a function.',
          },
          codeLines: [
            '-- Index ada pada kolom created_at',
            'SELECT id, xp FROM completions',
            'WHERE YEAR(created_at) = 2026',
            'ORDER BY created_at DESC;',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Membungkus kolom dengan YEAR(created_at) membuat query tidak sargable dan memaksa full table scan.',
            en: 'Calling YEAR(created_at) breaks index sargability and forces a full table scan.',
          },
          explanation: {
            id: "Ganti dengan rentang `created_at >= '2026-01-01' AND created_at < '2027-01-01'` agar B-Tree index bekerja.",
            en: "Rewrite as `created_at >= '2026-01-01' AND created_at < '2027-01-01'` so the index is used.",
          },
          mistake_diagnosis: {
            id: 'Baris `WHERE YEAR(created_at) = 2026` menonaktifkan pencarian B-Tree index pada created_at.',
            en: '`WHERE YEAR(created_at) = 2026` prevents B-Tree range lookup on created_at.',
          },
        },
        {
          id: 'sql_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan constraint skema SQL dengan jaminan integritas datanya.',
            en: 'Match each SQL schema constraint with the data integrity rule it enforces.',
          },
          pairs: [
            { id: 'p1', left: 'CHECK (stars BETWEEN 1 AND 3)', right: { id: "Menolak angka di luar rentang valid", en: "Rejects numbers outside the allowed range" } },
            { id: 'p2', left: 'UNIQUE (user_id, lesson_id)', right: { id: "Mencegah entri duplikat pasangan kolom", en: "Prevents duplicate pairs across both columns" } },
            { id: 'p3', left: 'FOREIGN KEY', right: { id: "Memastikan referensi induk selalu ada", en: "Guarantees referenced parent rows always exist" } },
          ],
          conceptHint: {
            id: 'CHECK memvalidasi kondisi ekspresi, UNIQUE mencegah duplikat, FOREIGN KEY menjaga relasi.',
            en: 'CHECK validates rules, UNIQUE prevents duplicates, FOREIGN KEY enforces parent links.',
          },
          explanation: {
            id: 'Menegakkan aturan langsung di skema database mencegah data kotor masuk dari aplikasi mana pun.',
            en: 'Database-level constraints guarantee clean data regardless of which client writes to it.',
          },
          mistake_diagnosis: {
            id: 'UNIQUE (user_id, lesson_id) mencegah kombinasi dua kolom itu tersimpan lebih dari sekali.',
            en: 'Composite UNIQUE ensures each (user_id, lesson_id) pair appears at most once.',
          },
        },
        {
          id: 'sql_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan constraint agar nilai default kolom gems otomatis 0 jika tidak diisi saat INSERT.',
            en: 'Add the column constraint giving gems an automatic value of 0 when omitted on INSERT.',
          },
          codeBefore: 'gems INT NOT NULL ',
          codeAfter: ' 0',
          options: ['DEFAULT', 'INIT', 'START', 'FALLBACK'],
          correctAnswer: 'DEFAULT',
          conceptHint: {
            id: 'DDL SQL memakai kata kunci DEFAULT sebelum nilai bawaan kolom.',
            en: 'SQL DDL uses the DEFAULT keyword before a column fallback value.',
          },
          explanation: {
            id: 'NOT NULL DEFAULT 0 menjamin kolom gems selalu memiliki angka yang aman untuk aritmetika.',
            en: 'NOT NULL DEFAULT 0 guarantees gems is always a valid number ready for arithmetic.',
          },
          mistake_diagnosis: {
            id: 'Gunakan kata kunci standar SQL DEFAULT.',
            en: 'Use the standard SQL DDL keyword DEFAULT.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'sql_u6',
      title: { id: 'Transaksi ACID, Views & Query Tuning', en: 'ACID Transactions, Views & Query Tuning' },
      description: {
        id: 'Menjaga konsistensi data dengan BEGIN/COMMIT/ROLLBACK, membuat VIEW, dan membaca EXPLAIN.',
        en: 'Guarantee data consistency with BEGIN/COMMIT/ROLLBACK, author VIEWs, and inspect EXPLAIN plans.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 6: Transaksi ACID & Optimasi', en: 'Unit 6 Cheat Sheet: ACID Transactions & Tuning' },
        rules: [
          {
            title: { id: 'Transaksi Atomik ACID', en: 'Atomic ACID Transactions' },
            syntax: 'BEGIN;\nUPDATE wallets SET gems = gems - 50 WHERE user_id = 1;\nINSERT INTO refills (user_id, hearts) VALUES (1, 5);\nCOMMIT;',
            description: {
              id: 'Memastikan pengurangan gem dan penambahan hati berhasil bersamaan atau batal seluruhnya (ROLLBACK).',
              en: 'Ensures gem deduction and heart refill succeed together or roll back completely.',
            },
          },
          {
            title: { id: 'SQL VIEW & UPSERT', en: 'SQL VIEWs & UPSERT' },
            syntax: 'CREATE VIEW top_learners AS\nSELECT name, xp FROM users WHERE xp >= 1000;',
            description: {
              id: 'Menyimpan query kompleks yang sering dipakai sebagai tabel virtual yang mudah dibaca.',
              en: 'Saves reusable complex SELECT logic as a clean virtual table.',
            },
          },
          {
            title: { id: 'Inspeksi EXPLAIN', en: 'EXPLAIN Query Plans' },
            syntax: 'EXPLAIN ANALYZE\nSELECT * FROM completions WHERE user_id = 42;',
            description: {
              id: 'Memverifikasi apakah database memakai Index Scan atau terjebak Sequential Scan lambat.',
              en: 'Verifies whether the planner uses an Index Scan instead of a slow Seq Scan.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'BEGIN;\nUPDATE wallets SET gems = gems - 50 WHERE user_id = 1;\nINSERT INTO refills (user_id, hearts) VALUES (1, 5);\nCOMMIT;',
      },
      lessons: [
        {
          id: 'sql_u6_l1',
          title: { id: 'Transaksi ACID, COMMIT & ROLLBACK', en: 'ACID Transactions, COMMIT & ROLLBACK' },
          subtitle: {
            id: 'Membungkus beberapa mutasi kritis dalam satu transaksi atomik dan membatalkannya saat gagal.',
            en: 'Wrap multi-step mutations in atomic transactions and recover cleanly with ROLLBACK.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun transaksi SQL yang mengurangi gem dan mencatat pembelian secara atomik.',
                en: 'Arrange the atomic SQL transaction deducting gems and committing.',
              },
              blocks: ['BEGIN;', 'UPDATE users SET gems = gems - 30 WHERE id = 1;', 'COMMIT;'],
              correctOrder: ['BEGIN;', 'UPDATE users SET gems = gems - 30 WHERE id = 1;', 'COMMIT;'],
              conceptHint: {
                id: 'Awali transaksi dengan BEGIN;, jalankan mutasi UPDATE, lalu simpan permanen dengan COMMIT;.',
                en: 'Start with BEGIN;, run the UPDATE statement, then persist with COMMIT;.',
              },
              explanation: {
                id: 'Tanpa COMMIT, perubahan belum permanen dan dapat dibatalkan kapan saja dengan ROLLBACK.',
                en: 'Changes stay uncommitted until COMMIT and can be undone atomically via ROLLBACK.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah BEGIN; -> UPDATE ... -> COMMIT;.',
                en: 'The valid sequence is BEGIN; -> UPDATE ... -> COMMIT;.',
              },
            },
            {
              id: 'sql_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih perintah SQL untuk membatalkan semua perubahan di dalam transaksi saat error terjadi.',
                en: 'Choose the SQL command reverting all uncommitted writes inside a transaction on error.',
              },
              codeBefore: 'BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\n-- Error terdeteksi!\n',
              codeAfter: ';',
              options: ['ROLLBACK', 'UNDO', 'CANCEL', 'REVERT'],
              correctAnswer: 'ROLLBACK',
              conceptHint: {
                id: 'Pasangan dari COMMIT untuk mengembalikan database ke keadaan sebelum BEGIN adalah ROLLBACK.',
                en: 'The counterpart to COMMIT restoring pre-BEGIN state is ROLLBACK.',
              },
              explanation: {
                id: 'ROLLBACK menjaga properti Atomicity sehingga saldo tidak pernah terpotong separuh.',
                en: 'ROLLBACK upholds Atomicity so partial transfers never corrupt account balances.',
              },
              mistake_diagnosis: {
                id: 'SQL memakai ROLLBACK, bukan UNDO atau REVERT.',
                en: 'SQL uses ROLLBACK, not UNDO or REVERT.',
              },
            },
            {
              id: 'sql_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris pada transaksi transfer saldo yang berisiko mengubah SEMUA pengguna karena lupa WHERE.',
                en: 'Tap the line in a transfer transaction that accidentally updates EVERY user due to missing WHERE.',
              },
              codeLines: [
                'BEGIN;',
                'UPDATE wallets SET gems = gems - 20 WHERE user_id = 1;',
                'UPDATE wallets SET gems = gems + 20;',
                'COMMIT;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Perintah UPDATE tanpa WHERE akan menambahkan +20 gem ke seluruh baris di tabel wallets.',
                en: 'An UPDATE without WHERE adds +20 gems to every single row in wallets.',
              },
              explanation: {
                id: 'Tambahkan `WHERE user_id = 2` pada baris kedua agar hanya penerima yang bertambah.',
                en: 'Add `WHERE user_id = 2` so only the intended recipient is credited.',
              },
              mistake_diagnosis: {
                id: 'Baris `UPDATE wallets SET gems = gems + 20;` kehilangan klausa WHERE.',
                en: '`UPDATE wallets SET gems = gems + 20;` is missing its WHERE filter.',
              },
            },
            {
              id: 'sql_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan prinsip ACID transaksi database dengan maknanya.',
                en: 'Match each ACID database guarantee with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'Atomicity', right: { id: "Semua langkah berhasil bersama atau batal seluruhnya", en: "All statements succeed together or roll back completely" } },
                { id: 'p2', left: 'Isolation', right: { id: "Transaksi serentak tidak saling melihat data setengah jadi", en: "Concurrent transactions never read half-written state" } },
                { id: 'p3', left: 'Durability', right: { id: "Data hasil COMMIT tetap tersimpan meski listrik padam", en: "Committed data survives restarts or power loss" } },
              ],
              conceptHint: {
                id: 'Atomic = tak terpecah, Isolation = terpisah antar transaksi, Durability = tahan crash.',
                en: 'Atomic = all-or-nothing, Isolation = concurrency safety, Durability = crash persistence.',
              },
              explanation: {
                id: 'ACID adalah alasan utama database relasional dipercaya untuk transaksi finansial dan progres penting.',
                en: 'ACID guarantees are why relational databases power financial and mission-critical systems.',
              },
              mistake_diagnosis: {
                id: 'Durability menjamin data COMMIT bertahan setelah restart/crash, bukan soal transaksi serentak.',
                en: 'Durability guarantees committed writes survive crashes rather than isolating concurrency.',
              },
            },
            {
              id: 'sql_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan titik simpan di tengah transaksi besar agar bisa rollback sebagian tanpa membatalkan semuanya.',
                en: 'Create a mid-transaction marker allowing partial rollback without aborting the entire transaction.',
              },
              codeBefore: '',
              codeAfter: ' before_bonus;\n-- Jika gagal: ROLLBACK TO before_bonus;',
              options: ['SAVEPOINT', 'CHECKPOINT', 'BOOKMARK', 'SNAPSHOT'],
              correctAnswer: 'SAVEPOINT',
              conceptHint: {
                id: 'Standar SQL untuk membuat penanda rollback parsial bernama SAVEPOINT.',
                en: 'Standard SQL defines partial rollback markers with SAVEPOINT.',
              },
              explanation: {
                id: 'SAVEPOINT memungkinkan pemulihan langkah opsional tanpa mengulang transaksi dari awal.',
                en: 'SAVEPOINT enables recovering from optional sub-steps without restarting the transaction.',
              },
              mistake_diagnosis: {
                id: 'CHECKPOINT dipakai untuk penulisan log disk; di dalam transaksi gunakan SAVEPOINT.',
                en: 'CHECKPOINT flushes WAL logs; partial transaction markers use SAVEPOINT.',
              },
            },
          ],
        },
        {
          id: 'sql_u6_l2',
          title: { id: 'Views, Upsert & ON CONFLICT', en: 'Views, Upsert & ON CONFLICT' },
          subtitle: {
            id: 'Menyederhanakan query berulang dengan VIEW dan melakukan sisip-atau-perbarui atomik (UPSERT).',
            en: 'Simplify repeated queries with VIEWs and perform atomic insert-or-update (UPSERT).',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah DDL untuk membuat VIEW bernama active_courses.',
                en: 'Arrange the DDL blocks to create a VIEW named active_courses.',
              },
              blocks: ['CREATE VIEW', 'active_courses', 'AS', 'SELECT id, title FROM courses WHERE active = true;'],
              correctOrder: ['CREATE VIEW', 'active_courses', 'AS', 'SELECT id, title FROM courses WHERE active = true;'],
              conceptHint: {
                id: 'Sintaks VIEW: CREATE VIEW nama AS SELECT ...;.',
                en: 'VIEW syntax: CREATE VIEW name AS SELECT ...;.',
              },
              explanation: {
                id: 'VIEW menyajikan abstraksi bersih dan dapat membatasi kolom sensitif yang terlihat aplikasi.',
                en: 'VIEWs expose clean abstractions and can hide sensitive columns from consumers.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah CREATE VIEW active_courses AS SELECT ...;.',
                en: 'The valid statement is CREATE VIEW active_courses AS SELECT ...;.',
              },
            },
            {
              id: 'sql_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks UPSERT PostgreSQL/SQLite agar memperbarui bintang bila pelajaran sudah pernah selesai.',
                en: 'Complete the PostgreSQL/SQLite UPSERT clause updating stars if the lesson was already completed.',
              },
              codeBefore: 'INSERT INTO progress (user_id, lesson_id, stars)\nVALUES (1, 10, 3)\nON ',
              codeAfter: ' (user_id, lesson_id)\nDO UPDATE SET stars = EXCLUDED.stars;',
              options: ['CONFLICT', 'DUPLICATE', 'ERROR', 'MATCH'],
              correctAnswer: 'CONFLICT',
              conceptHint: {
                id: 'PostgreSQL dan SQLite memakai klausa `ON CONFLICT (kolom) DO UPDATE`.',
                en: 'PostgreSQL and SQLite use `ON CONFLICT (cols) DO UPDATE`.',
              },
              explanation: {
                id: 'ON CONFLICT mencegah race condition antara pengecekan SELECT lalu INSERT/UPDATE terpisah.',
                en: 'ON CONFLICT eliminates race conditions between separate SELECT and INSERT/UPDATE calls.',
              },
              mistake_diagnosis: {
                id: 'ON DUPLICATE KEY adalah sintaks MySQL; klausa `... (cols) DO UPDATE` memakai ON CONFLICT.',
                en: 'The `... (cols) DO UPDATE` syntax uses ON CONFLICT.',
              },
            },
            {
              id: 'sql_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru memakai nama tabel baru alih-alih EXCLUDED saat merujuk nilai baru di UPSERT.',
                en: 'Tap the line referencing the wrong row instead of EXCLUDED inside an UPSERT DO UPDATE.',
              },
              codeLines: [
                'INSERT INTO stats (user_id, xp) VALUES (7, 50)',
                'ON CONFLICT (user_id) DO UPDATE',
                'SET xp = stats.xp + stats.xp;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Untuk menambahkan 50 (nilai yang hendak disisipkan), rujuk `EXCLUDED.xp`, bukan `stats.xp` dua kali.',
                en: 'To add the incoming 50 XP, reference `EXCLUDED.xp` rather than doubling `stats.xp`.',
              },
              explanation: {
                id: '`SET xp = stats.xp + EXCLUDED.xp` menambahkan nilai baru 50 ke saldo lama secara tepat.',
                en: '`SET xp = stats.xp + EXCLUDED.xp` accurately adds the incoming 50 to existing XP.',
              },
              mistake_diagnosis: {
                id: 'Baris `SET xp = stats.xp + stats.xp;` menggandakan XP lama alih-alih menambah EXCLUDED.xp.',
                en: '`SET xp = stats.xp + stats.xp;` doubles old XP instead of adding EXCLUDED.xp.',
              },
            },
            {
              id: 'sql_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan objek dan teknik SQL berikut dengan keunggulannya.',
                en: 'Match each SQL feature with its practical advantage.',
              },
              pairs: [
                { id: 'p1', left: 'VIEW', right: { id: "Selalu menampilkan data terbaru tanpa menyimpan salinan", en: "Always queries live data without storing a copy" } },
                { id: 'p2', left: 'MATERIALIZED VIEW', right: { id: "Menyimpan cache hasil query berat di disk", en: "Persists cached results of expensive queries on disk" } },
                { id: 'p3', left: 'ON CONFLICT DO NOTHING', right: { id: "Mengabaikan sisipan duplikat tanpa error", en: "Silently ignores duplicate inserts without error" } },
              ],
              conceptHint: {
                id: 'VIEW virtual selalu segar, MATERIALIZED VIEW menyimpan cache hasil, DO NOTHING mengabaikan duplikat.',
                en: 'Regular VIEWs stay live, MATERIALIZED VIEWs cache snapshots, DO NOTHING ignores duplicates.',
              },
              explanation: {
                id: 'Materialized View mempercepat dashboard laporan besar yang tidak butuh pembaruan per milidetik.',
                en: 'Materialized Views dramatically speed up heavy analytics dashboards.',
              },
              mistake_diagnosis: {
                id: 'VIEW biasa tidak menyimpan data di disk; MATERIALIZED VIEW yang menyimpan cache hasil.',
                en: 'Standard VIEWs store no data; MATERIALIZED VIEWs persist cached query output.',
              },
            },
            {
              id: 'sql_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Kembalikan ID baris yang baru saja disisipkan tanpa melakukan query SELECT kedua.',
                en: 'Return the newly generated row ID directly from INSERT without a second SELECT.',
              },
              codeBefore: "INSERT INTO learners (name) VALUES ('Raka') ",
              codeAfter: ' id;',
              options: ['RETURNING', 'OUTPUT', 'YIELD', 'SELECT'],
              correctAnswer: 'RETURNING',
              conceptHint: {
                id: 'PostgreSQL dan SQLite modern mendukung klausa RETURNING di akhir INSERT/UPDATE/DELETE.',
                en: 'PostgreSQL and modern SQLite support RETURNING at the end of INSERT/UPDATE/DELETE.',
              },
              explanation: {
                id: 'RETURNING id menghemat satu round-trip jaringan ke database setiap kali membuat entitas baru.',
                en: 'RETURNING id eliminates an extra database round-trip after every write.',
              },
              mistake_diagnosis: {
                id: 'Gunakan klausa standar PostgreSQL/SQLite yaitu RETURNING.',
                en: 'Use the RETURNING clause supported by PostgreSQL and SQLite.',
              },
            },
          ],
        },
        {
          id: 'sql_u6_l3',
          title: { id: 'Query Tuning & EXPLAIN Plan', en: 'Query Tuning & EXPLAIN Plans' },
          subtitle: {
            id: 'Membaca EXPLAIN ANALYZE, menghindari SELECT *, dan merancang pagination keyset yang cepat.',
            en: 'Read EXPLAIN ANALYZE plans, avoid SELECT *, and build fast keyset pagination.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah untuk mengukur rencana dan waktu eksekusi nyata dari query SELECT.',
                en: 'Arrange the blocks to inspect both the query plan and actual runtime timings.',
              },
              blocks: ['EXPLAIN', 'ANALYZE', 'SELECT id FROM users', 'WHERE email = $1;'],
              correctOrder: ['EXPLAIN', 'ANALYZE', 'SELECT id FROM users', 'WHERE email = $1;'],
              conceptHint: {
                id: 'Tambahkan EXPLAIN ANALYZE tepat di depan query SELECT.',
                en: 'Prefix EXPLAIN ANALYZE directly ahead of the SELECT statement.',
              },
              explanation: {
                id: 'EXPLAIN ANALYZE menjalankan query dan menampilkan waktu riil serta apakah Index Scan dipakai.',
                en: 'EXPLAIN ANALYZE runs the query and reports actual timings plus Index vs Seq Scans.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah EXPLAIN ANALYZE SELECT id FROM users WHERE email = $1;.',
                en: 'The valid command is EXPLAIN ANALYZE SELECT id FROM users WHERE email = $1;.',
              },
            },
            {
              id: 'sql_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan klausa pencarian EXISTS yang langsung berhenti begitu menemukan satu kecocokan.',
                en: 'Use the short-circuiting predicate that stops scanning as soon as one match is found.',
              },
              codeBefore: 'SELECT name FROM users u\nWHERE ',
              codeAfter: ' (SELECT 1 FROM completions c WHERE c.user_id = u.id);',
              options: ['EXISTS', 'COUNT', 'ANY_ROW', 'HAS'],
              correctAnswer: 'EXISTS',
              conceptHint: {
                id: 'EXISTS tidak perlu menghitung seluruh baris; ia berhenti pada baris pertama yang cocok.',
                en: 'EXISTS stops immediately on the first matching row without counting everything.',
              },
              explanation: {
                id: 'WHERE EXISTS (SELECT 1 ...) sering kali jauh lebih cepat daripada COUNT(*) > 0 atau IN pada tabel besar.',
                en: 'WHERE EXISTS (SELECT 1 ...) frequently outperforms COUNT(*) > 0 on large tables.',
              },
              mistake_diagnosis: {
                id: 'HAS dan ANY_ROW bukan kata kunci SQL; gunakan EXISTS.',
                en: 'HAS and ANY_ROW are not SQL keywords; use EXISTS.',
              },
            },
            {
              id: 'sql_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat pencarian wildcard tidak bisa memanfaatkan B-Tree index standar.',
                en: 'Tap the line whose leading wildcard disables standard B-Tree index lookups.',
              },
              codeLines: [
                '-- B-Tree index ada di kolom username',
                'SELECT id, username FROM users',
                "WHERE username LIKE '%loop'",
                'LIMIT 10;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: "Wildcard `%` di AWAL pola (`'%loop'`) memaksa database memindai setiap baris karena awalan tidak diketahui.",
                en: "A leading `%` wildcard (`'%loop'`) cannot use a standard B-Tree prefix index.",
              },
              explanation: {
                id: "Pola akhiran seperti `'bit%'` bisa memakai B-Tree index, sedangkan `'%loop'` memerlukan trigram/full-text index.",
                en: "Prefix patterns like `'bit%'` use B-Tree indexes; leading `%` requires trigram or full-text indexing.",
              },
              mistake_diagnosis: {
                id: "Periksa baris `WHERE username LIKE '%loop'` yang diawali `%`.",
                en: "Look at `WHERE username LIKE '%loop'`, which starts with a leading `%`.",
              },
            },
            {
              id: 'sql_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik optimasi SQL dengan alasannya.',
                en: 'Match each SQL performance technique with why it works.',
              },
              pairs: [
                { id: 'p1', left: 'WHERE id > last_id LIMIT 20', right: { id: "Keyset pagination tetap cepat di halaman 10.000", en: "Keyset pagination stays fast even at page 10,000" } },
                { id: 'p2', left: 'Covering Index', right: { id: "Index-Only Scan tanpa perlu membuka tabel utama", en: "Index-Only Scan avoiding main table heap reads" } },
                { id: 'p3', left: 'SELECT id, title (bukan *)', right: { id: "Mengurangi I/O disk dan transfer jaringan", en: "Reduces disk I/O and network payload size" } },
              ],
              conceptHint: {
                id: 'Keyset menghindari OFFSET besar, Covering Index memuat semua kolom query, hindari SELECT *.',
                en: 'Keyset avoids deep OFFSET scans, covering indexes skip table reads, projecting columns saves I/O.',
              },
              explanation: {
                id: 'OFFSET 100000 memaksa database membaca dan membuang 100 ribu baris; keyset pagination langsung melompat O(log n).',
                en: 'Deep OFFSET scans and discards thousands of rows; keyset pagination jumps directly in O(log n).',
              },
              mistake_diagnosis: {
                id: 'Covering Index mengizinkan Index-Only Scan karena seluruh kolom yang dipilih sudah ada di dalam index.',
                en: 'A Covering Index enables Index-Only Scans without fetching heap table pages.',
              },
            },
            {
              id: 'sql_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan klausa partial index PostgreSQL agar hanya mengindeks baris yang belum dihapus (hemat ruang).',
                en: 'Add the partial index filter so only active rows are indexed, saving disk and memory.',
              },
              codeBefore: 'CREATE INDEX idx_active_users ON users (email)\n',
              codeAfter: ' deleted_at IS NULL;',
              options: ['WHERE', 'WHEN', 'IF', 'FILTER'],
              correctAnswer: 'WHERE',
              conceptHint: {
                id: 'Partial index menambahkan klausa penyaring standar SQL di akhir CREATE INDEX.',
                en: 'Partial indexes append a standard SQL filter clause to CREATE INDEX.',
              },
              explanation: {
                id: 'Partial index jauh lebih kecil dan cepat diperbarui karena mengabaikan jutaan baris arsip.',
                en: 'Partial indexes stay tiny and fast by excluding archived or deleted rows.',
              },
              mistake_diagnosis: {
                id: 'Partial index di PostgreSQL dan SQLite memakai klausa WHERE.',
                en: 'PostgreSQL and SQLite partial indexes use WHERE.',
              },
            },
          ],
        },
        {
          id: 'sql_u6_l4',
          title: { id: 'Ujian Unit 6: Transaksi ACID & Optimasi', en: 'Unit 6 Checkpoint: ACID & Query Tuning' },
          subtitle: {
            id: 'Uji keterampilan transaksi ACID, VIEW, UPSERT ON CONFLICT, dan EXPLAIN tuning.',
            en: 'Test your mastery of ACID transactions, VIEWs, ON CONFLICT upserts, and EXPLAIN tuning.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query keyset pagination yang mengambil 20 baris sesudah cursor terakhir.',
                en: 'Arrange the keyset pagination query fetching 20 rows after the last cursor ID.',
              },
              blocks: ['SELECT id, title', 'FROM lessons', 'WHERE id > 40', 'ORDER BY id ASC', 'LIMIT 20;'],
              correctOrder: ['SELECT id, title', 'FROM lessons', 'WHERE id > 40', 'ORDER BY id ASC', 'LIMIT 20;'],
              conceptHint: {
                id: 'Urutan klausa SQL: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.',
                en: 'Standard SQL clause order: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.',
              },
              explanation: {
                id: 'WHERE id > 40 ORDER BY id ASC LIMIT 20 memanfaatkan primary key index secara instan.',
                en: 'WHERE id > 40 ORDER BY id ASC LIMIT 20 seeks the primary key index instantaneously.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: SELECT id, title -> FROM lessons -> WHERE id > 40 -> ORDER BY id ASC -> LIMIT 20;.',
                en: 'Order: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.',
              },
            },
            {
              id: 'sql_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Abaikan baris duplikat dengan aman saat mengimpor kumpulan lencana pengguna.',
                en: 'Safely ignore duplicate badge inserts during a batch import.',
              },
              codeBefore: 'INSERT INTO user_badges (user_id, badge_id) VALUES (1, 9)\nON CONFLICT DO ',
              codeAfter: ';',
              options: ['NOTHING', 'SKIP', 'IGNORE', 'PASS'],
              correctAnswer: 'NOTHING',
              conceptHint: {
                id: 'Pasangan ON CONFLICT untuk diam-diam melewati konflik tanpa error adalah DO NOTHING.',
                en: 'The ON CONFLICT action silently skipping duplicates is DO NOTHING.',
              },
              explanation: {
                id: 'ON CONFLICT DO NOTHING menjadikan proses impor bersifat idempoten dan aman diulang.',
                en: 'ON CONFLICT DO NOTHING makes import scripts cleanly idempotent.',
              },
              mistake_diagnosis: {
                id: 'PostgreSQL dan SQLite memakai `ON CONFLICT DO NOTHING`, bukan `DO SKIP`.',
                en: 'PostgreSQL and SQLite use `ON CONFLICT DO NOTHING`, not `DO SKIP`.',
              },
            },
            {
              id: 'sql_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengunci seluruh tabel atau lupa COMMIT sehingga transaksi menggantung.',
                en: 'Tap the line that wraps an indexed column in LOWER(), disabling a standard B-Tree email index.',
              },
              codeLines: [
                '-- Index biasa ada di kolom email (tanpa expression index)',
                'SELECT id FROM users',
                "WHERE LOWER(email) = 'ada@bitloop.dev'",
                'LIMIT 1;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Fungsi LOWER(email) tidak cocok dengan index mentah pada kolom email kecuali ada index ekspresi.',
                en: 'Calling LOWER(email) bypasses a plain B-Tree index on email unless an expression index exists.',
              },
              explanation: {
                id: 'Simpan email dalam huruf kecil ternormalisasi atau buat expression index `ON users (LOWER(email))`.',
                en: 'Store normalized lowercase emails or define an expression index `ON users (LOWER(email))`.',
              },
              mistake_diagnosis: {
                id: "Baris `WHERE LOWER(email) = ...` mencegah B-Tree index biasa dipakai.",
                en: "`WHERE LOWER(email) = ...` disables a plain index on email.",
              },
            },
            {
              id: 'sql_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan perintah manajemen transaksi dengan fungsinya.',
                en: 'Match each transaction control statement with its function.',
              },
              pairs: [
                { id: 'p1', left: 'BEGIN', right: { id: "Memulai blok transaksi atomik baru", en: "Starts a new atomic transaction block" } },
                { id: 'p2', left: 'COMMIT', right: { id: "Menyimpan permanen seluruh mutasi transaksi", en: "Permanently persists all transaction writes" } },
                { id: 'p3', left: 'ROLLBACK', right: { id: "Membatalkan semua perubahan yang belum dikomit", en: "Reverts all uncommitted writes in the transaction" } },
              ],
              conceptHint: {
                id: 'BEGIN memulai, COMMIT menyimpan permanen, ROLLBACK membatalkan.',
                en: 'BEGIN starts, COMMIT persists, ROLLBACK reverts.',
              },
              explanation: {
                id: 'Tiga perintah inti ini menjaga integritas data pada setiap transaksi database.',
                en: 'These three core commands uphold transactional data integrity.',
              },
              mistake_diagnosis: {
                id: 'COMMIT menyimpan permanen; ROLLBACK membatalkan seluruh perubahan transaksi.',
                en: 'COMMIT saves permanently; ROLLBACK cancels uncommitted writes.',
              },
            },
            {
              id: 'sql_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Kunci baris dompet yang sedang dibaca di dalam transaksi agar dua transfer bersamaan tidak race condition.',
                en: 'Lock the selected wallet row inside a transaction to prevent concurrent withdrawal race conditions.',
              },
              codeBefore: 'SELECT gems FROM wallets WHERE user_id = 1 FOR ',
              codeAfter: ';',
              options: ['UPDATE', 'LOCK', 'WRITE', 'EXCLUSIVE'],
              correctAnswer: 'UPDATE',
              conceptHint: {
                id: 'Row-level pessimistic locking di SQL memakai akhiran `FOR UPDATE`.',
                en: 'Standard SQL row-level pessimistic locking appends `FOR UPDATE`.',
              },
              explanation: {
                id: 'SELECT ... FOR UPDATE mengunci baris tersebut hingga COMMIT/ROLLBACK sehingga transaksi lain menunggu rapi.',
                en: 'SELECT ... FOR UPDATE holds a row lock until COMMIT/ROLLBACK, preventing double-spend bugs.',
              },
              mistake_diagnosis: {
                id: 'Sintaks penguncian baris standar SQL adalah `SELECT ... FOR UPDATE`.',
                en: 'Standard SQL row locking is `SELECT ... FOR UPDATE`.',
              },
            },
            {
              id: 'sql_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query SELECT menggunakan EXISTS untuk mengecek pengguna dengan minimal satu lencana.',
                en: 'Arrange the SELECT query using EXISTS to find users holding at least one badge.',
              },
              blocks: ['SELECT u.id', 'FROM users u', 'WHERE EXISTS', '(SELECT 1 FROM user_badges b WHERE b.user_id = u.id);'],
              correctOrder: ['SELECT u.id', 'FROM users u', 'WHERE EXISTS', '(SELECT 1 FROM user_badges b WHERE b.user_id = u.id);'],
              conceptHint: {
                id: 'Letakkan subquery `(SELECT 1 ...)` langsung setelah `WHERE EXISTS`.',
                en: 'Place the correlated subquery `(SELECT 1 ...)` directly after `WHERE EXISTS`.',
              },
              explanation: {
                id: 'Semi-join EXISTS cepat karena berhenti memindai segera sesudah lencana pertama ditemukan.',
                en: 'An EXISTS semi-join short-circuits as soon as the first badge row matches.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: SELECT u.id -> FROM users u -> WHERE EXISTS -> (SELECT 1 ...);.',
                en: 'Order: SELECT u.id -> FROM users u -> WHERE EXISTS -> (SELECT 1 ...);.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u7',
      title: { id: 'Analitik Relasional, Recursive CTE & Ujian Final', en: 'Relational Analytics, Recursive CTEs & Final Boss' },
      description: {
        id: 'Menguasai CTE berantai, Recursive CTE hierarki, moving average window frame, dan Ujian Final SQL.',
        en: 'Master chained CTEs, hierarchical Recursive CTEs, moving-average frames, and the SQL Final Boss.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 7: Analitik SQL Master', en: 'Unit 7 Cheat Sheet: Master SQL Analytics' },
        rules: [
          {
            title: { id: 'Moving Average 7 Hari', en: '7-Day Moving Average' },
            syntax: 'AVG(xp) OVER (\n  ORDER BY day\n  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n)',
            description: {
              id: 'Menghitung rata-rata bergeser dalam jendela 7 baris terakhir secara presisi.',
              en: 'Computes a precise rolling 7-row moving average.',
            },
          },
          {
            title: { id: 'Recursive CTE Hierarki', en: 'Hierarchical Recursive CTE' },
            syntax: 'WITH RECURSIVE tree AS (\n  SELECT id, parent_id, 1 AS depth FROM nodes WHERE parent_id IS NULL\n  UNION ALL\n  SELECT n.id, n.parent_id, t.depth + 1\n  FROM nodes n JOIN tree t ON n.parent_id = t.id\n)\nSELECT * FROM tree;',
            description: {
              id: 'Menjelajahi pohon kategori atau prasyarat kursus dengan kedalaman bebas.',
              en: 'Traverses category trees or course prerequisite graphs of arbitrary depth.',
            },
          },
          {
            title: { id: 'Top-N per Grup', en: 'Top-N per Group' },
            syntax: 'WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY lang ORDER BY xp DESC) AS rn\n  FROM scores\n)\nSELECT * FROM ranked WHERE rn <= 3;',
            description: {
              id: 'Mengambil tepat 3 skor teratas untuk setiap bahasa pemrograman dalam satu query.',
              en: 'Fetches the top 3 scores for every programming language in one query.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: 'AVG(xp) OVER (\n  ORDER BY day\n  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n)',
      },
      lessons: [
        {
          id: 'sql_u7_l1',
          title: { id: 'Window Frame & Moving Average', en: 'Window Frames & Moving Averages' },
          subtitle: {
            id: 'Mengatur batas bingkai ROWS BETWEEN untuk menghitung rata-rata bergeser dan pangsa persentase.',
            en: 'Configure ROWS BETWEEN window frames for rolling averages and percentage shares.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'sql_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun klausa bingkai jendela untuk 3 hari terakhir (2 baris sebelumnya hingga baris saat ini).',
                en: 'Arrange the window frame covering the last 3 rows (2 preceding through current row).',
              },
              blocks: ['ROWS', 'BETWEEN', '2 PRECEDING', 'AND', 'CURRENT ROW'],
              correctOrder: ['ROWS', 'BETWEEN', '2 PRECEDING', 'AND', 'CURRENT ROW'],
              conceptHint: {
                id: 'Batas jendela fisik memakai pola `ROWS BETWEEN batas_awal AND batas_akhir`.',
                en: 'Physical row frames follow `ROWS BETWEEN start_bound AND end_bound`.',
              },
              explanation: {
                id: '2 PRECEDING AND CURRENT ROW mencakup tepat 3 baris berturut-turut untuk moving average 3 hari.',
                en: '2 PRECEDING AND CURRENT ROW spans exactly 3 rows for a 3-day moving average.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.',
                en: 'The valid frame clause is ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.',
              },
            },
            {
              id: 'sql_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Hitung persentase kontribusi XP tiap kursus terhadap total seluruh kursus memakai OVER().',
                en: 'Compute each course XP share against the grand total using an empty OVER() window.',
              },
              codeBefore: 'SELECT lang, xp * 100.0 / SUM(xp) ',
              codeAfter: ' () AS pct\nFROM course_totals;',
              options: ['OVER', 'BY', 'WINDOW', 'ACROSS'],
              correctAnswer: 'OVER',
              conceptHint: {
                id: 'SUM(xp) OVER () tanpa PARTITION menjumlahkan seluruh hasil query sekaligus.',
                en: 'SUM(xp) OVER () with empty parentheses computes the grand total across all rows.',
              },
              explanation: {
                id: 'Memakai 100.0 mencegah pembagian integer dan OVER () memberi penyebut total global tanpa subquery.',
                en: 'Multiplying by 100.0 avoids integer division while OVER () gives the grand total inline.',
              },
              mistake_diagnosis: {
                id: 'Setiap window function selalu memakai kata kunci OVER sebelum tanda kurung.',
                en: 'Every window function requires the OVER keyword before its parentheses.',
              },
            },
            {
              id: 'sql_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru memakai pembagian integer (xp / total) sehingga hasilnya selalu 0.',
                en: 'Tap the line performing integer division (xp / total) that silently truncates percentages to 0.',
              },
              codeLines: [
                'SELECT lang,',
                '  xp / SUM(xp) OVER () * 100 AS share_pct',
                'FROM course_totals;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Di PostgreSQL dan SQLite, membagi dua integer (50 / 200) menghasilkan 0 sebelum dikali 100.',
                en: 'In PostgreSQL and SQLite, integer 50 / 200 truncates to 0 before multiplying by 100.',
              },
              explanation: {
                id: 'Kalikan dulu dengan `100.0` (desimal) sebelum membagi: `xp * 100.0 / SUM(xp) OVER ()`.',
                en: 'Multiply by decimal `100.0` first: `xp * 100.0 / SUM(xp) OVER ()`.',
              },
              mistake_diagnosis: {
                id: 'Baris `xp / SUM(xp) OVER () * 100` terpotong jadi 0 akibat pembagian integer lebih dulu.',
                en: '`xp / SUM(xp) OVER () * 100` truncates to 0 because integer division runs first.',
              },
            },
            {
              id: 'sql_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan batas bingkai jendela SQL dengan cakupannya.',
                en: 'Match each SQL window frame bound with its scope.',
              },
              pairs: [
                { id: 'p1', left: 'UNBOUNDED PRECEDING', right: { id: "Mulai dari baris paling pertama di partisi", en: "Starts from the very first row of the partition" } },
                { id: 'p2', left: 'CURRENT ROW', right: { id: "Tepat pada posisi baris yang sedang dihitung", en: "Exact position of the current row being evaluated" } },
                { id: 'p3', left: 'UNBOUNDED FOLLOWING', right: { id: "Hingga baris paling terakhir di partisi", en: "Extends to the very last row of the partition" } },
              ],
              conceptHint: {
                id: 'PRECEDING berarti sebelum, FOLLOWING berarti sesudah, UNBOUNDED berarti tanpa batas.',
                en: 'PRECEDING looks back, FOLLOWING looks ahead, UNBOUNDED stretches to partition edges.',
              },
              explanation: {
                id: 'Frame `UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` dibutuhkan agar LAST_VALUE() membaca akhir partisi.',
                en: '`UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` lets LAST_VALUE() see the whole partition.',
              },
              mistake_diagnosis: {
                id: 'UNBOUNDED FOLLOWING mengarah ke akhir partisi, sedangkan UNBOUNDED PRECEDING ke awal.',
                en: 'UNBOUNDED FOLLOWING extends to the partition end; PRECEDING starts at the beginning.',
              },
            },
            {
              id: 'sql_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Bagi daftar pelajar menjadi 4 kuartil (kelompok 25%) berdasarkan total XP.',
                en: 'Bucket learners into 4 equal quartiles (top 25% to bottom 25%) by total XP.',
              },
              codeBefore: 'SELECT name, ',
              codeAfter: '(4) OVER (ORDER BY xp DESC) AS quartile\nFROM users;',
              options: ['NTILE', 'BUCKET', 'QUARTILE', 'DIVIDE'],
              correctAnswer: 'NTILE',
              conceptHint: {
                id: 'Fungsi jendela standar SQL untuk membagi baris ke dalam N kelompok rata bernama NTILE(n).',
                en: 'The standard SQL window function splitting rows into N equal buckets is NTILE(n).',
              },
              explanation: {
                id: 'NTILE(4) memberi angka 1 sampai 4 untuk segmentasi analitik cepat.',
                en: 'NTILE(4) labels rows 1 through 4 for instant quartile segmentation.',
              },
              mistake_diagnosis: {
                id: 'BUCKET dan QUARTILE bukan fungsi standar SQL; gunakan NTILE(4).',
                en: 'BUCKET and QUARTILE are not standard SQL; use NTILE(4).',
              },
            },
          ],
        },
        {
          id: 'sql_u7_l2',
          title: { id: 'Recursive CTE & Data Hierarki', en: 'Recursive CTEs & Hierarchical Data' },
          subtitle: {
            id: 'Menulis WITH RECURSIVE dengan anchor member dan recursive member untuk pohon serta deret.',
            en: 'Write WITH RECURSIVE queries with anchor and recursive members for trees and series.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'sql_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun header CTE rekursif untuk menghasilkan deret angka 1 sampai 7.',
                en: 'Arrange the recursive CTE header generating numbers 1 through 7.',
              },
              blocks: ['WITH', 'RECURSIVE', 'nums(n)', 'AS', '(', 'SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 7', ')'],
              correctOrder: ['WITH', 'RECURSIVE', 'nums(n)', 'AS', '(', 'SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 7', ')'],
              conceptHint: {
                id: 'CTE rekursif selalu dimulai dengan WITH RECURSIVE nama(kolom) AS (...).',
                en: 'Recursive CTEs always begin with WITH RECURSIVE name(cols) AS (...).',
              },
              explanation: {
                id: 'Anchor SELECT 1 memulai deret, lalu UNION ALL menambah n + 1 hingga kondisi WHERE n < 7 berhenti.',
                en: 'The anchor SELECT 1 seeds the sequence and UNION ALL increments until WHERE n < 7 stops it.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: WITH RECURSIVE nums(n) AS ( SELECT 1 UNION ALL ... ).',
                en: 'Order: WITH RECURSIVE nums(n) AS ( SELECT 1 UNION ALL ... ).',
              },
            },
            {
              id: 'sql_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator yang menggabungkan anchor member dan recursive member di dalam WITH RECURSIVE.',
                en: 'Choose the set operator joining the anchor member and recursive member in WITH RECURSIVE.',
              },
              codeBefore: 'WITH RECURSIVE tree AS (\n  SELECT id, parent_id FROM units WHERE parent_id IS NULL\n  ',
              codeAfter: '\n  SELECT u.id, u.parent_id FROM units u JOIN tree t ON u.parent_id = t.id\n)',
              options: ['UNION ALL', 'INNER JOIN', 'INTERSECT', 'EXCEPT'],
              correctAnswer: 'UNION ALL',
              conceptHint: {
                id: 'Bagian dasar (anchor) dan bagian berulang digabungkan menggunakan UNION ALL (atau UNION).',
                en: 'Anchor and recursive branches combine via UNION ALL (or UNION to stop cycles).',
              },
              explanation: {
                id: 'UNION ALL menggabungkan setiap level pohon secara efisien tanpa biaya sortir tambahan.',
                en: 'UNION ALL appends each tree depth efficiently without extra deduplication overhead.',
              },
              mistake_diagnosis: {
                id: 'INTERSECT dan EXCEPT tidak sah sebagai penghubung Recursive CTE; gunakan UNION ALL.',
                en: 'INTERSECT and EXCEPT cannot link recursive CTE members; use UNION ALL.',
              },
            },
            {
              id: 'sql_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat Recursive CTE berjalan tanpa batas (infinite loop) karena lupa syarat berhenti.',
                en: 'Tap the line causing an infinite Recursive CTE loop due to a missing termination WHERE clause.',
              },
              codeLines: [
                'WITH RECURSIVE seq(n) AS (',
                '  SELECT 1',
                '  UNION ALL',
                '  SELECT n + 1 FROM seq',
                ')',
                'SELECT * FROM seq;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Tanpa `WHERE n < 10`, nilai n terus bertambah 1, 2, 3... sampai database membatalkan query.',
                en: 'Without `WHERE n < 10`, n increments forever until the database aborts execution.',
              },
              explanation: {
                id: 'Selalu sertakan syarat berhenti seperti `WHERE n < 10` atau batas `depth < 20` pada bagian rekursif.',
                en: 'Always include a termination bound like `WHERE n < 10` or `depth < 20`.',
              },
              mistake_diagnosis: {
                id: 'Baris `SELECT n + 1 FROM seq` tidak memiliki kondisi `WHERE` untuk berhenti.',
                en: '`SELECT n + 1 FROM seq` lacks a `WHERE` stop condition.',
              },
            },
            {
              id: 'sql_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan komponen Recursive CTE dengan perannya.',
                en: 'Match each Recursive CTE component with its role.',
              },
              pairs: [
                { id: 'p1', left: 'Anchor member', right: { id: "Baris akar awal yang dijalankan satu kali", en: "Initial seed rows executed once" } },
                { id: 'p2', left: 'Recursive member', right: { id: "Query yang merujuk nama CTE itu sendiri", en: "Query step referencing the CTE itself" } },
                { id: 'p3', left: 'WHERE depth < 10', right: { id: "Pengaman agar rekursi berhenti dan bebas loop tak hingga", en: "Guard ensuring recursion terminates without infinite loops" } },
              ],
              conceptHint: {
                id: 'Anchor memulai, Recursive memanggil dirinya sendiri, WHERE depth membatasi kedalaman.',
                en: 'Anchor seeds rows, Recursive self-references, WHERE depth prevents runaway loops.',
              },
              explanation: {
                id: 'Struktur tiga bagian ini memudahkan penelusuran pohon folder, komentar berantai, dan rute graf.',
                en: 'This three-part structure cleanly solves folder trees, nested threads, and graph paths.',
              },
              mistake_diagnosis: {
                id: 'Anchor member hanya dijalankan satu kali sebagai titik awal rekursi.',
                en: 'The anchor member executes once to produce the initial root rows.',
              },
            },
            {
              id: 'sql_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan operator ini (bukan UNION ALL) agar Recursive CTE otomatis menghentikan siklus graf berulang.',
                en: 'Use this operator instead of UNION ALL so a Recursive CTE automatically breaks graph cycles.',
              },
              codeBefore: 'SELECT id FROM nodes WHERE id = 1\n',
              codeAfter: '\nSELECT e.to_id FROM edges e JOIN visited v ON e.from_id = v.id',
              options: ['UNION', 'CROSS JOIN', 'APPEND', 'MERGE'],
              correctAnswer: 'UNION',
              conceptHint: {
                id: 'Versi deduplikasi dari UNION ALL langsung mengabaikan node yang sudah pernah dikunjungi.',
                en: 'The deduplicating sibling of UNION ALL discards already-visited nodes automatically.',
              },
              explanation: {
                id: 'UNION menghapus baris yang sudah ada di himpunan hasil sehingga siklus A -> B -> A langsung berhenti.',
                en: 'UNION drops previously emitted nodes so cycles like A -> B -> A terminate safely.',
              },
              mistake_diagnosis: {
                id: 'UNION (tanpa ALL) melakukan deduplikasi untuk mencegah kunjungan ulang node siklus.',
                en: 'Plain UNION deduplicates rows to stop cyclic revisiting.',
              },
            },
          ],
        },
        {
          id: 'sql_u7_l3',
          title: { id: 'Cohort, Retensi & Analitik Bisnis', en: 'Cohorts, Retention & Product Analytics' },
          subtitle: {
            id: 'Merangkai multi-CTE untuk analitik funnel, retensi pelajar, dan rasio penyelesaian kursus.',
            en: 'Chain multi-step CTEs for funnel analytics, learner retention, and completion rates.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'sql_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun dua CTE berantai dengan pemisah koma untuk menghitung ringkasan per pengguna.',
                en: 'Arrange two chained CTEs separated by a comma inside one WITH block.',
              },
              blocks: ['WITH', 'base AS (SELECT user_id, xp FROM logs),', 'totals AS (SELECT user_id, SUM(xp) AS s FROM base GROUP BY user_id)', 'SELECT * FROM totals;'],
              correctOrder: ['WITH', 'base AS (SELECT user_id, xp FROM logs),', 'totals AS (SELECT user_id, SUM(xp) AS s FROM base GROUP BY user_id)', 'SELECT * FROM totals;'],
              conceptHint: {
                id: 'Kata kunci WITH hanya ditulis satu kali di paling awal; CTE kedua cukup dipisahkan koma.',
                en: 'Write WITH only once at the top; separate subsequent CTEs with a comma.',
              },
              explanation: {
                id: 'CTE berantai mengubah query analitik rumit menjadi alur langkah demi langkah yang mudah diaudit.',
                en: 'Chained CTEs break complex analytics into readable, auditable pipeline stages.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: WITH -> base AS (...), -> totals AS (...) -> SELECT * FROM totals;.',
                en: 'Order: WITH -> base AS (...), -> totals AS (...) -> SELECT * FROM totals;.',
              },
            },
            {
              id: 'sql_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lindungi perhitungan rasio konversi dari error pembagian dengan nol memakai NULLIF.',
                en: 'Guard a conversion rate ratio from division-by-zero errors using NULLIF.',
              },
              codeBefore: 'SELECT completed * 100.0 / ',
              codeAfter: '(started, 0) AS rate_pct\nFROM funnel;',
              options: ['NULLIF', 'COALESCE', 'ISNULL', 'ZEROIF'],
              correctAnswer: 'NULLIF',
              conceptHint: {
                id: 'NULLIF(a, b) mengembalikan NULL jika a sama dengan b, sehingga pembagian menghasilkan NULL alih-alih crash.',
                en: 'NULLIF(a, b) returns NULL when a equals b, yielding NULL instead of a divide-by-zero error.',
              },
              explanation: {
                id: 'NULLIF(started, 0) adalah idiom analitik SQL terbaik agar laporan tidak gagal saat penyebut bernilai 0.',
                en: 'NULLIF(started, 0) is the gold-standard SQL guard against zero denominators.',
              },
              mistake_diagnosis: {
                id: 'COALESCE mengganti NULL menjadi angka; untuk mengubah 0 menjadi NULL gunakan NULLIF.',
                en: 'COALESCE replaces NULL; NULLIF turns a dangerous 0 into safe NULL.',
              },
            },
            {
              id: 'sql_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru menulis kata kunci WITH kedua kali saat merangkai dua CTE.',
                en: 'Tap the line wrongly repeating the WITH keyword when chaining a second CTE.',
              },
              codeLines: [
                'WITH step1 AS (SELECT id, xp FROM users),',
                'WITH step2 AS (SELECT AVG(xp) AS avg_xp FROM step1)',
                'SELECT * FROM step2;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Di SQL, kata kunci WITH hanya boleh muncul sekali sebelum CTE pertama.',
                en: 'In SQL, WITH appears only once before the first CTE.',
              },
              explanation: {
                id: 'Hapus kata `WITH` di baris kedua sehingga cukup ditulis `step2 AS (...)`.',
                en: 'Remove the duplicate `WITH` on line 2 so it reads `step2 AS (...)`.',
              },
              mistake_diagnosis: {
                id: 'Baris kedua mengulang `WITH` setelah tanda koma, yang menyebabkan syntax error.',
                en: 'Line 2 repeats `WITH` after the comma, causing a SQL syntax error.',
              },
            },
            {
              id: 'sql_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan ekspresi SQL analitik dengan masalah yang diselesaikannya.',
                en: 'Match each analytical SQL expression with the problem it solves.',
              },
              pairs: [
                { id: 'p1', left: 'NULLIF(total, 0)', right: { id: "Mencegah error division by zero pada rasio", en: "Prevents division-by-zero errors in ratios" } },
                { id: 'p2', left: 'COUNT(DISTINCT user_id)', right: { id: "Menghitung jumlah pengguna aktif unik (DAU/MAU)", en: "Counts unique active learners (DAU/MAU)" } },
                { id: 'p3', left: 'COALESCE(rate, 0)', right: { id: "Mengubah hasil NULL menjadi angka 0 rapi di laporan", en: "Turns NULL outputs into clean 0s for reports" } },
              ],
              conceptHint: {
                id: 'NULLIF untuk aman bagi 0, COUNT(DISTINCT ...) untuk pengguna unik, COALESCE untuk tampilan default 0.',
                en: 'NULLIF guards division, COUNT(DISTINCT) counts unique users, COALESCE formats NULL as 0.',
              },
              explanation: {
                id: 'Kombinasi `COALESCE(num * 100.0 / NULLIF(den, 0), 0)` adalah rumus persentase paling aman di SQL.',
                en: '`COALESCE(num * 100.0 / NULLIF(den, 0), 0)` is the safest percentage formula in SQL.',
              },
              mistake_diagnosis: {
                id: 'COUNT(DISTINCT user_id) menghitung jumlah pengguna unik meski mereka belajar berkali-kali.',
                en: 'COUNT(DISTINCT user_id) counts unique learners even with multiple daily events.',
              },
            },
            {
              id: 'sql_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan klausa FILTER modern PostgreSQL/SQLite untuk menghitung jumlah pelajar aktif secara bersih.',
                en: 'Use the modern PostgreSQL/SQLite FILTER clause for clean conditional aggregation.',
              },
              codeBefore: 'SELECT COUNT(*) ',
              codeAfter: ' (WHERE stars = 3) AS perfect_count\nFROM completions;',
              options: ['FILTER', 'IF', 'HAVING', 'MATCH'],
              correctAnswer: 'FILTER',
              conceptHint: {
                id: 'Standar SQL:2003 menyediakan `COUNT(*) FILTER (WHERE kondisi)` yang lebih rapi dari CASE WHEN.',
                en: 'SQL:2003 provides `COUNT(*) FILTER (WHERE cond)` as a cleaner alternative to CASE WHEN.',
              },
              explanation: {
                id: 'COUNT(*) FILTER (WHERE stars = 3) langsung terbaca jelas dan dioptimalkan oleh query planner.',
                en: 'COUNT(*) FILTER (WHERE stars = 3) is crisp, readable, and planner-friendly.',
              },
              mistake_diagnosis: {
                id: 'Sintaks agregasi kondisional modern memakai kata kunci FILTER sebelum (WHERE ...).',
                en: 'Modern conditional aggregation uses FILTER right before (WHERE ...).',
              },
            },
          ],
        },
        {
          id: 'sql_u7_l4',
          title: { id: 'Ujian Final SQL: Master Database & Analitik', en: 'SQL Final Boss: Database & Analytics Master' },
          subtitle: {
            id: 'Tantangan pamungkas menggabungkan JOIN, CTE, Window Function, ACID, Indeks, dan Analitik.',
            en: 'Ultimate challenge combining JOINs, CTEs, Window Functions, ACID, Indexes, and Analytics.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'sql_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query Top-1 per bahasa menggunakan CTE dan ROW_NUMBER() OVER (PARTITION BY).',
                en: 'Arrange the Top-1 per language query using a CTE and ROW_NUMBER() OVER (PARTITION BY).',
              },
              blocks: ['WITH r AS (SELECT lang, name, ROW_NUMBER() OVER (PARTITION BY lang ORDER BY xp DESC) AS rn FROM scores)', 'SELECT lang, name', 'FROM r', 'WHERE rn = 1;'],
              correctOrder: ['WITH r AS (SELECT lang, name, ROW_NUMBER() OVER (PARTITION BY lang ORDER BY xp DESC) AS rn FROM scores)', 'SELECT lang, name', 'FROM r', 'WHERE rn = 1;'],
              conceptHint: {
                id: 'Definisikan CTE r lebih dulu, lalu SELECT lang, name FROM r WHERE rn = 1;.',
                en: 'Define CTE r first, then SELECT lang, name FROM r WHERE rn = 1;.',
              },
              explanation: {
                id: 'Pola Top-N per grup ini adalah salah satu pertanyaan SQL terpenting dalam wawancara dan produksi.',
                en: 'Top-N per group with CTE + ROW_NUMBER is a flagship production and interview SQL pattern.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: WITH r AS (...) -> SELECT lang, name -> FROM r -> WHERE rn = 1;.',
                en: 'Order: WITH r AS (...) -> SELECT lang, name -> FROM r -> WHERE rn = 1;.',
              },
            },
            {
              id: 'sql_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi perhitungan persentase aman dari pembagian nol dan tampilan NULL.',
                en: 'Complete the divide-by-zero-safe percentage calculation returning 0 when denominator is 0.',
              },
              codeBefore: 'SELECT COALESCE(passed * 100.0 / ',
              codeAfter: '(attempts, 0), 0) AS pass_rate\nFROM quiz_stats;',
              options: ['NULLIF', 'IFNULL', 'ISNULL', 'CASE'],
              correctAnswer: 'NULLIF',
              conceptHint: {
                id: 'Ubah attempts bernilai 0 menjadi NULL agar pembagian aman, lalu COALESCE mengubahnya ke 0.',
                en: 'Convert 0 attempts into NULL so division never crashes, then COALESCE maps NULL to 0.',
              },
              explanation: {
                id: 'COALESCE(... / NULLIF(attempts, 0), 0) selalu menghasilkan angka bersih tanpa error runtime.',
                en: 'COALESCE(... / NULLIF(attempts, 0), 0) always emits a clean numeric percentage.',
              },
              mistake_diagnosis: {
                id: 'IFNULL mengganti NULL menjadi nilai; untuk mengubah 0 menjadi NULL gunakan NULLIF.',
                en: 'IFNULL replaces NULL; NULLIF converts 0 into NULL.',
              },
            },
            {
              id: 'sql_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar aturan GROUP BY karena menampilkan kolom title yang tidak diagregasi.',
                en: 'Tap the line violating SQL GROUP BY rules by selecting an unaggregated title column.',
              },
              codeLines: [
                'SELECT course_id, title, COUNT(*) AS hits',
                'FROM lessons',
                'GROUP BY course_id',
                'HAVING COUNT(*) > 5;',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Setiap kolom non-agregasi di SELECT (seperti title) wajib tercantum di GROUP BY atau dibungkus fungsi agregasi.',
                en: 'Every non-aggregated column in SELECT (title) must appear in GROUP BY or an aggregate.',
              },
              explanation: {
                id: 'Hapus `title` dari SELECT atau tambahkan `title` ke GROUP BY agar lulus mode SQL ketat.',
                en: 'Either remove `title` from SELECT or include it in GROUP BY for strict SQL compliance.',
              },
              mistake_diagnosis: {
                id: 'Baris SELECT mencantumkan `title` padahal GROUP BY hanya mengelompokkan `course_id`.',
                en: 'The SELECT list includes `title` while GROUP BY only groups by `course_id`.',
              },
            },
            {
              id: 'sql_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola SQL master dengan kasus dunia nyata yang paling tepat.',
                en: 'Match each master SQL pattern with its ideal real-world use case.',
              },
              pairs: [
                { id: 'p1', left: 'LEFT JOIN ... WHERE r.id IS NULL', right: { id: "Mencari pengguna yang belum punya progres", en: "Finds users who have zero progress records" } },
                { id: 'p2', left: 'BEGIN ... FOR UPDATE ... COMMIT', right: { id: "Transfer gem aman dari race condition", en: "Gem transfer protected against concurrent race conditions" } },
                { id: 'p3', left: 'WITH RECURSIVE', right: { id: "Menelusuri pohon prasyarat kursus bertingkat", en: "Traverses multi-level course prerequisite trees" } },
              ],
              conceptHint: {
                id: 'Anti-join untuk data tanpa pasangan, FOR UPDATE untuk transaksi, RECURSIVE untuk pohon.',
                en: 'Anti-join finds missing rows, FOR UPDATE locks writes, RECURSIVE traverses trees.',
              },
              explanation: {
                id: 'Menguasai ketiga pola ini menjadikan Anda siap merancang sistem data produksi yang tangguh.',
                en: 'Mastering these three patterns equips you for any production relational data challenge.',
              },
              mistake_diagnosis: {
                id: 'WITH RECURSIVE dipakai untuk data hierarki/graf, sedangkan FOR UPDATE untuk penguncian transaksi.',
                en: 'WITH RECURSIVE traverses hierarchies, whereas FOR UPDATE locks transaction rows.',
              },
            },
            {
              id: 'sql_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Hitung selisih XP hari ini dibanding hari kemarin menggunakan fungsi jendela LAG.',
                en: 'Compute day-over-day XP change using the LAG window function with a default of 0.',
              },
              codeBefore: 'SELECT day, xp - ',
              codeAfter: '(xp, 1, 0) OVER (ORDER BY day) AS delta_xp\nFROM daily_xp;',
              options: ['LAG', 'LEAD', 'SHIFT', 'DIFF'],
              correctAnswer: 'LAG',
              conceptHint: {
                id: 'Argumen kedua (1) adalah jarak 1 baris ke belakang, argumen ketiga (0) adalah nilai default hari pertama.',
                en: 'Offset 1 looks one row back, and default 0 avoids NULL on the very first day.',
              },
              explanation: {
                id: 'LAG(xp, 1, 0) membuat hari pertama tetap memiliki delta bersih tanpa menghasilkan NULL.',
                en: 'LAG(xp, 1, 0) gives day 1 a clean numeric delta instead of NULL.',
              },
              mistake_diagnosis: {
                id: 'LEAD melihat hari esok, bukan kemarin; gunakan LAG(xp, 1, 0).',
                en: 'LEAD peeks at tomorrow; yesterday requires LAG(xp, 1, 0).',
              },
            },
            {
              id: 'sql_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah UPSERT untuk mencatat atau menaikkan skor terbaik pelajaran secara atomik.',
                en: 'Arrange the atomic UPSERT keeping the highest star rating per lesson.',
              },
              blocks: ['INSERT INTO stars (u_id, l_id, s) VALUES (1, 7, 3)', 'ON CONFLICT (u_id, l_id)', 'DO UPDATE SET s = GREATEST(stars.s, EXCLUDED.s);'],
              correctOrder: ['INSERT INTO stars (u_id, l_id, s) VALUES (1, 7, 3)', 'ON CONFLICT (u_id, l_id)', 'DO UPDATE SET s = GREATEST(stars.s, EXCLUDED.s);'],
              conceptHint: {
                id: 'Urutannya: INSERT INTO ... -> ON CONFLICT (u_id, l_id) -> DO UPDATE SET s = GREATEST(...);.',
                en: 'Order: INSERT INTO ... -> ON CONFLICT (u_id, l_id) -> DO UPDATE SET s = GREATEST(...);.',
              },
              explanation: {
                id: 'GREATEST(stars.s, EXCLUDED.s) menjamin skor bintang terbaik pelajar tidak pernah turun saat mengulang pelajaran.',
                en: 'GREATEST(stars.s, EXCLUDED.s) guarantees a learner best star score never regresses on replay.',
              },
              mistake_diagnosis: {
                id: 'Letakkan ON CONFLICT sebelum DO UPDATE SET s = GREATEST(...);.',
                en: 'Place ON CONFLICT before DO UPDATE SET s = GREATEST(...);.',
              },
            },
          ],
        },
      ],
    },
  ],
};

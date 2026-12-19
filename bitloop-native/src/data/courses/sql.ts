import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { sqlExpansion } from './expansions/sqlExpansion';
import { sqlAdvanced } from './expansions/sqlAdvanced';
import { sqlMastery } from './expansions/sqlMastery';
import { sqlCapstone } from './expansions/sqlCapstone';

const baseSqlCourse: Course = {
  id: 'sql_basics',
  languageKey: 'sql',
  title: { id: 'SQL', en: 'SQL' },
  subtitle: {
    id: 'Kueri SELECT, penyaringan WHERE, agregasi GROUP BY, dan relasi tabel JOIN.',
    en: 'SELECT queries, WHERE filtering, GROUP BY aggregations, and table JOINs.',
  },
  units: [
    {
      id: 'sql_u1',
      title: { id: 'Dasar SELECT & Penyaringan', en: 'SELECT & Filtering Basics' },
      description: {
        id: 'Ambil kolom dengan SELECT, saring baris memakai WHERE, AND/OR, IN, LIKE, dan LIMIT.',
        en: 'Query columns with SELECT and filter rows using WHERE, AND/OR, IN, LIKE, and LIMIT.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 1: SELECT & WHERE',
          en: 'SQL Unit 1 Cheat Sheet: SELECT & WHERE',
        },
        rules: [
          {
            title: { id: 'Kueri Dasar SELECT', en: 'Core SELECT Query' },
            description: {
              id: 'Sebutkan kolom setelah SELECT, nama tabel setelah FROM, dan kondisi setelah WHERE.',
              en: 'List columns after SELECT, the table after FROM, and conditions after WHERE.',
            },
            syntax: 'SELECT name, score\nFROM students\nWHERE score >= 80;',
          },
          {
            title: { id: 'Pencocokan Pola LIKE & IN', en: 'LIKE Patterns & IN Lists' },
            description: {
              id: 'Gunakan LIKE dengan % untuk wildcard teks dan IN untuk mencocokkan beberapa nilai.',
              en: 'Use LIKE with % for text wildcards and IN to match a set of values.',
            },
            syntax: "SELECT name FROM users\nWHERE role IN ('admin', 'mentor')\nAND name LIKE 'A%';",
          },
          {
            title: { id: 'Nilai NULL & DISTINCT', en: 'NULL Checks & DISTINCT' },
            description: {
              id: 'Cek nilai kosong dengan IS NULL (bukan = NULL) dan hilangkan duplikat dengan DISTINCT.',
              en: 'Check missing values with IS NULL (never = NULL) and deduplicate with DISTINCT.',
            },
            syntax: 'SELECT DISTINCT city\nFROM learners\nWHERE phone IS NOT NULL;',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode:
          "SELECT id, title, xp\nFROM lessons\nWHERE language = 'python'\n  AND xp >= 25\nLIMIT 5;",
      },
      lessons: [
        {
          id: 'sql_u1_l1',
          title: { id: 'SELECT, FROM & WHERE', en: 'SELECT, FROM & WHERE' },
          subtitle: {
            id: 'Mengambil kolom tertentu dari tabel dan menyaring baris dengan WHERE.',
            en: 'Select specific columns from a table and filter rows with WHERE.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'sql_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kueri SQL untuk mengambil kolom name dari tabel students.',
                en: 'Arrange the SQL query to fetch the name column from students.',
              },
              blocks: ['students;', 'SELECT', 'FROM', 'name'],
              correctOrder: ['SELECT', 'name', 'FROM', 'students;'],
              conceptHint: {
                id: 'Urutan klausa dasar SQL selalu SELECT lalu kolom lalu FROM tabel.',
                en: 'Basic SQL clause order is always SELECT columns FROM table.',
              },
              explanation: {
                id: 'SELECT name FROM students; mengambil hanya kolom name agar kueri cepat dan efisien.',
                en: 'SELECT name FROM students; fetches only the name column efficiently.',
              },
            },
            {
              id: 'sql_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan klausa penyaring agar hanya siswa dengan score di atas 85 yang tampil.',
                en: 'Add the filter clause to show only students with score above 85.',
              },
              codeBefore: 'SELECT name FROM students ',
              codeAfter: ' score > 85;',
              options: ['WHERE', 'FILTER', 'HAVING', 'IF'],
              correctAnswer: 'WHERE',
              conceptHint: {
                id: 'Klausa SQL standar untuk menyaring baris sebelum agregasi.',
                en: 'The standard SQL clause for filtering individual rows.',
              },
              explanation: {
                id: 'WHERE menyaring setiap baris tabel berdasarkan syarat kondisi yang diberikan.',
                en: 'WHERE filters individual rows matching the given condition.',
              },
            },
            {
              id: 'sql_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris SQL yang memakai operator salah untuk memeriksa nilai NULL.',
                en: 'Tap the SQL line using the wrong operator to test for NULL.',
              },
              codeLines: [
                'SELECT name, email',
                'FROM users',
                'WHERE email = NULL;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Di SQL, perbandingan = NULL selalu menghasilkan UNKNOWN, bukan TRUE.',
                en: 'In SQL, = NULL never returns TRUE; use a special two-word check.',
              },
              explanation: {
                id: 'Baris 3 seharusnya ditulis WHERE email IS NULL; untuk mencari nilai kosong.',
                en: 'Line 3 must be WHERE email IS NULL; to match missing values.',
              },
            },
            {
              id: 'sql_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kata kunci SQL dengan kegunaannya.',
                en: 'Match each SQL keyword with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'SELECT', right: { id: 'Memilih kolom yang ditampilkan', en: 'Chooses columns to return' } },
                { id: 'p2', left: 'FROM', right: { id: 'Menentukan tabel sumber data', en: 'Specifies the source table' } },
                { id: 'p3', left: 'DISTINCT', right: { id: 'Menghapus nilai baris duplikat', en: 'Removes duplicate result rows' } },
                { id: 'p4', left: 'LIMIT', right: { id: 'Membatasi jumlah baris hasil', en: 'Caps the number of returned rows' } },
              ],
              conceptHint: {
                id: 'DISTINCT diletakkan tepat setelah SELECT.',
                en: 'DISTINCT goes immediately after SELECT.',
              },
              explanation: {
                id: 'Empat kata kunci ini membentuk sebagian besar kueri baca sehari-hari di SQL.',
                en: 'These four keywords power the majority of everyday SQL read queries.',
              },
            },
            {
              id: 'sql_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kueri agar hanya menampilkan daftar kota unik tanpa duplikasi.',
                en: 'Complete the query to return unique city names with no duplicates.',
              },
              codeBefore: 'SELECT ',
              codeAfter: ' city FROM learners;',
              options: ['DISTINCT', 'UNIQUE', 'ONLY', 'SINGLE'],
              correctAnswer: 'DISTINCT',
              conceptHint: {
                id: 'Kata kunci SQL standar untuk menghilangkan baris kembar pada hasil SELECT.',
                en: 'The standard SQL keyword removing duplicate values from SELECT output.',
              },
              explanation: {
                id: 'SELECT DISTINCT city memastikan setiap nama kota hanya muncul satu kali.',
                en: 'SELECT DISTINCT city guarantees each city appears only once.',
              },
            },
          ],
        },
        {
          id: 'sql_u1_l2',
          title: { id: 'AND, OR, IN & LIKE', en: 'AND, OR, IN & LIKE' },
          subtitle: {
            id: 'Menggabungkan syarat kompleks, pencocokan daftar nilai, dan pola teks.',
            en: 'Combine compound filters, value lists, and wildcard text matching.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'sql_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun klausa WHERE untuk memilih bahasa python atau sql dengan operator IN.',
                en: 'Arrange a WHERE clause matching python or sql using IN.',
              },
              blocks: ["('python', 'sql');", 'WHERE', 'IN', 'lang'],
              correctOrder: ['WHERE', 'lang', 'IN', "('python', 'sql');"],
              conceptHint: {
                id: 'Operator IN diletakkan di antara nama kolom dan daftar nilai dalam tanda kurung.',
                en: 'Place IN between the column name and the parenthesized value list.',
              },
              explanation: {
                id: "WHERE lang IN ('python', 'sql') jauh lebih ringkas dibandingkan banyak klausa OR.",
                en: "WHERE lang IN ('python', 'sql') is cleaner than chaining multiple OR clauses.",
              },
            },
            {
              id: 'sql_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih operator pola teks untuk mencari nama yang diawali huruf "R".',
                en: 'Choose the pattern-matching operator to find names starting with "R".',
              },
              codeBefore: "SELECT name FROM users WHERE name ",
              codeAfter: " 'R%';",
              options: ['LIKE', 'MATCH', 'REGEX', 'IN'],
              correctAnswer: 'LIKE',
              conceptHint: {
                id: 'Operator empat huruf yang bekerja bersama wildcard % dan _.',
                en: 'The four-letter SQL operator paired with % and _ wildcards.',
              },
              explanation: {
                id: "LIKE 'R%' mencocokkan semua teks yang diawali R diikuti karakter apa pun.",
                en: "LIKE 'R%' matches every string starting with R followed by any characters.",
              },
            },
            {
              id: 'sql_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang urutan klausanya terbalik sehingga invalid di SQL.',
                en: 'Tap the line with an invalid SQL clause order.',
              },
              codeLines: [
                'SELECT title, xp',
                'WHERE xp > 20',
                'FROM lessons;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Klausa FROM harus selalu muncul sebelum WHERE.',
                en: 'The FROM clause must always precede WHERE.',
              },
              explanation: {
                id: 'SQL mewajibkan urutan SELECT ... FROM ... WHERE ...; FROM tidak boleh di bawah WHERE.',
                en: 'SQL requires SELECT ... FROM ... WHERE ... order; WHERE cannot appear before FROM.',
              },
            },
            {
              id: 'sql_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan operator penyaring SQL dengan efeknya.',
                en: 'Match each SQL filter operator with its effect.',
              },
              pairs: [
                { id: 'p1', left: 'BETWEEN 10 AND 20', right: { id: 'Rentang inklusif 10 sampai 20', en: 'Inclusive range from 10 to 20' } },
                { id: 'p2', left: "LIKE '%js'", right: { id: 'Teks berakhiran js', en: 'Text ending with js' } },
                { id: 'p3', left: 'IS NOT NULL', right: { id: 'Kolom memiliki nilai terisi', en: 'Column holds a non-null value' } },
                { id: 'p4', left: "IN ('id', 'en')", right: { id: 'Cocok dengan salah satu daftar', en: 'Matches any item in the list' } },
              ],
              conceptHint: {
                id: 'BETWEEN di SQL bersifat inklusif pada batas bawah maupun batas atas.',
                en: 'SQL BETWEEN includes both the start and end boundary values.',
              },
              explanation: {
                id: 'Operator BETWEEN, LIKE, IS NOT NULL, dan IN membuat penyaringan data sangat ekspresif.',
                en: 'BETWEEN, LIKE, IS NOT NULL, and IN make SQL filtering concise and expressive.',
              },
            },
            {
              id: 'sql_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kondisi untuk memilih skor di antara 70 hingga 100 (inklusif).',
                en: 'Complete the condition selecting scores from 70 through 100 inclusive.',
              },
              codeBefore: 'SELECT * FROM quizzes WHERE score ',
              codeAfter: ' 70 AND 100;',
              options: ['BETWEEN', 'RANGE', 'WITHIN', 'FROM'],
              correctAnswer: 'BETWEEN',
              conceptHint: {
                id: 'Operator rentang SQL yang selalu berpasangan dengan kata kunci AND.',
                en: 'The SQL range operator that always pairs with AND.',
              },
              explanation: {
                id: 'score BETWEEN 70 AND 100 setara dengan score >= 70 AND score <= 100.',
                en: 'score BETWEEN 70 AND 100 is equivalent to score >= 70 AND score <= 100.',
              },
            },
          ],
        },
        {
          id: 'sql_u1_l3',
          title: { id: 'Ujian Unit 1: SELECT & WHERE', en: 'Unit 1 Checkpoint: SELECT & WHERE' },
          subtitle: {
            id: 'Uji pemahaman kueri SELECT, WHERE, DISTINCT, IN, LIKE, dan NULL.',
            en: 'Test your mastery of SELECT, WHERE, DISTINCT, IN, LIKE, and NULL checks.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kueri untuk mengambil 3 baris pertama dari kolom title di tabel courses.',
                en: 'Arrange a query fetching the first 3 rows of title from courses.',
              },
              blocks: ['LIMIT 3;', 'SELECT title', 'FROM courses'],
              correctOrder: ['SELECT title', 'FROM courses', 'LIMIT 3;'],
              conceptHint: {
                id: 'LIMIT selalu ditempatkan di bagian paling akhir kueri.',
                en: 'LIMIT always comes at the very end of the query.',
              },
              explanation: {
                id: 'SELECT title FROM courses LIMIT 3; membatasi hasil menjadi maksimal 3 baris.',
                en: 'SELECT title FROM courses LIMIT 3; caps the returned rows at 3.',
              },
            },
            {
              id: 'sql_u1_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan alias kolom agar kolom total_xp tampil dengan nama "xp".',
                en: 'Use a column alias so total_xp is displayed as "xp".',
              },
              codeBefore: 'SELECT total_xp ',
              codeAfter: ' xp FROM profiles;',
              options: ['AS', 'TO', 'ALIAS', 'NAMED'],
              correctAnswer: 'AS',
              conceptHint: {
                id: 'Kata kunci dua huruf di SQL untuk memberi nama alias kolom atau tabel.',
                en: 'The two-letter SQL keyword for renaming output columns.',
              },
              explanation: {
                id: 'SELECT total_xp AS xp memberi label kolom hasil lebih ringkas dan jelas.',
                en: 'SELECT total_xp AS xp labels the result column clearly.',
              },
            },
            {
              id: 'sql_u1_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa memberi tanda koma di antara dua kolom pada SELECT.',
                en: 'Tap the line missing a comma between two selected columns.',
              },
              codeLines: [
                'SELECT id name',
                'FROM users',
                'WHERE active = 1;',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Tanpa koma, SQL membaca kata kedua sebagai alias dari kolom pertama.',
                en: 'Without a comma, SQL treats the second word as an alias for the first column.',
              },
              explanation: {
                id: 'Baris 1 seharusnya SELECT id, name agar mengambil dua kolom terpisah.',
                en: 'Line 1 should be SELECT id, name to select two distinct columns.',
              },
            },
            {
              id: 'sql_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola LIKE dengan contoh teks yang cocok.',
                en: 'Match each LIKE pattern with a matching string.',
              },
              pairs: [
                { id: 'p1', left: "'Py%'", right: { id: "'Python'", en: "'Python'" } },
                { id: 'p2', left: "'%SQL'", right: { id: "'PostgreSQL'", en: "'PostgreSQL'" } },
                { id: 'p3', left: "'%loop%'", right: { id: "'Bitloop'", en: "'Bitloop'" } },
                { id: 'p4', left: "'C__'", right: { id: "'C++' (tepat 3 karakter)", en: "'C++' (exact 3 chars)" } },
              ],
              conceptHint: {
                id: '% mewakili nol atau banyak karakter, sedangkan _ mewakili tepat satu karakter.',
                en: '% matches zero or more characters, while _ matches exactly one character.',
              },
              explanation: {
                id: 'Memahami perbedaan wildcard % dan _ memungkinkan pencarian teks yang presisi.',
                en: 'Knowing % versus _ lets you write precise SQL text searches.',
              },
            },
            {
              id: 'sql_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kondisi agar hanya baris dengan kolom deleted_at kosong yang terpilih.',
                en: 'Complete the filter to keep only rows where deleted_at is empty (NULL).',
              },
              codeBefore: 'SELECT * FROM notes WHERE deleted_at ',
              codeAfter: ';',
              options: ['IS NULL', '= NULL', '== NULL', 'EQUALS NULL'],
              correctAnswer: 'IS NULL',
              conceptHint: {
                id: 'Selalu pakai IS NULL atau IS NOT NULL untuk menguji nilai kosong di SQL.',
                en: 'Always use IS NULL or IS NOT NULL when testing for NULL.',
              },
              explanation: {
                id: 'WHERE deleted_at IS NULL adalah pola baku untuk memilih data aktif (soft delete).',
                en: 'WHERE deleted_at IS NULL is the standard filter for active non-deleted rows.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u2',
      title: { id: 'Pengurutan & Agregasi Data', en: 'Sorting & Aggregations' },
      description: {
        id: 'Urutkan hasil dengan ORDER BY dan hitung ringkasan memakai COUNT, SUM, AVG, GROUP BY, dan HAVING.',
        en: 'Sort with ORDER BY and summarize data using COUNT, SUM, AVG, GROUP BY, and HAVING.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 2: Agregasi & GROUP BY',
          en: 'SQL Unit 2 Cheat Sheet: Aggregations & GROUP BY',
        },
        rules: [
          {
            title: { id: 'Pengurutan ORDER BY', en: 'Sorting with ORDER BY' },
            description: {
              id: 'Gunakan ASC (naik, default) atau DESC (turun) setelah ORDER BY.',
              en: 'Specify ASC (ascending, default) or DESC (descending) after ORDER BY.',
            },
            syntax: 'SELECT name, xp\nFROM learners\nORDER BY xp DESC;',
          },
          {
            title: { id: 'Fungsi Agregat + GROUP BY', en: 'Aggregates + GROUP BY' },
            description: {
              id: 'Kelompokkan baris dengan GROUP BY untuk menghitung COUNT, SUM, AVG, MIN, atau MAX per kategori.',
              en: 'Group rows with GROUP BY to compute COUNT, SUM, AVG, MIN, or MAX per category.',
            },
            syntax: 'SELECT course_id, COUNT(*) AS total\nFROM completions\nGROUP BY course_id;',
          },
          {
            title: { id: 'Menyaring Grup dengan HAVING', en: 'Filtering Groups with HAVING' },
            description: {
              id: 'WHERE menyaring baris sebelum dikelompokkan; HAVING menyaring hasil agregat setelah GROUP BY.',
              en: 'WHERE filters rows before grouping; HAVING filters aggregated groups after GROUP BY.',
            },
            syntax: 'GROUP BY course_id\nHAVING COUNT(*) >= 5;',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 2', en: 'Unit 2 Complete Example' },
        exampleCode:
          'SELECT language, AVG(score) AS avg_score\nFROM attempts\nGROUP BY language\nHAVING AVG(score) >= 80\nORDER BY avg_score DESC;',
      },
      lessons: [
        {
          id: 'sql_u2_l1',
          title: { id: 'ORDER BY & Fungsi Agregat', en: 'ORDER BY & Aggregate Functions' },
          subtitle: {
            id: 'Mengurutkan data dan menghitung jumlah, total, rata-rata, nilai min/maks.',
            en: 'Sort query results and compute counts, sums, averages, mins, and maxes.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'sql_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kueri untuk mengurutkan pelajar berdasarkan xp dari terbesar ke terkecil.',
                en: 'Arrange a query sorting learners by xp from highest to lowest.',
              },
              blocks: ['ORDER BY', 'SELECT name, xp', 'DESC;', 'FROM learners', 'xp'],
              correctOrder: ['SELECT name, xp', 'FROM learners', 'ORDER BY', 'xp', 'DESC;'],
              conceptHint: {
                id: 'DESC singkatan dari descending (menurun dari terbesar ke terkecil).',
                en: 'DESC stands for descending order (largest to smallest).',
              },
              explanation: {
                id: 'ORDER BY xp DESC menampilkan pelajar dengan XP tertinggi pada baris pertama.',
                en: 'ORDER BY xp DESC places the highest XP learners at the top.',
              },
            },
            {
              id: 'sql_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi agregat untuk menghitung total seluruh baris pada tabel lessons.',
                en: 'Use the aggregate function that counts all rows in lessons.',
              },
              codeBefore: 'SELECT ',
              codeAfter: '(*) FROM lessons;',
              options: ['COUNT', 'TOTAL', 'SUM', 'LEN'],
              correctAnswer: 'COUNT',
              conceptHint: {
                id: 'Fungsi standar SQL untuk menghitung jumlah baris.',
                en: 'The standard SQL aggregate function for counting rows.',
              },
              explanation: {
                id: 'COUNT(*) menghitung seluruh baris yang dikembalikan oleh kueri.',
                en: 'COUNT(*) counts every row matched by the query.',
              },
            },
            {
              id: 'sql_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang salah menuliskan klausa pengurutan SQL.',
                en: 'Tap the line using an invalid SQL sorting clause.',
              },
              codeLines: [
                'SELECT title, xp',
                'FROM lessons',
                'SORT BY xp DESC;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'SQL menggunakan ORDER BY, bukan SORT BY.',
                en: 'Standard SQL uses ORDER BY, not SORT BY.',
              },
              explanation: {
                id: 'Baris 3 menulis SORT BY; klausa baku di SQL adalah ORDER BY xp DESC;.',
                en: 'Line 3 writes SORT BY instead of standard SQL ORDER BY xp DESC;.',
              },
            },
            {
              id: 'sql_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fungsi agregat SQL dengan perhitungan yang dihasilkan.',
                en: 'Match each SQL aggregate function with what it calculates.',
              },
              pairs: [
                { id: 'p1', left: 'COUNT(*)', right: { id: 'Jumlah total baris', en: 'Total number of rows' } },
                { id: 'p2', left: 'SUM(xp)', right: { id: 'Penjumlahan semua nilai xp', en: 'Total sum of xp values' } },
                { id: 'p3', left: 'AVG(score)', right: { id: 'Nilai rata-rata score', en: 'Average of score values' } },
                { id: 'p4', left: 'MAX(streak)', right: { id: 'Nilai streak tertinggi', en: 'Highest streak value' } },
              ],
              conceptHint: {
                id: 'Nama fungsi agregat SQL merupakan singkatan langsung dalam bahasa Inggris.',
                en: 'SQL aggregate names directly abbreviate their math operations.',
              },
              explanation: {
                id: 'COUNT, SUM, AVG, MIN, dan MAX meringkas ribuan baris menjadi satu metrik ringkas.',
                en: 'COUNT, SUM, AVG, MIN, and MAX distill thousands of rows into key metrics.',
              },
            },
            {
              id: 'sql_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih arah pengurutan menaik (dari A ke Z atau terkecil ke terbesar).',
                en: 'Choose the ascending sort keyword (A to Z or smallest to largest).',
              },
              codeBefore: 'SELECT name FROM users ORDER BY name ',
              codeAfter: ';',
              options: ['ASC', 'UP', 'DESC', 'INC'],
              correctAnswer: 'ASC',
              conceptHint: {
                id: 'Singkatan tiga huruf dari ascending.',
                en: 'Three-letter abbreviation for ascending.',
              },
              explanation: {
                id: 'ORDER BY name ASC mengurutkan teks dari A ke Z secara alfabetis.',
                en: 'ORDER BY name ASC sorts text alphabetically from A to Z.',
              },
            },
          ],
        },
        {
          id: 'sql_u2_l2',
          title: { id: 'GROUP BY & HAVING', en: 'GROUP BY & HAVING' },
          subtitle: {
            id: 'Mengelompokkan baris per kategori dan menyaring grup dengan HAVING.',
            en: 'Group rows by category and filter aggregated groups with HAVING.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'sql_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kueri untuk menghitung jumlah pelajaran per course_id.',
                en: 'Arrange a query counting lessons grouped by course_id.',
              },
              blocks: ['GROUP BY course_id;', 'FROM lessons', 'SELECT course_id, COUNT(*)'],
              correctOrder: ['SELECT course_id, COUNT(*)', 'FROM lessons', 'GROUP BY course_id;'],
              conceptHint: {
                id: 'Urutan klausa: SELECT, FROM, lalu GROUP BY.',
                en: 'Clause order: SELECT, FROM, then GROUP BY.',
              },
              explanation: {
                id: 'GROUP BY course_id menyatukan semua baris dengan course_id sama lalu menghitung COUNT(*).',
                en: 'GROUP BY course_id buckets rows by course_id so COUNT(*) runs per course.',
              },
            },
            {
              id: 'sql_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa untuk menyaring hanya kategori dengan jumlah item lebih dari 3.',
                en: 'Complete the clause filtering only grouped categories with more than 3 items.',
              },
              codeBefore: 'SELECT lang, COUNT(*) FROM lessons GROUP BY lang ',
              codeAfter: ' COUNT(*) > 3;',
              options: ['HAVING', 'WHERE', 'FILTER', 'WHEN'],
              correctAnswer: 'HAVING',
              conceptHint: {
                id: 'WHERE tidak bisa memakai fungsi agregat seperti COUNT(*); gunakan klausa setelah GROUP BY.',
                en: 'WHERE cannot evaluate COUNT(*); use the post-grouping filter clause.',
              },
              explanation: {
                id: 'HAVING menyaring grup yang sudah diagregasi oleh GROUP BY.',
                en: 'HAVING filters groups after GROUP BY computes their aggregates.',
              },
            },
            {
              id: 'sql_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru memakai fungsi agregat SUM di dalam klausa WHERE.',
                en: 'Tap the line wrongly using aggregate SUM inside a WHERE clause.',
              },
              codeLines: [
                'SELECT user_id, SUM(xp) AS total_xp',
                'FROM history',
                'WHERE SUM(xp) > 100',
                'GROUP BY user_id;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Kondisi terhadap hasil SUM(xp) wajib diletakkan pada HAVING setelah GROUP BY.',
                en: 'Conditions on SUM(xp) belong in HAVING after GROUP BY.',
              },
              explanation: {
                id: 'Baris 3 tidak valid karena WHERE berjalan sebelum pengelompokan; pindahkan ke HAVING SUM(xp) > 100.',
                en: 'Line 3 fails because WHERE runs before grouping; use HAVING SUM(xp) > 100 after GROUP BY.',
              },
            },
            {
              id: 'sql_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tahap eksekusi klausa SQL dengan tugasnya.',
                en: 'Match each SQL clause with its execution step.',
              },
              pairs: [
                { id: 'p1', left: 'WHERE', right: { id: 'Saring baris mentah sebelum grup', en: 'Filters raw rows before grouping' } },
                { id: 'p2', left: 'GROUP BY', right: { id: 'Kelompokkan baris bernilai sama', en: 'Buckets rows by shared column values' } },
                { id: 'p3', left: 'HAVING', right: { id: 'Saring grup berdasarkan hasil agregat', en: 'Filters groups using aggregate values' } },
                { id: 'p4', left: 'ORDER BY', right: { id: 'Urutkan hasil akhir sebelum tampil', en: 'Sorts the final result set' } },
              ],
              conceptHint: {
                id: 'Ingat alur: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.',
                en: 'Remember the pipeline: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.',
              },
              explanation: {
                id: 'Memahami urutan eksekusi SQL menjelaskan mengapa WHERE dan HAVING memiliki peran berbeda.',
                en: 'Knowing SQL execution order clarifies why WHERE and HAVING play distinct roles.',
              },
            },
            {
              id: 'sql_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Hitung jumlah pengguna unik (tanpa duplikat) yang menyelesaikan pelajaran.',
                en: 'Count unique users (no duplicates) who completed lessons.',
              },
              codeBefore: 'SELECT COUNT(',
              codeAfter: ' user_id) FROM completions;',
              options: ['DISTINCT', 'UNIQUE', 'SINGLE', 'ONLY'],
              correctAnswer: 'DISTINCT',
              conceptHint: {
                id: 'Sisipkan kata kunci penghapus duplikat tepat di dalam COUNT(...).',
                en: 'Place the deduplication keyword inside COUNT(...).',
              },
              explanation: {
                id: 'COUNT(DISTINCT user_id) menghitung setiap user_id satu kali meski ia menyelesaikan banyak pelajaran.',
                en: 'COUNT(DISTINCT user_id) counts each user once even across multiple completions.',
              },
            },
          ],
        },
        {
          id: 'sql_u2_l3',
          title: { id: 'Ujian Unit 2: Agregasi SQL', en: 'Unit 2 Checkpoint: SQL Aggregations' },
          subtitle: {
            id: 'Selesaikan ujian pengurutan ORDER BY, agregasi, GROUP BY, dan HAVING.',
            en: 'Complete the checkpoint on ORDER BY, aggregate functions, GROUP BY, and HAVING.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun urutan klausa SQL yang sah dari SELECT hingga LIMIT.',
                en: 'Arrange the valid SQL clause sequence from SELECT down to LIMIT.',
              },
              blocks: ['ORDER BY total DESC', 'GROUP BY course', 'SELECT course, COUNT(*) AS total', 'FROM logs', 'LIMIT 5;'],
              correctOrder: ['SELECT course, COUNT(*) AS total', 'FROM logs', 'GROUP BY course', 'ORDER BY total DESC', 'LIMIT 5;'],
              conceptHint: {
                id: 'Urutan sintaks baku: SELECT, FROM, GROUP BY, ORDER BY, LIMIT.',
                en: 'Standard clause syntax order: SELECT, FROM, GROUP BY, ORDER BY, LIMIT.',
              },
              explanation: {
                id: 'Menjaga urutan baku SELECT -> FROM -> GROUP BY -> ORDER BY -> LIMIT menghindari error sintaks.',
                en: 'Following SELECT -> FROM -> GROUP BY -> ORDER BY -> LIMIT prevents syntax errors.',
              },
            },
            {
              id: 'sql_u2_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Fungsi agregat apa yang mencari nilai skor terendah pada tabel?',
                en: 'Which aggregate function finds the lowest score in a table?',
              },
              codeBefore: 'SELECT ',
              codeAfter: '(score) FROM attempts;',
              options: ['MIN', 'LOW', 'LEAST_ROW', 'FIRST'],
              correctAnswer: 'MIN',
              conceptHint: {
                id: 'Lawan dari fungsi MAX().',
                en: 'The counterpart to MAX().',
              },
              explanation: {
                id: 'MIN(score) mengembalikan nilai terkecil yang bukan NULL pada kolom score.',
                en: 'MIN(score) returns the smallest non-NULL value in the score column.',
              },
            },
            {
              id: 'sql_u2_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa mencantumkan kolom non-agregat pada GROUP BY.',
                en: 'Tap the line missing the non-aggregated column in GROUP BY.',
              },
              codeLines: [
                'SELECT city, COUNT(*) AS members',
                'FROM users',
                'GROUP BY country;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Kolom city dipilih bersama COUNT(*), sehingga GROUP BY harus mengelompokkan berdasarkan city.',
                en: 'city is selected alongside COUNT(*), so GROUP BY must group by city.',
              },
              explanation: {
                id: 'Baris 3 mengelompokkan berdasarkan country padahal kolom SELECT non-agregatnya adalah city.',
                en: 'Line 3 groups by country while SELECT requests non-aggregated column city.',
              },
            },
            {
              id: 'sql_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kebutuhan laporan data dengan pola SQL yang tepat.',
                en: 'Match each reporting question with the right SQL pattern.',
              },
              pairs: [
                { id: 'p1', left: '5 skor tertinggi', right: { id: 'ORDER BY score DESC LIMIT 5', en: 'ORDER BY score DESC LIMIT 5' } },
                { id: 'p2', left: 'Total XP per kursus', right: { id: 'SUM(xp) ... GROUP BY course_id', en: 'SUM(xp) ... GROUP BY course_id' } },
                { id: 'p3', left: 'Grup beranggota > 10', right: { id: 'HAVING COUNT(*) > 10', en: 'HAVING COUNT(*) > 10' } },
                { id: 'p4', left: 'Rata-rata durasi belajar', right: { id: 'AVG(minutes)', en: 'AVG(minutes)' } },
              ],
              conceptHint: {
                id: 'Kombinasikan ORDER BY ... DESC dengan LIMIT N untuk papan peringkat top-N.',
                en: 'Combine ORDER BY ... DESC with LIMIT N for top-N leaderboards.',
              },
              explanation: {
                id: 'Pola top-N, agregasi grup, dan HAVING menjawab mayoritas pertanyaan analitik SQL.',
                en: 'Top-N, group totals, and HAVING answer the bulk of SQL analytics questions.',
              },
            },
            {
              id: 'sql_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Bagaimana perilaku AVG(score) terhadap baris yang bernilai NULL?',
                en: 'How does AVG(score) handle rows where score is NULL?',
              },
              codeBefore: '-- AVG(score) ',
              codeAfter: ' NULL values automatically',
              options: ['ignores', 'counts as 0', 'throws error on', 'doubles'],
              correctAnswer: 'ignores',
              conceptHint: {
                id: 'Fungsi agregat kolom SQL secara standar tidak menghitung NULL dalam pembagi.',
                en: 'Column aggregate functions exclude NULL values from the calculation.',
              },
              explanation: {
                id: 'AVG, SUM, MIN, MAX, dan COUNT(col) otomatis mengabaikan nilai NULL.',
                en: 'AVG, SUM, MIN, MAX, and COUNT(col) automatically skip NULL values.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u3',
      title: { id: 'Relasi JOIN & Mutasi Data', en: 'Table JOINs & Data Mutations' },
      description: {
        id: 'Gabungkan tabel relasional dengan INNER JOIN dan LEFT JOIN, serta ubah data dengan INSERT, UPDATE, DELETE.',
        en: 'Combine relational tables with INNER and LEFT JOINs, and modify data safely with INSERT, UPDATE, and DELETE.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 3: JOIN & Mutasi Data',
          en: 'SQL Unit 3 Cheat Sheet: JOINs & Mutations',
        },
        rules: [
          {
            title: { id: 'INNER JOIN vs LEFT JOIN', en: 'INNER JOIN vs LEFT JOIN' },
            description: {
              id: 'INNER JOIN hanya menampilkan baris yang cocok di kedua tabel; LEFT JOIN menjaga seluruh baris tabel kiri.',
              en: 'INNER JOIN keeps only matched rows; LEFT JOIN preserves all left-table rows.',
            },
            syntax: 'SELECT u.name, c.title\nFROM users u\nLEFT JOIN courses c ON c.id = u.course_id;',
          },
          {
            title: { id: 'Menambah Data (INSERT INTO)', en: 'Inserting Rows (INSERT INTO)' },
            description: {
              id: 'Sebutkan daftar kolom target secara eksplisit diikuti kata kunci VALUES.',
              en: 'Explicitly list target columns followed by VALUES.',
            },
            syntax: "INSERT INTO tags (name)\nVALUES ('sql');",
          },
          {
            title: { id: 'UPDATE & DELETE Aman', en: 'Safe UPDATE & DELETE' },
            description: {
              id: 'Selalu sertakan klausa WHERE yang spesifik pada UPDATE dan DELETE agar tidak mengubah seluruh tabel.',
              en: 'Always include a specific WHERE clause on UPDATE and DELETE to avoid modifying every row.',
            },
            syntax: 'UPDATE learners SET xp = xp + 25\nWHERE id = 7;',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 3', en: 'Unit 3 Complete Example' },
        exampleCode:
          'SELECT u.name, COUNT(h.id) AS done\nFROM users u\nLEFT JOIN history h ON h.user_id = u.id\nGROUP BY u.name;',
      },
      lessons: [
        {
          id: 'sql_u3_l1',
          title: { id: 'INNER JOIN & LEFT JOIN', en: 'INNER JOIN & LEFT JOIN' },
          subtitle: {
            id: 'Menghubungkan tabel lewat kunci primer dan foreign key memakai ON.',
            en: 'Connect tables across primary and foreign keys using ON.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'sql_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun klausa INNER JOIN antara tabel lessons dan courses lewat course_id.',
                en: 'Arrange an INNER JOIN connecting lessons to courses on course_id.',
              },
              blocks: ['ON', 'courses c', 'INNER JOIN', 'l.course_id = c.id'],
              correctOrder: ['INNER JOIN', 'courses c', 'ON', 'l.course_id = c.id'],
              conceptHint: {
                id: 'Setelah INNER JOIN nama_tabel, gunakan kata kunci ON untuk syarat kecocokan kunci.',
                en: 'After INNER JOIN table_name, specify the key match with ON.',
              },
              explanation: {
                id: 'INNER JOIN courses c ON l.course_id = c.id menggabungkan tiap pelajaran dengan kursus induknya.',
                en: 'INNER JOIN courses c ON l.course_id = c.id pairs each lesson with its course.',
              },
            },
            {
              id: 'sql_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih jenis JOIN agar semua pengguna tetap tampil walau belum punya riwayat belajar.',
                en: 'Choose the JOIN type that keeps all users even if they have no study history.',
              },
              codeBefore: 'SELECT u.name, h.lesson_id FROM users u ',
              codeAfter: ' JOIN history h ON h.user_id = u.id;',
              options: ['LEFT', 'INNER', 'CROSS', 'STRICT'],
              correctAnswer: 'LEFT',
              conceptHint: {
                id: 'Tabel users berada di sisi kiri JOIN dan ingin kita pertahankan seluruh barisnya.',
                en: 'users is on the left side of the join and we want to keep all its rows.',
              },
              explanation: {
                id: 'LEFT JOIN mempertahankan seluruh baris tabel kiri dan mengisi NULL pada kolom kanan yang kosong.',
                en: 'LEFT JOIN retains all left rows and fills unmatched right columns with NULL.',
              },
            },
            {
              id: 'sql_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris JOIN yang salah memakai WHERE alih-alih ON untuk kondisi sambungan.',
                en: 'Tap the JOIN line mistakenly using WHERE instead of ON.',
              },
              codeLines: [
                'SELECT u.name, p.xp',
                'FROM users u',
                'INNER JOIN progress p WHERE p.user_id = u.id;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Syarat sambungan kunci setelah JOIN harus memakai kata kunci ON.',
                en: 'Join predicates after INNER JOIN must use ON.',
              },
              explanation: {
                id: 'Baris 3 seharusnya INNER JOIN progress p ON p.user_id = u.id;.',
                en: 'Line 3 must read INNER JOIN progress p ON p.user_id = u.id;.',
              },
            },
            {
              id: 'sql_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan istilah basis data relasional dengan perannya.',
                en: 'Match each relational database term with its role.',
              },
              pairs: [
                { id: 'p1', left: 'PRIMARY KEY', right: { id: 'Pengenal unik setiap baris tabel', en: 'Unique identifier for each row' } },
                { id: 'p2', left: 'FOREIGN KEY', right: { id: 'Kolom rujukan ke kunci tabel lain', en: 'Column referencing another table key' } },
                { id: 'p3', left: 'INNER JOIN', right: { id: 'Hanya baris yang cocok di kedua tabel', en: 'Only rows matching in both tables' } },
                { id: 'p4', left: 'LEFT JOIN', right: { id: 'Semua baris kiri plus kecocokan kanan', en: 'All left rows plus matching right rows' } },
              ],
              conceptHint: {
                id: 'FOREIGN KEY menghubungkan tabel anak ke PRIMARY KEY tabel induk.',
                en: 'A FOREIGN KEY links a child table back to a parent PRIMARY KEY.',
              },
              explanation: {
                id: 'Kunci primer, kunci asing, dan JOIN menjaga data bebas duplikasi sekaligus mudah digabungkan.',
                en: 'Primary keys, foreign keys, and JOINs keep relational schemas normalized and queryable.',
              },
            },
            {
              id: 'sql_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci penghubung kondisi kecocokan kolom pada LEFT JOIN.',
                en: 'Complete the keyword introducing the column matching condition in LEFT JOIN.',
              },
              codeBefore: 'FROM courses c LEFT JOIN units u ',
              codeAfter: ' u.course_id = c.id;',
              options: ['ON', 'BY', 'WITH', 'MATCH'],
              correctAnswer: 'ON',
              conceptHint: {
                id: 'Kata kunci dua huruf standar setelah nama tabel yang digabung.',
                en: 'The standard two-letter keyword following the joined table name.',
              },
              explanation: {
                id: 'ON menentukan kolom mana yang digunakan untuk mencocokkan baris antar dua tabel.',
                en: 'ON defines the join predicate matching rows across the two tables.',
              },
            },
          ],
        },
        {
          id: 'sql_u3_l2',
          title: { id: 'INSERT, UPDATE & DELETE', en: 'INSERT, UPDATE & DELETE' },
          subtitle: {
            id: 'Menambah, memperbarui, dan menghapus baris secara aman dengan WHERE.',
            en: 'Insert, update, and delete rows safely using explicit WHERE filters.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'sql_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah INSERT untuk menambahkan tag baru bernama "sql".',
                en: 'Arrange an INSERT statement adding a new tag named "sql".',
              },
              blocks: ["('sql');", 'INSERT INTO', 'VALUES', 'tags (name)'],
              correctOrder: ['INSERT INTO', 'tags (name)', 'VALUES', "('sql');"],
              conceptHint: {
                id: 'Urutan baku: INSERT INTO tabel (kolom) VALUES (nilai);',
                en: 'Standard order: INSERT INTO table (columns) VALUES (values);',
              },
              explanation: {
                id: "INSERT INTO tags (name) VALUES ('sql'); menyisipkan satu baris baru secara eksplisit.",
                en: "INSERT INTO tags (name) VALUES ('sql'); cleanly inserts one new row.",
              },
            },
            {
              id: 'sql_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kata kunci untuk menetapkan nilai kolom baru pada perintah UPDATE.',
                en: 'Complete the keyword assigning new column values in an UPDATE statement.',
              },
              codeBefore: 'UPDATE learners ',
              codeAfter: ' xp = 120 WHERE id = 4;',
              options: ['SET', 'VALUES', 'PUT', 'ASSIGN'],
              correctAnswer: 'SET',
              conceptHint: {
                id: 'Perintah UPDATE selalu berpasangan dengan kata kunci tiga huruf ini.',
                en: 'UPDATE statements always pair with this three-letter keyword.',
              },
              explanation: {
                id: 'UPDATE learners SET xp = 120 WHERE id = 4; hanya memperbarui baris ber-id 4.',
                en: 'UPDATE learners SET xp = 120 WHERE id = 4; modifies only the row with id 4.',
              },
            },
            {
              id: 'sql_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris berbahaya yang akan menghapus SELURUH data tabel karena lupa WHERE.',
                en: 'Tap the dangerous statement that deletes EVERY row due to a missing WHERE clause.',
              },
              codeLines: [
                'UPDATE users SET active = 1 WHERE id = 5;',
                'DELETE FROM sessions;',
                'DELETE FROM logs WHERE id = 12;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Perintah DELETE tanpa WHERE akan mengosongkan seluruh tabel.',
                en: 'A DELETE without a WHERE clause wipes the entire table.',
              },
              explanation: {
                id: 'Baris 2 menjalankan DELETE FROM sessions; tanpa WHERE sehingga seluruh sesi terhapus.',
                en: 'Line 2 runs DELETE FROM sessions; with no WHERE filter, deleting every row.',
              },
            },
            {
              id: 'sql_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan perintah DML SQL dengan operasi datanya.',
                en: 'Match each SQL DML command with its data operation.',
              },
              pairs: [
                { id: 'p1', left: 'SELECT', right: { id: 'Membaca baris dari tabel', en: 'Reads rows from tables' } },
                { id: 'p2', left: 'INSERT INTO', right: { id: 'Menambahkan baris baru', en: 'Inserts new rows' } },
                { id: 'p3', left: 'UPDATE ... SET', right: { id: 'Mengubah kolom baris yang ada', en: 'Modifies existing row columns' } },
                { id: 'p4', left: 'DELETE FROM', right: { id: 'Menghapus baris yang cocok', en: 'Removes matching rows' } },
              ],
              conceptHint: {
                id: 'Keempat perintah ini dikenal sebagai operasi CRUD dalam SQL.',
                en: 'These four statements correspond directly to Create, Read, Update, and Delete.',
              },
              explanation: {
                id: 'INSERT, SELECT, UPDATE, dan DELETE mengelola seluruh siklus hidup data relasional.',
                en: 'INSERT, SELECT, UPDATE, and DELETE manage the full relational data lifecycle.',
              },
            },
            {
              id: 'sql_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi perintah hapus yang aman untuk menghapus catatan dengan id = 9.',
                en: 'Complete the safe delete statement removing only the note with id = 9.',
              },
              codeBefore: 'DELETE ',
              codeAfter: ' notes WHERE id = 9;',
              options: ['FROM', 'INTO', 'TABLE', 'ROW'],
              correctAnswer: 'FROM',
              conceptHint: {
                id: 'DELETE selalu diikuti kata kunci empat huruf sebelum nama tabel.',
                en: 'DELETE is always followed by this four-letter keyword before the table name.',
              },
              explanation: {
                id: 'DELETE FROM notes WHERE id = 9; menghapus hanya satu baris yang cocok.',
                en: 'DELETE FROM notes WHERE id = 9; deletes only the single matching row.',
              },
            },
          ],
        },
        {
          id: 'sql_u3_l3',
          title: { id: 'Ujian Unit 3: JOIN & Mutasi', en: 'Unit 3 Checkpoint: JOINs & Mutations' },
          subtitle: {
            id: 'Selesaikan ujian akhir SQL meliputi INNER/LEFT JOIN, subquery, dan mutasi data aman.',
            en: 'Complete the final SQL checkpoint on INNER/LEFT JOINs, subqueries, and safe mutations.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah UPDATE untuk menambah 50 XP pada pengguna ber-id 2.',
                en: 'Arrange an UPDATE statement adding 50 XP to user id 2.',
              },
              blocks: ['WHERE id = 2;', 'UPDATE users', 'SET xp = xp + 50'],
              correctOrder: ['UPDATE users', 'SET xp = xp + 50', 'WHERE id = 2;'],
              conceptHint: {
                id: 'Urutan: UPDATE tabel, SET perubahan, lalu WHERE target.',
                en: 'Order: UPDATE table, SET assignment, then WHERE filter.',
              },
              explanation: {
                id: 'UPDATE users SET xp = xp + 50 WHERE id = 2; memperbarui XP secara atomik dan tepat sasaran.',
                en: 'UPDATE users SET xp = xp + 50 WHERE id = 2; updates XP atomically for one user.',
              },
            },
            {
              id: 'sql_u3_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih kueri untuk menemukan siswa tanpa entri sama sekali pada tabel hasil LEFT JOIN.',
                en: 'Choose the check finding users with no matching row after a LEFT JOIN.',
              },
              codeBefore: 'SELECT u.name FROM users u LEFT JOIN history h ON h.user_id = u.id WHERE h.id ',
              codeAfter: ';',
              options: ['IS NULL', '= 0', 'IS EMPTY', '!= u.id'],
              correctAnswer: 'IS NULL',
              conceptHint: {
                id: 'Baris yang tidak memiliki pasangan di tabel kanan akan berisi NULL pada semua kolom kanannya.',
                en: 'Unmatched right-side rows have NULL in their columns.',
              },
              explanation: {
                id: 'LEFT JOIN diikuti WHERE h.id IS NULL adalah pola klasik mencari data yang belum memiliki relasi.',
                en: 'LEFT JOIN with WHERE h.id IS NULL is the classic anti-join pattern.',
              },
            },
            {
              id: 'sql_u3_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang jumlah nilainya tidak cocok dengan jumlah kolom pada INSERT.',
                en: 'Tap the INSERT line where the VALUES count mismatches the column list.',
              },
              codeLines: [
                'INSERT INTO courses (id, title, units)',
                "VALUES ('go_1', 'Go Basics');",
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Ada 3 kolom terdaftar (id, title, units), tetapi berapa nilai yang diberikan?',
                en: 'Three columns are listed (id, title, units), so VALUES must supply three values.',
              },
              explanation: {
                id: 'Baris 2 hanya menyertakan 2 nilai untuk 3 kolom yang dideklarasikan.',
                en: 'Line 2 provides only 2 values for the 3 specified columns.',
              },
            },
            {
              id: 'sql_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan konsep SQL lanjutan dengan kegunaannya.',
                en: 'Match each SQL concept with its use case.',
              },
              pairs: [
                { id: 'p1', left: 'Subquery', right: { id: 'Kueri SELECT di dalam kueri lain', en: 'A SELECT nested inside another query' } },
                { id: 'p2', left: 'INDEX', right: { id: 'Mempercepat pencarian kolom tabel', en: 'Speeds up lookups on a column' } },
                { id: 'p3', left: 'BEGIN / COMMIT', right: { id: 'Menjalankan mutasi sebagai transaksi', en: 'Groups mutations in a transaction' } },
                { id: 'p4', left: 'COALESCE(a, 0)', right: { id: 'Mengganti nilai NULL dengan 0', en: 'Replaces NULL with fallback 0' } },
              ],
              conceptHint: {
                id: 'COALESCE mengembalikan argumen pertama yang bukan NULL.',
                en: 'COALESCE returns its first non-NULL argument.',
              },
              explanation: {
                id: 'Subquery, index, transaksi, dan COALESCE membawa kueri SQL ke level siap produksi.',
                en: 'Subqueries, indexes, transactions, and COALESCE bring SQL skills to production quality.',
              },
            },
            {
              id: 'sql_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi SQL standar untuk mengganti nilai NULL menjadi 0 saat ditampilkan.',
                en: 'Use the standard SQL function replacing NULL with 0 in query output.',
              },
              codeBefore: 'SELECT name, ',
              codeAfter: '(xp, 0) AS safe_xp FROM users;',
              options: ['COALESCE', 'DEFAULT', 'NONNULL', 'FALLBACK'],
              correctAnswer: 'COALESCE',
              conceptHint: {
                id: 'Fungsi standar ANSI SQL untuk menyediakan nilai cadangan bila kolom bernilai NULL.',
                en: 'The ANSI SQL function returning the first non-NULL argument.',
              },
              explanation: {
                id: 'COALESCE(xp, 0) mengembalikan xp jika ada nilainya, atau 0 jika NULL.',
                en: 'COALESCE(xp, 0) returns xp when present, or 0 when NULL.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u4',
      title: { id: 'Subquery, CTE & Fungsi Jendela', en: 'Subqueries, CTEs & Window Functions' },
      description: {
        id: 'Susun kueri analitik rapi dengan CTE (WITH), subquery IN/EXISTS, CASE WHEN, dan fungsi jendela ROW_NUMBER().',
        en: 'Write clean analytics queries with WITH CTEs, IN/EXISTS subqueries, CASE WHEN, and ROW_NUMBER() windows.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 4: CTE & Window',
          en: 'SQL Unit 4 Cheat Sheet: CTEs & Window Functions',
        },
        rules: [
          {
            title: { id: 'Common Table Expression (WITH)', en: 'Common Table Expressions (WITH)' },
            description: {
              id: 'Beri nama sementara pada hasil kueri perantara menggunakan WITH agar SQL kompleks tetap mudah dibaca.',
              en: 'Name intermediate query results with WITH so complex SQL stays modular and readable.',
            },
            syntax: 'WITH active_users AS (\n  SELECT id, name, xp FROM users WHERE xp > 0\n)\nSELECT * FROM active_users;',
          },
          {
            title: { id: 'Klasifikasi CASE WHEN', en: 'CASE WHEN Classification' },
            description: {
              id: 'Buat kolom kategori dinamis langsung di dalam SELECT menggunakan CASE WHEN ... THEN ... ELSE ... END.',
              en: 'Compute dynamic category columns inside SELECT using CASE WHEN ... THEN ... ELSE ... END.',
            },
            syntax: "SELECT name,\n  CASE WHEN xp >= 200 THEN 'Mahir' ELSE 'Pemula' END AS tier\nFROM users;",
          },
          {
            title: { id: 'Window Function OVER()', en: 'OVER() Window Functions' },
            description: {
              id: 'Hitung peringkat atau total berjalan tanpa menggabungkan baris seperti GROUP BY.',
              en: 'Compute rankings or running totals across rows without collapsing rows like GROUP BY.',
            },
            syntax: 'SELECT name, ROW_NUMBER() OVER (ORDER BY xp DESC) AS rank\nFROM users;',
          },
        ],
        exampleTitle: { id: 'Contoh Peringkat per Kursus', en: 'Per-Course Ranking Example' },
        exampleCode: 'SELECT course_id, user_id,\n  RANK() OVER (PARTITION BY course_id ORDER BY stars DESC) AS pos\nFROM progress;',
      },
      lessons: [
        {
          id: 'sql_u4_l1',
          title: { id: 'CTE (WITH) & Subquery', en: 'CTEs (WITH) & Subqueries' },
          subtitle: {
            id: 'Memecah kueri bertingkat menjadi langkah bersih dengan WITH dan EXISTS.',
            en: 'Break nested logic into clean WITH steps and EXISTS checks.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun CTE bernama top_learners yang memilih pengguna dengan xp >= 100.',
                en: 'Arrange a CTE named top_learners selecting users with xp >= 100.',
              },
              blocks: ['AS (SELECT * FROM users WHERE xp >= 100)', 'WITH', 'top_learners'],
              correctOrder: ['WITH', 'top_learners', 'AS (SELECT * FROM users WHERE xp >= 100)'],
              conceptHint: {
                id: 'CTE selalu diawali kata kunci WITH, diikuti nama sementara, lalu AS (...).',
                en: 'A CTE always begins with WITH, followed by the alias name and AS (...).',
              },
              explanation: {
                id: 'WITH top_learners AS (...) membuat tabel sementara yang bisa langsung dipanggil oleh SELECT utama.',
                en: 'WITH top_learners AS (...) defines a named temporary result set for the main SELECT.',
              },
              mistake_diagnosis: {
                id: 'Urutan sintaks CTE baku adalah WITH nama_cte AS (SELECT ...), bukan AS di depan.',
                en: 'Standard CTE syntax is WITH cte_name AS (SELECT ...), starting with WITH.',
              },
            },
            {
              id: 'sql_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Saring pengguna yang skornya di atas rata-rata seluruh pengguna memakai subquery skalar.',
                en: 'Filter users whose xp exceeds the overall average using a scalar subquery.',
              },
              codeBefore: 'SELECT name FROM users WHERE xp > (',
              codeAfter: ' AVG(xp) FROM users);',
              options: ['SELECT', 'GET', 'CALC', 'QUERY'],
              correctAnswer: 'SELECT',
              conceptHint: {
                id: 'Subquery di dalam tanda kurung adalah pernyataan SELECT SQL lengkap.',
                en: 'A parenthesized subquery is a full SQL SELECT statement.',
              },
              explanation: {
                id: '(SELECT AVG(xp) FROM users) menghitung satu angka rata-rata lalu membandingkannya dengan xp tiap baris.',
                en: '(SELECT AVG(xp) FROM users) computes one scalar average compared against each row.',
              },
              mistake_diagnosis: {
                id: 'Subquery SQL selalu dimulai dengan kata kunci SELECT di dalam tanda kurung (...).',
                en: 'SQL subqueries always start with SELECT inside parentheses (...).',
              },
            },
            {
              id: 'sql_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris CTE yang lupa menyertakan kata kunci AS sebelum kurung buka subquery.',
                en: 'Tap the CTE line missing the required AS keyword before the opening parenthesis.',
              },
              codeLines: [
                'WITH active_courses (',
                '  SELECT id, title FROM courses WHERE units = 5',
                ')',
                'SELECT title FROM active_courses;',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'Antara nama CTE dan tanda kurung buka (SELECT ...) harus ada kata kunci dua huruf.',
                en: 'A two-letter keyword is required between the CTE name and the opening parenthesis.',
              },
              explanation: {
                id: 'Baris 1 seharusnya WITH active_courses AS ( agar parser SQL mengenalinya sebagai CTE.',
                en: 'Line 1 must be WITH active_courses AS ( so the SQL parser recognizes the CTE.',
              },
              mistake_diagnosis: {
                id: 'Sintaks CTE selalu mewajibkan kata kunci AS di antara nama CTE dan tanda kurung buka (.',
                en: 'CTE definitions always require AS between the CTE name and its opening parenthesis.',
              },
            },
            {
              id: 'sql_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik subquery dan CTE dengan kegunaannya.',
                en: 'Match each subquery or CTE tool with its purpose.',
              },
              pairs: [
                { id: 'm1', left: 'WITH cte AS (...)', right: { id: 'Membuat kueri perantara bernama rapi', en: 'Defines a clean named intermediate query' } },
                { id: 'm2', left: 'WHERE id IN (SELECT ...)', right: { id: 'Cek apakah nilai ada di daftar hasil', en: 'Checks membership against subquery rows' } },
                { id: 'm3', left: 'WHERE EXISTS (SELECT 1 ...)', right: { id: 'True jika subquery punya minimal 1 baris', en: 'True if subquery returns at least 1 row' } },
                { id: 'm4', left: 'UNION ALL', right: { id: 'Menggabungkan baris dua SELECT tanpa dedup', en: 'Stacks rows of two SELECTs without dedup' } },
              ],
              conceptHint: {
                id: 'UNION ALL lebih cepat daripada UNION karena tidak perlu mengurutkan untuk menghapus duplikat.',
                en: 'UNION ALL is faster than UNION because it skips duplicate removal.',
              },
              explanation: {
                id: 'WITH, IN, EXISTS, dan UNION ALL memberi fleksibilitas tinggi untuk kueri analitik.',
                en: 'WITH, IN, EXISTS, and UNION ALL power clean analytical SQL queries.',
              },
              mistake_diagnosis: {
                id: 'Bedakan EXISTS (cek keberadaan minimal 1 baris) dari UNION ALL (menggabung vertikal semua baris).',
                en: 'Distinguish EXISTS (checks for at least 1 row) from UNION ALL (vertically stacks rows).',
              },
            },
            {
              id: 'sql_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Cek apakah pengguna memiliki minimal satu riwayat belajar di tabel history.',
                en: 'Check whether a user has at least one row in the history table.',
              },
              codeBefore: 'SELECT u.name FROM users u WHERE ',
              codeAfter: ' (SELECT 1 FROM history h WHERE h.user_id = u.id);',
              options: ['EXISTS', 'HAS', 'ANY_ROW', 'CONTAINS'],
              correctAnswer: 'EXISTS',
              conceptHint: {
                id: 'Operator SQL enam huruf yang bernilai true segera setelah satu baris cocok ditemukan.',
                en: 'The six-letter SQL predicate returning true as soon as one matching row is found.',
              },
              explanation: {
                id: 'EXISTS menghentikan pencarian subquery begitu baris pertama cocok sehingga sangat efisien.',
                en: 'EXISTS short-circuits on the first matching row, making it very fast on indexed tables.',
              },
              mistake_diagnosis: {
                id: 'SQL standar memakai operator EXISTS (...) untuk cek keberadaan baris subquery, bukan HAS atau CONTAINS.',
                en: 'Standard SQL uses EXISTS (...) to test subquery row existence, not HAS or CONTAINS.',
              },
            },
          ],
        },
        {
          id: 'sql_u4_l2',
          title: { id: 'CASE WHEN & Window Functions', en: 'CASE WHEN & Window Functions' },
          subtitle: {
            id: 'Membuat label bersyarat dan peringkat ROW_NUMBER() OVER() tanpa menghilangkan baris.',
            en: 'Compute conditional labels and ROW_NUMBER() OVER() rankings without collapsing rows.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi jendela untuk memberi nomor urut peringkat berdasarkan xp tertinggi.',
                en: 'Arrange a window function numbering rows by highest xp first.',
              },
              blocks: ['(ORDER BY xp DESC)', 'ROW_NUMBER()', 'OVER'],
              correctOrder: ['ROW_NUMBER()', 'OVER', '(ORDER BY xp DESC)'],
              conceptHint: {
                id: 'Setiap fungsi jendela wajib diikuti kata kunci OVER dan jendela pengurutan dalam kurung.',
                en: 'Every window function requires OVER followed by its parenthesized window spec.',
              },
              explanation: {
                id: 'ROW_NUMBER() OVER (ORDER BY xp DESC) memberi peringkat 1, 2, 3 tanpa menghilangkan kolom lain.',
                en: 'ROW_NUMBER() OVER (ORDER BY xp DESC) assigns 1, 2, 3 while keeping every row intact.',
              },
              mistake_diagnosis: {
                id: 'Urutan fungsi jendela adalah ROW_NUMBER() lalu OVER lalu (ORDER BY xp DESC).',
                en: 'Window syntax flows: ROW_NUMBER(), then OVER, then (ORDER BY xp DESC).',
              },
            },
            {
              id: 'sql_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tutup ekspresi kondisional CASE WHEN ... THEN ... ELSE dengan kata kunci penutup SQL.',
                en: 'Close a CASE WHEN ... THEN ... ELSE expression with the required SQL keyword.',
              },
              codeBefore: "SELECT CASE WHEN stars = 3 THEN 'Gold' ELSE 'Pass' ",
              codeAfter: ' AS badge FROM results;',
              options: ['END', 'CLOSE', 'DONE', 'FI'],
              correctAnswer: 'END',
              conceptHint: {
                id: 'Setiap blok CASE di SQL wajib ditutup kata kunci tiga huruf ini.',
                en: 'Every SQL CASE expression must close with this three-letter keyword.',
              },
              explanation: {
                id: 'CASE WHEN ... THEN ... ELSE ... END menghitung nilai kondisional per baris secara bersih.',
                en: 'CASE WHEN ... THEN ... ELSE ... END evaluates per-row conditional logic cleanly.',
              },
              mistake_diagnosis: {
                id: 'Tanpa kata kunci penutup END, ekspresi CASE WHEN akan menghasilkan syntax error.',
                en: 'Without the closing END keyword, a CASE expression is a SQL syntax error.',
              },
            },
            {
              id: 'sql_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa kata kunci OVER pada fungsi jendela ROW_NUMBER().',
                en: 'Tap the line missing the required OVER keyword on ROW_NUMBER().',
              },
              codeLines: [
                'SELECT name, xp,',
                '  ROW_NUMBER() (ORDER BY xp DESC) AS rank',
                'FROM users;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Fungsi jendela tidak bisa langsung diikuti (ORDER BY ...) tanpa kata kunci penghubung.',
                en: 'A window function cannot be followed directly by (ORDER BY ...) without OVER.',
              },
              explanation: {
                id: 'Baris 2 seharusnya ROW_NUMBER() OVER (ORDER BY xp DESC) AS rank.',
                en: 'Line 2 must read ROW_NUMBER() OVER (ORDER BY xp DESC) AS rank.',
              },
              mistake_diagnosis: {
                id: 'Setiap window function seperti ROW_NUMBER(), RANK(), atau SUM() wajib menyertakan OVER (...).',
                en: 'Every window function such as ROW_NUMBER() or RANK() requires the OVER (...) clause.',
              },
            },
            {
              id: 'sql_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan klausa window function SQL dengan fungsinya.',
                en: 'Match each SQL window clause with its role.',
              },
              pairs: [
                { id: 'm1', left: 'PARTITION BY course_id', right: { id: 'Reset hitungan per grup kursus', en: 'Resets calculation per course group' } },
                { id: 'm2', left: 'ROW_NUMBER()', right: { id: 'Nomor urut unik 1, 2, 3, 4', en: 'Unique sequence 1, 2, 3, 4' } },
                { id: 'm3', left: 'RANK()', right: { id: 'Nilai seri mendapat peringkat sama', en: 'Ties share rank, leaving gaps' } },
                { id: 'm4', left: 'CASE WHEN ... END', right: { id: 'Logika if/else di dalam kueri SQL', en: 'Conditional if/else inside SQL' } },
              ],
              conceptHint: {
                id: 'PARTITION BY membagi jendela per kategori mirip GROUP BY, tetapi semua baris tetap dipertahankan.',
                en: 'PARTITION BY groups window frames without collapsing individual rows.',
              },
              explanation: {
                id: 'PARTITION BY, ROW_NUMBER, RANK, dan CASE WHEN menjawab laporan analitik kompleks dengan elegan.',
                en: 'PARTITION BY, ROW_NUMBER, RANK, and CASE WHEN handle rich analytics cleanly.',
              },
              mistake_diagnosis: {
                id: 'Ingat PARTITION BY memisahkan grup perhitungan jendela tanpa menghilangkan baris, sedangkan RANK memberi angka sama bagi nilai seri.',
                en: 'Remember PARTITION BY splits window groups without collapsing rows, and RANK gives tied rows equal rank.',
              },
            },
            {
              id: 'sql_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Reset peringkat ROW_NUMBER() mulai dari 1 untuk setiap course_id yang berbeda.',
                en: 'Restart ROW_NUMBER() from 1 separately for each course_id.',
              },
              codeBefore: 'ROW_NUMBER() OVER (',
              codeAfter: ' BY course_id ORDER BY xp DESC)',
              options: ['PARTITION', 'GROUP', 'SPLIT', 'SECTION'],
              correctAnswer: 'PARTITION',
              conceptHint: {
                id: 'Di dalam OVER(...), pengelompokan memakai kata kunci sembilan huruf, bukan GROUP.',
                en: 'Inside OVER(...), grouping uses a nine-letter keyword rather than GROUP.',
              },
              explanation: {
                id: 'PARTITION BY course_id membuat peringkat dihitung ulang mulai 1 pada setiap kursus.',
                en: 'PARTITION BY course_id restarts numbering at 1 within each course partition.',
              },
              mistake_diagnosis: {
                id: 'Di dalam klausa OVER(), gunakan PARTITION BY (bukan GROUP BY) untuk membagi jendela per grup.',
                en: 'Inside OVER(), always use PARTITION BY rather than GROUP BY.',
              },
            },
          ],
        },
        {
          id: 'sql_u4_l3',
          title: { id: 'Ujian Unit 4: Analitik CTE & Window', en: 'Unit 4 Checkpoint: CTE & Window Analytics' },
          subtitle: {
            id: 'Gabungkan CTE, CASE WHEN, dan window function dalam ujian analitik SQL.',
            en: 'Combine CTEs, CASE WHEN, and window functions in this SQL analytics checkpoint.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun total berjalan (running total) kolom xp berdasarkan urutan tanggal created_at.',
                en: 'Arrange a running total of xp ordered by created_at.',
              },
              blocks: ['(ORDER BY created_at)', 'SUM(xp)', 'OVER'],
              correctOrder: ['SUM(xp)', 'OVER', '(ORDER BY created_at)'],
              conceptHint: {
                id: 'Fungsi agregat SUM() berubah menjadi running total ketika diberi OVER (ORDER BY ...).',
                en: 'Adding OVER (ORDER BY ...) turns SUM() into a cumulative running total.',
              },
              explanation: {
                id: 'SUM(xp) OVER (ORDER BY created_at) mengakumulasi XP secara kronologis dari baris pertama hingga baris saat ini.',
                en: 'SUM(xp) OVER (ORDER BY created_at) accumulates XP chronologically row by row.',
              },
              mistake_diagnosis: {
                id: 'Tulis SUM(xp) terlebih dahulu, lalu OVER, lalu (ORDER BY created_at).',
                en: 'Write SUM(xp) first, followed by OVER, then (ORDER BY created_at).',
              },
            },
            {
              id: 'sql_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih fungsi jendela yang memberi peringkat 1, 2, 2, 3 tanpa melompati angka saat terjadi seri.',
                en: 'Choose the window function producing 1, 2, 2, 3 with no rank gaps on ties.',
              },
              codeBefore: 'SELECT name, ',
              codeAfter: '() OVER (ORDER BY stars DESC) AS r FROM users;',
              options: ['DENSE_RANK', 'RANK', 'ROW_NUMBER', 'GAP_RANK'],
              correctAnswer: 'DENSE_RANK',
              conceptHint: {
                id: 'RANK() melompat dari 2 ke 4 saat ada dua pemenang di posisi 2; versi "padat" ini tidak melompat.',
                en: 'RANK() jumps from 2 to 4 on a tie; this dense variant leaves no gaps.',
              },
              explanation: {
                id: 'DENSE_RANK() mempertahankan urutan peringkat rapat (1, 2, 2, 3) walau ada skor sama.',
                en: 'DENSE_RANK() keeps consecutive ranks (1, 2, 2, 3) even when values tie.',
              },
              mistake_diagnosis: {
                id: 'RANK() melompati angka setelah seri (1, 2, 2, 4), sedangkan DENSE_RANK() tetap rapat (1, 2, 2, 3).',
                en: 'RANK() leaves gaps after ties (1, 2, 2, 4), while DENSE_RANK() stays dense (1, 2, 2, 3).',
              },
            },
            {
              id: 'sql_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru meletakkan window function langsung di klausa WHERE.',
                en: 'Tap the line illegally filtering a window function directly inside WHERE.',
              },
              codeLines: [
                'SELECT name, ROW_NUMBER() OVER (ORDER BY xp DESC) AS rn',
                'FROM users',
                'WHERE ROW_NUMBER() OVER (ORDER BY xp DESC) <= 3;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'WHERE dievaluasi sebelum window function; bungkus di dalam CTE lalu saring rn <= 3 di SELECT luar.',
                en: 'WHERE runs before window functions; wrap in a CTE and filter rn <= 3 outside.',
              },
              explanation: {
                id: 'Baris 3 menaruh ROW_NUMBER() di WHERE yang dilarang SQL standar; gunakan CTE (WITH ranked AS ...).',
                en: 'Line 3 places ROW_NUMBER() inside WHERE, which SQL forbids; filter the CTE alias instead.',
              },
              mistake_diagnosis: {
                id: 'Window function hanya boleh di SELECT atau ORDER BY; untuk menyaring hasilnya, bungkus dalam CTE lalu filter di luar.',
                en: 'Window functions are disallowed in WHERE; compute them in a CTE and filter the outer query.',
              },
            },
            {
              id: 'sql_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kebutuhan analitik dengan pola SQL paling tepat.',
                en: 'Match each analytics task with the cleanest SQL pattern.',
              },
              pairs: [
                { id: 'm1', left: 'Top 1 per kategori', right: { id: 'CTE + ROW_NUMBER() PARTITION BY', en: 'CTE + ROW_NUMBER() PARTITION BY' } },
                { id: 'm2', left: 'Total berjalan harian', right: { id: 'SUM(xp) OVER (ORDER BY day)', en: 'SUM(xp) OVER (ORDER BY day)' } },
                { id: 'm3', left: 'Hitung bersyarat 1 kueri', right: { id: 'SUM(CASE WHEN ... THEN 1 ELSE 0 END)', en: 'SUM(CASE WHEN ... THEN 1 ELSE 0 END)' } },
                { id: 'm4', left: 'Bandingkan baris sebelumnya', right: { id: 'LAG(xp) OVER (ORDER BY day)', en: 'LAG(xp) OVER (ORDER BY day)' } },
              ],
              conceptHint: {
                id: 'LAG() membaca nilai dari baris sebelumnya dalam jendela berurut.',
                en: 'LAG() reads a column from the preceding row in the ordered window.',
              },
              explanation: {
                id: 'Keempat pola ini adalah fondasi SQL analitik tingkat profesional.',
                en: 'These four patterns cover the core of professional analytical SQL.',
              },
              mistake_diagnosis: {
                id: 'Ingat LAG() mengambil baris sebelumnya dan SUM(CASE WHEN ...) menghitung baris bersyarat dalam satu scan.',
                en: 'Remember LAG() reads the previous row and SUM(CASE WHEN ...) performs conditional counts.',
              },
            },
            {
              id: 'sql_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil nilai XP hari sebelumnya pada baris saat ini menggunakan fungsi jendela.',
                en: 'Read the previous day XP value onto the current row using a window function.',
              },
              codeBefore: 'SELECT day, xp, ',
              codeAfter: '(xp) OVER (ORDER BY day) AS prev_xp FROM daily_xp;',
              options: ['LAG', 'LEAD', 'PREV', 'BEFORE'],
              correctAnswer: 'LAG',
              conceptHint: {
                id: 'LEAD melihat baris berikutnya, sedangkan fungsi tiga huruf ini melihat baris sebelumnya.',
                en: 'LEAD looks forward to the next row; this three-letter twin looks backward.',
              },
              explanation: {
                id: 'LAG(xp) OVER (ORDER BY day) memudahkan perhitungan selisih kemajuan antar hari.',
                en: 'LAG(xp) OVER (ORDER BY day) makes day-over-day delta calculations effortless.',
              },
              mistake_diagnosis: {
                id: 'SQL memakai LAG() untuk baris sebelumnya dan LEAD() untuk baris sesudahnya.',
                en: 'SQL uses LAG() for the previous row and LEAD() for the next row.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u5',
      title: { id: 'Skema Tabel, Constraint & Indeks', en: 'Table Schema, Constraints & Indexing' },
      description: {
        id: 'Rancang tabel tahan bug dengan CREATE TABLE, NOT NULL, UNIQUE, FOREIGN KEY, transaksi, dan CREATE INDEX.',
        en: 'Design bug-resistant tables with CREATE TABLE, NOT NULL, UNIQUE, FOREIGN KEY, transactions, and CREATE INDEX.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan SQL Unit 5: DDL, Constraint & Indeks',
          en: 'SQL Unit 5 Cheat Sheet: DDL, Constraints & Indexes',
        },
        rules: [
          {
            title: { id: 'CREATE TABLE & Constraint', en: 'CREATE TABLE & Constraints' },
            description: {
              id: 'Lindungi integritas data langsung di database memakai PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, dan CHECK.',
              en: 'Enforce data integrity in the database with PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, and CHECK.',
            },
            syntax: 'CREATE TABLE lesson_stars (\n  lesson_id TEXT PRIMARY KEY,\n  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 3)\n);',
          },
          {
            title: { id: 'Indeks Pencarian Cepat', en: 'Fast Lookup Indexes' },
            description: {
              id: 'Buat indeks pada kolom yang sering dipakai di WHERE atau JOIN agar kueri tidak melakukan full table scan.',
              en: 'Index columns frequently filtered in WHERE or joined in ON to avoid full table scans.',
            },
            syntax: 'CREATE INDEX idx_history_user ON history (user_id);',
          },
          {
            title: { id: 'Transaksi Atomik ACID', en: 'Atomic ACID Transactions' },
            description: {
              id: 'Bungkus beberapa mutasi terkait dalam BEGIN ... COMMIT, dan batalkan seluruhnya dengan ROLLBACK saat gagal.',
              en: 'Wrap related writes in BEGIN ... COMMIT and undo all of them with ROLLBACK on failure.',
            },
            syntax: 'BEGIN;\nUPDATE users SET gems = gems - 30 WHERE id = 1;\nUPDATE users SET hearts = 5 WHERE id = 1;\nCOMMIT;',
          },
        ],
        exampleTitle: { id: 'Contoh Skema Relasional Bersih', en: 'Clean Relational Schema Example' },
        exampleCode: 'CREATE TABLE courses (\n  id TEXT PRIMARY KEY,\n  title TEXT NOT NULL UNIQUE\n);',
      },
      lessons: [
        {
          id: 'sql_u5_l1',
          title: { id: 'CREATE TABLE & Constraint Data', en: 'CREATE TABLE & Data Constraints' },
          subtitle: {
            id: 'Menetapkan PRIMARY KEY, NOT NULL, UNIQUE, dan CHECK agar data selalu valid.',
            en: 'Define PRIMARY KEY, NOT NULL, UNIQUE, and CHECK to guarantee valid records.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun definisi kolom stars bertipe INTEGER yang tidak boleh kosong dengan nilai bawaan 0.',
                en: 'Arrange an INTEGER column stars that cannot be null and defaults to 0.',
              },
              blocks: ['NOT NULL', 'stars INTEGER', 'DEFAULT 0'],
              correctOrder: ['stars INTEGER', 'NOT NULL', 'DEFAULT 0'],
              conceptHint: {
                id: 'Tulis nama dan tipe kolom dulu, lalu constraint NOT NULL dan DEFAULT 0.',
                en: 'Write column name and type first, followed by NOT NULL and DEFAULT 0.',
              },
              explanation: {
                id: 'stars INTEGER NOT NULL DEFAULT 0 memastikan setiap baris baru selalu memiliki nilai angka valid.',
                en: 'stars INTEGER NOT NULL DEFAULT 0 guarantees every inserted row has a valid integer.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah nama & tipe (stars INTEGER), lalu NOT NULL, lalu DEFAULT 0.',
                en: 'Order as column name and type (stars INTEGER), then NOT NULL, then DEFAULT 0.',
              },
            },
            {
              id: 'sql_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Batasi kolom stars agar database menolak nilai di luar rentang 1 sampai 3.',
                en: 'Constrain the stars column so the database rejects values outside 1 to 3.',
              },
              codeBefore: 'stars INTEGER NOT NULL ',
              codeAfter: ' (stars >= 1 AND stars <= 3)',
              options: ['CHECK', 'VALIDATE', 'ASSERT', 'RANGE'],
              correctAnswer: 'CHECK',
              conceptHint: {
                id: 'Constraint SQL lima huruf yang memverifikasi ekspresi boolean pada tiap baris.',
                en: 'The five-letter SQL constraint enforcing a boolean expression on every row.',
              },
              explanation: {
                id: 'CHECK (stars >= 1 AND stars <= 3) mencegah data rusak masuk ke tabel.',
                en: 'CHECK (stars >= 1 AND stars <= 3) rejects invalid star counts right at the database layer.',
              },
              mistake_diagnosis: {
                id: 'SQL standar memakai constraint CHECK (...), bukan VALIDATE atau ASSERT.',
                en: 'Standard SQL uses the CHECK (...) constraint, not VALIDATE or ASSERT.',
              },
            },
            {
              id: 'sql_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar constraint UNIQUE karena memasukkan email yang sama dua kali.',
                en: 'Tap the line violating a UNIQUE constraint by inserting a duplicate email.',
              },
              codeLines: [
                'CREATE TABLE users (id INT PRIMARY KEY, email TEXT UNIQUE);',
                "INSERT INTO users VALUES (1, 'raka@bitloop.local');",
                "INSERT INTO users VALUES (2, 'raka@bitloop.local');",
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Kolom email bertanda UNIQUE sehingga nilai yang sama tidak boleh muncul di baris kedua.',
                en: 'The email column is UNIQUE, so the same email cannot be inserted twice.',
              },
              explanation: {
                id: 'Baris 3 mengulang email yang sudah dipakai baris 2 sehingga database menolaknya.',
                en: 'Line 3 repeats an existing email, causing a UNIQUE constraint violation.',
              },
              mistake_diagnosis: {
                id: 'Constraint UNIQUE menjamin tidak ada dua baris dengan nilai kolom yang sama.',
                en: 'A UNIQUE constraint forbids duplicate values across any two rows.',
              },
            },
            {
              id: 'sql_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan constraint SQL dengan proteksi yang diberikannya.',
                en: 'Match each SQL constraint with the guarantee it provides.',
              },
              pairs: [
                { id: 'm1', left: 'NOT NULL', right: { id: 'Melarang kolom bernilai kosong (NULL)', en: 'Forbids missing NULL values' } },
                { id: 'm2', left: 'UNIQUE', right: { id: 'Melarang nilai duplikat antar baris', en: 'Forbids duplicate values across rows' } },
                { id: 'm3', left: 'FOREIGN KEY', right: { id: 'Menjamin rujukan ID benar-benar ada', en: 'Ensures referenced parent ID exists' } },
                { id: 'm4', left: 'CHECK (...)', right: { id: 'Memvalidasi aturan rentang/logika nilai', en: 'Validates custom boolean value rules' } },
              ],
              conceptHint: {
                id: 'FOREIGN KEY mencegah munculnya baris yatim (orphan record) yang menunjuk ID tidak ada.',
                en: 'FOREIGN KEY prevents orphan child rows pointing to nonexistent parent IDs.',
              },
              explanation: {
                id: 'Constraint menjaga konsistensi data otomatis bahkan saat banyak fitur menulis ke tabel sama.',
                en: 'Constraints enforce data consistency automatically across all writers.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan FOREIGN KEY untuk integritas relasi antar tabel dan CHECK untuk validasi rentang nilai.',
                en: 'Match FOREIGN KEY to cross-table integrity and CHECK to value range validation.',
              },
            },
            {
              id: 'sql_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan kolom baru lesson_stars ke tabel progress yang sudah ada tanpa menghapus data.',
                en: 'Add a new lesson_stars column to the existing progress table without losing data.',
              },
              codeBefore: '',
              codeAfter: ' TABLE progress ADD COLUMN stars INTEGER DEFAULT 0;',
              options: ['ALTER', 'UPDATE', 'MODIFY', 'EDIT'],
              correctAnswer: 'ALTER',
              conceptHint: {
                id: 'UPDATE mengubah isi baris; perintah DDL lima huruf ini mengubah struktur tabel.',
                en: 'UPDATE modifies row data; this five-letter DDL command modifies table structure.',
              },
              explanation: {
                id: 'ALTER TABLE progress ADD COLUMN ... memperbarui skema tabel secara aman.',
                en: 'ALTER TABLE progress ADD COLUMN ... evolves an existing table schema cleanly.',
              },
              mistake_diagnosis: {
                id: 'UPDATE hanya mengubah data baris; perubahan struktur kolom tabel memakai ALTER TABLE.',
                en: 'UPDATE changes row values; modifying table structure requires ALTER TABLE.',
              },
            },
          ],
        },
        {
          id: 'sql_u5_l2',
          title: { id: 'Indeks Performa & Transaksi ACID', en: 'Performance Indexes & ACID Transactions' },
          subtitle: {
            id: 'Mempercepat kueri dengan CREATE INDEX dan menjaga atomisitas lewat BEGIN/COMMIT/ROLLBACK.',
            en: 'Speed up queries with CREATE INDEX and guard atomicity with BEGIN/COMMIT/ROLLBACK.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'sql_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah untuk membuat indeks pada kolom course_id di tabel lessons.',
                en: 'Arrange a statement creating an index on course_id in the lessons table.',
              },
              blocks: ['ON lessons (course_id);', 'CREATE INDEX', 'idx_lessons_course'],
              correctOrder: ['CREATE INDEX', 'idx_lessons_course', 'ON lessons (course_id);'],
              conceptHint: {
                id: 'Urutan: CREATE INDEX nama_indeks ON nama_tabel (kolom);',
                en: 'Order: CREATE INDEX index_name ON table_name (column);',
              },
              explanation: {
                id: 'Indeks pada foreign key course_id mempercepat JOIN dan WHERE course_id = ... secara drastis.',
                en: 'Indexing the course_id foreign key dramatically accelerates JOINs and WHERE filters.',
              },
              mistake_diagnosis: {
                id: 'Susun sebagai CREATE INDEX, nama indeks idx_lessons_course, lalu ON lessons (course_id);.',
                en: 'Arrange as CREATE INDEX, index name idx_lessons_course, then ON lessons (course_id);.',
              },
            },
            {
              id: 'sql_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Batalkan seluruh perubahan di dalam transaksi aktif jika langkah kedua gagal.',
                en: 'Undo all pending changes in an active transaction when a step fails.',
              },
              codeBefore: 'BEGIN;\nUPDATE users SET gems = gems - 30 WHERE id = 1;\n-- error terjadi\n',
              codeAfter: ';',
              options: ['ROLLBACK', 'UNDO', 'CANCEL', 'ABORT_TX'],
              correctAnswer: 'ROLLBACK',
              conceptHint: {
                id: 'Lawan dari COMMIT yang mengembalikan database persis ke kondisi sebelum BEGIN.',
                en: 'The counterpart to COMMIT that restores the database to its state before BEGIN.',
              },
              explanation: {
                id: 'ROLLBACK memastikan pengurangan gems dibatalkan bila pengisian hearts gagal.',
                en: 'ROLLBACK guarantees gems are not deducted if refilling hearts fails.',
              },
              mistake_diagnosis: {
                id: 'Perintah SQL baku untuk membatalkan transaksi adalah ROLLBACK, bukan UNDO atau CANCEL.',
                en: 'Standard SQL uses ROLLBACK to undo a transaction, not UNDO or CANCEL.',
              },
            },
            {
              id: 'sql_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menonaktifkan penggunaan indeks karena membungkus kolom terindeks dengan fungsi.',
                en: 'Tap the line preventing index lookup by wrapping an indexed column inside a function.',
              },
              codeLines: [
                '-- email memiliki indeks B-Tree',
                'SELECT id, name',
                'FROM users',
                "WHERE LOWER(email) = 'siti@bitloop.local';",
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Memanggil LOWER(email) pada kolom terindeks memaksa database memindai seluruh baris kecuali ada expression index.',
                en: 'Wrapping an indexed column in LOWER(email) prevents a plain B-Tree index lookup.',
              },
              explanation: {
                id: 'Baris 4 memakai LOWER(email) sehingga indeks standar email dilewati; simpan email lowercase atau buat functional index.',
                en: 'Line 4 wraps email in LOWER(), bypassing the plain index; normalize on write or add an expression index.',
              },
              mistake_diagnosis: {
                id: 'Menjalankan fungsi pada kolom di sisi kiri WHERE (seperti LOWER(email)) membuat indeks B-Tree biasa tidak terpakai.',
                en: 'Applying a function to an indexed column in WHERE (like LOWER(email)) disables standard index scans.',
              },
            },
            {
              id: 'sql_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan perintah transaksi dan optimasi SQL dengan artinya.',
                en: 'Match each transaction or optimization command with its meaning.',
              },
              pairs: [
                { id: 'm1', left: 'BEGIN', right: { id: 'Memulai blok transaksi atomik', en: 'Starts an atomic transaction block' } },
                { id: 'm2', left: 'COMMIT', right: { id: 'Menyimpan permanen seluruh transaksi', en: 'Permanently saves all transaction writes' } },
                { id: 'm3', left: 'ROLLBACK', right: { id: 'Membatalkan semua perubahan transaksi', en: 'Reverts all uncommitted writes' } },
                { id: 'm4', left: 'EXPLAIN', right: { id: 'Menampilkan rencana eksekusi kueri', en: 'Shows the query execution plan' } },
              ],
              conceptHint: {
                id: 'EXPLAIN membantu memeriksa apakah kueri sudah memakai Index Scan atau masih Full Table Scan.',
                en: 'EXPLAIN reveals whether your query uses an Index Scan or a slow Full Table Scan.',
              },
              explanation: {
                id: 'BEGIN, COMMIT, ROLLBACK, dan EXPLAIN adalah alat wajib untuk menjaga kecepatan dan keandalan database.',
                en: 'BEGIN, COMMIT, ROLLBACK, and EXPLAIN keep production databases fast and reliable.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan EXPLAIN untuk inspeksi rencana kueri dan COMMIT/ROLLBACK untuk menutup transaksi.',
                en: 'Match EXPLAIN to query plan inspection and COMMIT/ROLLBACK to concluding transactions.',
              },
            },
            {
              id: 'sql_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Inspeksi rencana eksekusi SQL untuk memastikan kueri memanfaatkan indeks yang sudah dibuat.',
                en: 'Inspect the SQL query plan to verify your index is being used.',
              },
              codeBefore: '',
              codeAfter: ' SELECT * FROM lessons WHERE course_id = "python_basics";',
              options: ['EXPLAIN', 'INSPECT', 'BENCHMARK', 'TRACE'],
              correctAnswer: 'EXPLAIN',
              conceptHint: {
                id: 'Kata kunci tujuh huruf sebelum SELECT yang menjelaskan strategi pencarian database.',
                en: 'The seven-letter keyword placed before SELECT to print the query plan.',
              },
              explanation: {
                id: 'EXPLAIN menampilkan apakah engine database memilih Index Scan atau Sequential Scan.',
                en: 'EXPLAIN reports whether the database engine chooses an Index Scan or Sequential Scan.',
              },
              mistake_diagnosis: {
                id: 'Gunakan EXPLAIN sebelum SELECT untuk melihat query plan, bukan INSPECT atau TRACE.',
                en: 'Prefix SELECT with EXPLAIN to inspect the query plan, not INSPECT or TRACE.',
              },
            },
          ],
        },
        {
          id: 'sql_u5_l3',
          title: { id: 'Ujian Akhir SQL: Arsitektur Database', en: 'SQL Final Checkpoint: Database Architecture' },
          subtitle: {
            id: 'Selesaikan ujian puncak Unit 5 untuk menuntaskan seluruh jalur kursus SQL.',
            en: 'Finish the Unit 5 final checkpoint to master the full SQL track.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah CREATE VIEW untuk menyimpan laporan ringkas kursus populer.',
                en: 'Arrange a CREATE VIEW statement saving a reusable summary query.',
              },
              blocks: ['AS SELECT course_id, COUNT(*) AS done FROM history GROUP BY course_id;', 'CREATE VIEW', 'course_stats'],
              correctOrder: ['CREATE VIEW', 'course_stats', 'AS SELECT course_id, COUNT(*) AS done FROM history GROUP BY course_id;'],
              conceptHint: {
                id: 'Urutan: CREATE VIEW nama_view AS SELECT ...;',
                en: 'Order: CREATE VIEW view_name AS SELECT ...;',
              },
              explanation: {
                id: 'VIEW menyimpan definisi kueri kompleks sehingga dapat dibaca layaknya tabel virtual biasa.',
                en: 'A VIEW stores a reusable query definition that callers can SELECT from like a virtual table.',
              },
              mistake_diagnosis: {
                id: 'Awali dengan CREATE VIEW, diikuti nama course_stats, lalu AS SELECT ...;.',
                en: 'Begin with CREATE VIEW, then name course_stats, followed by AS SELECT ...;.',
              },
            },
            {
              id: 'sql_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Selesaikan transaksi pembelian nyawa agar perubahan gems dan hearts tersimpan permanen bersamaan.',
                en: 'Finalize the heart-refill transaction so gem and heart updates persist atomically.',
              },
              codeBefore: 'BEGIN;\nUPDATE users SET gems = gems - 30 WHERE id = 1;\nUPDATE users SET hearts = 5 WHERE id = 1;\n',
              codeAfter: ';',
              options: ['COMMIT', 'SAVE', 'APPLY', 'END_TX'],
              correctAnswer: 'COMMIT',
              conceptHint: {
                id: 'Kata kunci enam huruf pasangan resmi dari BEGIN untuk mengesahkan transaksi.',
                en: 'The six-letter SQL keyword finalizing a BEGIN transaction.',
              },
              explanation: {
                id: 'COMMIT menjadikan seluruh mutasi dalam transaksi terlihat sekaligus secara atomik.',
                en: 'COMMIT makes every write inside the transaction durable and atomic.',
              },
              mistake_diagnosis: {
                id: 'SQL memakai COMMIT (bukan SAVE atau APPLY) untuk mengesahkan blok transaksi.',
                en: 'SQL uses COMMIT (not SAVE or APPLY) to finalize a transaction.',
              },
            },
            {
              id: 'sql_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang rentan terhadap SQL Injection karena menggabungkan input pengguna langsung ke string SQL.',
                en: 'Tap the line vulnerable to SQL Injection by concatenating raw user input into SQL.',
              },
              codeLines: [
                '-- Parameterized query aman:',
                'SELECT * FROM users WHERE name = ?;',
                '-- Query rentan:',
                "query = 'SELECT * FROM users WHERE name = ' + userInput;",
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Menggabungkan string userInput langsung dengan + memungkinkan penyerang menyisipkan sintaks SQL berbahaya.',
                en: 'Concatenating userInput directly with + allows attackers to inject arbitrary SQL.',
              },
              explanation: {
                id: 'Baris 4 merangkai string mentah; selalu gunakan parameterized query (?) seperti baris 2.',
                en: 'Line 4 concatenates untrusted input; always use parameterized placeholders (?) as in line 2.',
              },
              mistake_diagnosis: {
                id: 'Jangan pernah menggabungkan input pengguna ke string SQL memakai +; selalu gunakan parameterized query (?).',
                en: 'Never concatenate user input into SQL strings; always use parameterized queries (?).',
              },
            },
            {
              id: 'sql_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan praktik database siap produksi dengan manfaatnya.',
                en: 'Match each production database practice with its benefit.',
              },
              pairs: [
                { id: 'm1', left: 'Parameterized Query (?)', right: { id: 'Mencegah serangan SQL Injection', en: 'Prevents SQL Injection attacks' } },
                { id: 'm2', left: 'Composite Index (a, b)', right: { id: 'Mempercepat filter gabungan dua kolom', en: 'Accelerates multi-column filters' } },
                { id: 'm3', left: 'ON DELETE CASCADE', right: { id: 'Otomatis hapus baris anak saat induk dihapus', en: 'Auto-deletes child rows when parent deletes' } },
                { id: 'm4', left: 'CREATE VIEW', right: { id: 'Menyimpan kueri laporan sebagai tabel virtual', en: 'Saves reusable query as a virtual table' } },
              ],
              conceptHint: {
                id: 'Parameterized query memisahkan struktur perintah SQL dari data pengguna.',
                en: 'Parameterized queries separate SQL syntax from user-supplied data.',
              },
              explanation: {
                id: 'Keamanan parameterized query, indeks komposit, cascade, dan view menutup perjalanan SQL kamu dengan lengkap.',
                en: 'Parameterized queries, composite indexes, cascades, and views complete your SQL mastery.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan Parameterized Query (?) untuk mencegah SQL Injection dan ON DELETE CASCADE untuk pembersihan anak otomatis.',
                en: 'Match Parameterized Queries (?) to preventing SQL Injection and ON DELETE CASCADE to child cleanup.',
              },
            },
            {
              id: 'sql_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Cegah error saat menjalankan skrip migrasi ulang dengan hanya membuat tabel jika belum ada.',
                en: 'Make a table creation migration idempotent so it only creates the table if missing.',
              },
              codeBefore: 'CREATE TABLE IF NOT ',
              codeAfter: ' lesson_stars (id TEXT PRIMARY KEY, stars INT);',
              options: ['EXISTS', 'FOUND', 'PRESENT', 'CREATED'],
              correctAnswer: 'EXISTS',
              conceptHint: {
                id: 'Frasa tiga kata standar DDL SQL: IF NOT ...',
                en: 'The standard SQL DDL guard phrase: IF NOT ...',
              },
              explanation: {
                id: 'CREATE TABLE IF NOT EXISTS aman dijalankan berulang kali saat inisialisasi database lokal.',
                en: 'CREATE TABLE IF NOT EXISTS safely initializes local databases on repeated app launches.',
              },
              mistake_diagnosis: {
                id: 'Frasa DDL SQL yang sah adalah IF NOT EXISTS, bukan IF NOT FOUND atau IF NOT PRESENT.',
                en: 'The valid SQL DDL clause is IF NOT EXISTS, not IF NOT FOUND or IF NOT PRESENT.',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const sqlCourse: Course = composeExpandedCourse(
  baseSqlCourse,
  sqlExpansion,
  sqlAdvanced,
  sqlMastery,
  sqlCapstone
);

import { CourseAdvancedPack } from './composeCourse';

export const sqlAdvanced: CourseAdvancedPack = {
  subtitle: {
    id: 'Dari SELECT & WHERE hingga JOIN, CTE, transaksi ACID, analitik window, optimasi indeks, dan Ujian Final.',
    en: 'From SELECT & WHERE to JOINs, CTEs, ACID transactions, window analytics, index tuning, and the Final Boss.',
  },
  unit7TitleOverride: {
    id: 'Analitik Relasional & Recursive CTE',
    en: 'Relational Analytics & Recursive CTEs',
  },
  advancedUnits: [
    {
      id: 'sql_u8',
      title: {
        id: 'Window Analytics Lanjutan & Cohort',
        en: 'Advanced Window Analytics & Cohorts',
      },
      description: {
        id: 'Bandingkan periode dengan LAG/LEAD, hitung running total dengan window frame, tangani peringkat seri, dan lindungi pembagian dari NULL.',
        en: 'Compare periods with LAG/LEAD, compute running totals using window frames, rank ties cleanly, and guard divisions against NULL.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Window Analytics & Cohort',
          en: 'Window Analytics & Cohorts Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'LAG & LEAD Antar Periode', en: 'Period-Over-Period LAG & LEAD' },
            description: {
              id: 'LAG(col, 1) mengambil nilai baris sebelumnya dalam partisi, sedangkan LEAD(col, 1) mengambil nilai baris berikutnya.',
              en: 'LAG(col, 1) reads the previous row value in a partition, while LEAD(col, 1) reads the next row value.',
            },
            syntax: 'LAG(revenue, 1, 0) OVER (PARTITION BY org_id ORDER BY day)',
          },
          {
            title: { id: 'Running Total & Window Frame', en: 'Running Totals & Window Frames' },
            description: {
              id: 'Gunakan ROWS BETWEEN untuk akumulasi kumulatif maupun rata-rata bergerak secara presisi.',
              en: 'Use ROWS BETWEEN for exact cumulative totals and rolling moving averages.',
            },
            syntax: 'SUM(amount) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)',
          },
          {
            title: { id: 'DENSE_RANK vs RANK', en: 'DENSE_RANK vs RANK' },
            description: {
              id: 'DENSE_RANK() tidak melompati peringkat saat ada nilai seri (1, 1, 2), sedangkan RANK() melompati peringkat (1, 1, 3).',
              en: 'DENSE_RANK() leaves no gaps on ties (1, 1, 2), whereas RANK() skips ranks (1, 1, 3).',
            },
            syntax: 'DENSE_RANK() OVER (PARTITION BY category ORDER BY sales DESC)',
          },
          {
            title: { id: 'COALESCE & NULLIF Anti-Zero', en: 'COALESCE & NULLIF Zero Guard' },
            description: {
              id: 'COALESCE(a, b) mengembalikan nilai non-NULL pertama, dan NULLIF(a, 0) mencegah error pembagian dengan nol.',
              en: 'COALESCE(a, b) returns the first non-NULL value, and NULLIF(a, 0) prevents division-by-zero errors.',
            },
            syntax: 'COALESCE(clicks * 100.0 / NULLIF(impressions, 0), 0)',
          },
        ],
        exampleTitle: {
          id: 'Contoh Pertumbuhan Harian & Running Total',
          en: 'Daily Growth & Running Total Example',
        },
        exampleCode: `SELECT day,\n       revenue,\n       LAG(revenue, 1, 0) OVER (ORDER BY day) AS prev_rev,\n       SUM(revenue) OVER (ORDER BY day) AS running_total\nFROM daily_sales;`,
      },
      lessons: [
        {
          id: 'sql_u8_l1',
          title: { id: 'LAG & LEAD untuk Perbandingan Periode', en: 'LAG & LEAD for Period Comparisons' },
          subtitle: {
            id: 'Membandingkan baris saat ini dengan baris sebelum atau sesudahnya tanpa self-join.',
            en: 'Compare the current row against previous or next rows without self-joins.',
          },
          xpReward: 30,
          gemReward: 10,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u8_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Ambil nilai revenue dari hari sebelumnya untuk menghitung pertumbuhan harian.',
                en: 'Fetch the revenue value from the previous day to calculate daily growth.',
              },
              codeBefore: 'SELECT day, revenue,\n       ',
              codeAfter: '(revenue, 1) OVER (ORDER BY day) AS prev_rev\nFROM daily_sales;',
              options: ['LAG', 'LEAD', 'FIRST', 'PREV'],
              correctAnswer: 'LAG',
              conceptHint: {
                id: 'Fungsi window untuk melihat baris ke belakang dimulai dengan huruf L.',
                en: 'The window function that looks backward to an earlier row starts with L.',
              },
              explanation: {
                id: 'LAG(revenue, 1) membaca nilai revenue dari 1 baris sebelumnya sesuai urutan ORDER BY.',
                en: 'LAG(revenue, 1) reads the revenue value from 1 row prior according to ORDER BY.',
              },
              mistake_diagnosis: {
                id: 'LEAD melihat baris sesudahnya, sedangkan PREV dan FIRST bukan fungsi window standar SQL.',
                en: 'LEAD looks ahead to the next row, while PREV and FIRST are not standard SQL window functions.',
              },
            },
            {
              id: 'sql_u8_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi LEAD untuk melihat tanggal kunjungan berikutnya per pengguna.',
                en: 'Arrange a LEAD expression to look ahead to the next visit date per user.',
              },
              blocks: ['LEAD(visit_date)', 'OVER', '(PARTITION BY user_id', 'ORDER BY visit_date)'],
              correctOrder: ['LEAD(visit_date)', 'OVER', '(PARTITION BY user_id', 'ORDER BY visit_date)'],
              conceptHint: {
                id: 'Urutannya: fungsi window, OVER, lalu klausul PARTITION BY dan ORDER BY di dalam tanda kurung.',
                en: 'Order: window function, OVER, then PARTITION BY and ORDER BY inside parentheses.',
              },
              explanation: {
                id: 'PARTITION BY user_id memastikan baris antar pengguna berbeda tidak saling tercampur saat LEAD membaca baris berikutnya.',
                en: 'PARTITION BY user_id keeps different users isolated so LEAD never reads across user boundaries.',
              },
              mistake_diagnosis: {
                id: 'Tanpa PARTITION BY user_id sebelum ORDER BY, pengguna A bisa membaca tanggal kunjungan milik pengguna B.',
                en: 'Without PARTITION BY user_id before ORDER BY, user A could read a visit date belonging to user B.',
              },
            },
            {
              id: 'sql_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyebabkan error sintaks pada pemakaian fungsi window LAG.',
                en: 'Find the line causing a syntax error when using the LAG window function.',
              },
              codeLines: [
                'SELECT month, sales,',
                '       LAG(sales, 1) (ORDER BY month) AS prev_sales',
                'FROM monthly_metrics',
                'ORDER BY month;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Kata kunci wajib apa yang menghubungkan fungsi window dengan spesifikasi jendelanya?',
                en: 'Which required keyword links a window function to its window specification?',
              },
              explanation: {
                id: 'Baris 2 lupa menyertakan kata kunci OVER sebelum (ORDER BY month). Seharusnya LAG(sales, 1) OVER (ORDER BY month).',
                en: 'Line 2 omits the OVER keyword before (ORDER BY month). It must be LAG(sales, 1) OVER (ORDER BY month).',
              },
              mistake_diagnosis: {
                id: 'Setiap fungsi window di SQL selalu membutuhkan kata kunci OVER di depan tanda kurung spesifikasinya.',
                en: 'Every SQL window function strictly requires the OVER keyword before its specification parentheses.',
              },
            },
            {
              id: 'sql_u8_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Isi argumen ketiga LAG agar baris pertama mengembalikan 0 alih-alih NULL.',
                en: 'Provide the third argument to LAG so the first row returns 0 instead of NULL.',
              },
              codeBefore: 'SELECT day, LAG(revenue, 1, ',
              codeAfter: ') OVER (ORDER BY day) AS prev_rev\nFROM daily_sales;',
              options: ['0', 'NULL', 'FALSE', 'EMPTY'],
              correctAnswer: '0',
              conceptHint: {
                id: 'Argumen ketiga pada LAG(expr, offset, default) menentukan nilai pengganti saat baris sebelumnya tidak ada.',
                en: 'The third argument of LAG(expr, offset, default) sets the fallback value when no prior row exists.',
              },
              explanation: {
                id: 'Menetapkan 0 sebagai nilai default mencegah hasil NULL pada baris paling awal dan memudahkan pengurangan langsung.',
                en: 'Setting 0 as the default avoids NULL on the first row and simplifies direct subtraction.',
              },
              mistake_diagnosis: {
                id: 'NULL tetap menghasilkan NULL, sedangkan angka 0 langsung aman dipakai untuk perhitungan selisih.',
                en: 'NULL still produces NULL, whereas numeric 0 is immediately safe for delta calculations.',
              },
            },
            {
              id: 'sql_u8_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan komponen fungsi window LAG/LEAD dengan perannya.',
                en: 'Match each LAG/LEAD window component with its role.',
              },
              pairs: [
                { id: 'p1', left: 'LAG(col, 1)', right: { id: 'Baca 1 baris sebelumnya', en: 'Read 1 row backward' } },
                { id: 'p2', left: 'LEAD(col, 1)', right: { id: 'Baca 1 baris berikutnya', en: 'Read 1 row forward' } },
                { id: 'p3', left: 'PARTITION BY', right: { id: 'Reset jendela per grup', en: 'Reset window per group' } },
                { id: 'p4', left: 'Default arg', right: { id: 'Pengganti NULL di tepi', en: 'Edge-row NULL fallback' } },
              ],
              conceptHint: {
                id: 'Cocokkan arah baca LAG/LEAD, pengelompokan partisi, dan argumen cadangan.',
                en: 'Match the LAG/LEAD direction, partition grouping, and fallback argument.',
              },
              explanation: {
                id: 'Kombinasi LAG/LEAD, PARTITION BY, dan nilai default membuat analisis pertumbuhan antar periode tetap ringkas.',
                en: 'Combining LAG/LEAD, PARTITION BY, and default values keeps period-over-period analytics concise.',
              },
              mistake_diagnosis: {
                id: 'Ingat: LAG melihat ke belakang (masa lalu), LEAD melihat ke depan (masa depan).',
                en: 'Remember: LAG looks backward (past), while LEAD looks forward (future).',
              },
            },
          ],
        },
        {
          id: 'sql_u8_l2',
          title: { id: 'Running Total & Window Frames', en: 'Running Totals & Window Frames' },
          subtitle: {
            id: 'Menghitung akumulasi berjalan dan rata-rata bergerak dengan ROWS BETWEEN.',
            en: 'Compute cumulative sums and moving averages with ROWS BETWEEN.',
          },
          xpReward: 30,
          gemReward: 10,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausul frame untuk menghitung rata-rata bergerak 3 hari (2 hari sebelumnya sampai hari ini).',
                en: 'Complete the frame clause for a 3-day moving average (2 preceding days through today).',
              },
              codeBefore: 'AVG(orders) OVER (\n  ORDER BY order_date\n  ROWS BETWEEN ',
              codeAfter: ' AND CURRENT ROW\n)',
              options: ['2 PRECEDING', '3 PRECEDING', 'UNBOUNDED FOLLOWING', '2 FOLLOWING'],
              correctAnswer: '2 PRECEDING',
              conceptHint: {
                id: '2 baris sebelumnya + 1 baris saat ini (CURRENT ROW) = total 3 baris.',
                en: '2 preceding rows + 1 current row = 3 rows total.',
              },
              explanation: {
                id: 'ROWS BETWEEN 2 PRECEDING AND CURRENT ROW mencakup baris ke-(n-2), (n-1), dan n sehingga tepat 3 hari.',
                en: 'ROWS BETWEEN 2 PRECEDING AND CURRENT ROW includes rows n-2, n-1, and n for an exact 3-day window.',
              },
              mistake_diagnosis: {
                id: '3 PRECEDING AND CURRENT ROW sebenarnya mencakup 4 baris, bukan 3.',
                en: '3 PRECEDING AND CURRENT ROW actually includes 4 rows, not 3.',
              },
            },
            {
              id: 'sql_u8_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun ekspresi running total dari baris awal partisi hingga baris saat ini.',
                en: 'Arrange a running total expression from the start of the partition to the current row.',
              },
              blocks: ['SUM(amount) OVER (', 'ORDER BY created_at', 'ROWS BETWEEN', 'UNBOUNDED PRECEDING AND CURRENT ROW)'],
              correctOrder: ['SUM(amount) OVER (', 'ORDER BY created_at', 'ROWS BETWEEN', 'UNBOUNDED PRECEDING AND CURRENT ROW)'],
              conceptHint: {
                id: 'Mulai dari SUM(amount) OVER (, lanjut ORDER BY, lalu ROWS BETWEEN batas awal dan akhir.',
                en: 'Start with SUM(amount) OVER (, follow with ORDER BY, then ROWS BETWEEN start and end bounds.',
              },
              explanation: {
                id: 'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW menjumlahkan secara kumulatif baris demi baris tanpa menggabungkan tanggal duplikat.',
                en: 'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW accumulates strictly row by row even when timestamps tie.',
              },
              mistake_diagnosis: {
                id: 'Klausul frame ROWS BETWEEN harus selalu berada setelah ORDER BY di dalam OVER (...).',
                en: 'The ROWS BETWEEN frame clause must always appear after ORDER BY inside OVER (...).',
              },
            },
            {
              id: 'sql_u8_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris dengan definisi frame window yang terbalik dan tidak valid.',
                en: 'Find the line with an inverted, invalid window frame boundary.',
              },
              codeLines: [
                'SELECT day, revenue,',
                '  SUM(revenue) OVER (',
                '    ORDER BY day',
                '    ROWS BETWEEN CURRENT ROW AND 6 PRECEDING',
                '  ) AS rolling_7d',
                'FROM daily_sales;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Batas awal frame tidak boleh datang setelah batas akhir frame.',
                en: 'The starting frame bound cannot come after the ending frame bound.',
              },
              explanation: {
                id: 'Baris 4 menaruh CURRENT ROW sebelum 6 PRECEDING. Batas lebih awal harus di depan: ROWS BETWEEN 6 PRECEDING AND CURRENT ROW.',
                en: 'Line 4 puts CURRENT ROW before 6 PRECEDING. The earlier bound must come first: ROWS BETWEEN 6 PRECEDING AND CURRENT ROW.',
              },
              mistake_diagnosis: {
                id: 'SQL mensyaratkan frame bound ditulis dari posisi lebih awal ke posisi lebih akhir.',
                en: 'SQL requires window frame bounds to be ordered from earlier position to later position.',
              },
            },
            {
              id: 'sql_u8_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih fungsi agregat yang tepat untuk menghitung total kumulatif saldo rekening per tanggal.',
                en: 'Choose the aggregate function for a cumulative account balance by date.',
              },
              codeBefore: 'SELECT tx_date,\n       ',
              codeAfter: '(delta) OVER (PARTITION BY account_id ORDER BY tx_date) AS balance\nFROM ledger;',
              options: ['SUM', 'COUNT', 'MAX', 'MIN'],
              correctAnswer: 'SUM',
              conceptHint: {
                id: 'Saldo berjalan diperoleh dengan menjumlahkan perubahan (delta) dari waktu ke waktu.',
                en: 'A running balance adds up transaction deltas over time.',
              },
              explanation: {
                id: 'SUM(delta) OVER (...) mengakumulasi kredit positif dan debit negatif menjadi saldo terkini pada setiap transaksi.',
                en: 'SUM(delta) OVER (...) accumulates positive credits and negative debits into the running balance per transaction.',
              },
              mistake_diagnosis: {
                id: 'COUNT hanya menghitung jumlah transaksi, bukan nilai nominal saldo.',
                en: 'COUNT only counts the number of transactions rather than summing monetary deltas.',
              },
            },
            {
              id: 'sql_u8_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan batas frame SQL dengan maknanya.',
                en: 'Match each SQL window frame bound with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'UNBOUNDED PRECEDING', right: { id: 'Dari baris pertama partisi', en: 'From the first partition row' } },
                { id: 'p2', left: 'CURRENT ROW', right: { id: 'Baris yang sedang dihitung', en: 'The row currently evaluated' } },
                { id: 'p3', left: '6 PRECEDING', right: { id: '6 baris sebelum baris ini', en: '6 rows before this row' } },
                { id: 'p4', left: 'UNBOUNDED FOLLOWING', right: { id: 'Sampai baris terakhir partisi', en: 'Through the last partition row' } },
              ],
              conceptHint: {
                id: 'PRECEDING berarti ke atas/sebelumnya, FOLLOWING berarti ke bawah/sesudahnya.',
                en: 'PRECEDING means earlier rows, while FOLLOWING means later rows.',
              },
              explanation: {
                id: 'Memahami batas frame memungkinkan perhitungan running total, moving average, dan persentase terhadap total partisi.',
                en: 'Mastering frame bounds unlocks running totals, moving averages, and percent-of-total metrics.',
              },
              mistake_diagnosis: {
                id: 'UNBOUNDED berarti tanpa batas jumlah baris hingga ujung partisi.',
                en: 'UNBOUNDED means extending all the way to the edge of the partition.',
              },
            },
          ],
        },
        {
          id: 'sql_u8_l3',
          title: { id: 'DENSE_RANK, COALESCE & NULLIF', en: 'DENSE_RANK, COALESCE & NULLIF' },
          subtitle: {
            id: 'Menangani peringkat seri dan pembagian aman tanpa error division-by-zero.',
            en: 'Handle tied rankings cleanly and guard against division-by-zero errors.',
          },
          xpReward: 30,
          gemReward: 10,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u8_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih fungsi peringkat yang memberi urutan (1, 1, 2) saat dua skor tertinggi bernilai sama.',
                en: 'Pick the ranking function that yields (1, 1, 2) when two top scores tie.',
              },
              codeBefore: 'SELECT player_name, score,\n       ',
              codeAfter: '() OVER (ORDER BY score DESC) AS tier\nFROM leaderboard;',
              options: ['DENSE_RANK', 'RANK', 'ROW_NUMBER', 'NTILE'],
              correctAnswer: 'DENSE_RANK',
              conceptHint: {
                id: 'Kata "DENSE" berarti rapat tanpa lompatan angka peringkat.',
                en: 'The word "DENSE" means tightly packed with no gaps in rank numbers.',
              },
              explanation: {
                id: 'DENSE_RANK() memberi peringkat 1, 1, 2 tanpa celah, cocok untuk mengambil Top-3 nilai skor unik.',
                en: 'DENSE_RANK() assigns 1, 1, 2 with no gaps, ideal for fetching Top-3 distinct score tiers.',
              },
              mistake_diagnosis: {
                id: 'RANK() melompati angka menjadi 1, 1, 3, sedangkan ROW_NUMBER() memaksa angka unik 1, 2, 3.',
                en: 'RANK() skips to 1, 1, 3, while ROW_NUMBER() forces unique numbers 1, 2, 3.',
              },
            },
            {
              id: 'sql_u8_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun rumus konversi aman yang tidak error ketika total_visits bernilai 0.',
                en: 'Arrange a safe conversion rate expression that avoids errors when total_visits is 0.',
              },
              blocks: ['COALESCE(', 'orders * 100.0 /', 'NULLIF(total_visits, 0)', ', 0)'],
              correctOrder: ['COALESCE(', 'orders * 100.0 /', 'NULLIF(total_visits, 0)', ', 0)'],
              conceptHint: {
                id: 'Bungkus pembagian dengan COALESCE(..., 0) dan lindungi penyebut dengan NULLIF(total_visits, 0).',
                en: 'Wrap the division in COALESCE(..., 0) and guard the denominator with NULLIF(total_visits, 0).',
              },
              explanation: {
                id: 'NULLIF(total_visits, 0) mengubah 0 menjadi NULL agar pembagian menghasilkan NULL, lalu COALESCE mengubah NULL menjadi 0.',
                en: 'NULLIF(total_visits, 0) turns 0 into NULL so division yields NULL instead of crashing, then COALESCE turns NULL into 0.',
              },
              mistake_diagnosis: {
                id: 'COALESCE harus membungkus keseluruhan pembagian agar hasil NULL dari NULLIF berubah menjadi 0.',
                en: 'COALESCE must wrap the entire division so the NULL returned by NULLIF converts cleanly to 0.',
              },
            },
            {
              id: 'sql_u8_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang bisa memicu error division by zero pada hari tanpa pengunjung.',
                en: 'Find the line that can trigger a division-by-zero error on days with zero visits.',
              },
              codeLines: [
                'SELECT campaign_id,',
                '       clicks,',
                '       impressions,',
                '       clicks * 100.0 / impressions AS ctr',
                'FROM ad_stats;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Periksa penyebut pada perhitungan persentase CTR.',
                en: 'Check the denominator in the CTR percentage calculation.',
              },
              explanation: {
                id: 'Baris 4 membagi langsung dengan impressions tanpa NULLIF(impressions, 0), yang akan gagal jika impressions bernilai 0.',
                en: 'Line 4 divides directly by impressions without NULLIF(impressions, 0), failing whenever impressions is 0.',
              },
              mistake_diagnosis: {
                id: 'Selalu lindungi penyebut kolom dinamis dengan NULLIF(col, 0) pada query analitik produksi.',
                en: 'Always guard dynamic column denominators with NULLIF(col, 0) in production analytics queries.',
              },
            },
            {
              id: 'sql_u8_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Ganti nilai nickname yang NULL dengan nama tampilan default "Anonim".',
                en: 'Fallback a NULL nickname to the default display name "Anonymous".',
              },
              codeBefore: 'SELECT ',
              codeAfter: '(nickname, \'Anonymous\') AS display_name\nFROM users;',
              options: ['COALESCE', 'NULLIF', 'CONCAT', 'COUNT'],
              correctAnswer: 'COALESCE',
              conceptHint: {
                id: 'Fungsi standar SQL ini memilih argumen pertama yang bukan NULL.',
                en: 'This standard SQL function picks the first non-NULL argument.',
              },
              explanation: {
                id: 'COALESCE(nickname, \'Anonymous\') mengevaluasi dari kiri ke kanan dan mengembalikan nilai non-NULL pertama.',
                en: 'COALESCE(nickname, \'Anonymous\') evaluates left to right and returns the first non-NULL value.',
              },
              mistake_diagnosis: {
                id: 'NULLIF justru menghasilkan NULL bila dua nilai sama, bukan memberi nilai cadangan.',
                en: 'NULLIF produces NULL when two values match instead of supplying a fallback.',
              },
            },
            {
              id: 'sql_u8_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan fungsi analitik SQL dengan perilaku khasnya.',
                en: 'Match each SQL analytics function with its behavior.',
              },
              pairs: [
                { id: 'p1', left: 'ROW_NUMBER()', right: { id: 'Urutan unik 1, 2, 3 tanpa seri', en: 'Unique sequence 1, 2, 3 with no ties' } },
                { id: 'p2', left: 'RANK()', right: { id: 'Seri lompat peringkat: 1, 1, 3', en: 'Ties skip ranks: 1, 1, 3' } },
                { id: 'p3', left: 'DENSE_RANK()', right: { id: 'Seri rapat tanpa lompat: 1, 1, 2', en: 'Ties without gaps: 1, 1, 2' } },
                { id: 'p4', left: 'NULLIF(x, 0)', right: { id: 'Ubah angka 0 menjadi NULL', en: 'Turn 0 into NULL safely' } },
              ],
              conceptHint: {
                id: 'Bedakan cara ketiga fungsi ranking menangani nilai seri dan peran NULLIF.',
                en: 'Distinguish how the three ranking functions handle ties and what NULLIF returns.',
              },
              explanation: {
                id: 'Memilih fungsi ranking yang tepat dan melindungi nilai NULL menjaga laporan cohort tetap akurat.',
                en: 'Picking the right ranking function and guarding NULLs keeps cohort reports rock-solid.',
              },
              mistake_diagnosis: {
                id: 'ROW_NUMBER selalu berbeda tiap baris, RANK melompat setelah seri, DENSE_RANK tidak melompat.',
                en: 'ROW_NUMBER is always unique, RANK leaves gaps after ties, and DENSE_RANK never leaves gaps.',
              },
            },
          ],
        },
        {
          id: 'sql_u8_l4',
          title: { id: 'Ujian Unit 8: Window Analytics', en: 'Unit 8 Checkpoint: Window Analytics' },
          subtitle: {
            id: 'Uji penguasaan LAG/LEAD, running total, ranking, dan proteksi NULL.',
            en: 'Test your mastery of LAG/LEAD, running totals, rankings, and NULL guards.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u8_l4_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Hitung selisih harga saham terhadap penutupan hari sebelumnya menggunakan fungsi window.',
                en: 'Compute stock price change against the previous trading day using a window function.',
              },
              codeBefore: 'SELECT trade_date, close_price - ',
              codeAfter: '(close_price) OVER (ORDER BY trade_date) AS diff\nFROM prices;',
              options: ['LAG', 'LEAD', 'RANK', 'SUM'],
              correctAnswer: 'LAG',
              conceptHint: {
                id: 'Kita mengurangi harga hari ini dengan harga 1 baris sebelumnya.',
                en: 'We subtract 1 previous row from today’s closing price.',
              },
              explanation: {
                id: 'close_price - LAG(close_price) OVER (ORDER BY trade_date) langsung menghasilkan perubahan harian.',
                en: 'close_price - LAG(close_price) OVER (ORDER BY trade_date) directly gives the daily price delta.',
              },
              mistake_diagnosis: {
                id: 'LEAD akan membandingkan hari ini dengan harga besok, bukan kemarin.',
                en: 'LEAD would compare today against tomorrow instead of yesterday.',
              },
            },
            {
              id: 'sql_u8_l4_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query CTE untuk mengambil 2 produk terlaris per kategori dengan DENSE_RANK.',
                en: 'Arrange a CTE filter to keep the top 2 selling products per category using DENSE_RANK.',
              },
              blocks: ['SELECT * FROM (', 'SELECT name, DENSE_RANK() OVER (PARTITION BY cat ORDER BY qty DESC) AS rk', 'FROM products) t', 'WHERE rk <= 2;'],
              correctOrder: ['SELECT * FROM (', 'SELECT name, DENSE_RANK() OVER (PARTITION BY cat ORDER BY qty DESC) AS rk', 'FROM products) t', 'WHERE rk <= 2;'],
              conceptHint: {
                id: 'Hasil fungsi window tidak boleh disaring langsung di WHERE query yang sama; bungkus dalam subquery.',
                en: 'Window function aliases cannot be filtered in the same WHERE clause; wrap them in a subquery.',
              },
              explanation: {
                id: 'Subquery menghitung rk terlebih dahulu, lalu WHERE rk <= 2 di luar menyaring dua peringkat teratas per kategori.',
                en: 'The subquery computes rk first, and the outer WHERE rk <= 2 filters the top two ranks per category.',
              },
              mistake_diagnosis: {
                id: 'WHERE dieksekusi sebelum fungsi window, jadi penyaringan peringkat wajib dilakukan di query luar.',
                en: 'WHERE executes before window functions, so filtering by rank must happen in an outer query.',
              },
            },
            {
              id: 'sql_u8_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang salah menempatkan fungsi window di klausa WHERE.',
                en: 'Find the line that illegally places a window function inside the WHERE clause.',
              },
              codeLines: [
                'SELECT user_id, spent,',
                '       RANK() OVER (ORDER BY spent DESC) AS r',
                'FROM customer_totals',
                'WHERE RANK() OVER (ORDER BY spent DESC) <= 5;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Klausa mana di SQL yang tidak mengizinkan fungsi window?',
                en: 'Which SQL clause forbids window functions directly?',
              },
              explanation: {
                id: 'Baris 4 gagal karena fungsi window tidak diizinkan di WHERE. Gunakan CTE atau subquery untuk menyaring r <= 5.',
                en: 'Line 4 fails because window functions are disallowed in WHERE. Use a CTE or subquery to filter r <= 5.',
              },
              mistake_diagnosis: {
                id: 'Urutan eksekusi SQL menjalankan WHERE sebelum SELECT/window, sehingga fungsi window belum ada saat WHERE berjalan.',
                en: 'SQL evaluates WHERE before SELECT/window functions, so window results do not exist during WHERE.',
              },
            },
            {
              id: 'sql_u8_l4_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pembagian aman berikut agar tidak pernah error saat denominator = 0.',
                en: 'Complete this safe ratio so it never errors when denominator = 0.',
              },
              codeBefore: 'SELECT COALESCE(numerator * 1.0 / ',
              codeAfter: '(denominator, 0), 0) AS ratio\nFROM kpis;',
              options: ['NULLIF', 'COALESCE', 'IFNULL', 'CAST'],
              correctAnswer: 'NULLIF',
              conceptHint: {
                id: 'Fungsi ini mengubah nilai penyebut 0 menjadi NULL.',
                en: 'This function converts a 0 denominator into NULL.',
              },
              explanation: {
                id: 'NULLIF(denominator, 0) mengubah 0 menjadi NULL sehingga pembagian aman dan ditangani oleh COALESCE(..., 0).',
                en: 'NULLIF(denominator, 0) converts 0 to NULL so division stays safe and falls back via COALESCE(..., 0).',
              },
              mistake_diagnosis: {
                id: 'COALESCE tidak mengubah 0 menjadi NULL; hanya NULLIF(denominator, 0) yang melakukannya.',
                en: 'COALESCE does not turn 0 into NULL; only NULLIF(denominator, 0) does.',
              },
            },
            {
              id: 'sql_u8_l4_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan skenario analitik dengan pola SQL yang paling tepat.',
                en: 'Match each analytics scenario with the best SQL pattern.',
              },
              pairs: [
                { id: 'p1', left: 'Pertumbuhan bulanan', right: { id: 'LAG(rev) OVER (ORDER BY m)', en: 'LAG(rev) OVER (ORDER BY m)' } },
                { id: 'p2', left: 'Moving avg 7 hari', right: { id: 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', en: 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW' } },
                { id: 'p3', left: 'Top 3 skor unik', right: { id: 'DENSE_RANK() di CTE', en: 'DENSE_RANK() in a CTE' } },
                { id: 'p4', left: 'Cegah bagi nol', right: { id: 'NULLIF(denom, 0)', en: 'NULLIF(denom, 0)' } },
              ],
              conceptHint: {
                id: 'Cocokkan kebutuhan bisnis dengan fungsi window atau proteksi NULL yang sesuai.',
                en: 'Match each business metric with its corresponding window function or NULL guard.',
              },
              explanation: {
                id: 'Keempat pola ini membentuk pondasi query analitik cohort dan retensi di database modern.',
                en: 'These four patterns form the backbone of modern cohort and retention SQL analytics.',
              },
              mistake_diagnosis: {
                id: 'Ingat bahwa 7 hari berjalan menggunakan 6 PRECEDING + CURRENT ROW.',
                en: 'Remember that a 7-day rolling window uses 6 PRECEDING + CURRENT ROW.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u9',
      title: {
        id: 'Optimasi Indeks, EXPLAIN & UPSERT',
        en: 'Index Optimization, EXPLAIN & UPSERT',
      },
      description: {
        id: 'Rancang indeks komposit yang efektif, tulis predikat sargable, baca EXPLAIN ANALYZE, dan terapkan UPSERT atomik.',
        en: 'Design effective composite indexes, write sargable predicates, read EXPLAIN ANALYZE plans, and execute atomic UPSERTs.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Indeks, EXPLAIN & UPSERT',
          en: 'Indexes, EXPLAIN & UPSERT Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Aturan Leftmost Prefix', en: 'Leftmost Prefix Rule' },
            description: {
              id: 'Indeks komposit (a, b) efektif untuk pencarian kolom a saja atau (a, b), sesuai urutan kolom paling kiri.',
              en: 'A composite index on (a, b) serves lookups on a alone or (a, b) starting from the leading column.',
            },
            syntax: 'CREATE INDEX idx_orders_user_date ON orders (user_id, created_at);',
          },
          {
            title: { id: 'Predikat Sargable', en: 'Sargable Predicates' },
            description: {
              id: 'Hindari membungkus kolom terindeks dengan fungsi di WHERE; gunakan perbandingan rentang (>= dan <).',
              en: 'Avoid wrapping indexed columns in functions inside WHERE; use half-open range predicates (>= and <).',
            },
            syntax: "WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'",
          },
          {
            title: { id: 'Analisis EXPLAIN ANALYZE', en: 'EXPLAIN ANALYZE Plans' },
            description: {
              id: 'EXPLAIN ANALYZE memperlihatkan apakah query memakai Index Scan, Index Only Scan, atau Seq Scan.',
              en: 'EXPLAIN ANALYZE reveals whether the planner picks an Index Scan, Index Only Scan, or Seq Scan.',
            },
            syntax: 'EXPLAIN ANALYZE SELECT id FROM orders WHERE user_id = 42;',
          },
          {
            title: { id: 'UPSERT Atomik', en: 'Atomic UPSERT' },
            description: {
              id: 'INSERT ... ON CONFLICT (...) DO UPDATE menyisipkan atau memperbarui baris dalam satu langkah atomik.',
              en: 'INSERT ... ON CONFLICT (...) DO UPDATE inserts or updates conflicting rows in one atomic step.',
            },
            syntax: 'ON CONFLICT (user_id) DO UPDATE SET theme = EXCLUDED.theme;',
          },
        ],
        exampleTitle: {
          id: 'Contoh Indeks Komposit & UPSERT',
          en: 'Composite Index & UPSERT Example',
        },
        exampleCode: `CREATE INDEX idx_orders_user_date ON orders (user_id, created_at);\n\nINSERT INTO settings (user_id, theme)\nVALUES (42, 'paper_sage')\nON CONFLICT (user_id) DO UPDATE SET theme = EXCLUDED.theme;`,
      },
      lessons: [
        {
          id: 'sql_u9_l1',
          title: { id: 'Composite Index & Leftmost Prefix', en: 'Composite Indexes & Leftmost Prefix' },
          subtitle: {
            id: 'Merancang urutan kolom indeks majemuk agar query pencarian selalu cepat.',
            en: 'Design composite index column order so lookups stay fast.',
          },
          xpReward: 30,
          gemReward: 10,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u9_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Buat indeks komposit pada tabel orders untuk query yang sering menyaring status lalu created_at.',
                en: 'Create a composite index on orders for queries filtering by status and then created_at.',
              },
              codeBefore: 'CREATE ',
              codeAfter: ' idx_orders_status_date\nON orders (status, created_at);',
              options: ['INDEX', 'KEY', 'VIEW', 'TRIGGER'],
              correctAnswer: 'INDEX',
              conceptHint: {
                id: 'Perintah DDL standar untuk membuat indeks diawali CREATE INDEX.',
                en: 'The standard DDL statement for indexes starts with CREATE INDEX.',
              },
              explanation: {
                id: 'CREATE INDEX idx_orders_status_date ON orders (status, created_at) meletakkan kolom kesetaraan (status) sebelum kolom rentang (created_at).',
                en: 'CREATE INDEX idx_orders_status_date ON orders (status, created_at) puts the equality column (status) before the range column (created_at).',
              },
              mistake_diagnosis: {
                id: 'VIEW menyimpan query virtual, sedangkan INDEX membangun struktur B-Tree untuk mempercepat pencarian.',
                en: 'VIEW defines a virtual query, while INDEX builds a B-Tree structure to accelerate lookups.',
              },
            },
            {
              id: 'sql_u9_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah pembuatan indeks unik pada kolom email di tabel users.',
                en: 'Arrange a statement creating a unique index on the email column of users.',
              },
              blocks: ['CREATE UNIQUE INDEX', 'idx_users_email', 'ON users', '(email);'],
              correctOrder: ['CREATE UNIQUE INDEX', 'idx_users_email', 'ON users', '(email);'],
              conceptHint: {
                id: 'Urutannya: CREATE UNIQUE INDEX, nama indeks, ON nama_tabel, lalu daftar kolom.',
                en: 'Order: CREATE UNIQUE INDEX, index name, ON table_name, then column list.',
              },
              explanation: {
                id: 'UNIQUE INDEX sekaligus mempercepat pencarian berdasarkan email dan menjamin tidak ada dua akun dengan email identik.',
                en: 'A UNIQUE INDEX both speeds up email lookups and enforces that no two accounts share an email.',
              },
              mistake_diagnosis: {
                id: 'Kata kunci UNIQUE diletakkan di antara CREATE dan INDEX.',
                en: 'The UNIQUE keyword sits directly between CREATE and INDEX.',
              },
            },
            {
              id: 'sql_u9_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris query yang membuat indeks pada created_at tidak bisa dipakai karena tidak sargable.',
                en: 'Find the query line that prevents an index on created_at from being used (non-sargable).',
              },
              codeLines: [
                'SELECT id, total',
                'FROM orders',
                'WHERE EXTRACT(YEAR FROM created_at) = 2026',
                'ORDER BY id;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Membungkus kolom terindeks di dalam fungsi memaksa database memindai seluruh tabel.',
                en: 'Wrapping an indexed column inside a function forces a full table scan.',
              },
              explanation: {
                id: 'Baris 3 membungkus created_at dengan EXTRACT(...). Ganti dengan rentang: created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'.',
                en: 'Line 3 wraps created_at in EXTRACT(...). Rewrite as a range: created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'.',
              },
              mistake_diagnosis: {
                id: 'Predikat sargable menjaga kolom terindeks berdiri sendiri di sisi kiri operator perbandingan.',
                en: 'Sargable predicates keep the indexed column bare on one side of the comparison operator.',
              },
            },
            {
              id: 'sql_u9_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Dengan indeks komposit (tenant_id, user_id, created_at), klausa WHERE mana yang paling memanfaatkan leftmost prefix?',
                en: 'Given composite index (tenant_id, user_id, created_at), which WHERE filter uses the leftmost prefix?',
              },
              codeBefore: 'SELECT id FROM events\nWHERE ',
              codeAfter: ';',
              options: ['tenant_id = 7 AND user_id = 99', 'user_id = 99', 'created_at > \'2026-01-01\'', 'user_id = 99 AND created_at > \'2026-01-01\''],
              correctAnswer: 'tenant_id = 7 AND user_id = 99',
              conceptHint: {
                id: 'Leftmost prefix wajib menyertakan kolom paling kiri pada definisi indeks.',
                en: 'The leftmost prefix rule requires starting with the first (leftmost) index column.',
              },
              explanation: {
                id: 'tenant_id adalah kolom pertama indeks, sehingga menyaring tenant_id = 7 AND user_id = 99 dapat langsung melompat di B-Tree.',
                en: 'tenant_id is the leading index column, so filtering tenant_id = 7 AND user_id = 99 jumps directly into the B-Tree.',
              },
              mistake_diagnosis: {
                id: 'Menyaring user_id atau created_at tanpa tenant_id melewati kolom paling kiri indeks komposit.',
                en: 'Filtering user_id or created_at without tenant_id skips the composite index leading column.',
              },
            },
            {
              id: 'sql_u9_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan istilah optimasi indeks dengan penjelasannya.',
                en: 'Match each index optimization concept with its explanation.',
              },
              pairs: [
                { id: 'p1', left: 'Leftmost Prefix', right: { id: 'Mulai dari kolom indeks pertama', en: 'Start with the leading index column' } },
                { id: 'p2', left: 'Sargable Predicate', right: { id: 'Kolom tidak dibungkus fungsi', en: 'Column is not wrapped in a function' } },
                { id: 'p3', left: 'Covering Index', right: { id: 'Semua kolom tersedia di indeks', en: 'All needed columns live in the index' } },
                { id: 'p4', left: 'Write Overhead', right: { id: 'Terlalu banyak indeks memperlambat INSERT', en: 'Too many indexes slow down INSERTs' } },
              ],
              conceptHint: {
                id: 'Cocokkan keunggulan pencarian indeks dan biaya saat menulis data baru.',
                en: 'Match index lookup strengths and the trade-off on write operations.',
              },
              explanation: {
                id: 'Indeks yang tepat membuat bacaan super cepat sambil menjaga biaya pembaruan saat INSERT/UPDATE tetap rendah.',
                en: 'Well-chosen indexes make reads blazing fast while keeping INSERT/UPDATE maintenance overhead low.',
              },
              mistake_diagnosis: {
                id: 'Setiap indeks tambahan harus diperbarui setiap kali baris di-INSERT, UPDATE, atau DELETE.',
                en: 'Every extra index must be maintained on every INSERT, UPDATE, and DELETE.',
              },
            },
          ],
        },
        {
          id: 'sql_u9_l2',
          title: { id: 'Membaca EXPLAIN & Query Plan', en: 'Reading EXPLAIN & Query Plans' },
          subtitle: {
            id: 'Memeriksa rencana eksekusi query sebelum dan sesudah optimasi.',
            en: 'Inspect execution plans before and after tuning a query.',
          },
          xpReward: 30,
          gemReward: 10,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u9_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan kata kunci di awal SELECT untuk melihat rencana eksekusi dan waktu aktual di PostgreSQL.',
                en: 'Prepend the command to inspect the execution plan and real runtime metrics in PostgreSQL.',
              },
              codeBefore: '',
              codeAfter: ' ANALYZE\nSELECT * FROM orders WHERE user_id = 42;',
              options: ['EXPLAIN', 'DESCRIBE', 'INSPECT', 'BENCHMARK'],
              correctAnswer: 'EXPLAIN',
              conceptHint: {
                id: 'Perintah ini menjelaskan rencana kerja query planner.',
                en: 'This command literally explains the query planner strategy.',
              },
              explanation: {
                id: 'EXPLAIN ANALYZE menjalankan query dan menampilkan rencana node beserta waktu eksekusi nyata dan jumlah baris aktual.',
                en: 'EXPLAIN ANALYZE runs the query and reports plan nodes alongside actual runtime and row counts.',
              },
              mistake_diagnosis: {
                id: 'INSPECT dan BENCHMARK bukan perintah standar rencana eksekusi SQL.',
                en: 'INSPECT and BENCHMARK are not standard SQL execution-plan commands.',
              },
            },
            {
              id: 'sql_u9_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query pencarian awalan yang bisa memanfaatkan indeks B-Tree secara efisien.',
                en: 'Arrange a prefix search query that can efficiently leverage a B-Tree index.',
              },
              blocks: ['SELECT id, email', 'FROM users', 'WHERE email', "LIKE 'awan%';"],
              correctOrder: ['SELECT id, email', 'FROM users', 'WHERE email', "LIKE 'awan%';"],
              conceptHint: {
                id: 'Wildcard % di akhir pola (prefix match) tetap bisa memakai indeks B-Tree.',
                en: 'A trailing % wildcard (prefix match) can still use a B-Tree index.',
              },
              explanation: {
                id: "LIKE 'awan%' mencari rentang alfabetis terurut di indeks, berbeda dengan '%awan%' yang memaksa scan penuh.",
                en: "LIKE 'awan%' scans a contiguous alphabetical range in the index, unlike '%awan%' which forces a full scan.",
              },
              mistake_diagnosis: {
                id: 'Susunan standar SQL adalah SELECT ... FROM ... WHERE ... LIKE ...',
                en: 'Standard SQL order is SELECT ... FROM ... WHERE ... LIKE ...',
              },
            },
            {
              id: 'sql_u9_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mencegah indeks B-Tree pada kolom sku digunakan karena wildcard di awal.',
                en: 'Find the line that defeats a B-Tree index on sku due to a leading wildcard.',
              },
              codeLines: [
                'SELECT id, sku, price',
                'FROM products',
                "WHERE sku LIKE '%PRO-99'",
                'LIMIT 20;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Pola LIKE dengan % di depan tidak dapat menggunakan urutan alfabetis B-Tree.',
                en: 'A LIKE pattern starting with % cannot use B-Tree alphabetical ordering.',
              },
              explanation: {
                id: "Baris 3 memakai leading wildcard '%PRO-99' sehingga planner terpaksa melakukan Sequential Scan di seluruh tabel.",
                en: "Line 3 uses a leading wildcard '%PRO-99', forcing the planner into a full Sequential Scan.",
              },
              mistake_diagnosis: {
                id: 'B-Tree diurutkan dari karakter pertama, jadi % di posisi pertama melumpuhkan pencarian cepat B-Tree.',
                en: 'B-Trees are ordered from the first character, so a leading % disables fast B-Tree seeks.',
              },
            },
            {
              id: 'sql_u9_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Pada output EXPLAIN, operasi mana yang membaca data langsung dari indeks tanpa menyentuh tabel utama (heap)?',
                en: 'In EXPLAIN output, which scan reads data directly from the index without touching the main table heap?',
              },
              codeBefore: '-- Fastest lookup plan when all selected columns are inside the index:\n-- ',
              codeAfter: '',
              options: ['Index Only Scan', 'Seq Scan', 'Cross Join', 'Full Sort'],
              correctAnswer: 'Index Only Scan',
              conceptHint: {
                id: 'Namanya menunjukkan bahwa hanya indeks yang perlu dipindai.',
                en: 'Its name states that only the index needs to be scanned.',
              },
              explanation: {
                id: 'Index Only Scan terjadi ketika covering index sudah memuat semua kolom di SELECT dan WHERE.',
                en: 'An Index Only Scan occurs when a covering index already contains every column needed by SELECT and WHERE.',
              },
              mistake_diagnosis: {
                id: 'Seq Scan membaca seluruh halaman tabel secara berurutan dari awal hingga akhir.',
                en: 'Seq Scan reads every table page sequentially from start to finish.',
              },
            },
            {
              id: 'sql_u9_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan istilah di output EXPLAIN dengan artinya.',
                en: 'Match each EXPLAIN plan term with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'Seq Scan', right: { id: 'Pindai seluruh baris tabel', en: 'Scan every row in the table' } },
                { id: 'p2', left: 'Index Scan', right: { id: 'Cari lewat B-Tree lalu ambil baris', en: 'Seek B-Tree then fetch table rows' } },
                { id: 'p3', left: 'Index Only Scan', right: { id: 'Cukup baca dari covering index', en: 'Read directly from covering index' } },
                { id: 'p4', left: 'Hash Join', right: { id: 'Gabung tabel memakai tabel hash', en: 'Join tables using an in-memory hash table' } },
              ],
              conceptHint: {
                id: 'Cocokkan jenis scan dari yang paling lambat (Seq) hingga paling ringkas (Index Only).',
                en: 'Match scan types from broadest (Seq) to narrowest (Index Only).',
              },
              explanation: {
                id: 'Membaca EXPLAIN menghilangkan tebak-tebakan saat menyetel performa query pada tabel jutaan baris.',
                en: 'Reading EXPLAIN removes guesswork when tuning query performance on multi-million-row tables.',
              },
              mistake_diagnosis: {
                id: 'Index Scan masih mengambil kolom ekstra dari tabel utama, sedangkan Index Only Scan tidak perlu.',
                en: 'Index Scan still fetches extra columns from the table heap, while Index Only Scan avoids it.',
              },
            },
          ],
        },
        {
          id: 'sql_u9_l3',
          title: { id: 'UPSERT & Penyisipan Idempoten', en: 'UPSERT & Idempotent Writes' },
          subtitle: {
            id: 'Menangani konflik kunci unik secara atomik memakai ON CONFLICT DO UPDATE.',
            en: 'Handle unique key conflicts atomically with ON CONFLICT DO UPDATE.',
          },
          xpReward: 30,
          gemReward: 10,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u9_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pernyataan UPSERT untuk memperbarui stok jika product_id sudah ada.',
                en: 'Complete the UPSERT statement to update stock if product_id already exists.',
              },
              codeBefore: 'INSERT INTO inventory (product_id, qty)\nVALUES (101, 5)\n',
              codeAfter: ' (product_id) DO UPDATE\nSET qty = inventory.qty + EXCLUDED.qty;',
              options: ['ON CONFLICT', 'ON DUPLICATE', 'WHEN EXISTS', 'IF ERROR'],
              correctAnswer: 'ON CONFLICT',
              conceptHint: {
                id: 'Sintaks PostgreSQL dan SQLite menggunakan ON CONFLICT (kolom).',
                en: 'PostgreSQL and SQLite syntax uses ON CONFLICT (column).',
              },
              explanation: {
                id: 'ON CONFLICT (product_id) DO UPDATE menangani bentrokan kunci unik dalam satu operasi atomik tanpa race condition.',
                en: 'ON CONFLICT (product_id) DO UPDATE resolves unique key collisions in one atomic operation without race conditions.',
              },
              mistake_diagnosis: {
                id: 'Klausul dengan target kolom (product_id) menggunakan ON CONFLICT, bukan IF ERROR atau WHEN EXISTS.',
                en: 'The conflict-target syntax with (product_id) uses ON CONFLICT, not IF ERROR or WHEN EXISTS.',
              },
            },
            {
              id: 'sql_u9_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun perintah INSERT idempoten yang mengabaikan baris duplikat secara diam-diam.',
                en: 'Arrange an idempotent INSERT that silently skips duplicate keys.',
              },
              blocks: ['INSERT INTO tags (slug)', "VALUES ('sql')", 'ON CONFLICT (slug)', 'DO NOTHING;'],
              correctOrder: ['INSERT INTO tags (slug)', "VALUES ('sql')", 'ON CONFLICT (slug)', 'DO NOTHING;'],
              conceptHint: {
                id: 'Urutannya: INSERT INTO ..., VALUES ..., ON CONFLICT (kolom), lalu DO NOTHING.',
                en: 'Order: INSERT INTO ..., VALUES ..., ON CONFLICT (column), then DO NOTHING.',
              },
              explanation: {
                id: 'ON CONFLICT (slug) DO NOTHING membuat penyisipan ulang aman dijalankan berkali-kali tanpa error kunci duplikat.',
                en: 'ON CONFLICT (slug) DO NOTHING makes repeated inserts safe to re-run without duplicate-key errors.',
              },
              mistake_diagnosis: {
                id: 'DO NOTHING selalu ditempatkan di akhir setelah target ON CONFLICT (slug).',
                en: 'DO NOTHING always appears at the end after the ON CONFLICT (slug) target.',
              },
            },
            {
              id: 'sql_u9_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa merujuk nilai baru dari EXCLUDED saat melakukan UPSERT.',
                en: 'Find the line that forgets to reference the incoming value via EXCLUDED during UPSERT.',
              },
              codeLines: [
                'INSERT INTO prefs (user_id, locale)',
                "VALUES (9, 'en')",
                'ON CONFLICT (user_id) DO UPDATE',
                'SET locale = prefs.locale;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Menetapkan locale = prefs.locale tidak mengubah apa pun; tabel virtual apa yang menyimpan nilai baru?',
                en: 'Setting locale = prefs.locale changes nothing; which virtual table holds the incoming row?',
              },
              explanation: {
                id: 'Baris 4 menimpa locale dengan nilainya sendiri (prefs.locale). Seharusnya SET locale = EXCLUDED.locale.',
                en: 'Line 4 overwrites locale with its own old value (prefs.locale). It should be SET locale = EXCLUDED.locale.',
              },
              mistake_diagnosis: {
                id: 'EXCLUDED merujuk baris yang gagal di-insert karena konflik, sehingga membawa nilai baru yang ingin disimpan.',
                en: 'EXCLUDED refers to the proposed row that hit the conflict and holds the new incoming values.',
              },
            },
            {
              id: 'sql_u9_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Rujuk kolom theme dari baris baru yang sedang di-insert di dalam klausa DO UPDATE.',
                en: 'Reference the incoming theme column inside the DO UPDATE clause.',
              },
              codeBefore: 'ON CONFLICT (user_id) DO UPDATE\nSET theme = ',
              codeAfter: '.theme;',
              options: ['EXCLUDED', 'NEW', 'INPUT', 'VALUES'],
              correctAnswer: 'EXCLUDED',
              conceptHint: {
                id: 'Nama tabel khusus untuk baris calon insert yang terkena konflik adalah EXCLUDED.',
                en: 'The special table name for the proposed row that conflicted is EXCLUDED.',
              },
              explanation: {
                id: 'EXCLUDED.theme mengambil nilai theme yang dikirim pada bagian VALUES untuk memperbarui baris lama.',
                en: 'EXCLUDED.theme pulls the theme value supplied in VALUES to update the existing row.',
              },
              mistake_diagnosis: {
                id: 'NEW digunakan di dalam trigger, sedangkan UPSERT ON CONFLICT memakai EXCLUDED.',
                en: 'NEW is used inside triggers, while ON CONFLICT UPSERT uses EXCLUDED.',
              },
            },
            {
              id: 'sql_u9_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan fitur penulisan SQL dengan kegunaannya.',
                en: 'Match each SQL write feature with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'DO NOTHING', right: { id: 'Lewati baris jika kunci sudah ada', en: 'Skip row if key already exists' } },
                { id: 'p2', left: 'DO UPDATE', right: { id: 'Perbarui baris yang bentrok', en: 'Update the conflicting row' } },
                { id: 'p3', left: 'EXCLUDED.col', right: { id: 'Nilai kolom dari input baru', en: 'Incoming column value from INSERT' } },
                { id: 'p4', left: 'RETURNING id', right: { id: 'Kembalikan ID hasil tulis langsung', en: 'Return written row ID immediately' } },
              ],
              conceptHint: {
                id: 'Cocokkan perilaku saat konflik, rujukan nilai baru, dan pengembalian ID.',
                en: 'Match conflict actions, incoming-value reference, and ID retrieval.',
              },
              explanation: {
                id: 'Kombinasi ON CONFLICT dan RETURNING mengurangi round-trip database serta mencegah race condition.',
                en: 'Combining ON CONFLICT and RETURNING cuts database round-trips and eliminates race conditions.',
              },
              mistake_diagnosis: {
                id: 'RETURNING mengembalikan kolom dari baris yang baru saja ditulis tanpa perlu query SELECT tambahan.',
                en: 'RETURNING outputs columns from the written row without needing a second SELECT query.',
              },
            },
          ],
        },
        {
          id: 'sql_u9_l4',
          title: { id: 'Ujian Unit 9: Indeks & UPSERT', en: 'Unit 9 Checkpoint: Indexes & UPSERT' },
          subtitle: {
            id: 'Uji keterampilan perancangan indeks, predikat sargable, EXPLAIN, dan UPSERT.',
            en: 'Test your skills in index design, sargable predicates, EXPLAIN, and UPSERT.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'sql_u9_l4_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Tulis ulang filter tanggal 2026 agar tetap sargable dan bisa memakai indeks pada created_at.',
                en: 'Rewrite a 2026 date filter to stay sargable and use the index on created_at.',
              },
              codeBefore: "SELECT id FROM invoices\nWHERE created_at >= '2026-01-01'\n  AND created_at ",
              codeAfter: " '2027-01-01';",
              options: ['<', '<=', '=', '!='],
              correctAnswer: '<',
              conceptHint: {
                id: 'Rentang setengah terbuka [awal, akhir) mencakup seluruh detik di 2026 tanpa memasukkan 1 Januari 2027.',
                en: 'A half-open range [start, end) covers every timestamp in 2026 without including Jan 1, 2027.',
              },
              explanation: {
                id: "created_at >= '2026-01-01' AND created_at < '2027-01-01' akurat hingga mikrodetik dan 100% ramah indeks.",
                en: "created_at >= '2026-01-01' AND created_at < '2027-01-01' is microsecond-accurate and 100% index-friendly.",
              },
              mistake_diagnosis: {
                id: "Operator <= '2027-01-01' akan ikut memasukkan transaksi tepat pada tengah malam tahun 2027.",
                en: "Using <= '2027-01-01' would accidentally include midnight timestamps from 2027.",
              },
            },
            {
              id: 'sql_u9_l4_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun UPSERT penghitung klik harian yang menambah jumlah klik saat tanggal sudah ada.',
                en: 'Arrange a daily click-counter UPSERT that increments hits when the date already exists.',
              },
              blocks: ['INSERT INTO daily_hits (day, hits)', "VALUES ('2026-12-18', 1)", 'ON CONFLICT (day) DO UPDATE', 'SET hits = daily_hits.hits + EXCLUDED.hits;'],
              correctOrder: ['INSERT INTO daily_hits (day, hits)', "VALUES ('2026-12-18', 1)", 'ON CONFLICT (day) DO UPDATE', 'SET hits = daily_hits.hits + EXCLUDED.hits;'],
              conceptHint: {
                id: 'Susun INSERT, VALUES, ON CONFLICT (day) DO UPDATE, lalu penambahan hits lama + EXCLUDED.hits.',
                en: 'Order INSERT, VALUES, ON CONFLICT (day) DO UPDATE, then add existing hits + EXCLUDED.hits.',
              },
              explanation: {
                id: 'Pola UPSERT inkremental ini aman untuk banyak permintaan bersamaan karena terkunci secara atomik di level baris.',
                en: 'This incremental UPSERT is concurrency-safe because the database locks the conflicting row atomically.',
              },
              mistake_diagnosis: {
                id: 'Gunakan daily_hits.hits + EXCLUDED.hits agar nilai lama dijumlahkan dengan nilai masuk, bukan ditimpa.',
                en: 'Use daily_hits.hits + EXCLUDED.hits so old counts are incremented rather than overwritten.',
              },
            },
            {
              id: 'sql_u9_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang membuat indeks pada kolom lower_email sia-sia karena fungsi LOWER membungkus kolom email biasa.',
                en: 'Find the line that prevents a plain index on email from being used by wrapping it in LOWER().',
              },
              codeLines: [
                'SELECT id, name',
                'FROM users',
                "WHERE LOWER(email) = 'awan@bitloop.dev'",
                'LIMIT 1;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Fungsi LOWER(email) tidak cocok dengan indeks B-Tree standar pada kolom (email) kecuali dibuat expression index.',
                en: 'LOWER(email) cannot use a plain B-Tree index on (email) unless an expression index is defined.',
              },
              explanation: {
                id: 'Baris 3 memanggil LOWER(email). Solusinya: buat expression index pada LOWER(email) atau simpan email dalam huruf kecil ternormalisasi.',
                en: 'Line 3 calls LOWER(email). Fix it with an expression index on LOWER(email) or store normalized lowercase emails.',
              },
              mistake_diagnosis: {
                id: 'Indeks standar pada (email) hanya mengenal nilai mentah email, bukan hasil fungsi LOWER(email).',
                en: 'A plain index on (email) only indexes raw values, not the output of LOWER(email).',
              },
            },
            {
              id: 'sql_u9_l4_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan klausa untuk langsung menerima id baris baru hasil INSERT tanpa query kedua.',
                en: 'Add the clause to immediately receive the newly inserted row id without a second query.',
              },
              codeBefore: "INSERT INTO courses (slug)\nVALUES ('sql')\n",
              codeAfter: ' id;',
              options: ['RETURNING', 'OUTPUTTING', 'YIELD', 'SELECT'],
              correctAnswer: 'RETURNING',
              conceptHint: {
                id: 'Kata kunci ini mengembalikan kolom dari baris yang baru ditulis.',
                en: 'This keyword returns columns from the just-written row.',
              },
              explanation: {
                id: 'RETURNING id mengembalikan ID yang dihasilkan database dalam satu round-trip yang sama dengan INSERT.',
                en: 'RETURNING id hands back the database-generated ID in the exact same round-trip as the INSERT.',
              },
              mistake_diagnosis: {
                id: 'OUTPUTTING dan YIELD bukan kata kunci SQL yang valid untuk INSERT.',
                en: 'OUTPUTTING and YIELD are not valid SQL keywords for INSERT.',
              },
            },
            {
              id: 'sql_u9_l4_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan masalah performa SQL dengan solusi terbaiknya.',
                en: 'Match each SQL performance issue with its best fix.',
              },
              pairs: [
                { id: 'p1', left: 'YEAR(col) = 2026', right: { id: 'Ubah ke rentang >= dan <', en: 'Rewrite as >= and < range' } },
                { id: 'p2', left: "LIKE '%abc'", right: { id: 'Hapus wildcard awal / pakai trigram', en: 'Avoid leading wildcard / use trigram' } },
                { id: 'p3', left: 'Race condition insert', right: { id: 'ON CONFLICT DO UPDATE', en: 'ON CONFLICT DO UPDATE' } },
                { id: 'p4', left: 'Query lambat tak jelas', right: { id: 'Jalankan EXPLAIN ANALYZE', en: 'Run EXPLAIN ANALYZE' } },
              ],
              conceptHint: {
                id: 'Hubungkan pola anti-performa dengan teknik perbaikan yang sudah dipelajari di Unit 9.',
                en: 'Connect each performance anti-pattern with the Unit 9 tuning technique.',
              },
              explanation: {
                id: 'Mengetahui cara mendiagnosis dan memperbaiki keempat masalah ini menjaga aplikasi tetap responsif saat data tumbuh besar.',
                en: 'Knowing how to diagnose and fix these four bottlenecks keeps apps responsive as tables scale.',
              },
              mistake_diagnosis: {
                id: 'EXPLAIN ANALYZE adalah langkah pertama untuk memastikan bottleneck nyata sebelum menambah indeks baru.',
                en: 'EXPLAIN ANALYZE is always the first step to confirm real bottlenecks before adding indexes.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'sql_u10',
      title: {
        id: 'Audit Query Produksi & Ujian Final',
        en: 'Production Query Audits & Final Boss',
      },
      description: {
        id: 'Audit jebakan NULL dan NOT IN, cegah bug LEFT JOIN serta fan-out agregasi, amankan konkurensi baris, dan taklukkan Ujian Final SQL.',
        en: 'Audit NULL and NOT IN traps, prevent LEFT JOIN and fan-out bugs, safeguard row concurrency, and conquer the SQL Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Audit Query Produksi',
          en: 'Production Query Audits Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Logika Tiga Nilai NULL', en: 'Three-Valued NULL Logic' },
            description: {
              id: 'Selalu gunakan IS NULL / IS NOT NULL, jangan pernah menulis col = NULL atau col != NULL.',
              en: 'Always use IS NULL / IS NOT NULL, never write col = NULL or col != NULL.',
            },
            syntax: 'WHERE phone IS NULL',
          },
          {
            title: { id: 'NOT EXISTS Aman NULL', en: 'NULL-Safe NOT EXISTS' },
            description: {
              id: 'NOT IN (subquery) mengembalikan 0 baris jika subquery memuat satu saja NULL; gunakan NOT EXISTS.',
              en: 'NOT IN (subquery) returns 0 rows if the subquery contains a single NULL; use NOT EXISTS instead.',
            },
            syntax: 'WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id)',
          },
          {
            title: { id: 'LEFT JOIN: ON vs WHERE', en: 'LEFT JOIN: ON vs WHERE' },
            description: {
              id: 'Syarat tabel kanan pada LEFT JOIN harus diletakkan di ON, bukan di WHERE, agar baris tanpa pasangan tetap muncul.',
              en: 'Right-table filters in a LEFT JOIN belong in ON rather than WHERE so unmatched left rows stay preserved.',
            },
            syntax: "LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'paid'",
          },
          {
            title: { id: 'Row Locking & Anti-Deadlock', en: 'Row Locking & Anti-Deadlock' },
            description: {
              id: 'Kunci baris dalam urutan ID konsisten memakai ORDER BY id ASC FOR UPDATE dan gunakan SKIP LOCKED untuk antrean worker.',
              en: 'Lock rows in deterministic ID order using ORDER BY id ASC FOR UPDATE and use SKIP LOCKED for worker queues.',
            },
            syntax: "SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;",
          },
        ],
        exampleTitle: {
          id: 'Contoh Anti-Join Aman NULL',
          en: 'NULL-Safe Anti-Join Example',
        },
        exampleCode: `SELECT u.id, u.name\nFROM users u\nWHERE NOT EXISTS (\n  SELECT 1 FROM banned_users b\n  WHERE b.user_id = u.id\n);`,
      },
      lessons: [
        {
          id: 'sql_u10_l1',
          title: { id: 'Jebakan NULL & NOT EXISTS', en: 'NULL Pitfalls & NOT EXISTS' },
          subtitle: {
            id: 'Menghindari bug logika tiga nilai pada NULL dan subquery NOT IN.',
            en: 'Avoid three-valued NULL bugs and the notorious NOT IN subquery trap.',
          },
          xpReward: 35,
          gemReward: 15,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u10_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Cari pengguna yang belum mengisi nomor telepon dengan operator NULL yang benar.',
                en: 'Find users who have not filled in a phone number using the proper NULL operator.',
              },
              codeBefore: 'SELECT id, name\nFROM users\nWHERE phone ',
              codeAfter: ';',
              options: ['IS NULL', '= NULL', '== NULL', 'IN (NULL)'],
              correctAnswer: 'IS NULL',
              conceptHint: {
                id: 'NULL berarti nilai tidak diketahui sehingga tidak pernah sama (=) dengan apa pun, bahkan NULL lain.',
                en: 'NULL represents unknown, so it is never equal (=) to anything, not even another NULL.',
              },
              explanation: {
                id: 'phone IS NULL mengembalikan TRUE untuk baris bernilai NULL, sedangkan phone = NULL selalu bernilai UNKNOWN.',
                en: 'phone IS NULL evaluates to TRUE for NULL rows, while phone = NULL always yields UNKNOWN.',
              },
              mistake_diagnosis: {
                id: 'WHERE phone = NULL diam-diam mengembalikan 0 baris meskipun ada banyak kolom kosong.',
                en: 'WHERE phone = NULL silently returns 0 rows even when many phones are missing.',
              },
            },
            {
              id: 'sql_u10_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query NOT EXISTS yang aman terhadap nilai NULL untuk mencari pelanggan tanpa pesanan.',
                en: 'Arrange a NULL-safe NOT EXISTS query to find customers with no orders.',
              },
              blocks: ['SELECT c.id FROM customers c', 'WHERE NOT EXISTS (', 'SELECT 1 FROM orders o', 'WHERE o.customer_id = c.id);'],
              correctOrder: ['SELECT c.id FROM customers c', 'WHERE NOT EXISTS (', 'SELECT 1 FROM orders o', 'WHERE o.customer_id = c.id);'],
              conceptHint: {
                id: 'Korelasi o.customer_id = c.id berada di dalam subquery SELECT 1 FROM orders o.',
                en: 'The correlation o.customer_id = c.id belongs inside the SELECT 1 FROM orders o subquery.',
              },
              explanation: {
                id: 'NOT EXISTS tidak terpengaruh nilai NULL di kolom orders.customer_id dan bisa berhenti segera setelah menemukan kecocokan pertama.',
                en: 'NOT EXISTS is immune to NULLs in orders.customer_id and short-circuits on the very first match.',
              },
              mistake_diagnosis: {
                id: 'Subquery korelasi harus berada di dalam kurung WHERE NOT EXISTS (...).',
                en: 'The correlated subquery must sit inside the WHERE NOT EXISTS (...) parentheses.',
              },
            },
            {
              id: 'sql_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang bisa mengembalikan 0 baris secara misterius jika manager_id mengandung satu saja NULL.',
                en: 'Find the line that mysteriously returns 0 rows if manager_id contains even one NULL.',
              },
              codeLines: [
                'SELECT id, name',
                'FROM employees',
                'WHERE id NOT IN (SELECT manager_id FROM employees)',
                'ORDER BY id;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Bagaimana perilaku NOT IN jika daftar hasil subquery memuat NULL?',
                en: 'How does NOT IN behave when the subquery list contains a NULL?',
              },
              explanation: {
                id: 'Baris 3 memakai NOT IN pada kolom yang bisa NULL (mis. CEO tanpa manajer). Karena id != NULL bernilai UNKNOWN, seluruh hasil kosong. Gunakan NOT EXISTS.',
                en: 'Line 3 uses NOT IN over a nullable column (e.g., CEO with NULL manager_id). Because id != NULL is UNKNOWN, every row drops out. Use NOT EXISTS.',
              },
              mistake_diagnosis: {
                id: 'NOT IN (1, 2, NULL) setara dengan id != 1 AND id != 2 AND id != NULL, yang tidak pernah bernilai TRUE.',
                en: 'NOT IN (1, 2, NULL) expands to id != 1 AND id != 2 AND id != NULL, which can never be TRUE.',
              },
            },
            {
              id: 'sql_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Bandingkan dua kolom nullable (old_val dan new_val) sehingga NULL vs NULL dianggap sama.',
                en: 'Compare two nullable columns (old_val and new_val) so NULL vs NULL counts as equal.',
              },
              codeBefore: 'SELECT id FROM audit_log\nWHERE old_val ',
              codeAfter: ' new_val;',
              options: ['IS DISTINCT FROM', '!=', '<>', 'NOT LIKE'],
              correctAnswer: 'IS DISTINCT FROM',
              conceptHint: {
                id: 'Operator standar SQL ini memperlakukan NULL seperti nilai biasa saat membandingkan perbedaan.',
                en: 'This standard SQL predicate treats NULL like a regular value when checking inequality.',
              },
              explanation: {
                id: 'IS DISTINCT FROM mengembalikan TRUE saat salah satu NULL dan lainnya tidak, serta FALSE saat keduanya NULL.',
                en: 'IS DISTINCT FROM returns TRUE when one side is NULL and the other is not, and FALSE when both are NULL.',
              },
              mistake_diagnosis: {
                id: 'Operator != dan <> menghasilkan UNKNOWN (bukan TRUE) ketika salah satu sisi bernilai NULL.',
                en: '!= and <> yield UNKNOWN (not TRUE) whenever either side is NULL.',
              },
            },
            {
              id: 'sql_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan ekspresi SQL yang melibatkan NULL dengan hasil evaluasinya.',
                en: 'Match each SQL expression involving NULL with its evaluation result.',
              },
              pairs: [
                { id: 'p1', left: 'NULL = NULL', right: { id: 'UNKNOWN (bukan TRUE)', en: 'UNKNOWN (not TRUE)' } },
                { id: 'p2', left: 'NULL IS NULL', right: { id: 'TRUE', en: 'TRUE' } },
                { id: 'p3', left: '5 + NULL', right: { id: 'NULL', en: 'NULL' } },
                { id: 'p4', left: 'COALESCE(NULL, 5)', right: { id: '5', en: '5' } },
              ],
              conceptHint: {
                id: 'Aritmetika dengan NULL menyebarkan NULL; hanya IS NULL dan COALESCE yang menanganinya secara khusus.',
                en: 'Arithmetic propagates NULL; only IS NULL and COALESCE handle it explicitly.',
              },
              explanation: {
                id: 'Menguasai logika tiga nilai mencegah bug data hilang yang sangat sulit dilacak di produksi.',
                en: 'Mastering three-valued logic prevents silent missing-row bugs that are notoriously hard to trace.',
              },
              mistake_diagnosis: {
                id: 'Dalam SQL, 5 + NULL selalu menghasilkan NULL, bukan 5.',
                en: 'In SQL, 5 + NULL always evaluates to NULL, never 5.',
              },
            },
          ],
        },
        {
          id: 'sql_u10_l2',
          title: { id: 'Audit JOIN, Duplikasi & WHERE vs ON', en: 'JOIN Audits, Fan-Out & WHERE vs ON' },
          subtitle: {
            id: 'Mendeteksi bug LEFT JOIN yang berubah jadi INNER JOIN dan ledakan baris JOIN.',
            en: 'Catch LEFT JOINs that silently turn into INNER JOINs and accidental row fan-outs.',
          },
          xpReward: 35,
          gemReward: 15,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u10_l2_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang diam-diam membuang pengguna tanpa pesanan pada LEFT JOIN ini.',
                en: 'Find the line that silently drops users without orders in this LEFT JOIN.',
              },
              codeLines: [
                'SELECT u.name, COUNT(o.id) AS paid_orders',
                'FROM users u',
                'LEFT JOIN orders o ON o.user_id = u.id',
                "WHERE o.status = 'paid'",
                'GROUP BY u.name;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Untuk pengguna tanpa pesanan, o.status bernilai NULL. Apa yang dilakukan WHERE terhadap baris NULL?',
                en: 'For users with no orders, o.status is NULL. What does WHERE do to NULL rows?',
              },
              explanation: {
                id: "Baris 4 menyaring o.status = 'paid' di WHERE, sehingga baris NULL hasil LEFT JOIN ikut terbuang. Pindahkan AND o.status = 'paid' ke klausul ON.",
                en: "Line 4 filters o.status = 'paid' in WHERE, discarding unmatched LEFT JOIN rows where o.status is NULL. Move AND o.status = 'paid' into the ON clause.",
              },
              mistake_diagnosis: {
                id: 'Syarat pada tabel kanan di LEFT JOIN harus ditulis di klausa ON agar baris tabel kiri tetap dipertahankan.',
                en: 'Filters on the right table of a LEFT JOIN belong in the ON clause to preserve unmatched left rows.',
              },
            },
            {
              id: 'sql_u10_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun LEFT JOIN yang benar untuk menghitung pesanan lunas setiap pengguna (termasuk yang 0 pesanan).',
                en: 'Arrange a proper LEFT JOIN that counts paid orders per user (including 0-order users).',
              },
              blocks: ['SELECT u.id, COUNT(o.id)', 'FROM users u', 'LEFT JOIN orders o', "ON o.user_id = u.id AND o.status = 'paid'", 'GROUP BY u.id;'],
              correctOrder: ['SELECT u.id, COUNT(o.id)', 'FROM users u', 'LEFT JOIN orders o', "ON o.user_id = u.id AND o.status = 'paid'", 'GROUP BY u.id;'],
              conceptHint: {
                id: "Syarat o.status = 'paid' bergabung bersama o.user_id = u.id di klausa ON.",
                en: "Combine o.status = 'paid' with o.user_id = u.id right inside the ON clause.",
              },
              explanation: {
                id: 'COUNT(o.id) menghitung hanya ID non-NULL sehingga pengguna tanpa pesanan lunas tetap muncul dengan hitungan 0.',
                en: 'COUNT(o.id) counts only non-NULL order IDs so users with no paid orders remain with a clean 0 count.',
              },
              mistake_diagnosis: {
                id: 'COUNT(*) pada LEFT JOIN akan memberi 1 untuk pengguna tanpa pesanan; gunakan COUNT(o.id) agar 0.',
                en: 'COUNT(*) on a LEFT JOIN returns 1 for unmatched rows; use COUNT(o.id) so it returns 0.',
              },
            },
            {
              id: 'sql_u10_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi agregat yang menghitung 0 (bukan 1) bagi pengguna tanpa pesanan pada LEFT JOIN.',
                en: 'Use the aggregate expression that counts 0 (not 1) for users without orders in a LEFT JOIN.',
              },
              codeBefore: 'SELECT u.id, ',
              codeAfter: ' AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id;',
              options: ['COUNT(o.id)', 'COUNT(*)', 'COUNT(u.id)', 'SUM(1)'],
              correctAnswer: 'COUNT(o.id)',
              conceptHint: {
                id: 'COUNT(kolom) mengabaikan nilai NULL dari tabel kanan yang tidak cocok.',
                en: 'COUNT(column) ignores NULLs produced by unmatched right-table rows.',
              },
              explanation: {
                id: 'Saat tidak ada pesanan, o.id bernilai NULL sehingga COUNT(o.id) menghasilkan 0, sedangkan COUNT(*) menghasilkan 1.',
                en: 'When no orders match, o.id is NULL so COUNT(o.id) returns 0, whereas COUNT(*) returns 1.',
              },
              mistake_diagnosis: {
                id: 'COUNT(*) dan COUNT(u.id) menghitung baris tabel kiri, sehingga pengguna tanpa pesanan terhitung 1.',
                en: 'COUNT(*) and COUNT(u.id) count the left-table row, misreporting 0-order users as 1.',
              },
            },
            {
              id: 'sql_u10_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyebabkan ledakan baris (Cartesian product) karena lupa syarat ON.',
                en: 'Find the line causing an accidental Cartesian row explosion due to a missing join condition.',
              },
              codeLines: [
                'SELECT u.name, p.title',
                'FROM users u',
                'JOIN posts p',
                'ORDER BY u.id;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Setiap JOIN (selain CROSS JOIN yang disengaja) harus memiliki klausul ON atau USING.',
                en: 'Every JOIN (aside from an intentional CROSS JOIN) requires an ON or USING clause.',
              },
              explanation: {
                id: 'Baris 3 menulis JOIN posts p tanpa ON p.user_id = u.id, memicu error atau perkalian silang seluruh pengguna x seluruh posting.',
                en: 'Line 3 writes JOIN posts p without ON p.user_id = u.id, causing a syntax error or full users x posts cross product.',
              },
              mistake_diagnosis: {
                id: 'Selalu audit kondisi JOIN agar relasi one-to-many tidak menggandakan nilai agregat SUM secara diam-diam.',
                en: 'Always audit JOIN keys so missing or many-to-many joins never silently inflate SUM totals.',
              },
            },
            {
              id: 'sql_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan bug JOIN produksi dengan cara memperbaikinya.',
                en: 'Match each production JOIN bug with its proper fix.',
              },
              pairs: [
                { id: 'p1', left: 'Filter kanan di WHERE', right: { id: 'Pindahkan syarat ke klausa ON', en: 'Move condition into ON clause' } },
                { id: 'p2', left: 'COUNT(*) pada LEFT JOIN', right: { id: 'Ganti jadi COUNT(right.id)', en: 'Switch to COUNT(right.id)' } },
                { id: 'p3', left: 'SUM membengkak (fan-out)', right: { id: 'Agregasi dulu di CTE terpisah', en: 'Pre-aggregate inside separate CTEs' } },
                { id: 'p4', left: 'Filter hasil agregat', right: { id: 'Pakai HAVING, bukan WHERE', en: 'Use HAVING instead of WHERE' } },
              ],
              conceptHint: {
                id: 'Hubungkan masing-masing bug laporan analitik dengan aturan SQL yang mencegahnya.',
                en: 'Connect each analytics reporting bug with the SQL rule that prevents it.',
              },
              explanation: {
                id: 'Empat audit ini menyelamatkan dashboard finansial dari angka ganda dan kategori yang hilang.',
                en: 'These four audit habits protect financial dashboards from inflated sums and missing segments.',
              },
              mistake_diagnosis: {
                id: 'Jika menggabungkan dua tabel many-to-one sekaligus, selalu agregasi masing-masing di CTE sebelum JOIN.',
                en: 'When joining two separate one-to-many tables, always pre-aggregate each in a CTE before joining.',
              },
            },
          ],
        },
        {
          id: 'sql_u10_l3',
          title: { id: 'Konkurensi, Row Locking & Deadlock', en: 'Concurrency, Row Locking & Deadlocks' },
          subtitle: {
            id: 'Mengamankan pembaruan saldo bersamaan memakai FOR UPDATE dan urutan kunci konsisten.',
            en: 'Guard concurrent balance updates using FOR UPDATE and consistent lock ordering.',
          },
          xpReward: 35,
          gemReward: 15,
          isCheckpoint: false,
          questions: [
            {
              id: 'sql_u10_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Kunci baris rekening yang dibaca di dalam transaksi agar transaksi lain menunggu sebelum mengubah saldo.',
                en: 'Lock the selected account row inside a transaction so concurrent updates wait safely.',
              },
              codeBefore: 'BEGIN;\nSELECT balance FROM wallets\nWHERE id = 10\n',
              codeAfter: ';',
              options: ['FOR UPDATE', 'LOCK ALL', 'WITH FREEZE', 'READ ONLY'],
              correctAnswer: 'FOR UPDATE',
              conceptHint: {
                id: 'Klausul standar SQL untuk row-level exclusive lock adalah FOR UPDATE.',
                en: 'The standard SQL clause for a row-level exclusive lock is FOR UPDATE.',
              },
              explanation: {
                id: 'SELECT ... FOR UPDATE mengunci baris yang dipilih sampai COMMIT atau ROLLBACK, mencegah lost update pada saldo.',
                en: 'SELECT ... FOR UPDATE locks selected rows until COMMIT or ROLLBACK, preventing lost updates on balances.',
              },
              mistake_diagnosis: {
                id: 'READ ONLY justru melarang penulisan, sedangkan LOCK ALL bukan klausul SELECT yang valid.',
                en: 'READ ONLY forbids writes, while LOCK ALL is not a valid SELECT clause.',
              },
            },
            {
              id: 'sql_u10_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun query antrean pekerja (worker queue) agar tiap pekerja mengambil tugas berbeda tanpa saling menunggu.',
                en: 'Arrange a worker-queue query so each worker claims a distinct job without blocking others.',
              },
              blocks: ['SELECT id FROM jobs', "WHERE status = 'queued'", 'ORDER BY id LIMIT 1', 'FOR UPDATE SKIP LOCKED;'],
              correctOrder: ['SELECT id FROM jobs', "WHERE status = 'queued'", 'ORDER BY id LIMIT 1', 'FOR UPDATE SKIP LOCKED;'],
              conceptHint: {
                id: 'FOR UPDATE SKIP LOCKED selalu diletakkan di akhir setelah ORDER BY dan LIMIT.',
                en: 'FOR UPDATE SKIP LOCKED goes at the very end after ORDER BY and LIMIT.',
              },
              explanation: {
                id: 'FOR UPDATE SKIP LOCKED melewati baris yang sedang dikunci worker lain sehingga throughput antrean tetap tinggi.',
                en: 'FOR UPDATE SKIP LOCKED skips rows locked by other workers so queue throughput stays high.',
              },
              mistake_diagnosis: {
                id: 'Tanpa SKIP LOCKED, worker kedua akan terhenti menunggu worker pertama menyelesaikan tugas.',
                en: 'Without SKIP LOCKED, the second worker stalls waiting for the first worker to finish.',
              },
            },
            {
              id: 'sql_u10_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang mengosongkan seluruh tabel karena lupa klausa WHERE pada DELETE.',
                en: 'Find the catastrophic line that wipes the entire table due to a missing WHERE clause.',
              },
              codeLines: [
                'BEGIN;',
                'DELETE FROM sessions',
                '-- intended to remove expired sessions only',
                'COMMIT;',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Periksa pernyataan DELETE pada baris 2: apakah ada syarat penyaring?',
                en: 'Inspect the DELETE statement on line 2: is there any filter condition?',
              },
              explanation: {
                id: 'Baris 2 menjalankan DELETE FROM sessions tanpa WHERE expires_at < NOW(), sehingga menghapus semua sesi aktif.',
                en: 'Line 2 executes DELETE FROM sessions with no WHERE expires_at < NOW(), erasing every active session.',
              },
              mistake_diagnosis: {
                id: 'Biasakan menguji syarat WHERE dengan SELECT terlebih dahulu sebelum menjalankan UPDATE atau DELETE di produksi.',
                en: 'Always preview your WHERE predicate with SELECT before running UPDATE or DELETE in production.',
              },
            },
            {
              id: 'sql_u10_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Apa cara paling efektif mencegah deadlock saat dua transaksi mentransfer antar rekening A dan B secara bersamaan?',
                en: 'What is the most reliable way to prevent deadlocks when two transactions transfer between accounts A and B concurrently?',
              },
              codeBefore: '-- Lock both accounts in deterministic order:\nSELECT id FROM accounts WHERE id IN (5, 12) ORDER BY id ',
              codeAfter: ' FOR UPDATE;',
              options: ['ASC', 'RANDOM', 'BY USER', 'NONE'],
              correctAnswer: 'ASC',
              conceptHint: {
                id: 'Jika semua transaksi mengunci ID dari kecil ke besar, tidak akan pernah terbentuk siklus saling tunggu.',
                en: 'When every transaction locks IDs in ascending order, circular waits become impossible.',
              },
              explanation: {
                id: 'ORDER BY id ASC FOR UPDATE memastikan transaksi mana pun selalu mengunci rekening 5 sebelum 12 sehingga deadlock tercegah.',
                en: 'ORDER BY id ASC FOR UPDATE guarantees every transaction locks account 5 before 12, eliminating deadlocks.',
              },
              mistake_diagnosis: {
                id: 'Deadlock muncul ketika Transaksi 1 mengunci A lalu menunggu B, sementara Transaksi 2 mengunci B lalu menunggu A.',
                en: 'Deadlocks happen when Transaction 1 locks A then waits for B while Transaction 2 locks B then waits for A.',
              },
            },
            {
              id: 'sql_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Pasangkan pola transaksi produksi dengan manfaat utamanya.',
                en: 'Match each production transaction pattern with its key benefit.',
              },
              pairs: [
                { id: 'p1', left: 'FOR UPDATE', right: { id: 'Cegah lost update pada baris', en: 'Prevent lost updates on a row' } },
                { id: 'p2', left: 'SKIP LOCKED', right: { id: 'Antrean worker paralel non-blokir', en: 'Non-blocking parallel worker queues' } },
                { id: 'p3', left: 'ORDER BY id ASC', right: { id: 'Cegah siklus deadlock', en: 'Prevent circular deadlocks' } },
                { id: 'p4', left: 'ROLLBACK', right: { id: 'Batalkan semua perubahan bila error', en: 'Undo all changes on failure' } },
              ],
              conceptHint: {
                id: 'Cocokkan mekanisme locking dan pembatalan transaksi dengan masalah konkurensi yang diselesaikan.',
                en: 'Match each locking or rollback mechanism with the concurrency problem it solves.',
              },
              explanation: {
                id: 'Disiplin transaksi membuat sistem pembayaran, stok, dan antrean kerja tetap konsisten di bawah beban tinggi.',
                en: 'Strong transaction discipline keeps payments, inventory, and job queues consistent under heavy load.',
              },
              mistake_diagnosis: {
                id: 'ROLLBACK mengembalikan database ke keadaan sebelum BEGIN jika ada langkah transaksi yang gagal.',
                en: 'ROLLBACK restores the database to its pre-BEGIN state if any transaction step fails.',
              },
            },
          ],
        },
        {
          id: 'sql_u10_l4',
          title: { id: 'Ujian Final: Master SQL', en: 'Final Boss: SQL Mastery' },
          subtitle: {
            id: 'Tantangan puncak mencakup Window Analytics, Indeks, UPSERT, Audit JOIN, NULL, dan Transaksi!',
            en: 'Ultimate challenge spanning Window Analytics, Indexes, UPSERT, JOIN Audits, NULLs, and Transactions!',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'sql_u10_l4_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Boss 1/6: Hitung selisih pendapatan hari ini dengan hari sebelumnya menggunakan fungsi window.',
                en: 'Boss 1/6: Compute today revenue minus yesterday revenue using a window function.',
              },
              codeBefore: 'SELECT day,\n       revenue - COALESCE(',
              codeAfter: '(revenue, 1) OVER (ORDER BY day), 0) AS delta\nFROM daily_sales;',
              options: ['LAG', 'LEAD', 'DENSE_RANK', 'SUM'],
              correctAnswer: 'LAG',
              conceptHint: {
                id: 'Gunakan fungsi window yang melihat 1 baris sebelumnya.',
                en: 'Use the window function that looks 1 row backward.',
              },
              explanation: {
                id: 'COALESCE(LAG(revenue, 1) OVER (ORDER BY day), 0) membaca pendapatan kemarin dan aman untuk baris pertama.',
                en: 'COALESCE(LAG(revenue, 1) OVER (ORDER BY day), 0) reads yesterday revenue and handles day 1 safely.',
              },
              mistake_diagnosis: {
                id: 'LEAD melihat hari berikutnya; untuk membandingkan dengan hari kemarin selalu gunakan LAG.',
                en: 'LEAD looks at tomorrow; always use LAG to compare against yesterday.',
              },
            },
            {
              id: 'sql_u10_l4_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Boss 2/6: Susun query CTE untuk mengambil peringkat 1 tertinggi per departemen dengan DENSE_RANK.',
                en: 'Boss 2/6: Arrange a CTE query that fetches the #1 highest earner per department using DENSE_RANK.',
              },
              blocks: ['WITH ranked AS (', 'SELECT name, dept, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk FROM emp', ')', 'SELECT name, dept FROM ranked WHERE rk = 1;'],
              correctOrder: ['WITH ranked AS (', 'SELECT name, dept, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk FROM emp', ')', 'SELECT name, dept FROM ranked WHERE rk = 1;'],
              conceptHint: {
                id: 'Definisikan CTE WITH ranked AS (...) terlebih dahulu, lalu saring WHERE rk = 1 di query utama.',
                en: 'Define WITH ranked AS (...) first, then filter WHERE rk = 1 in the outer query.',
              },
              explanation: {
                id: 'CTE memisahkan perhitungan fungsi window dari penyaringan WHERE rk = 1 dan mempertahankan karyawan dengan gaji seri di peringkat 1.',
                en: 'The CTE separates window computation from WHERE rk = 1 and keeps tied top earners.',
              },
              mistake_diagnosis: {
                id: 'Query luar SELECT ... FROM ranked WHERE rk = 1 harus berada setelah kurung penutup CTE.',
                en: 'The outer SELECT ... FROM ranked WHERE rk = 1 must follow the closing parenthesis of the CTE.',
              },
            },
            {
              id: 'sql_u10_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Boss 3/6: Audit query berikut dan temukan baris yang melumpuhkan indeks sekaligus bisa salah hasil pada LEFT JOIN.',
                en: 'Boss 3/6: Audit this query and find the line that breaks the LEFT JOIN by filtering the right table in WHERE.',
              },
              codeLines: [
                'SELECT c.id, COUNT(o.id) AS recent_orders',
                'FROM customers c',
                'LEFT JOIN orders o ON o.customer_id = c.id',
                "WHERE o.created_at >= '2026-01-01'",
                'GROUP BY c.id;',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Periksa baris WHERE yang menyaring kolom dari tabel kanan (o).',
                en: 'Inspect the WHERE line filtering a column from the right-hand table (o).',
              },
              explanation: {
                id: "Baris 4 membuang semua pelanggan tanpa pesanan di 2026. Pindahkan AND o.created_at >= '2026-01-01' ke klausa ON.",
                en: "Line 4 drops all customers without 2026 orders. Move AND o.created_at >= '2026-01-01' into the ON clause.",
              },
              mistake_diagnosis: {
                id: 'Filter tabel kanan di WHERE memaksa o.created_at non-NULL sehingga LEFT JOIN berubah menjadi INNER JOIN.',
                en: 'Filtering the right table in WHERE forces o.created_at to be non-NULL, converting LEFT JOIN into INNER JOIN.',
              },
            },
            {
              id: 'sql_u10_l4_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Boss 4/6: Lindungi perhitungan rasio berikut dari error pembagian dengan nol.',
                en: 'Boss 4/6: Protect this ratio calculation from division-by-zero errors.',
              },
              codeBefore: 'SELECT COALESCE(converted * 100.0 / ',
              codeAfter: '(sessions, 0), 0) AS conv_pct\nFROM funnel;',
              options: ['NULLIF', 'ISNULL', 'COALESCE', 'ZEROIF'],
              correctAnswer: 'NULLIF',
              conceptHint: {
                id: 'Ubah sessions = 0 menjadi NULL sebelum membagi.',
                en: 'Convert sessions = 0 into NULL before dividing.',
              },
              explanation: {
                id: 'NULLIF(sessions, 0) mencegah error runtime ketika sessions bernilai 0, lalu COALESCE mengubah hasil NULL menjadi 0.',
                en: 'NULLIF(sessions, 0) prevents runtime errors when sessions is 0, and COALESCE turns the resulting NULL into 0.',
              },
              mistake_diagnosis: {
                id: 'NULLIF(a, b) adalah fungsi standar ANSI SQL yang tersedia di hampir semua RDBMS modern.',
                en: 'NULLIF(a, b) is standard ANSI SQL supported across modern relational databases.',
              },
            },
            {
              id: 'sql_u10_l4_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Boss 5/6: Susun UPSERT atomik untuk menyimpan skor tertinggi pengguna.',
                en: 'Boss 5/6: Arrange an atomic UPSERT that keeps the higher of old or new user score.',
              },
              blocks: ['INSERT INTO high_scores (user_id, score)', 'VALUES (7, 950)', 'ON CONFLICT (user_id) DO UPDATE', 'SET score = GREATEST(high_scores.score, EXCLUDED.score);'],
              correctOrder: ['INSERT INTO high_scores (user_id, score)', 'VALUES (7, 950)', 'ON CONFLICT (user_id) DO UPDATE', 'SET score = GREATEST(high_scores.score, EXCLUDED.score);'],
              conceptHint: {
                id: 'Urutannya: INSERT INTO ..., VALUES ..., ON CONFLICT ..., lalu SET score = GREATEST(...).',
                en: 'Order: INSERT INTO ..., VALUES ..., ON CONFLICT ..., then SET score = GREATEST(...).',
              },
              explanation: {
                id: 'GREATEST(high_scores.score, EXCLUDED.score) memastikan skor baru tidak pernah menurunkan rekor lama secara atomik.',
                en: 'GREATEST(high_scores.score, EXCLUDED.score) guarantees a new submission never downgrades a previous high score.',
              },
              mistake_diagnosis: {
                id: 'Merujuk high_scores.score membandingkan nilai tersimpan saat ini dengan nilai baru EXCLUDED.score.',
                en: 'Referencing high_scores.score compares the stored row against the incoming EXCLUDED.score.',
              },
            },
            {
              id: 'sql_u10_l4_q6',
              type: 'match_pairs',
              prompt: {
                id: 'Boss 6/6: Pasangkan skenario SQL tingkat lanjut dengan solusi arsitektur terbaiknya.',
                en: 'Boss 6/6: Match each advanced SQL scenario with its best architectural solution.',
              },
              pairs: [
                { id: 'p1', left: 'Anti-join aman NULL', right: { id: 'WHERE NOT EXISTS (...)', en: 'WHERE NOT EXISTS (...)' } },
                { id: 'p2', left: 'Filter tahun ramah indeks', right: { id: "col >= '2026-01-01' AND col < '2027-01-01'", en: "col >= '2026-01-01' AND col < '2027-01-01'" } },
                { id: 'p3', left: 'Antrean worker paralel', right: { id: 'FOR UPDATE SKIP LOCKED', en: 'FOR UPDATE SKIP LOCKED' } },
                { id: 'p4', left: 'Total kumulatif harian', right: { id: 'SUM() OVER (ORDER BY day)', en: 'SUM() OVER (ORDER BY day)' } },
              ],
              conceptHint: {
                id: 'Satukan semua teknik Unit 8 sampai Unit 10 untuk menuntaskan Ujian Final SQL!',
                en: 'Bring together Units 8 through 10 to conquer the SQL Final Boss!',
              },
              explanation: {
                id: 'Luar biasa! Kamu telah menuntaskan seluruh 10 Unit kurikulum SQL hingga level analitik dan audit produksi.',
                en: 'Outstanding! You have conquered all 10 SQL Units through advanced analytics and production query audits.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan NOT EXISTS untuk NULL-safe anti-join, rentang tanggal untuk indeks, SKIP LOCKED untuk antrean, dan SUM OVER untuk akumulasi.',
                en: 'Match NOT EXISTS for NULL-safe anti-joins, date ranges for indexes, SKIP LOCKED for queues, and SUM OVER for running totals.',
              },
            },
          ],
        },
      ],
    },
  ],
};

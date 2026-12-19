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

export const webCapstone: CourseCapstonePack = {
  unit12TitleOverride: t(
    'Container Queries, :has() & Cascade Layers',
    'Container Queries, :has() & Cascade Layers'
  ),
  subtitle: t(
    '16 Unit lengkap (80 level): dari HTML5 semantik & Box Model hingga Subgrid, Animasi GPU, View Transitions, Aksesibilitas ARIA, dan Ujian Final.',
    '16 complete units (80 levels): from semantic HTML5 & Box Model to Subgrid, GPU Motion, View Transitions, ARIA Accessibility, and the Final Exam.'
  ),
  capstoneUnits: [
    // =========================================================================
    // UNIT 13: Subgrid & Layout Responsif Modern
    // =========================================================================
    buildUnit({
      id: 'web_u13',
      title: t('Subgrid & Layout Responsif Modern', 'Subgrid & Modern Responsive Layout'),
      description: t(
        'Selaraskan kartu bertingkat dengan subgrid, ukuran cair clamp()/min()/max(), aspect-ratio, dan properti logis CSS.',
        'Align nested cards with subgrid, fluid sizing via clamp()/min()/max(), aspect-ratio, and CSS logical properties.'
      ),
      cheatTitle: t(
        'Ringkasan HTML & CSS Unit 13: Subgrid & Responsif',
        'HTML & CSS Unit 13 Cheat Sheet: Subgrid & Responsive'
      ),
      rules: [
        {
          title: t('CSS Subgrid untuk Kartu Sejajar', 'CSS Subgrid for Aligned Cards'),
          description: t(
            'Anak grid mewarisi track baris induk agar judul, isi, dan tombol footer tetap sejajar di semua kartu.',
            'Child grids inherit parent row tracks so card headers, bodies, and footers align cleanly.'
          ),
          syntax: 'grid-template-rows: subgrid;\ngrid-row: span 3;',
        },
        {
          title: t('Ukuran Cair dengan clamp()', 'Fluid Sizing with clamp()'),
          description: t(
            'clamp(min, preferred, max) menjaga ukuran huruf atau spasi tetap dalam rentang aman di semua layar.',
            'clamp(min, preferred, max) keeps typography or spacing within safe bounds across viewports.'
          ),
          syntax: 'font-size: clamp(1rem, 2.5vw, 2rem);',
        },
        {
          title: t('Rasio Media dengan aspect-ratio', 'Media Ratios with aspect-ratio'),
          description: t(
            'Kunci proporsi kartu atau video sebelum gambar selesai dimuat agar mencegah pergeseran tata letak (CLS).',
            'Lock card or video proportions before media loads to prevent cumulative layout shift (CLS).'
          ),
          syntax: 'aspect-ratio: 16 / 9;\nobject-fit: cover;',
        },
        {
          title: t('Properti Logis margin-inline', 'Logical Properties margin-inline'),
          description: t(
            'Gunakan margin-inline dan padding-block agar tata letak otomatis menyesuaikan arah tulis LTR maupun RTL.',
            'Use margin-inline and padding-block so spacing adapts automatically to LTR and RTL writing modes.'
          ),
          syntax: 'margin-inline: auto;\npadding-block: 1rem;',
        },
      ],
      exampleTitle: t('Kartu Responsif Subgrid & Properti Logis', 'Subgrid Card & Logical Properties'),
      exampleCode:
        '.cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n.card {\n  display: grid;\n  grid-template-rows: subgrid;\n  grid-row: span 3;\n  padding-inline: 1rem;\n}\n.thumb { aspect-ratio: 16 / 9; }',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'web_u13_l1',
          title: t('Menyelaraskan Track dengan Subgrid', 'Aligning Tracks with Subgrid'),
          subtitle: t(
            'Warisi baris atau kolom grid induk agar komponen kartu selalu sejajar.',
            'Inherit parent grid tracks so nested card parts line up effortlessly.'
          ),
          questions: [
            qArrange(
              'web_u13_l1_q1',
              t(
                'Susun deklarasi CSS agar elemen .card mewarisi track baris induk memakai subgrid.',
                'Arrange the CSS rule so .card inherits parent row tracks via subgrid.'
              ),
              ['.card {', 'display: grid;', 'grid-template-rows: subgrid;', 'grid-row: span 3;', '}'],
              t(
                'Aktifkan display: grid terlebih dahulu, lalu atur grid-template-rows: subgrid dan jumlah span baris.',
                'Enable display: grid first, then declare grid-template-rows: subgrid and the row span.'
              ),
              t(
                'Kombinasi display: grid, grid-template-rows: subgrid, dan grid-row: span 3 menyelaraskan 3 baris internal kartu.',
                'Combining display: grid, grid-template-rows: subgrid, and grid-row: span 3 aligns 3 internal card rows.'
              ),
              t(
                'Pastikan selektor .card { di awal, display: grid sebelum subgrid, dan tutup kurung kurawal di akhir.',
                'Start with .card {, place display: grid before subgrid, and end with the closing brace.'
              )
            ),
            qFill(
              'web_u13_l1_q2',
              t(
                'Lengkapi nilai properti agar anak grid mengikuti track kolom milik grid induknya.',
                'Complete the property value so a child grid adopts its parent column tracks.'
              ),
              '.item { display: grid; grid-template-columns: ',
              '; }',
              ['subgrid', 'inherit-grid', 'auto-fit', 'parent'],
              'subgrid',
              t(
                'Kata kunci khusus CSS Grid Level 2 yang mewarisi garis track dari grid induk.',
                'The CSS Grid Level 2 keyword that inherits track lines from the parent grid.'
              ),
              t(
                'grid-template-columns: subgrid membuat anak berbagi definisi kolom yang persis sama dengan induknya.',
                'grid-template-columns: subgrid makes the child share the exact column tracks of its parent.'
              ),
              t(
                'Hanya kata kunci subgrid yang valid untuk mewarisi track induk; inherit-grid dan parent bukan nilai CSS.',
                'Only the subgrid keyword inherits parent tracks; inherit-grid and parent are invalid CSS values.'
              )
            ),
            qType(
              'web_u13_l1_q3',
              'web',
              t(
                'Ketik deklarasi CSS untuk mewarisi track baris dari grid induk.',
                'Type the CSS declaration to inherit row tracks from a parent grid.'
              ),
              ['grid-template-rows: subgrid;', 'grid-template-rows: subgrid'],
              t(
                'Gunakan properti grid-template-rows dengan nilai subgrid.',
                'Use the grid-template-rows property with the value subgrid.'
              ),
              t(
                'grid-template-rows: subgrid; memungkinkan setiap kartu sejajar meskipun panjang judul berbeda.',
                'grid-template-rows: subgrid; keeps card sections aligned even when headings vary in length.'
              ),
              t(
                'Periksa ejaan grid-template-rows: subgrid; termasuk tanda hubung dan titik dua.',
                'Check the exact spelling of grid-template-rows: subgrid; including hyphens and colon.'
              ),
              { placeholder: 'grid-template-rows: ...' }
            ),
            qPredict(
              'web_u13_l1_q4',
              t(
                'Apa efek aturan subgrid berikut bila 3 kartu memiliki panjang deskripsi berbeda?',
                'What happens with this subgrid rule when 3 sibling cards have different description lengths?'
              ),
              '.card {\n  display: grid;\n  grid-template-rows: subgrid;\n  grid-row: span 3;\n}',
              [
                'Semua judul, deskripsi, dan tombol footer sejajar pada baris yang sama',
                'Setiap kartu menyusut menjadi satu baris tunggal',
                'Browser menumpuk semua kartu di koordinat yang sama',
                'Teks deskripsi terpotong otomatis tanpa overflow',
              ],
              'Semua judul, deskripsi, dan tombol footer sejajar pada baris yang sama',
              t(
                'Subgrid menyatukan garis batas baris (row tracks) antar kartu dalam satu baris grid induk.',
                'Subgrid shares row track lines across sibling cards in the same parent grid row.'
              ),
              t(
                'Karena ketiganya berbagi track baris induk, tinggi baris deskripsi mengikuti kartu tertinggi sehingga footer sejajar.',
                'Because cards share parent row tracks, the tallest description sizes the track and aligns all footers.'
              ),
              t(
                'Subgrid tidak menumpuk kartu atau memotong teks; fungsinya menyelaraskan ukuran track antar anak grid.',
                'Subgrid neither overlaps cards nor clips text; it aligns track sizing across sibling grid items.'
              )
            ),
            qBool(
              'web_u13_l1_q5',
              t(
                'Evaluasi pernyataan berikut mengenai penggunaan CSS Subgrid.',
                'Evaluate this statement about using CSS Subgrid.'
              ),
              t(
                'Elemen anak yang memakai grid-template-rows: subgrid tetap memerlukan display: grid (atau inline-grid) pada dirinya sendiri.',
                'A child element using grid-template-rows: subgrid must still declare display: grid (or inline-grid) on itself.'
              ),
              true,
              t(
                'Properti grid-template-rows hanya aktif pada elemen yang merupakan grid container.',
                'The grid-template-rows property only takes effect on elements that are grid containers.'
              ),
              t(
                'Benar! Tanpa display: grid pada elemen anak, deklarasi grid-template-rows: subgrid akan diabaikan browser.',
                'True! Without display: grid on the child element, grid-template-rows: subgrid is ignored.'
              ),
              t(
                'Ingat bahwa subgrid adalah nilai untuk grid container bersarang, jadi display: grid tetap wajib ada.',
                'Remember that subgrid configures a nested grid container, so display: grid is still required.'
              )
            ),
          ],
        },
        {
          id: 'web_u13_l2',
          title: t('Fungsi Matematika clamp(), min() & max()', 'Math Functions clamp(), min() & max()'),
          subtitle: t(
            'Buat tipografi cair dan lebar wadah adaptif tanpa banyak media query.',
            'Build fluid typography and adaptive container widths with fewer media queries.'
          ),
          questions: [
            qBug(
              'web_u13_l2_q1',
              t(
                'Ketuk baris CSS yang memiliki urutan argumen clamp() terbalik (min lebih besar dari max).',
                'Tap the CSS line with an invalid clamp() argument order (min larger than max).'
              ),
              [
                '.hero-title {',
                '  margin-block: 1rem;',
                '  font-size: clamp(3rem, 4vw, 1.25rem);',
                '  line-height: 1.2;',
                '}',
              ],
              2,
              t(
                'Urutan argumen clamp() wajib clamp(minimum, ideal, maksimum).',
                'The argument order of clamp() must be clamp(minimum, preferred, maximum).'
              ),
              t(
                'Baris 3 menulis 3rem sebagai batas minimum dan 1.25rem sebagai maksimum; seharusnya clamp(1.25rem, 4vw, 3rem).',
                'Line 3 puts 3rem as the minimum and 1.25rem as the maximum; it should be clamp(1.25rem, 4vw, 3rem).'
              ),
              t(
                'Periksa ketiga nilai di dalam clamp(): nilai pertama harus batas terkecil dan nilai ketiga batas terbesar.',
                'Check all three arguments in clamp(): the first must be the floor and the third the ceiling.'
              )
            ),
            qMatch(
              'web_u13_l2_q2',
              t(
                'Cocokkan fungsi matematika CSS dengan perilakunya pada ukuran elemen.',
                'Match each CSS math function with its sizing behavior.'
              ),
              [
                ['clamp(1rem, 2vw, 2rem)', 'Membatasi nilai antara minimum dan maksimum', 'Clamps a value between min and max bounds'],
                ['min(90vw, 720px)', 'Memilih nilai terkecil dari daftar argumen', 'Picks the smallest value from the list'],
                ['max(16px, 2vw)', 'Memilih nilai terbesar sebagai batas bawah', 'Picks the largest value as a lower bound'],
                ['minmax(240px, 1fr)', 'Rentang ukuran track di dalam CSS Grid', 'Defines a track size range inside CSS Grid'],
              ],
              t(
                'Perhatikan perbedaan fungsi umum (min, max, clamp) dengan minmax() yang khusus untuk track CSS Grid.',
                'Distinguish general math functions (min, max, clamp) from minmax() used in CSS Grid tracks.'
              ),
              t(
                'min(), max(), clamp(), dan minmax() memungkinkan tata letak cair yang tetap terkendali di layar kecil maupun lebar.',
                'min(), max(), clamp(), and minmax() create fluid layouts that stay controlled on small and wide screens.'
              ),
              t(
                'Ingat: min() memilih nilai terkecil (batas atas efektif), sedangkan max() memilih nilai terbesar (batas bawah efektif).',
                'Remember: min() picks the smallest value (effective ceiling), while max() picks the largest (effective floor).'
              )
            ),
            qMulti(
              'web_u13_l2_q3',
              t(
                'Pilih semua deklarasi CSS yang valid dan menghasilkan lebar wadah responsif maksimal 960px.',
                'Select all valid CSS declarations that cap a responsive container width at 960px.'
              ),
              [
                ['a', 'width: min(92vw, 960px);', 'width: min(92vw, 960px);'],
                ['b', 'width: clamp(300px, 92vw, 960px);', 'width: clamp(300px, 92vw, 960px);'],
                ['c', 'width: max(92vw, 960px);', 'width: max(92vw, 960px);'],
                ['d', 'width: calc(100% + 960px);', 'width: calc(100% + 960px);'],
              ],
              ['a', 'b'],
              t(
                'Kita ingin lebar tidak pernah melampaui 960px meskipun layar sangat lebar.',
                'We want the width to never exceed 960px even on very wide screens.'
              ),
              t(
                'min(92vw, 960px) dan clamp(300px, 92vw, 960px) sama-sama membatasi lebar atas pada 960px, sedangkan max() menjadikannya minimal 960px.',
                'Both min(92vw, 960px) and clamp(300px, 92vw, 960px) cap the width at 960px, whereas max() sets a 960px floor.'
              ),
              t(
                'Hati-hati dengan max(): pada layar 400px, max(92vw, 960px) memilih 960px sehingga meluap dari layar.',
                'Be careful with max(): on a 400px screen, max(92vw, 960px) picks 960px and causes overflow.'
              )
            ),
            qType(
              'web_u13_l2_q4',
              'web',
              t(
                'Ketik deklarasi width yang memilih nilai terkecil antara 90% dan 640px.',
                'Type the width declaration that chooses the smaller value between 90% and 640px.'
              ),
              ['width: min(90%, 640px);', 'width: min(90%, 640px)'],
              t(
                'Gunakan fungsi CSS min() dengan dua argumen dipisahkan koma.',
                'Use the CSS min() function with two comma-separated arguments.'
              ),
              t(
                'width: min(90%, 640px); menggabungkan width: 90% dan max-width: 640px dalam satu baris ringkas.',
                'width: min(90%, 640px); combines width: 90% and max-width: 640px in one concise line.'
              ),
              t(
                'Pastikan menulis width: min(90%, 640px); tanpa huruf besar dan dengan satuan % serta px.',
                'Make sure to write width: min(90%, 640px); in lowercase with both % and px units.'
              ),
              { placeholder: 'width: min(...);' }
            ),
            qFill(
              'web_u13_l2_q5',
              t(
                'Lengkapi fungsi agar ukuran teks tidak pernah lebih kecil dari 14px dan tidak lebih besar dari 22px.',
                'Complete the function so text stays between 14px and 22px across screen sizes.'
              ),
              'font-size: ',
              '(14px, 2.5vw, 22px);',
              ['clamp', 'minmax', 'between', 'bound'],
              'clamp',
              t(
                'Fungsi CSS lima huruf yang menerima tiga argumen: min, ideal, dan max.',
                'The five-letter CSS function taking three arguments: min, preferred, and max.'
              ),
              t(
                'clamp(14px, 2.5vw, 22px) menskalakan huruf secara halus di layar sedang sambil mengunci batas bawah dan atas.',
                'clamp(14px, 2.5vw, 22px) scales text smoothly mid-range while locking lower and upper bounds.'
              ),
              t(
                'minmax() hanya bekerja pada track CSS Grid, sedangkan font-size membutuhkan clamp().',
                'minmax() only works inside CSS Grid track definitions, whereas font-size needs clamp().'
              )
            ),
          ],
        },
        {
          id: 'web_u13_l3',
          title: t('Aspect Ratio & Properti Logis CSS', 'Aspect Ratio & CSS Logical Properties'),
          subtitle: t(
            'Kunci rasio media tanpa layout shift dan tulis spasi yang ramah multibahasa.',
            'Lock media ratios without layout shift and write multilingual-friendly spacing.'
          ),
          questions: [
            qPredict(
              'web_u13_l3_q1',
              t(
                'Jika sebuah kartu memiliki lebar 320px dan aturan berikut, berapakah tingginya?',
                'If a card is 320px wide with this rule, what is its computed height?'
              ),
              '.banner {\n  width: 320px;\n  aspect-ratio: 16 / 9;\n}',
              ['180px', '320px', '568px', '90px'],
              '180px',
              t(
                'Hitung tinggi dengan rumus lebar dibagi 16 lalu dikali 9.',
                'Calculate height by dividing width by 16 and multiplying by 9.'
              ),
              t(
                '320 / 16 * 9 = 180px, sehingga wadah banner langsung mencadangkan tinggi 180px sebelum gambar termuat.',
                '320 / 16 * 9 = 180px, reserving the exact 180px height before the image finishes loading.'
              ),
              t(
                'aspect-ratio: 16 / 9 berarti perbandingan lebar terhadap tinggi adalah 16 banding 9 (bukan 9 banding 16).',
                'aspect-ratio: 16 / 9 means width to height is 16 to 9, so height is smaller than width.'
              )
            ),
            qBug(
              'web_u13_l3_q2',
              t(
                'Ketuk baris CSS yang memakai tanda titik dua salah pada nilai aspect-ratio.',
                'Tap the CSS line using an invalid colon separator in aspect-ratio.'
              ),
              [
                '.video-box {',
                '  width: 100%;',
                '  aspect-ratio: 16 : 9;',
                '  border-radius: 12px;',
                '}',
              ],
              2,
              t(
                'Di CSS, rasio ditulis memakai garis miring (/), bukan titik dua (:).',
                'In CSS, ratios use a forward slash (/), never a colon (:).'
              ),
              t(
                'Baris 3 seharusnya aspect-ratio: 16 / 9; karena tanda titik dua membuat deklarasi tidak sah.',
                'Line 3 must be aspect-ratio: 16 / 9; because a colon makes the ratio value invalid.'
              ),
              t(
                'Selalu pisahkan pembilang dan penyebut aspect-ratio dengan tanda / seperti 4 / 3 atau 16 / 9.',
                'Always separate aspect-ratio numbers with a slash /, such as 4 / 3 or 16 / 9.'
              )
            ),
            qArrange(
              'web_u13_l3_q3',
              t(
                'Susun deklarasi properti logis untuk memusatkan wadah secara horizontal dan memberi padding vertikal 1rem.',
                'Arrange logical properties to center a container horizontally and add 1rem vertical padding.'
              ),
              ['.wrap {', 'max-inline-size: 64rem;', 'margin-inline: auto;', 'padding-block: 1rem;', '}'],
              t(
                'Sumbu inline adalah arah teks horizontal (pada LTR/RTL), sedangkan sumbu block adalah vertikal.',
                'The inline axis runs along horizontal text flow, while the block axis runs vertically.'
              ),
              t(
                'max-inline-size, margin-inline, dan padding-block menggantikan max-width, margin kiri-kanan, serta padding atas-bawah.',
                'max-inline-size, margin-inline, and padding-block replace max-width, horizontal margins, and vertical padding.'
              ),
              t(
                'Ingat urutan: buka .wrap {, atur max-inline-size, margin-inline, padding-block, lalu tutup }.',
                'Follow the order: open .wrap {, set max-inline-size, margin-inline, padding-block, then close }.'
              )
            ),
            qBool(
              'web_u13_l3_q4',
              t(
                'Evaluasi pernyataan mengenai properti logis CSS pada mode tulisan kanan-ke-kiri (RTL).',
                'Evaluate this statement about CSS logical properties in right-to-left (RTL) writing mode.'
              ),
              t(
                'Properti padding-inline-start otomatis berpindah ke sisi kanan ketika dokumen memakai dir="rtl".',
                'The property padding-inline-start automatically maps to the right side when the document uses dir="rtl".'
              ),
              true,
              t(
                'Properti logis mengikuti awal aliran teks (start), bukan sisi fisik kiri (left).',
                'Logical properties follow the start of text flow rather than the physical left edge.'
              ),
              t(
                'Benar! Pada dir="ltr", inline-start adalah kiri, sedangkan pada dir="rtl", inline-start menjadi kanan.',
                'True! In dir="ltr", inline-start is left; in dir="rtl", inline-start flips to right automatically.'
              ),
              t(
                'Keunggulan utama properti logis seperti margin-inline-start adalah adaptasi otomatis ke bahasa RTL.',
                'The key advantage of logical properties like margin-inline-start is automatic RTL adaptation.'
              )
            ),
            qMulti(
              'web_u13_l3_q5',
              t(
                'Pilih semua properti CSS logis yang mengatur dimensi atau jarak pada sumbu inline.',
                'Select all CSS logical properties that control sizing or spacing on the inline axis.'
              ),
              [
                ['a', 'margin-inline', 'margin-inline'],
                ['b', 'padding-inline-end', 'padding-inline-end'],
                ['c', 'padding-block', 'padding-block'],
                ['d', 'inline-size', 'inline-size'],
              ],
              ['a', 'b', 'd'],
              t(
                'Cari properti yang mengandung kata inline, bukan block.',
                'Look for properties containing the keyword inline rather than block.'
              ),
              t(
                'margin-inline, padding-inline-end, dan inline-size bekerja pada sumbu inline, sedangkan padding-block bekerja pada sumbu block.',
                'margin-inline, padding-inline-end, and inline-size operate on the inline axis; padding-block is on the block axis.'
              ),
              t(
                'Bedakan sumbu inline (aliran karakter dalam baris) dengan sumbu block (tumpukan antar baris).',
                'Separate the inline axis (character flow) from the block axis (line stacking direction).'
              )
            ),
          ],
        },
        {
          id: 'web_u13_l4',
          title: t('Ujian Unit 13: Subgrid & Responsif', 'Unit 13 Checkpoint: Subgrid & Responsive'),
          subtitle: t(
            'Uji penguasaan subgrid, clamp()/min()/max(), aspect-ratio, dan properti logis.',
            'Verify your mastery of subgrid, clamp()/min()/max(), aspect-ratio, and logical properties.'
          ),
          questions: [
            qMatch(
              'web_u13_l4_q1',
              t(
                'Cocokkan properti CSS modern berikut dengan tujuan utamanya.',
                'Match each modern CSS property with its primary purpose.'
              ),
              [
                ['grid-template-rows: subgrid', 'Mewarisi track baris grid induk', 'Inherits parent grid row tracks'],
                ['aspect-ratio: 1 / 1', 'Membuat kotak persegi proporsional', 'Creates a proportional square box'],
                ['margin-inline: auto', 'Memusatkan blok di sumbu horizontal', 'Centers a block on the inline axis'],
                ['clamp(1rem, 3vw, 2rem)', 'Tipografi cair berbatas min dan max', 'Fluid typography with min/max bounds'],
              ],
              t(
                'Perhatikan kata kunci subgrid, aspect-ratio, inline, dan clamp pada sisi kiri.',
                'Look at the keywords subgrid, aspect-ratio, inline, and clamp on the left side.'
              ),
              t(
                'Keempat teknik ini adalah pondasi tata letak responsif modern yang bersih dan bebas hack.',
                'These four techniques form the foundation of clean, hack-free modern responsive layout.'
              ),
              t(
                'Tinjau kembali fungsi masing-masing properti: subgrid untuk track, aspect-ratio untuk rasio, margin-inline untuk pusat, clamp untuk ukuran cair.',
                'Review each role: subgrid for tracks, aspect-ratio for ratio, margin-inline for centering, clamp for fluid size.'
              )
            ),
            qType(
              'web_u13_l4_q2',
              'web',
              t(
                'Ketik deklarasi CSS untuk mengunci rasio elemen menjadi persegi 1 banding 1.',
                'Type the CSS declaration locking an element to a 1 by 1 square ratio.'
              ),
              ['aspect-ratio: 1 / 1;', 'aspect-ratio: 1 / 1', 'aspect-ratio: 1;', 'aspect-ratio: 1'],
              t(
                'Gunakan properti aspect-ratio dengan nilai 1 / 1.',
                'Use the aspect-ratio property with value 1 / 1.'
              ),
              t(
                'aspect-ratio: 1 / 1; menjaga avatar atau thumbnail selalu berbentuk persegi sempurna.',
                'aspect-ratio: 1 / 1; keeps avatars or thumbnails perfectly square at any width.'
              ),
              t(
                'Tulis aspect-ratio: 1 / 1; dengan tanda hubung pada nama properti dan garis miring di antara angka.',
                'Write aspect-ratio: 1 / 1; with a hyphen in the property name and a slash between numbers.'
              ),
              { placeholder: 'aspect-ratio: ...' }
            ),
            qBug(
              'web_u13_l4_q3',
              t(
                'Ketuk baris yang membuat kartu subgrid gagal mewarisi 3 baris dari grid induk.',
                'Tap the line that prevents this subgrid card from spanning 3 parent rows.'
              ),
              [
                '.card {',
                '  display: block;',
                '  grid-template-rows: subgrid;',
                '  grid-row: span 3;',
                '}',
              ],
              1,
              t(
                'Periksa nilai display pada elemen yang ingin menjadi subgrid.',
                'Check the display value on the element trying to become a subgrid.'
              ),
              t(
                'Baris 2 memakai display: block; padahal subgrid mewajibkan display: grid agar track baris dapat diwarisi.',
                'Line 2 sets display: block; whereas subgrid requires display: grid to inherit parent tracks.'
              ),
              t(
                'Tanpa display: grid, properti grid-template-rows: subgrid tidak memiliki efek apa pun.',
                'Without display: grid, grid-template-rows: subgrid has no effect at all.'
              )
            ),
            qPredict(
              'web_u13_l4_q4',
              t(
                'Pada viewport selebar 1000px (1vw = 10px), berapa nilai font-size yang dihasilkan?',
                'On a 1000px viewport (1vw = 10px), what font-size value is computed?'
              ),
              'h1 {\n  font-size: clamp(18px, 4vw, 32px);\n}',
              ['32px', '40px', '18px', '25px'],
              '32px',
              t(
                'Hitung 4vw pada layar 1000px lalu bandingkan dengan batas maksimum 32px.',
                'Compute 4vw on a 1000px screen and compare it against the 32px upper limit.'
              ),
              t(
                '4vw = 40px, namun karena melebihi batas atas 32px, clamp() menahannya tepat di 32px.',
                '4vw equals 40px, which exceeds the 32px ceiling, so clamp() caps the result at 32px.'
              ),
              t(
                'Nilai tengah 4vw (40px) tidak boleh melewati argumen ketiga (32px) pada clamp().',
                'The preferred value 4vw (40px) cannot exceed the third argument (32px) in clamp().'
              )
            ),
            qMulti(
              'web_u13_l4_q5',
              t(
                'Pilih semua praktik terbaik saat membangun grid kartu responsif modern.',
                'Select all best practices when building a modern responsive card grid.'
              ),
              [
                ['a', 'Gunakan aspect-ratio pada thumbnail gambar untuk cegah layout shift', 'Use aspect-ratio on image thumbnails to prevent layout shift'],
                ['b', 'Gunakan grid-template-rows: subgrid agar tombol aksi sejajar', 'Use grid-template-rows: subgrid so action buttons align'],
                ['c', 'Gunakan lebar piksel kaku 1200px tanpa batas maksimum', 'Use rigid 1200px fixed widths with no upper cap'],
                ['d', 'Gunakan margin-inline dan padding-block demi dukungan RTL', 'Use margin-inline and padding-block for RTL readiness'],
              ],
              ['a', 'b', 'd'],
              t(
                'Hindari lebar piksel kaku yang menyebabkan scroll horizontal pada layar ponsel.',
                'Avoid rigid fixed pixel widths that cause horizontal overflow on mobile screens.'
              ),
              t(
                'aspect-ratio, subgrid, dan properti logis bekerja sama menghasilkan kartu yang stabil, sejajar, dan adaptif.',
                'aspect-ratio, subgrid, and logical properties work together for stable, aligned, adaptive cards.'
              ),
              t(
                'Lebar kaku 1200px merusak responsivitas di ponsel; pilih tiga praktik modern lainnya.',
                'Fixed 1200px widths break mobile responsiveness; select the three modern layout practices.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 14: Animasi GPU, Scroll & View Transitions
    // =========================================================================
    buildUnit({
      id: 'web_u14',
      title: t('Animasi GPU, Scroll & View Transitions', 'GPU Motion, Scroll & View Transitions'),
      description: t(
        'Rancang animasi mulus 60fps memakai transform dan opacity, hormati prefers-reduced-motion, scroll-snap, serta View Transitions.',
        'Build smooth 60fps motion with transform and opacity, respect prefers-reduced-motion, scroll-snap, and View Transitions.'
      ),
      cheatTitle: t(
        'Ringkasan HTML & CSS Unit 14: Animasi GPU & Transisi',
        'HTML & CSS Unit 14 Cheat Sheet: GPU Motion & Transitions'
      ),
      rules: [
        {
          title: t('Properti Compositor GPU (transform & opacity)', 'GPU Compositor Properties (transform & opacity)'),
          description: t(
            'Animasikan transform dan opacity agar browser tidak memicu reflow layout berulang setiap frame.',
            'Animate transform and opacity so the browser avoids expensive layout reflows on every frame.'
          ),
          syntax: 'transition: transform 200ms ease, opacity 200ms;',
        },
        {
          title: t('Hormati prefers-reduced-motion', 'Respect prefers-reduced-motion'),
          description: t(
            'Matikan atau kurangi animasi gerak besar saat pengguna mengaktifkan preferensi pengurangan gerak di OS.',
            'Reduce or disable heavy motion when users enable reduced-motion accessibility settings.'
          ),
          syntax: '@media (prefers-reduced-motion: reduce) {\n  * { animation: none; }\n}',
        },
        {
          title: t('Carousel Halus dengan scroll-snap-type', 'Smooth Carousels with scroll-snap-type'),
          description: t(
            'Gunakan scroll-snap-type pada wadah dan scroll-snap-align pada item untuk guliran yang berhenti presisi.',
            'Pair scroll-snap-type on containers with scroll-snap-align on items for crisp scroll stops.'
          ),
          syntax: 'scroll-snap-type: x mandatory;\nscroll-snap-align: start;',
        },
        {
          title: t('Transisi Halaman view-transition-name', 'Page Morphing with view-transition-name'),
          description: t(
            'Beri nama unik via view-transition-name agar browser menganimasikan perpindahan elemen antar state.',
            'Assign a unique view-transition-name so the browser morphs the element across UI state changes.'
          ),
          syntax: 'view-transition-name: hero-card;',
        },
      ],
      exampleTitle: t('Kartu Interaktif 60fps & Scroll Snap', '60fps Interactive Card & Scroll Snap'),
      exampleCode:
        '.rail {\n  display: flex;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n.slide {\n  scroll-snap-align: start;\n  view-transition-name: card-hero;\n  transition: transform 180ms ease;\n}\n.slide:hover { transform: translateY(-4px); }',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'web_u14_l1',
          title: t('Animasi 60fps Berbasis Compositor', 'Compositor-Friendly 60fps Motion'),
          subtitle: t(
            'Pilih transform dan opacity daripada top/left/width demi performa mulus.',
            'Favor transform and opacity over top/left/width for jank-free motion.'
          ),
          questions: [
            qArrange(
              'web_u14_l1_q1',
              t(
                'Susun aturan hover agar tombol terangkat 3px memakai transform (bukan margin-top).',
                'Arrange a hover rule lifting a button by 3px using transform instead of margin-top.'
              ),
              ['.btn:hover {', 'transform:', 'translateY(-3px);', 'opacity: 0.95;', '}'],
              t(
                'Nilai negatif pada translateY menggerakkan elemen ke atas di layer compositor GPU.',
                'A negative translateY moves the element upward on the GPU compositor layer.'
              ),
              t(
                'transform: translateY(-3px); memindahkan tombol dengan halus tanpa menggeser elemen tetangga.',
                'transform: translateY(-3px); lifts the button smoothly without reflowing neighboring elements.'
              ),
              t(
                'Urutkan mulai dari .btn:hover {, deklarasi transform: translateY(-3px);, opacity, lalu tutup }.',
                'Order starting with .btn:hover {, then transform: translateY(-3px);, opacity, and closing }.'
              )
            ),
            qFill(
              'web_u14_l1_q2',
              t(
                'Pilih fungsi transform yang memindahkan elemen 20px ke kanan tanpa memicu layout reflow.',
                'Choose the transform function that shifts an element 20px right without layout reflow.'
              ),
              '.drawer.open { transform: ',
              '(20px); }',
              ['translateX', 'marginLeft', 'shiftX', 'moveX'],
              'translateX',
              t(
                'Fungsi transform standar CSS untuk pergeseran sepanjang sumbu horizontal X.',
                'The standard CSS transform function for shifting along the horizontal X axis.'
              ),
              t(
                'translateX(20px) dijalankan langsung pada tahap composite sehingga tetap mulus di perangkat mobile.',
                'translateX(20px) runs on the composite stage, keeping animation fluid on mobile devices.'
              ),
              t(
                'CSS transform memakai translateX, translateY, scale, dan rotate; shiftX serta moveX bukan fungsi CSS.',
                'CSS transform uses translateX, translateY, scale, and rotate; shiftX and moveX do not exist.'
              )
            ),
            qType(
              'web_u14_l1_q3',
              'web',
              t(
                'Ketik deklarasi CSS untuk memperbesar skala elemen menjadi 1.05 menggunakan transform.',
                'Type the CSS declaration scaling an element to 1.05 using transform.'
              ),
              ['transform: scale(1.05);', 'transform: scale(1.05)'],
              t(
                'Gunakan properti transform dengan fungsi scale(1.05).',
                'Use the transform property with the scale(1.05) function.'
              ),
              t(
                'transform: scale(1.05); memperbesar tampilan elemen secara visual tanpa mengubah ukuran kotak layout.',
                'transform: scale(1.05); visually scales the element without triggering a layout pass.'
              ),
              t(
                'Pastikan menulis transform: scale(1.05); lengkap dengan titik dua dan tanda kurung.',
                'Make sure to write transform: scale(1.05); with the colon and parentheses.'
              ),
              { placeholder: 'transform: scale(...);' }
            ),
            qPredict(
              'web_u14_l1_q4',
              t(
                'Mengapa animasi pada properti left atau width sering terasa patah-patah dibanding transform?',
                'Why do animations on left or width often stutter compared to transform?'
              ),
              '/* A: lambat */\n.box { transition: width 300ms; }\n/* B: cepat */\n.box { transition: transform 300ms; }',
              [
                'width memicu hitung ulang layout dan paint setiap frame, sedangkan transform hanya composite',
                'transform otomatis memotong durasi animasi menjadi setengahnya',
                'width tidak didukung oleh properti CSS transition',
                'transform hanya berjalan pada browser desktop',
              ],
              'width memicu hitung ulang layout dan paint setiap frame, sedangkan transform hanya composite',
              t(
                'Ingat tiga tahap pipeline rendering browser: Layout, Paint, dan Composite.',
                'Recall the three browser rendering pipeline stages: Layout, Paint, and Composite.'
              ),
              t(
                'Mengubah width memaksa browser menghitung ulang posisi seluruh elemen sekitar di CPU, sedangkan transform ditangani GPU.',
                'Animating width forces CPU layout recalculation every frame, whereas transform runs on the GPU compositor.'
              ),
              t(
                'Perbedaan utama bukan dukungan browser, melainkan biaya tahap Layout dan Paint di setiap frame.',
                'The key difference is not browser support, but avoiding per-frame Layout and Paint work.'
              )
            ),
            qBool(
              'web_u14_l1_q5',
              t(
                'Evaluasi pernyataan mengenai penggunaan will-change: transform pada seluruh elemen halaman.',
                'Evaluate this statement about applying will-change: transform to every element on a page.'
              ),
              t(
                'Menambahkan will-change: transform pada selektor universal (*) adalah praktik terbaik karena mempercepat semua elemen.',
                'Applying will-change: transform on the universal (*) selector is a best practice because it speeds up everything.'
              ),
              false,
              t(
                'Setiap layer GPU memakan memori VRAM tambahan pada perangkat pengguna.',
                'Each promoted GPU layer consumes additional video memory on the device.'
              ),
              t(
                'Salah! Memasang will-change pada semua elemen memboroskan memori GPU dan justru membuat halaman melambat.',
                'False! Putting will-change on every element wastes GPU memory and degrades performance.'
              ),
              t(
                'Gunakan will-change secara selektif hanya pada elemen yang benar-benar sering dianimasikan.',
                'Use will-change sparingly only on elements that genuinely need layer promotion.'
              )
            ),
          ],
        },
        {
          id: 'web_u14_l2',
          title: t('Reduced Motion & Scroll Snap', 'Reduced Motion & Scroll Snap'),
          subtitle: t(
            'Lindungi kenyamanan pengguna sensitif gerak dan bangun carousel dengan CSS murni.',
            'Protect motion-sensitive users and craft crisp carousels in pure CSS.'
          ),
          questions: [
            qBug(
              'web_u14_l2_q1',
              t(
                'Ketuk baris yang menulis nama media query pengurangan gerak secara keliru.',
                'Tap the line that misspells the reduced-motion media query feature.'
              ),
              [
                '@media (prefer-reduced-motion: reduce) {',
                '  .card {',
                '    transition: none;',
                '  }',
                '}',
              ],
              0,
              t(
                'Perhatikan huruf "s" pada kata prefers dalam nama fitur media query CSS.',
                'Check the letter "s" in prefers inside the CSS media feature name.'
              ),
              t(
                'Baris 1 kurang huruf s; sintaks yang benar adalah @media (prefers-reduced-motion: reduce).',
                'Line 1 is missing an s; the standard syntax is @media (prefers-reduced-motion: reduce).'
              ),
              t(
                'Media feature CSS selalu berbentuk jamak prefers-*, seperti prefers-reduced-motion dan prefers-color-scheme.',
                'CSS user-preference media features always use prefers-*, like prefers-reduced-motion.'
              )
            ),
            qMatch(
              'web_u14_l2_q2',
              t(
                'Cocokkan properti CSS Scroll Snap dengan tugasnya.',
                'Match each CSS Scroll Snap property with its role.'
              ),
              [
                ['scroll-snap-type: x mandatory', 'Memaksa guliran horizontal berhenti di titik snap', 'Forces horizontal scroll to stop on snap points'],
                ['scroll-snap-align: center', 'Menyelaraskan kartu tepat di tengah wadah', 'Aligns each card centered inside the container'],
                ['scroll-padding-inline: 16px', 'Memberi ruang tepi agar snap tidak menempel pinggir', 'Adds offset padding so snapped items keep breathing room'],
                ['scroll-behavior: smooth', 'Menghaluskan perpindahan scroll menuju anchor', 'Smoothly animates scrolling toward anchor targets'],
              ],
              t(
                'scroll-snap-type dan scroll-padding dipasang di wadah; scroll-snap-align dipasang di item anak.',
                'scroll-snap-type and scroll-padding go on the container; scroll-snap-align goes on child items.'
              ),
              t(
                'Kombinasi empat properti ini menghasilkan pengalaman geser kartu sehalus aplikasi native tanpa JavaScript berat.',
                'Combining these four properties creates crisp native-feeling card swiping with zero heavy JS.'
              ),
              t(
                'Perhatikan mana yang mengatur tipe snap, perataan item, jarak padding tepi, dan kehalusan guliran.',
                'Distinguish snap type, item alignment, edge offset padding, and smooth anchor scrolling.'
              )
            ),
            qMulti(
              'web_u14_l2_q3',
              t(
                'Pilih semua nilai yang valid untuk properti scroll-snap-align pada item carousel.',
                'Select all valid values for scroll-snap-align on a carousel child item.'
              ),
              [
                ['a', 'start', 'start'],
                ['b', 'center', 'center'],
                ['c', 'end', 'end'],
                ['d', 'stretch', 'stretch'],
              ],
              ['a', 'b', 'c'],
              t(
                'Pikirkan tiga posisi penempelan item di dalam area gulir (awal, tengah, akhir).',
                'Think of the three snap alignment edges inside a scrollport: start, center, and end.'
              ),
              t(
                'scroll-snap-align menerima start, center, end, atau none; stretch bukan nilai yang valid untuk scroll snap.',
                'scroll-snap-align accepts start, center, end, or none; stretch is not a valid snap alignment.'
              ),
              t(
                'stretch berasal dari Flexbox/Grid align-items, bukan dari spesifikasi CSS Scroll Snap.',
                'stretch belongs to Flexbox/Grid alignment, not the CSS Scroll Snap specification.'
              )
            ),
            qType(
              'web_u14_l2_q4',
              'web',
              t(
                'Ketik deklarasi CSS pada wadah untuk mengaktifkan scroll snap horizontal wajib (mandatory).',
                'Type the container CSS declaration enabling mandatory horizontal scroll snapping.'
              ),
              ['scroll-snap-type: x mandatory;', 'scroll-snap-type: x mandatory'],
              t(
                'Gunakan properti scroll-snap-type diikuti sumbu x dan kata kunci mandatory.',
                'Use scroll-snap-type followed by axis x and the mandatory keyword.'
              ),
              t(
                'scroll-snap-type: x mandatory; memastikan geseran horizontal selalu berhenti rapi pada salah satu slide.',
                'scroll-snap-type: x mandatory; guarantees horizontal swipes settle cleanly on a slide.'
              ),
              t(
                'Periksa urutan kata: scroll-snap-type: x mandatory; dengan sumbu x sebelum mandatory.',
                'Check the order: scroll-snap-type: x mandatory; with axis x before mandatory.'
              ),
              { placeholder: 'scroll-snap-type: ...' }
            ),
            qFill(
              'web_u14_l2_q5',
              t(
                'Lengkapi media query untuk mematikan scroll-behavior halus bagi pengguna yang memilih pengurangan gerak.',
                'Complete the media query value that detects users requesting reduced motion.'
              ),
              '@media (prefers-reduced-motion: ',
              ') { html { scroll-behavior: auto; } }',
              ['reduce', 'none', 'off', 'minimal'],
              'reduce',
              t(
                'Spesifikasi CSS menyediakan dua nilai: no-preference dan satu kata kerja untuk mengurangi gerak.',
                'The CSS spec defines two values: no-preference and one verb meaning reduce.'
              ),
              t(
                'prefers-reduced-motion: reduce aktif saat pengguna menyalakan opsi kurangi animasi di sistem operasi.',
                'prefers-reduced-motion: reduce matches when the user enables reduced motion in OS settings.'
              ),
              t(
                'Nilai yang sah hanyalah reduce atau no-preference, bukan none atau off.',
                'Valid values are strictly reduce or no-preference, never none or off.'
              )
            ),
          ],
        },
        {
          id: 'web_u14_l3',
          title: t('View Transitions & Keyframes Modern', 'View Transitions & Modern Keyframes'),
          subtitle: t(
            'Hubungkan elemen antar tampilan dengan view-transition-name dan pseudo-element transisi.',
            'Morph elements between views with view-transition-name and transition pseudo-elements.'
          ),
          questions: [
            qPredict(
              'web_u14_l3_q1',
              t(
                'Apa syarat wajib nilai view-transition-name pada elemen yang tampil bersamaan dalam satu halaman?',
                'What is required of view-transition-name values on elements visible at the same time?'
              ),
              '.card-a { view-transition-name: promo; }\n.card-b { view-transition-name: promo; }',
              [
                'Nama harus unik per elemen aktif, jika duplikat transisi dibatalkan',
                'Kedua kartu otomatis digabung menjadi satu elemen',
                'Browser hanya menganimasikan kartu terakhir',
                'Nilai duplikat mempercepat animasi dua kali lipat',
              ],
              'Nama harus unik per elemen aktif, jika duplikat transisi dibatalkan',
              t(
                'Browser mencocokkan snapshot lama dan baru berdasarkan identitas nama yang tidak ambigu.',
                'The browser matches old and new snapshots by an unambiguous unique name.'
              ),
              t(
                'Jika dua elemen terlihat memakai view-transition-name yang sama sekaligus, View Transition dilewati oleh browser.',
                'If two visible elements share the same view-transition-name simultaneously, the browser skips the transition.'
              ),
              t(
                'Setiap elemen yang ikut transisi dalam snapshot yang sama wajib memiliki view-transition-name unik.',
                'Every participating element in a snapshot must have a unique view-transition-name.'
              )
            ),
            qBug(
              'web_u14_l3_q2',
              t(
                'Ketuk baris yang keliru membungkus nilai view-transition-name dengan tanda kutip string.',
                'Tap the line that wrongly wraps a view-transition-name value in quotes.'
              ),
              [
                '.avatar-header {',
                '  border-radius: 50%;',
                '  view-transition-name: "profile-pic";',
                '  aspect-ratio: 1 / 1;',
                '}',
              ],
              2,
              t(
                'view-transition-name menerima custom-ident (identifier CSS tanpa tanda kutip).',
                'view-transition-name expects a CSS custom-ident without quotation marks.'
              ),
              t(
                'Baris 3 menulis "profile-pic" memakai tanda kutip; seharusnya view-transition-name: profile-pic;.',
                'Line 3 quotes "profile-pic"; it must be unquoted as view-transition-name: profile-pic;.'
              ),
              t(
                'Hapus tanda kutip ganda pada custom-ident CSS seperti nama animasi atau view-transition-name.',
                'Remove quotes from CSS custom identifiers like animation names and view-transition-name.'
              )
            ),
            qArrange(
              'web_u14_l3_q3',
              t(
                'Susun aturan CSS untuk mengatur durasi animasi View Transition bagi grup "hero".',
                'Arrange the CSS rule setting the View Transition duration for the "hero" group.'
              ),
              ['::view-transition-group(hero)', '{', 'animation-duration:', '260ms;', '}'],
              t(
                'Gunakan pseudo-element ::view-transition-group(nama) diikuti deklarasi animation-duration.',
                'Use the ::view-transition-group(name) pseudo-element followed by animation-duration.'
              ),
              t(
                '::view-transition-group(hero) mengontrol durasi dan kurva perpindahan ukuran serta posisi elemen hero.',
                '::view-transition-group(hero) controls the duration and easing of the hero morph.'
              ),
              t(
                'Pastikan pseudo-element diawali titik dua ganda :: dan deklarasi diakhiri titik koma.',
                'Ensure the pseudo-element starts with double colons :: and the declaration ends with a semicolon.'
              )
            ),
            qBool(
              'web_u14_l3_q4',
              t(
                'Evaluasi pernyataan mengenai kompatibilitas View Transitions pada browser lama.',
                'Evaluate this statement about View Transitions progressive enhancement.'
              ),
              t(
                'Deklarasi CSS view-transition-name aman ditambahkan karena browser yang belum mendukungnya cukup mengabaikannya tanpa error tampilan.',
                'Adding view-transition-name in CSS is safe progressive enhancement because unsupported browsers simply ignore it.'
              ),
              true,
              t(
                'CSS secara bawaan mengabaikan properti yang tidak dikenal tanpa merusak aturan lainnya.',
                'CSS naturally ignores unrecognized properties without breaking surrounding rules.'
              ),
              t(
                'Benar! Progressive enhancement memungkinkan pengguna browser modern mendapat transisi halus sementara browser lain tetap berfungsi normal.',
                'True! Progressive enhancement gives modern browsers smooth transitions while others work normally.'
              ),
              t(
                'Properti CSS yang tidak dikenali dilewati dengan aman oleh parser CSS browser.',
                'Unrecognized CSS properties are safely skipped by browser CSS parsers.'
              )
            ),
            qMulti(
              'web_u14_l3_q5',
              t(
                'Pilih semua pseudo-element standar yang dibuat oleh API CSS View Transitions.',
                'Select all standard pseudo-elements generated by CSS View Transitions.'
              ),
              [
                ['a', '::view-transition-old(root)', '::view-transition-old(root)'],
                ['b', '::view-transition-new(root)', '::view-transition-new(root)'],
                ['c', '::view-transition-group(hero)', '::view-transition-group(hero)'],
                ['d', '::view-transition-frame(hero)', '::view-transition-frame(hero)'],
              ],
              ['a', 'b', 'c'],
              t(
                'View Transitions membandingkan snapshot old, snapshot new, dan wadah group untuk setiap nama.',
                'View Transitions pair old snapshots, new snapshots, and a group wrapper for each named element.'
              ),
              t(
                '::view-transition-old(), ::view-transition-new(), dan ::view-transition-group() adalah pseudo-element resmi; frame tidak ada.',
                '::view-transition-old(), ::view-transition-new(), and ::view-transition-group() are standard; frame does not exist.'
              ),
              t(
                'Ingat trio utamanya: group membungkus pasangan snapshot old dan new.',
                'Remember the core trio: group wraps the old and new snapshot pair.'
              )
            ),
          ],
        },
        {
          id: 'web_u14_l4',
          title: t('Ujian Unit 14: Animasi & Transisi', 'Unit 14 Checkpoint: Motion & Transitions'),
          subtitle: t(
            'Uji pemahaman animasi GPU 60fps, reduced motion, scroll-snap, dan View Transitions.',
            'Test your command of 60fps GPU motion, reduced motion, scroll-snap, and View Transitions.'
          ),
          questions: [
            qMatch(
              'web_u14_l4_q1',
              t(
                'Cocokkan kebutuhan UX animasi dengan solusi CSS yang tepat.',
                'Match each motion UX requirement with the right CSS solution.'
              ),
              [
                ['Hover halus 60fps', 'transform: translateY(-2px)', 'transform: translateY(-2px)'],
                ['Hormati sensitivitas gerak', '@media (prefers-reduced-motion: reduce)', '@media (prefers-reduced-motion: reduce)'],
                ['Galeri geser berhenti pas', 'scroll-snap-type: x mandatory', 'scroll-snap-type: x mandatory'],
                ['Morph kartu ke halaman detail', 'view-transition-name: card-1', 'view-transition-name: card-1'],
              ],
              t(
                'Hubungkan masing-masing skenario UX dengan fitur CSS modern yang dirancang khusus untuknya.',
                'Connect each UX scenario with the modern CSS feature designed specifically for it.'
              ),
              t(
                'Memilih fitur CSS native yang tepat menjaga antarmuka tetap cepat, halus, dan inklusif.',
                'Picking the right native CSS feature keeps interfaces fast, smooth, and inclusive.'
              ),
              t(
                'Periksa kembali perbedaan scroll-snap untuk guliran, prefers-reduced-motion untuk aksesibilitas, dan view-transition-name untuk morph.',
                'Review scroll-snap for scrolling, prefers-reduced-motion for accessibility, and view-transition-name for morphing.'
              )
            ),
            qType(
              'web_u14_l4_q2',
              'web',
              t(
                'Ketik deklarasi CSS untuk menamai elemen sebagai target View Transition bernama hero-img.',
                'Type the CSS declaration naming an element hero-img for a View Transition.'
              ),
              ['view-transition-name: hero-img;', 'view-transition-name: hero-img'],
              t(
                'Gunakan properti view-transition-name tanpa tanda kutip pada nama hero-img.',
                'Use the view-transition-name property with an unquoted hero-img identifier.'
              ),
              t(
                'view-transition-name: hero-img; menandai gambar agar browser dapat memindahkannya mulus antar tampilan.',
                'view-transition-name: hero-img; marks the image so the browser morphs it smoothly across views.'
              ),
              t(
                'Pastikan tidak memakai tanda kutip di sekitar hero-img dan eja view-transition-name dengan benar.',
                'Do not wrap hero-img in quotes and double-check the spelling of view-transition-name.'
              ),
              { placeholder: 'view-transition-name: ...' }
            ),
            qBug(
              'web_u14_l4_q3',
              t(
                'Ketuk baris yang menganimasikan properti pemicu reflow layout setiap frame.',
                'Tap the line animating a layout-reflowing property every frame.'
              ),
              [
                '@keyframes slideIn {',
                '  from { opacity: 0; margin-left: -40px; }',
                '  to { opacity: 1; transform: translateX(0); }',
                '}',
              ],
              1,
              t(
                'Bandingkan properti posisi di blok from dengan blok to; mana yang memicu reflow layout?',
                'Compare the positioning property in from versus to; which one triggers layout reflow?'
              ),
              t(
                'Baris 2 menganimasikan margin-left, yang memicu layout reflow; seharusnya transform: translateX(-40px).',
                'Line 2 animates margin-left, causing layout reflow; use transform: translateX(-40px) instead.'
              ),
              t(
                'Hindari menganimasikan margin, top, left, width, atau height; gunakan transform agar tetap 60fps.',
                'Avoid animating margin, top, left, width, or height; use transform to stay at 60fps.'
              )
            ),
            qPredict(
              'web_u14_l4_q4',
              t(
                'Apa perilaku scroll-snap-type: x proximity dibanding x mandatory?',
                'How does scroll-snap-type: x proximity differ from x mandatory?'
              ),
              '.feed {\n  overflow-x: auto;\n  scroll-snap-type: x proximity;\n}',
              [
                'Hanya menempel ke titik snap jika posisi berhenti sudah dekat dengan batas snap',
                'Memblokir seluruh guliran horizontal pengguna',
                'Menggulir otomatis ke akhir daftar dalam 1 detik',
                'Hanya bekerja pada sumbu vertikal Y',
              ],
              'Hanya menempel ke titik snap jika posisi berhenti sudah dekat dengan batas snap',
              t(
                'Kata proximity berarti kedekatan, sehingga snap lebih longgar daripada mandatory.',
                'Proximity means closeness, making snapping gentler than mandatory.'
              ),
              t(
                'proximity hanya menarik guliran ke titik snap bila pengguna berhenti di dekat tepi item, cocok untuk konten panjang.',
                'proximity only snaps when scrolling stops near a snap edge, making it gentler for long content.'
              ),
              t(
                'Bedakan mandatory (selalu memaksa berhenti di titik snap) dengan proximity (snap hanya saat dekat).',
                'Distinguish mandatory (always snaps) from proximity (snaps only when close to a snap point).'
              )
            ),
            qMulti(
              'web_u14_l4_q5',
              t(
                'Pilih semua properti CSS yang aman dianimasikan di thread compositor GPU pada 60fps.',
                'Select all CSS properties safe to animate on the GPU compositor thread at 60fps.'
              ),
              [
                ['a', 'transform', 'transform'],
                ['b', 'opacity', 'opacity'],
                ['c', 'height', 'height'],
                ['d', 'margin-top', 'margin-top'],
              ],
              ['a', 'b'],
              t(
                'Hanya dua properti inti yang tidak mengubah geometri layout kotak elemen.',
                'Only two core properties skip layout geometry recalculation.'
              ),
              t(
                'transform dan opacity diproses oleh GPU compositor, sementara height dan margin-top memicu layout reflow mahal.',
                'transform and opacity run on the GPU compositor, while height and margin-top trigger costly layout reflows.'
              ),
              t(
                'height dan margin-top mengubah ukuran dan posisi elemen tetangga, jadi pilih transform dan opacity.',
                'height and margin-top alter neighbor geometry, so stick to transform and opacity.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 15: Aksesibilitas Web & Semantik ARIA
    // =========================================================================
    buildUnit({
      id: 'web_u15',
      title: t('Aksesibilitas Web & Semantik ARIA', 'Web Accessibility & ARIA Semantics'),
      description: t(
        'Bangun antarmuka inklusif dengan aria-label, aria-expanded, :focus-visible, role="dialog", kontras WCAG AA, dan landmark HTML.',
        'Build inclusive UIs with aria-label, aria-expanded, :focus-visible, role="dialog", WCAG AA contrast, and HTML landmarks.'
      ),
      cheatTitle: t(
        'Ringkasan HTML & CSS Unit 15: Aksesibilitas & ARIA',
        'HTML & CSS Unit 15 Cheat Sheet: Accessibility & ARIA'
      ),
      rules: [
        {
          title: t('Label Tombol Ikon dengan aria-label', 'Icon Button Labels with aria-label'),
          description: t(
            'Berikan nama aksesibel yang jelas pada tombol tanpa teks terlihat agar terbaca oleh pembaca layar.',
            'Give icon-only buttons a clear accessible name so screen readers announce their action.'
          ),
          syntax: '<button aria-label="Tutup dialog">X</button>',
        },
        {
          title: t('Status Buka-Tutup aria-expanded', 'Toggle State with aria-expanded'),
          description: t(
            'Perbarui aria-expanded="true" atau "false" pada pemicu akordeon dan menu dropdown.',
            'Toggle aria-expanded="true" or "false" on accordion headers and dropdown triggers.'
          ),
          syntax: '<button aria-expanded="false" aria-controls="menu">',
        },
        {
          title: t('Cincin Fokus Keyboard :focus-visible', 'Keyboard Focus Ring :focus-visible'),
          description: t(
            'Tampilkan garis fokus kontras tinggi saat navigasi keyboard tanpa mengganggu klik mouse.',
            'Show a high-contrast focus outline for keyboard navigation without distracting mouse clicks.'
          ),
          syntax: 'button:focus-visible {\n  outline: 2px solid #1a73e8;\n}',
        },
        {
          title: t('Dialog Modal & Rasio Kontras WCAG AA', 'Modal Dialogs & WCAG AA Contrast'),
          description: t(
            'Tandai modal dengan role="dialog" plus aria-modal="true" dan jaga rasio kontras teks normal minimal 4.5:1.',
            'Mark modals with role="dialog" plus aria-modal="true" and keep normal text contrast at least 4.5:1.'
          ),
          syntax: '<div role="dialog" aria-modal="true">',
        },
      ],
      exampleTitle: t('Pola Landmark, Menu & Dialog Aksesibel', 'Accessible Landmarks, Menu & Dialog'),
      exampleCode:
        '<header>\n  <nav aria-label="Utama">\n    <button aria-expanded="false">Menu</button>\n  </nav>\n</header>\n<main>\n  <div role="dialog" aria-modal="true">\n    <button aria-label="Tutup">X</button>\n  </div>\n</main>',
      isFinalBossUnit: false,
      lessons: [
        {
          id: 'web_u15_l1',
          title: t('ARIA Label, Expanded & Landmark', 'ARIA Labels, Expanded & Landmarks'),
          subtitle: t(
            'Beri nama aksesibel dan struktur landmark yang jelas bagi pembaca layar.',
            'Provide clear accessible names and landmark regions for assistive tech.'
          ),
          questions: [
            qArrange(
              'web_u15_l1_q1',
              t(
                'Susun tombol ikon tutup yang aksesibel memakai atribut aria-label.',
                'Arrange an accessible icon close button using the aria-label attribute.'
              ),
              ['<button', 'type="button"', 'aria-label="Tutup">', 'X', '</button>'],
              t(
                'Letakkan atribut type="button" dan aria-label di dalam tag pembuka <button>.',
                'Place type="button" and aria-label inside the opening <button> tag.'
              ),
              t(
                'Pembaca layar akan membacakan "Tutup, tombol" alih-alih hanya huruf "X" yang membingungkan.',
                'Screen readers announce "Tutup, button" instead of an ambiguous single letter "X".'
              ),
              t(
                'Urutkan mulai dari <button, atribut type="button", aria-label="Tutup">, teks X, lalu </button>.',
                'Order starting with <button, type="button", aria-label="Tutup">, label X, then </button>.'
              )
            ),
            qFill(
              'web_u15_l1_q2',
              t(
                'Lengkapi atribut ARIA yang memberitahu pembaca layar apakah panel dropdown sedang terbuka.',
                'Complete the ARIA attribute telling screen readers whether a dropdown panel is open.'
              ),
              '<button type="button" ',
              '="true" aria-controls="faq-1">Lihat Jawaban</button>',
              ['aria-expanded', 'aria-opened', 'aria-active', 'aria-visible'],
              'aria-expanded',
              t(
                'Atribut ARIA standar yang menerima nilai string "true" atau "false" untuk status buka-tutup.',
                'The standard ARIA attribute taking "true" or "false" for collapsible trigger state.'
              ),
              t(
                'aria-expanded="true" mengumumkan kepada pengguna pembaca layar bahwa konten terkait sedang terbuka.',
                'aria-expanded="true" announces to screen reader users that the controlled panel is currently open.'
              ),
              t(
                'ARIA tidak mengenal aria-opened atau aria-visible; selalu pakai aria-expanded.',
                'ARIA has no aria-opened or aria-visible; always use aria-expanded.'
              )
            ),
            qType(
              'web_u15_l1_q3',
              'web',
              t(
                'Ketik atribut ARIA untuk memberi label "Cari" pada tombol ikon kaca pembesar.',
                'Type the ARIA attribute that labels an icon search button as "Cari".'
              ),
              ['aria-label="Cari"', "aria-label='Cari'"],
              t(
                'Tulis pasangan atribut aria-label dengan nilai "Cari".',
                'Write the aria-label attribute set to "Cari".'
              ),
              t(
                'aria-label="Cari" menyediakan nama aksesibel tanpa harus menambahkan teks visual di layar.',
                'aria-label="Cari" gives the button an accessible name without adding visible text.'
              ),
              t(
                'Periksa tanda hubung pada aria-label dan tanda kutip di sekitar kata Cari.',
                'Check the hyphen in aria-label and quotes around Cari.'
              ),
              { placeholder: 'aria-label="..."' }
            ),
            qPredict(
              'web_u15_l1_q4',
              t(
                'Mengapa halaman dengan dua elemen <nav> sebaiknya menambahkan aria-label berbeda pada masing-masing?',
                'Why should a page with two <nav> elements add distinct aria-label values on each?'
              ),
              '<nav aria-label="Utama">...</nav>\n<nav aria-label="Footer">...</nav>',
              [
                'Agar pengguna pembaca layar dapat membedakan daftar landmark navigasi dengan cepat',
                'Karena HTML5 melarang lebih dari satu elemen <nav> tanpa aria-label',
                'Untuk mengaktifkan Flexbox secara otomatis pada menu',
                'Agar tautan di dalam <nav> terbuka di jendela baru',
              ],
              'Agar pengguna pembaca layar dapat membedakan daftar landmark navigasi dengan cepat',
              t(
                'Pembaca layar menyediakan daftar pintasan landmark agar pengguna bisa langsung melompat ke bagian tertentu.',
                'Screen readers list landmarks so users can jump directly to a specific navigation region.'
              ),
              t(
                'Memberi aria-label="Utama" dan aria-label="Footer" membuat keduanya tampil jelas di menu landmark pembaca layar.',
                'Labeling them "Utama" and "Footer" lets screen reader users distinguish both navigation landmarks immediately.'
              ),
              t(
                'aria-label tidak mengubah tata letak CSS atau target tautan; tujuannya adalah kejelasan navigasi aksesibilitas.',
                'aria-label does not alter CSS layout or link targets; it clarifies landmarks for assistive tech.'
              )
            ),
            qBool(
              'web_u15_l1_q5',
              t(
                'Evaluasi aturan emas pertama penggunaan ARIA dalam aksesibilitas web.',
                'Evaluate the first rule of ARIA in web accessibility.'
              ),
              t(
                'Gunakan elemen HTML semantik bawaan seperti <button> terlebih dahulu sebelum meniru fungsinya dengan <div role="button">.',
                'Prefer native semantic HTML elements like <button> before recreating them with <div role="button">.'
              ),
              true,
              t(
                'Elemen <button> sudah membawa dukungan keyboard Enter/Space, fokus Tab, dan peran ARIA secara otomatis.',
                'A native <button> already includes Tab focus, Enter/Space activation, and button semantics.'
              ),
              t(
                'Benar! "No ARIA is better than bad ARIA": elemen HTML native jauh lebih andal dan aksesibel secara bawaan.',
                'True! Native HTML elements provide built-in keyboard and screen reader behavior reliably.'
              ),
              t(
                '<div role="button"> tidak otomatis bisa difokus Tab atau ditekan lewat Enter/Space tanpa kode tambahan.',
                'A <div role="button"> lacks Tab focus and keyboard activation unless you manually reimplement them.'
              )
            ),
          ],
        },
        {
          id: 'web_u15_l2',
          title: t('Fokus Keyboard & Dialog Modal', 'Keyboard Focus & Modal Dialogs'),
          subtitle: t(
            'Rancang indikator :focus-visible yang tegas serta modal dialog yang aksesibel.',
            'Design clear :focus-visible rings and properly annotated modal dialogs.'
          ),
          questions: [
            qBug(
              'web_u15_l2_q1',
              t(
                'Ketuk baris CSS yang merusak aksesibilitas navigasi keyboard bagi pengguna tanpa mouse.',
                'Tap the CSS line that breaks keyboard navigation visibility.'
              ),
              [
                'button {',
                '  padding: 10px 16px;',
                '  outline: none;',
                '  border-radius: 10px;',
                '}',
              ],
              2,
              t(
                'Menghapus indikator fokus tanpa pengganti membuat pengguna Tab tidak tahu tombol mana yang aktif.',
                'Removing the focus outline without a replacement leaves keyboard users lost.'
              ),
              t(
                'Baris 3 menghapus outline bawaan; gunakan :focus-visible dengan outline atau box-shadow berkontras tinggi.',
                'Line 3 strips the focus outline; provide a clear :focus-visible outline instead.'
              ),
              t(
                'Jangan pernah menulis outline: none tanpa menyediakan indikator fokus pengganti pada :focus-visible.',
                'Never write outline: none without supplying a visible :focus-visible focus indicator.'
              )
            ),
            qMatch(
              'web_u15_l2_q2',
              t(
                'Cocokkan atribut/selektor aksesibilitas dengan fungsinya pada UI interaktif.',
                'Match each accessibility attribute or selector with its interactive UI role.'
              ),
              [
                [':focus-visible', 'Cincin fokus khusus navigasi keyboard', 'Focus ring shown for keyboard focus'],
                ['role="dialog"', 'Menandai wadah jendela dialog modal', 'Identifies a modal dialog container'],
                ['aria-modal="true"', 'Menandakan konten di luar dialog nonaktif', 'Signals background content is inert'],
                ['aria-labelledby', 'Menghubungkan dialog ke ID judulnya', 'Links a dialog to its heading element ID'],
              ],
              t(
                'Dialog yang baik memiliki role="dialog", aria-modal="true", dan judul yang tertaut lewat aria-labelledby.',
                'A proper dialog combines role="dialog", aria-modal="true", and a title linked via aria-labelledby.'
              ),
              t(
                'Empat pola ini memastikan pengguna keyboard dan pembaca layar dapat berinteraksi dengan modal tanpa tersesat.',
                'These four patterns keep keyboard and screen reader users oriented inside modal dialogs.'
              ),
              t(
                'Bedakan :focus-visible (CSS) dengan role="dialog", aria-modal, dan aria-labelledby (atribut HTML/ARIA).',
                'Separate :focus-visible (CSS) from role="dialog", aria-modal, and aria-labelledby (HTML/ARIA).'
              )
            ),
            qMulti(
              'web_u15_l2_q3',
              t(
                'Pilih semua perilaku wajib dari sebuah modal dialog yang aksesibel.',
                'Select all required behaviors of an accessible modal dialog.'
              ),
              [
                ['a', 'Menutup dialog saat tombol Escape ditekan', 'Closes the dialog when Escape is pressed'],
                ['b', 'Memindahkan fokus keyboard ke dalam dialog saat dibuka', 'Moves keyboard focus inside the dialog when opened'],
                ['c', 'Mengembalikan fokus ke tombol pemicu saat dialog ditutup', 'Returns focus to the trigger button on close'],
                ['d', 'Menghapus semua atribut tabindex dan label tombol tutup', 'Removes all labels from the close button'],
              ],
              ['a', 'b', 'c'],
              t(
                'Pikirkan pengalaman pengguna yang hanya memakai tombol Tab dan Escape.',
                'Think through the experience of a user navigating strictly with Tab and Escape.'
              ),
              t(
                'Tombol Escape, perpindahan fokus masuk, dan pemulihan fokus saat tutup adalah tiga pilar modal aksesibel.',
                'Escape dismissal, initial focus entry, and focus restoration on close are the three pillars of accessible modals.'
              ),
              t(
                'Tombol tutup tetap harus memiliki teks atau aria-label yang jelas; pilih tiga perilaku fokus dan keyboard.',
                'Close buttons always need a clear label; select the three keyboard and focus management behaviors.'
              )
            ),
            qType(
              'web_u15_l2_q4',
              'web',
              t(
                'Ketik selektor CSS untuk menargetkan tombol saat difokus melalui keyboard (:focus-visible).',
                'Type the CSS selector targeting a button when keyboard-focused (:focus-visible).'
              ),
              ['button:focus-visible'],
              t(
                'Gabungkan selektor elemen button dengan pseudo-class :focus-visible.',
                'Combine the button element selector with the :focus-visible pseudo-class.'
              ),
              t(
                'button:focus-visible menampilkan cincin fokus jelas saat pengguna menekan Tab tanpa muncul saat diklik mouse.',
                'button:focus-visible shows a clear focus ring on Tab navigation without flashing on mouse click.'
              ),
              t(
                'Tulis button:focus-visible tanpa spasi di sekitar titik dua tunggal.',
                'Write button:focus-visible with no spaces around the single colon.'
              ),
              { placeholder: 'button:...' }
            ),
            qFill(
              'web_u15_l2_q5',
              t(
                'Lengkapi atribut peran ARIA pada wadah modal kustom berikut.',
                'Complete the ARIA role attribute on this custom modal container.'
              ),
              '<div role="',
              '" aria-modal="true" aria-labelledby="dlg-title">',
              ['dialog', 'popup', 'modal', 'overlay'],
              'dialog',
              t(
                'Nama peran ARIA standar yang sama dengan nama elemen HTML5 <dialog>.',
                'The standard ARIA role matching the native HTML5 <dialog> element name.'
              ),
              t(
                'role="dialog" memberi sinyal kepada teknologi bantu bahwa kontainer ini adalah jendela dialog tersendiri.',
                'role="dialog" signals to assistive technologies that this container is a standalone dialog.'
              ),
              t(
                'ARIA tidak memakai role="modal" atau role="overlay"; nilai standarnya adalah role="dialog".',
                'ARIA does not define role="modal" or role="overlay"; the standard value is role="dialog".'
              )
            ),
          ],
        },
        {
          id: 'web_u15_l3',
          title: t('Kontras WCAG AA & Urutan Semantik', 'WCAG AA Contrast & Semantic Order'),
          subtitle: t(
            'Pastikan keterbacaan teks minimal 4.5:1, hierarki heading runtut, dan target sentuh nyaman.',
            'Ensure 4.5:1 text contrast, sequential heading levels, and comfortable touch targets.'
          ),
          questions: [
            qPredict(
              'web_u15_l3_q1',
              t(
                'Menurut standar WCAG 2.1 Level AA, berapakah rasio kontras minimum untuk teks paragraf ukuran normal?',
                'Under WCAG 2.1 Level AA, what is the minimum contrast ratio for normal body text?'
              ),
              '/* Teks paragraf 16px di atas latar terang */\n.body-text { color: #222222; background: #ffffff; }',
              ['4.5 : 1', '2.0 : 1', '1.5 : 1', '3.0 : 1'],
              '4.5 : 1',
              t(
                'Teks besar (18pt atau 14pt bold) membutuhkan 3:1, sedangkan teks normal membutuhkan batas lebih tinggi.',
                'Large text requires 3:1, while normal body text requires a stricter ratio.'
              ),
              t(
                'WCAG AA menetapkan minimal 4.5:1 untuk teks ukuran normal dan 3:1 untuk teks besar serta komponen UI.',
                'WCAG AA mandates at least 4.5:1 for normal text and 3:1 for large text and UI components.'
              ),
              t(
                '3.0:1 hanya cukup untuk teks besar atau ikon UI; paragraf normal mewajibkan minimal 4.5:1.',
                '3.0:1 applies to large text or UI graphics; normal body text requires at least 4.5:1.'
              )
            ),
            qBug(
              'web_u15_l3_q2',
              t(
                'Ketuk baris HTML yang melompati tingkat hierarki heading secara tidak runtut.',
                'Tap the HTML line that skips a heading hierarchy level.'
              ),
              [
                '<main>',
                '  <h1>Panduan CSS</h1>',
                '  <h4>Subbagian Pertama</h4>',
                '  <p>Konten ringkas.</p>',
                '</main>',
              ],
              2,
              t(
                'Setelah <h1>, subjudul berikutnya seharusnya satu tingkat di bawahnya, bukan langsung melompat ke <h4>.',
                'After <h1>, the next subheading should step down one level instead of jumping to <h4>.'
              ),
              t(
                'Baris 3 langsung memakai <h4> setelah <h1>; gunakan <h2> dan atur ukuran visualnya memakai CSS.',
                'Line 3 jumps from <h1> to <h4>; use <h2> for structure and style its visual size in CSS.'
              ),
              t(
                'Jangan memilih tag heading demi ukuran huruf; jaga urutan <h1> -> <h2> -> <h3> tetap runtut.',
                'Never pick heading levels just for font size; keep <h1> -> <h2> -> <h3> sequential.'
              )
            ),
            qArrange(
              'web_u15_l3_q3',
              t(
                'Susun tautan "Lewati ke konten" (skip link) agar pengguna keyboard bisa melompati navigasi berulang.',
                'Arrange a skip link so keyboard users can bypass repeated navigation.'
              ),
              ['<a', 'class="skip-link"', 'href="#main-content">', 'Lewati ke konten', '</a>'],
              t(
                'Tautan skip diletakkan di awal <body> dan diarahkan ke id milik elemen <main>.',
                'A skip link sits at the top of <body> and points to the id of <main>.'
              ),
              t(
                '<a class="skip-link" href="#main-content"> memungkinkan pengguna keyboard melompat langsung ke isi utama.',
                '<a class="skip-link" href="#main-content"> lets keyboard users jump straight to primary content.'
              ),
              t(
                'Urutkan mulai dari <a, class="skip-link", href="#main-content">, teks tautan, lalu </a>.',
                'Order starting with <a, class="skip-link", href="#main-content">, link text, then </a>.'
              )
            ),
            qBool(
              'web_u15_l3_q4',
              t(
                'Evaluasi pernyataan mengenai gambar dekoratif murni (misalnya garis hiasan latar) pada HTML.',
                'Evaluate this statement about purely decorative images in HTML.'
              ),
              t(
                'Gambar yang murni dekoratif sebaiknya memakai alt="" (string kosong) agar pembaca layar melewatinya tanpa membacakan nama file.',
                'Purely decorative images should use alt="" (empty string) so screen readers skip them instead of reading filenames.'
              ),
              true,
              t(
                'Menghapus atribut alt sepenuhnya membuat sebagian pembaca layar membacakan URL berkas gambar.',
                'Omitting alt completely causes some screen readers to read the image file URL aloud.'
              ),
              t(
                'Benar! alt="" menandai gambar sebagai dekoratif sehingga pengalaman pembaca layar tetap ringkas dan bersih.',
                'True! alt="" marks an image as decorative so screen reader output stays clean and concise.'
              ),
              t(
                'Beda antara tanpa alt (error aksesibilitas) dan alt="" (sengaja dekoratif) sangat penting di HTML.',
                'Knowing the difference between missing alt (accessibility error) and alt="" (decorative) is crucial.'
              )
            ),
            qMulti(
              'web_u15_l3_q5',
              t(
                'Pilih semua elemen landmark HTML5 semantik yang membantu navigasi struktur halaman.',
                'Select all semantic HTML5 landmark elements that structure page navigation.'
              ),
              [
                ['a', '<main>', '<main>'],
                ['b', '<nav>', '<nav>'],
                ['c', '<aside>', '<aside>'],
                ['d', '<div>', '<div>'],
              ],
              ['a', 'b', 'c'],
              t(
                '<div> adalah wadah generik tanpa makna landmark apa pun bagi pembaca layar.',
                '<div> is a generic container carrying zero landmark semantics for screen readers.'
              ),
              t(
                '<main>, <nav>, dan <aside> (bersama <header> dan <footer>) otomatis memetakan wilayah landmark ARIA.',
                '<main>, <nav>, and <aside> (alongside <header> and <footer>) map automatically to ARIA landmarks.'
              ),
              t(
                'Hindari <div> untuk peran landmark; pilih tiga elemen semantik HTML5 yang tersedia.',
                '<div> is not a landmark; choose the three semantic HTML5 elements.'
              )
            ),
          ],
        },
        {
          id: 'web_u15_l4',
          title: t('Ujian Unit 15: Aksesibilitas Web', 'Unit 15 Checkpoint: Web Accessibility'),
          subtitle: t(
            'Uji penguasaan ARIA, fokus keyboard, dialog modal, landmark, dan standar kontras WCAG AA.',
            'Verify your mastery of ARIA, keyboard focus, modal dialogs, landmarks, and WCAG AA contrast.'
          ),
          questions: [
            qMatch(
              'web_u15_l4_q1',
              t(
                'Cocokkan masalah aksesibilitas berikut dengan perbaikannya.',
                'Match each accessibility issue with its proper fix.'
              ),
              [
                ['Tombol ikon tanpa teks', 'Tambahkan aria-label deskriptif', 'Add a descriptive aria-label'],
                ['Menu akordeon tidak jelas statusnya', 'Perbarui aria-expanded="true/false"', 'Toggle aria-expanded="true/false"'],
                ['Gambar hiasan dibaca nama filenya', 'Setel alt="" pada elemen <img>', 'Set alt="" on the <img> element'],
                ['Pengguna Tab kehilangan posisi fokus', 'Gunakan :focus-visible kontras tinggi', 'Style high-contrast :focus-visible'],
              ],
              t(
                'Hubungkan setiap masalah di kiri dengan atribut HTML/ARIA atau pseudo-class CSS di kanan.',
                'Link each issue on the left to the corresponding HTML/ARIA attribute or CSS pseudo-class on the right.'
              ),
              t(
                'Empat perbaikan sederhana ini menyelesaikan sebagian besar temuan audit aksesibilitas pada aplikasi web nyata.',
                'These four straightforward fixes resolve the majority of real-world web accessibility audit issues.'
              ),
              t(
                'Tinjau kembali: aria-label untuk tombol ikon, aria-expanded untuk akordeon, alt="" untuk dekorasi, :focus-visible untuk Tab.',
                'Review: aria-label for icon buttons, aria-expanded for accordions, alt="" for decoration, :focus-visible for Tab.'
              )
            ),
            qType(
              'web_u15_l4_q2',
              'web',
              t(
                'Ketik atribut ARIA yang menandai sebuah tombol pemicu menu sedang dalam keadaan tertutup.',
                'Type the ARIA attribute marking a menu trigger button as currently collapsed.'
              ),
              ['aria-expanded="false"', "aria-expanded='false'"],
              t(
                'Gunakan aria-expanded dengan nilai string "false".',
                'Use aria-expanded set to the string value "false".'
              ),
              t(
                'aria-expanded="false" memberi tahu pembaca layar bahwa panel menu terkait masih terlipat.',
                'aria-expanded="false" informs screen readers that the controlled menu panel is collapsed.'
              ),
              t(
                'Pastikan menulis aria-expanded="false" lengkap dengan tanda hubung dan tanda kutip.',
                'Make sure to write aria-expanded="false" with the hyphen and quotation marks.'
              ),
              { placeholder: 'aria-expanded="..."' }
            ),
            qBug(
              'web_u15_l4_q3',
              t(
                'Ketuk baris yang memakai elemen non-interaktif untuk aksi klik tanpa dukungan keyboard.',
                'Tap the line using a non-interactive element for a click action without keyboard support.'
              ),
              [
                '<form class="toolbar">',
                '  <label for="q">Cari</label>',
                '  <input id="q" type="search" />',
                '  <div class="btn" onclick="submit()">Kirim</div>',
                '</form>',
              ],
              3,
              t(
                'Elemen mana yang seharusnya memakai <button> alih-alih <div>?',
                'Which element should be a native <button> instead of a <div>?'
              ),
              t(
                'Baris 4 memakai <div onclick="..."> yang tidak dapat difokus Tab; ganti menjadi <button type="submit">Kirim</button>.',
                'Line 4 uses <div onclick="..."> which cannot receive Tab focus; replace it with <button type="submit">.'
              ),
              t(
                'Selalu gunakan <button> untuk aksi klik dan <a> untuk navigasi URL, bukan <div>.',
                'Always use <button> for actions and <a> for URL navigation instead of clickable <div> tags.'
              )
            ),
            qPredict(
              'web_u15_l4_q4',
              t(
                'Apa dampak menambahkan aria-live="polite" pada kotak notifikasi status hasil simpan?',
                'What does adding aria-live="polite" do on a save-status notification box?'
              ),
              '<p role="status" aria-live="polite">Perubahan tersimpan.</p>',
              [
                'Pembaca layar membacakan pesan otomatis setelah selesai membaca kalimat saat ini',
                'Pesan langsung memotong ucapan pembaca layar secara paksa',
                'Kotak notifikasi otomatis menjadi modal yang memblokir layar',
                'Browser mengubah warna teks menjadi hijau secara otomatis',
              ],
              'Pembaca layar membacakan pesan otomatis setelah selesai membaca kalimat saat ini',
              t(
                'Nilai polite berarti sopan: menunggu giliran bicara pembaca layar selesai.',
                'Polite means waiting until the screen reader finishes its current announcement.'
              ),
              t(
                'aria-live="polite" mengumumkan pembaruan status secara non-intrusif tanpa mengganggu fokus pengguna.',
                'aria-live="polite" announces dynamic status updates without interrupting current speech or moving focus.'
              ),
              t(
                'Yang memotong ucapan secara langsung adalah assertive, bukan polite.',
                'Interrupting speech immediately is assertive, whereas polite waits for a pause.'
              )
            ),
            qMulti(
              'web_u15_l4_q5',
              t(
                'Pilih semua praktik yang memenuhi standar aksesibilitas WCAG AA.',
                'Select all practices that satisfy WCAG AA accessibility standards.'
              ),
              [
                ['a', 'Rasio kontras teks normal minimal 4.5:1 terhadap latar', 'Normal text contrast ratio of at least 4.5:1 against background'],
                ['b', 'Setiap input formulir terhubung ke <label for="...">', 'Every form input paired with <label for="...">'],
                ['c', 'Menyampaikan error formulir hanya lewat warna merah tanpa teks', 'Showing form errors via red color alone without text'],
                ['d', 'Menyediakan cincin fokus :focus-visible pada tombol dan tautan', 'Providing :focus-visible focus rings on buttons and links'],
              ],
              ['a', 'b', 'd'],
              t(
                'WCAG melarang penyampaian informasi penting hanya mengandalkan warna semata.',
                'WCAG forbids conveying critical state by color alone.'
              ),
              t(
                'Kontras 4.5:1, label formulir yang terhubung, dan cincin fokus keyboard adalah standar inti WCAG AA.',
                '4.5:1 contrast, associated form labels, and visible keyboard focus are core WCAG AA criteria.'
              ),
              t(
                'Error formulir wajib menyertakan teks atau ikon jelas agar terbaca oleh pengguna buta warna.',
                'Form errors must include explicit text or cues so color-blind users can understand them.'
              )
            ),
          ],
        },
      ],
    }),

    // =========================================================================
    // UNIT 16: Ujian Final HTML & CSS (Final Boss)
    // =========================================================================
    buildUnit({
      id: 'web_u16',
      title: t('Ujian Final HTML & CSS', 'HTML & CSS Final Exam'),
      description: t(
        'Tantangan puncak mencakup HTML5 semantik, Flexbox & Grid, Subgrid, animasi GPU 60fps, View Transitions, dan aksesibilitas ARIA.',
        'Capstone exam covering semantic HTML5, Flexbox & Grid, Subgrid, 60fps GPU motion, View Transitions, and ARIA accessibility.'
      ),
      cheatTitle: t(
        'Ringkasan Ujian Final HTML & CSS (Unit 1 hingga 16)',
        'HTML & CSS Final Exam Cheat Sheet (Units 1 to 16)'
      ),
      rules: [
        {
          title: t('Layout Modern: Grid, Subgrid & clamp()', 'Modern Layout: Grid, Subgrid & clamp()'),
          description: t(
            'Gabungkan Grid responsif, subgrid untuk perataan kartu, aspect-ratio, dan clamp() untuk skala cair.',
            'Combine responsive Grid, subgrid card alignment, aspect-ratio, and clamp() for fluid scaling.'
          ),
          syntax: 'grid-template-rows: subgrid;\nfont-size: clamp(1rem, 2vw, 1.5rem);',
        },
        {
          title: t('Cascade Modern: @layer & :has()', 'Modern Cascade: @layer & :has()'),
          description: t(
            'Kendalikan prioritas gaya dengan @layer dan gayakan induk secara reaktif memakai selektor :has().',
            'Control cascade precedence with @layer and style parents reactively using :has().'
          ),
          syntax: '@layer base, components, utilities;\n.card:has(input:checked) { border-color: green; }',
        },
        {
          title: t('Gerak Mulus & Inklusif', 'Smooth & Inclusive Motion'),
          description: t(
            'Animasikan transform/opacity pada 60fps, gunakan scroll-snap dan view-transition-name, serta hormati reduced motion.',
            'Animate transform/opacity at 60fps, leverage scroll-snap and view-transition-name, and honor reduced motion.'
          ),
          syntax: 'transition: transform 200ms ease;\n@media (prefers-reduced-motion: reduce) {}',
        },
        {
          title: t('Semantik & Aksesibilitas WCAG AA', 'Semantics & WCAG AA Accessibility'),
          description: t(
            'Utamakan elemen HTML native, landmark jelas, :focus-visible, aria-expanded, dan kontras minimal 4.5:1.',
            'Favor native HTML elements, clear landmarks, :focus-visible, aria-expanded, and at least 4.5:1 contrast.'
          ),
          syntax: '<button aria-expanded="false">Menu</button>\n:focus-visible { outline: 2px solid; }',
        },
      ],
      exampleTitle: t('Komponen Kartu Web Produksi Lengkap', 'Production-Ready Web Card Component'),
      exampleCode:
        '@layer components {\n  .card {\n    display: grid;\n    grid-template-rows: subgrid;\n    padding-inline: 1rem;\n    transition: transform 180ms ease;\n  }\n  .card:focus-within {\n    outline: 2px solid #1a73e8;\n  }\n}',
      isFinalBossUnit: true,
      lessons: [
        {
          id: 'web_u16_l1',
          title: t('Final Bagian 1: Arsitektur Layout Modern', 'Final Part 1: Modern Layout Architecture'),
          subtitle: t(
            'Gabungkan Grid, Subgrid, Box Model, clamp(), dan properti logis dalam skenario nyata.',
            'Combine Grid, Subgrid, Box Model, clamp(), and logical properties in real layouts.'
          ),
          questions: [
            qArrange(
              'web_u16_l1_q1',
              t(
                'Susun aturan wadah grid responsif otomatis dengan lebar kolom minimal 260px.',
                'Arrange an auto-fitting responsive CSS grid with a 260px minimum column width.'
              ),
              ['.grid {', 'display: grid;', 'grid-template-columns:', 'repeat(auto-fit, minmax(260px, 1fr));', '}'],
              t(
                'Pola auto-fit dengan minmax(260px, 1fr) mengisi baris otomatis tanpa media query.',
                'The auto-fit + minmax(260px, 1fr) pattern wraps columns automatically with no media queries.'
              ),
              t(
                'repeat(auto-fit, minmax(260px, 1fr)) membuat kolom bertambah saat layar melebar dan turun rapi di ponsel.',
                'repeat(auto-fit, minmax(260px, 1fr)) scales columns up on wide screens and wraps cleanly on phones.'
              ),
              t(
                'Mulai dari .grid {, aktifkan display: grid;, lalu tulis properti dan nilai grid-template-columns.',
                'Start with .grid {, enable display: grid;, then place grid-template-columns and its value.'
              )
            ),
            qFill(
              'web_u16_l1_q2',
              t(
                'Pilih pseudo-class relasional untuk menyorot kartu ketika kotak centang di dalamnya aktif.',
                'Choose the relational pseudo-class highlighting a card when an inner checkbox is checked.'
              ),
              '.plan-card:',
              '(input:checked) { border-color: #2e7d32; }',
              ['has', 'contains', 'with', 'parent'],
              'has',
              t(
                'Selektor CSS modern tiga huruf yang memeriksa keberadaan elemen keturunan yang cocok.',
                'The three-letter modern CSS selector matching elements that contain a given descendant.'
              ),
              t(
                '.plan-card:has(input:checked) menata elemen induk secara murni di CSS tanpa JavaScript.',
                '.plan-card:has(input:checked) styles the parent container in pure CSS with zero JavaScript.'
              ),
              t(
                'CSS menggunakan :has(...), bukan :contains(...) atau :parent(...).',
                'CSS uses :has(...), never :contains(...) or :parent(...).'
              )
            ),
            qType(
              'web_u16_l1_q3',
              'web',
              t(
                'Ketik deklarasi CSS agar semua elemen menghitung padding dan border di dalam width.',
                'Type the CSS declaration making padding and border count inside declared width.'
              ),
              ['box-sizing: border-box;', 'box-sizing: border-box'],
              t(
                'Properti box-sizing dengan nilai border-box adalah standar wajib reset CSS modern.',
                'The box-sizing property set to border-box is the standard modern CSS reset.'
              ),
              t(
                'box-sizing: border-box; mencegah kartu meluber ketika padding atau border ditambahkan.',
                'box-sizing: border-box; keeps card widths predictable when padding or borders are added.'
              ),
              t(
                'Periksa tanda hubung pada box-sizing dan border-box.',
                'Check the hyphens in both box-sizing and border-box.'
              ),
              { placeholder: 'box-sizing: ...' }
            ),
            qPredict(
              'web_u16_l1_q4',
              t(
                'Warna tombol mana yang menang berdasarkan urutan @layer berikut?',
                'Which button background wins under this @layer precedence order?'
              ),
              '@layer base, theme;\n@layer theme { .btn { background: teal; } }\n@layer base { #cta.btn { background: red; } }',
              ['teal', 'red', 'transparent', 'Error sintaks'],
              'teal',
              t(
                'Pada Cascade Layers, urutan lapisan yang dideklarasikan lebih akhir selalu menang atas spesifisitas lapisan awal.',
                'In Cascade Layers, later layers always beat higher-specificity selectors from earlier layers.'
              ),
              t(
                'Karena theme dideklarasikan setelah base, .btn di @layer theme mengalahkan #cta.btn di @layer base.',
                'Because theme is declared after base, .btn in @layer theme beats #cta.btn in @layer base.'
              ),
              t(
                'Ingat: lapisan yang datang lebih akhir pada @layer base, theme memiliki prioritas lebih tinggi meski selektornya lebih sederhana.',
                'Remember: later layers in @layer base, theme outrank earlier layers regardless of selector specificity.'
              )
            ),
            qBool(
              'web_u16_l1_q5',
              t(
                'Evaluasi pernyataan mengenai Container Queries (@container) dibanding Media Queries (@media).',
                'Evaluate this statement comparing Container Queries (@container) to Media Queries (@media).'
              ),
              t(
                '@container merespons ukuran elemen induk berkontainer, sehingga kartu yang sama dapat beradaptasi di sidebar sempit maupun area utama lebar.',
                '@container responds to a parent container size, letting the same card adapt in a narrow sidebar or wide main area.'
              ),
              true,
              t(
                '@media hanya mengukur seluruh viewport jendela, sedangkan @container mengukur wadah komponennya.',
                '@media measures the entire viewport, while @container measures the component container.'
              ),
              t(
                'Benar! Container Queries membuat komponen benar-benar modular dan dapat dipakai ulang di berbagai slot tata letak.',
                'True! Container Queries make components genuinely reusable across different layout slots.'
              ),
              t(
                'Pernyataan ini benar: keunggulan utama @container adalah responsivitas berbasis ukuran induk komponen.',
                'This is true: parent-container responsiveness is the defining advantage of @container.'
              )
            ),
          ],
        },
        {
          id: 'web_u16_l2',
          title: t('Final Bagian 2: Performa Motion & Interaksi', 'Final Part 2: Motion Performance & Interaction'),
          subtitle: t(
            'Audit animasi 60fps, scroll-snap, View Transitions, dan preferensi pengguna.',
            'Audit 60fps animations, scroll-snap, View Transitions, and user motion preferences.'
          ),
          questions: [
            qBug(
              'web_u16_l2_q1',
              t(
                'Ketuk baris CSS yang menyebabkan animasi menu geser memicu layout reflow mahal.',
                'Tap the CSS line causing this sliding drawer animation to trigger expensive layout reflow.'
              ),
              [
                '.drawer {',
                '  position: fixed;',
                '  transition: left 240ms ease;',
                '  will-change: transform;',
                '}',
              ],
              2,
              t(
                'Perhatikan properti yang ditransisikan di baris 3; tidak cocok dengan transform.',
                'Look at the transitioned property on line 3; it conflicts with GPU transform motion.'
              ),
              t(
                'Baris 3 mentransisikan left, bukan transform; ubah menjadi transition: transform 240ms ease;.',
                'Line 3 transitions left instead of transform; change it to transition: transform 240ms ease;.'
              ),
              t(
                'Mentransisikan left memaksa layout ulang tiap frame dan membuat will-change: transform sia-sia.',
                'Transitioning left forces per-frame layout and renders will-change: transform useless.'
              )
            ),
            qMatch(
              'web_u16_l2_q2',
              t(
                'Cocokkan teknik CSS modern dengan masalah nyata yang diselesaikannya.',
                'Match each modern CSS technique with the real-world problem it solves.'
              ),
              [
                ['aspect-ratio: 16 / 9', 'Mencegah loncatan halaman saat gambar dimuat', 'Prevents layout jump while images load'],
                ['scroll-snap-type: x mandatory', 'Carousel berhenti tepat di setiap kartu', 'Carousel settles cleanly on each card'],
                ['prefers-reduced-motion: reduce', 'Menghindari pusing bagi pengguna sensitif gerak', 'Protects motion-sensitive users'],
                ['view-transition-name: badge', 'Animasi morph elemen antar perubahan state', 'Morphs an element across state updates'],
              ],
              t(
                'Hubungkan masing-masing properti CSS dengan manfaat langsungnya bagi pengguna akhir.',
                'Connect each CSS feature with its direct user-facing benefit.'
              ),
              t(
                'Menguasai keempat teknik ini menjadikan antarmuka web terasa cepat, stabil, dan profesional.',
                'Mastering these four techniques delivers web interfaces that feel fast, stable, and polished.'
              ),
              t(
                'Periksa kembali pasangan antara aspect-ratio (CLS), scroll-snap (carousel), reduced-motion (aksesibilitas), dan view-transition-name (morph).',
                'Review the pairings: aspect-ratio (CLS), scroll-snap (carousel), reduced-motion (comfort), and view-transition-name (morph).'
              )
            ),
            qMulti(
              'web_u16_l2_q3',
              t(
                'Pilih semua aturan yang tepat agar animasi kartu tetap halus 60fps dan aksesibel.',
                'Select all rules that keep card animations smooth at 60fps and accessible.'
              ),
              [
                ['a', 'Gunakan transform dan opacity untuk transisi hover', 'Use transform and opacity for hover transitions'],
                ['b', 'Matikan animasi besar di dalam @media (prefers-reduced-motion: reduce)', 'Disable large motion inside @media (prefers-reduced-motion: reduce)'],
                ['c', 'Animasikan width dan height pada setiap hover kartu', 'Animate width and height on every card hover'],
                ['d', 'Jaga durasi micro-interaction singkat sekitar 150ms hingga 250ms', 'Keep micro-interaction durations crisp around 150ms to 250ms'],
              ],
              ['a', 'b', 'd'],
              t(
                'Hindari animasi properti yang mengubah dimensi layout seperti width dan height.',
                'Avoid animating layout-affecting properties like width and height.'
              ),
              t(
                'transform/opacity, media query reduced motion, dan durasi singkat menciptakan interaksi yang responsif dan nyaman.',
                'transform/opacity, reduced-motion support, and crisp timings produce responsive, comfortable motion.'
              ),
              t(
                'Mengubah width dan height memicu reflow pada seluruh grid di sekitarnya.',
                'Animating width and height triggers reflow across the surrounding grid.'
              )
            ),
            qType(
              'web_u16_l2_q4',
              'web',
              t(
                'Ketik properti CSS pada item anak agar berhenti menempel di posisi awal wadah scroll snap.',
                'Type the child CSS property aligning an item to the start snap edge.'
              ),
              ['scroll-snap-align: start;', 'scroll-snap-align: start'],
              t(
                'Gunakan properti scroll-snap-align dengan nilai start.',
                'Use the scroll-snap-align property with the value start.'
              ),
              t(
                'scroll-snap-align: start; menyelaraskan tepi awal kartu tepat dengan awal area gulir.',
                'scroll-snap-align: start; aligns the card leading edge neatly with the scrollport start.'
              ),
              t(
                'Pastikan menulis scroll-snap-align: start; bukan scroll-snap-type.',
                'Make sure to write scroll-snap-align: start;, not scroll-snap-type.'
              ),
              { placeholder: 'scroll-snap-align: ...' }
            ),
            qFill(
              'web_u16_l2_q5',
              t(
                'Lengkapi aturan CSS agar gambar mengisi kotak aspect-ratio tanpa merusak proporsinya.',
                'Complete the CSS property value so an image fills its aspect-ratio box without distortion.'
              ),
              '.thumb img { width: 100%; height: 100%; object-fit: ',
              '; }',
              ['cover', 'stretch', 'crop', 'scale-fill'],
              'cover',
              t(
                'Nilai object-fit yang memangkas tepi secukupnya sambil mempertahankan rasio asli gambar.',
                'The object-fit value that crops edges cleanly while preserving the natural image aspect ratio.'
              ),
              t(
                'object-fit: cover; mencegah gambar terlihat gepeng atau tertarik di dalam kartu responsif.',
                'object-fit: cover; prevents images from looking squashed or stretched inside responsive cards.'
              ),
              t(
                'Nilai valid object-fit meliputi cover, contain, fill, none, dan scale-down; stretch dan crop tidak valid.',
                'Valid object-fit values include cover, contain, fill, none, and scale-down; stretch and crop are invalid.'
              )
            ),
          ],
        },
        {
          id: 'web_u16_l3',
          title: t('Final Bagian 3: Semantik & Audit Aksesibilitas', 'Final Part 3: Semantics & Accessibility Audit'),
          subtitle: t(
            'Temukan celah aksesibilitas HTML/ARIA dan pastikan pengalaman keyboard sempurna.',
            'Spot HTML/ARIA accessibility bugs and guarantee seamless keyboard navigation.'
          ),
          questions: [
            qPredict(
              'web_u16_l3_q1',
              t(
                'Apa yang terjadi saat pengguna mengklik teks <label for="email">Alamat Email</label>?',
                'What happens when a user clicks <label for="email">Alamat Email</label>?'
              ),
              '<label for="email">Alamat Email</label>\n<input id="email" type="email" required />',
              [
                'Fokus kursor langsung berpindah ke dalam kolom input dengan id="email"',
                'Formulir langsung terkirim tanpa validasi',
                'Browser membuka aplikasi email bawaan sistem',
                'Tidak terjadi apa-apa karena label hanya teks biasa',
              ],
              'Fokus kursor langsung berpindah ke dalam kolom input dengan id="email"',
              t(
                'Atribut for pada <label> berpasangan langsung dengan id pada <input>.',
                'The for attribute on <label> binds directly to the matching <input> id.'
              ),
              t(
                'Menghubungkan <label for="email"> ke <input id="email"> memperbesar area klik dan memberi nama aksesibel pada input.',
                'Linking <label for="email"> to <input id="email"> expands the hit target and gives the field an accessible name.'
              ),
              t(
                'Klik label tidak mengirim form atau membuka klien email; ia memfokuskan kontrol input pasangannya.',
                'Clicking a label neither submits the form nor opens mail; it focuses the paired input.'
              )
            ),
            qBug(
              'web_u16_l3_q2',
              t(
                'Ketuk baris HTML yang tidak memiliki nama aksesibel bagi pengguna pembaca layar.',
                'Tap the HTML line that lacks an accessible name for screen reader users.'
              ),
              [
                '<header>',
                '  <a href="/">Bitloop</a>',
                '  <button type="button"><svg aria-hidden="true"></svg></button>',
                '  <button type="button" aria-label="Profil">P</button>',
                '</header>',
              ],
              2,
              t(
                'Periksa tombol mana yang hanya berisi ikon tersembunyi tanpa teks maupun aria-label.',
                'Find the button that contains only a hidden icon with neither visible text nor aria-label.'
              ),
              t(
                'Baris 3 hanya memuat <svg aria-hidden="true"> tanpa teks atau aria-label sehingga terbaca sebagai tombol kosong.',
                'Line 3 contains only <svg aria-hidden="true"> with no text or aria-label, announcing as an empty button.'
              ),
              t(
                'Tombol ikon wajib memiliki aria-label atau teks tersembunyi secara visual agar tujuannya jelas.',
                'Icon-only buttons must carry an aria-label or visually hidden text to describe their action.'
              )
            ),
            qArrange(
              'web_u16_l3_q3',
              t(
                'Susun wadah dialog modal aksesibel yang terhubung ke judul ber-id "modal-title".',
                'Arrange an accessible modal dialog linked to a heading with id "modal-title".'
              ),
              ['<div', 'role="dialog"', 'aria-modal="true"', 'aria-labelledby="modal-title">', '</div>'],
              t(
                'Gabungkan role="dialog", aria-modal="true", dan aria-labelledby="modal-title" di tag pembuka.',
                'Combine role="dialog", aria-modal="true", and aria-labelledby="modal-title" on the opening tag.'
              ),
              t(
                'Ketiga atribut tersebut memberi konteks lengkap kepada pembaca layar tentang modal dan judulnya.',
                'Those three attributes give screen readers full context about the dialog and its heading.'
              ),
              t(
                'Urutkan mulai dari <div, role="dialog", aria-modal="true", aria-labelledby="modal-title">, lalu </div>.',
                'Order starting with <div, role="dialog", aria-modal="true", aria-labelledby="modal-title">, then </div>.'
              )
            ),
            qBool(
              'web_u16_l3_q4',
              t(
                'Evaluasi pernyataan berikut mengenai penggunaan atribut placeholder sebagai pengganti <label>.',
                'Evaluate this statement about using placeholder as a replacement for <label>.'
              ),
              t(
                'Atribut placeholder pada <input> sudah cukup menggantikan elemen <label> untuk standar aksesibilitas.',
                'The placeholder attribute on an <input> is sufficient to replace a <label> element for accessibility.'
              ),
              false,
              t(
                'Apa yang terjadi pada teks placeholder begitu pengguna mulai mengetik di dalam input?',
                'What happens to placeholder text the moment a user starts typing inside the input?'
              ),
              t(
                'Salah! Placeholder menghilang saat diketik dan sering berkontras rendah; selalu sediakan elemen <label> yang jelas.',
                'False! Placeholders vanish on typing and often have low contrast; always provide a real <label>.'
              ),
              t(
                'Placeholder hanya petunjuk format tambahan, bukan pengganti label formulir yang permanen.',
                'Placeholders are secondary format hints, never a substitute for persistent form labels.'
              )
            ),
            qMulti(
              'web_u16_l3_q5',
              t(
                'Pilih semua atribut HTML/ARIA yang meningkatkan aksesibilitas formulir dan navigasi.',
                'Select all HTML/ARIA attributes that improve form and navigation accessibility.'
              ),
              [
                ['a', 'aria-expanded pada tombol pembuka menu', 'aria-expanded on a menu toggle button'],
                ['b', 'aria-describedby untuk menautkan pesan error input', 'aria-describedby to link input error text'],
                ['c', 'alt deskriptif pada gambar informatif', 'descriptive alt text on informative images'],
                ['d', 'tabindex="5" acak di semua paragraf teks', 'arbitrary tabindex="5" on every paragraph'],
              ],
              ['a', 'b', 'c'],
              t(
                'tabindex bernilai positif (> 0) mengacaukan urutan fokus alami halaman dan harus dihindari.',
                'Positive tabindex values (> 0) scramble natural tab order and should be avoided.'
              ),
              t(
                'aria-expanded, aria-describedby, dan alt deskriptif memperkuat kejelasan formulir, navigasi, dan media.',
                'aria-expanded, aria-describedby, and descriptive alt strengthen forms, navigation, and media.'
              ),
              t(
                'Hindari tabindex positif pada elemen non-interaktif; pilih tiga atribut aksesibilitas yang tepat.',
                'Avoid positive tabindex on non-interactive elements; select the three sound accessibility attributes.'
              )
            ),
          ],
        },
        {
          id: 'web_u16_l4',
          title: t('Ujian Final Boss: HTML & CSS', 'Final Boss Exam: HTML & CSS'),
          subtitle: t(
            'Selesaikan tantangan terakhir untuk menuntaskan seluruh 16 Unit jalur HTML & CSS.',
            'Conquer the final exam to complete all 16 units of the HTML & CSS track.'
          ),
          questions: [
            qMatch(
              'web_u16_l4_q1',
              t(
                'Cocokkan konsep lintas unit HTML & CSS dengan sintaks bakunya.',
                'Match each cross-unit HTML & CSS concept with its canonical syntax.'
              ),
              [
                ['Subgrid baris kartu', 'grid-template-rows: subgrid', 'grid-template-rows: subgrid'],
                ['Prioritas layer bersih', '@layer base, ui;', '@layer base, ui;'],
                ['Tipografi cair terukur', 'clamp(1rem, 2.5vw, 2rem)', 'clamp(1rem, 2.5vw, 2rem)'],
                ['Fokus khusus keyboard', 'a:focus-visible', 'a:focus-visible'],
              ],
              t(
                'Tinjau sintaks inti dari Unit 11 hingga Unit 15 yang baru kamu kuasai.',
                'Review the core syntax from Units 11 through 15 that you have mastered.'
              ),
              t(
                'Kamu berhasil memetakan arsitektur CSS modern mulai dari cascade layer, subgrid, tipografi cair, hingga aksesibilitas.',
                'You mapped modern CSS architecture across cascade layers, subgrid, fluid type, and accessibility.'
              ),
              t(
                'Cocokkan setiap kata kunci utama: subgrid, @layer, clamp, dan :focus-visible.',
                'Match each signature keyword: subgrid, @layer, clamp, and :focus-visible.'
              )
            ),
            qType(
              'web_u16_l4_q2',
              'web',
              t(
                'Ketik deklarasi CSS logis untuk memusatkan sebuah blok secara horizontal.',
                'Type the logical CSS declaration that centers a block element horizontally.'
              ),
              ['margin-inline: auto;', 'margin-inline: auto'],
              t(
                'Gunakan properti logis margin-inline dengan nilai auto.',
                'Use the logical property margin-inline with the value auto.'
              ),
              t(
                'margin-inline: auto; memusatkan elemen pada sumbu inline secara bersih di dokumen LTR maupun RTL.',
                'margin-inline: auto; centers an element cleanly along the inline axis in both LTR and RTL.'
              ),
              t(
                'Periksa ejaan margin-inline: auto; dengan tanda hubung dan titik dua.',
                'Check the exact spelling of margin-inline: auto; with hyphen and colon.'
              ),
              { placeholder: 'margin-inline: ...' }
            ),
            qBug(
              'web_u16_l4_q3',
              t(
                'Ketuk baris yang melanggar praktik aksesibilitas sekaligus performa UI modern.',
                'Tap the line that violates accessible keyboard focus visibility.'
              ),
              [
                '@layer components {',
                '  .cta { transition: transform 180ms ease; }',
                '  .cta:focus { outline: 0; }',
                '  .cta:hover { transform: translateY(-2px); }',
                '}',
              ],
              2,
              t(
                'Cari baris yang menghilangkan indikator fokus tanpa menggantinya dengan gaya :focus-visible.',
                'Find the line stripping the focus indicator without replacing it via :focus-visible.'
              ),
              t(
                'Baris 3 menghapus outline fokus (.cta:focus { outline: 0; }); pertahankan indikator jelas memakai :focus-visible.',
                'Line 3 wipes out the focus outline (.cta:focus { outline: 0; }); keep a clear :focus-visible ring instead.'
              ),
              t(
                'Menyetel outline: 0 pada :focus menghilangkan petunjuk visual bagi pengguna keyboard.',
                'Setting outline: 0 on :focus removes visual orientation for keyboard users.'
              )
            ),
            qPredict(
              'web_u16_l4_q4',
              t(
                'Pada layar selebar 500px, berapakah lebar hasil .shell berikut?',
                'On a 500px wide screen, what is the computed width of .shell?'
              ),
              '.shell {\n  width: min(90%, 720px);\n  margin-inline: auto;\n}',
              ['450px', '720px', '500px', '360px'],
              '450px',
              t(
                'Hitung 90% dari 500px lalu pilih nilai yang lebih kecil antara hasil tersebut dan 720px.',
                'Compute 90% of 500px and pick the smaller value between that and 720px.'
              ),
              t(
                '90% dari 500px adalah 450px. Karena 450px lebih kecil dari 720px, min() memilih 450px.',
                '90% of 500px is 450px. Since 450px is smaller than 720px, min() resolves to 450px.'
              ),
              t(
                'Fungsi min(450px, 720px) selalu mengambil angka yang lebih kecil, yaitu 450px.',
                'min(450px, 720px) always chooses the smaller number, which is 450px.'
              )
            ),
            qMulti(
              'web_u16_l4_q5',
              t(
                'Pilih semua pilar desain frontend modern yang telah kamu kuasai hingga Unit 16.',
                'Select all modern frontend engineering pillars mastered through Unit 16.'
              ),
              [
                ['a', 'HTML semantik dengan landmark, label, dan ARIA tepat guna', 'Semantic HTML with landmarks, labels, and purposeful ARIA'],
                ['b', 'Tata letak adaptif memakai Grid, Subgrid, @container, dan clamp()', 'Adaptive layouts with Grid, Subgrid, @container, and clamp()'],
                ['c', 'Animasi compositor GPU 60fps yang menghormati prefers-reduced-motion', '60fps GPU compositor motion honoring prefers-reduced-motion'],
                ['d', 'Menumpuk !important di semua kelas demi mengalahkan cascade', 'Sprinkling !important everywhere to override the cascade'],
              ],
              ['a', 'b', 'c'],
              t(
                'Cascade Layers (@layer) hadir justru agar kita tidak perlu menyalahgunakan !important.',
                'Cascade Layers (@layer) exist specifically to eliminate !important wars.'
              ),
              t(
                'Semantik aksesibel, tata letak responsif modern, dan gerak 60fps inklusif adalah ciri engineer HTML & CSS andal.',
                'Accessible semantics, modern responsive layout, and inclusive 60fps motion define strong HTML & CSS craft.'
              ),
              t(
                'Menumpuk !important membuat stylesheet sulit dipelihara; pilih tiga pilar modern lainnya.',
                'Overusing !important makes stylesheets brittle; choose the three modern pillars.'
              )
            ),
          ],
        },
      ],
    }),
  ],
};

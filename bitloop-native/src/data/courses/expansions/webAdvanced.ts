import { CourseAdvancedPack } from './composeCourse';

export const webAdvanced: CourseAdvancedPack = {
  unit7TitleOverride: {
    id: 'Performa Web & Design System',
    en: 'Web Performance & Design Systems',
  },
  subtitle: {
    id: 'Dari HTML5 semantik & Box Model hingga Grid editorial, ARIA aksesibilitas, @layer CSS, dan Ujian Final.',
    en: 'From semantic HTML5 & Box Model to editorial Grid layouts, ARIA accessibility, CSS @layer, and the Final Boss.',
  },
  advancedUnits: [
    {
      id: 'web_u8',
      title: {
        id: 'Arsitektur Grid Kompleks & Tipografi Fluida',
        en: 'Complex Grid Architecture & Fluid Typography',
      },
      description: {
        id: 'Bangun tata letak responsif tanpa media query berlebih memakai grid-template-areas, auto-fit, minmax(), dan clamp().',
        en: 'Build responsive layouts with minimal media queries using grid-template-areas, auto-fit, minmax(), and clamp().',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Grid Kompleks & Tipografi Fluida',
          en: 'Complex Grid & Fluid Typography Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Grid Responsif Tanpa Breakpoint', en: 'Intrinsic Responsive Grid' },
            description: {
              id: 'Kombinasi repeat(auto-fit, minmax(220px, 1fr)) membuat kartu otomatis menyesuaikan jumlah kolom dengan lebar layar.',
              en: 'repeat(auto-fit, minmax(220px, 1fr)) automatically adapts column counts to viewport width.',
            },
            syntax: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}',
          },
          {
            title: { id: 'grid-template-areas Semantik', en: 'Semantic grid-template-areas' },
            description: {
              id: 'Beri nama zona seperti header, sidebar, dan main agar layout editorial mudah dibaca dan diubah per breakpoint.',
              en: 'Name regions like header, sidebar, and main so editorial layouts read cleanly and rearrange easily.',
            },
            syntax: '.shell {\n  grid-template-areas:\n    "header header"\n    "nav main";\n}',
          },
          {
            title: { id: 'Tipografi Fluida dengan clamp()', en: 'Fluid Typography with clamp()' },
            description: {
              id: 'clamp(min, ideal, max) menjaga ukuran judul tetap proporsional dari layar ponsel hingga monitor lebar.',
              en: 'clamp(min, preferred, max) scales headings smoothly from phones to widescreen displays.',
            },
            syntax: 'h1 { font-size: clamp(1.5rem, 3vw, 2.5rem); }',
          },
        ],
        exampleTitle: { id: 'Grid Kartu Adaptif', en: 'Adaptive Card Grid' },
        exampleCode:
          '<style>\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 12px;\n  background: #261D20;\n  border: 1px solid #3D2E33;\n  color: #F7EFF1;\n  font: 700 13px sans-serif;\n}\n</style>\n<div class="grid">\n  <div class="tile">Unit 8</div>\n  <div class="tile">Unit 9</div>\n  <div class="tile">Unit 10</div>\n</div>',
        livePreviewHtml:
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:10px;font-family:sans-serif;"><div style="padding:12px;border-radius:12px;background:#261D20;border:1px solid #FF8FA3;color:#F7EFF1;font-weight:700;font-size:13px;text-align:center;">Unit 8</div><div style="padding:12px;border-radius:12px;background:#261D20;border:1px solid #3D2E33;color:#F7EFF1;font-weight:700;font-size:13px;text-align:center;">Unit 9</div><div style="padding:12px;border-radius:12px;background:#261D20;border:1px solid #3D2E33;color:#F7EFF1;font-weight:700;font-size:13px;text-align:center;">Unit 10</div></div>',
      },
      lessons: [
        {
          id: 'web_u8_l1',
          title: { id: 'auto-fit, auto-fill & minmax()', en: 'auto-fit, auto-fill & minmax()' },
          subtitle: {
            id: 'Membuat grid kartu yang responsif otomatis di semua lebar layar.',
            en: 'Create card grids that adapt automatically across every screen width.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'web_u8_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi CSS Grid adaptif dengan lebar kartu minimal 200px.',
                en: 'Arrange an adaptive CSS Grid rule with a 200px minimum card width.',
              },
              blocks: ['grid-template-columns: ', 'repeat(', 'auto-fit, ', 'minmax(200px, 1fr));'],
              correctOrder: ['grid-template-columns: ', 'repeat(', 'auto-fit, ', 'minmax(200px, 1fr));'],
              conceptHint: {
                id: 'Buka grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));.',
                en: 'Build grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));.',
              },
              explanation: {
                id: 'auto-fit menciutkan kolom kosong sehingga kartu yang ada melebar penuh mengisi baris.',
                en: 'auto-fit collapses empty tracks so existing cards stretch neatly to fill the row.',
              },
              mistake_diagnosis: {
                id: 'repeat( harus membungkus auto-fit dan minmax(200px, 1fr).',
                en: 'repeat( must wrap both auto-fit and minmax(200px, 1fr).',
              },
              livePreviewHtml:
                '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;font-family:sans-serif;"><div style="padding:10px;border-radius:10px;background:#2F2428;color:#F7EFF1;font-size:12px;font-weight:700;text-align:center;">Card A</div><div style="padding:10px;border-radius:10px;background:#2F2428;color:#F7EFF1;font-size:12px;font-weight:700;text-align:center;">Card B</div></div>',
            },
            {
              id: 'web_u8_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi CSS untuk mencegah kolom 260px meluap di layar ponsel sempit 240px.',
                en: 'Fill in the CSS function that keeps a 260px column from overflowing a narrower screen.',
              },
              codeBefore: 'grid-template-columns: repeat(auto-fit, minmax(',
              codeAfter: '(100%, 260px), 1fr));',
              options: ['min', 'max', 'calc', 'abs'],
              correctAnswer: 'min',
              conceptHint: {
                id: 'Kita ingin memilih nilai terkecil antara 100% lebar container dan 260px.',
                en: 'We want the smaller of 100% container width and 260px.',
              },
              explanation: {
                id: 'minmax(min(100%, 260px), 1fr) menjamin zero horizontal overflow bahkan di layar sangat sempit.',
                en: 'minmax(min(100%, 260px), 1fr) guarantees zero horizontal overflow even on tiny screens.',
              },
              mistake_diagnosis: {
                id: 'max(100%, 260px) akan tetap memaksa 260px di layar 240px; pakai min(100%, 260px).',
                en: 'max(100%, 260px) still forces 260px on a 240px viewport; use min(100%, 260px).',
              },
            },
            {
              id: 'web_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa menyertakan unit pada batas bawah minmax sehingga aturan diabaikan browser.',
                en: 'Find the line with a malformed minmax() minimum that causes browsers to ignore the rule.',
              },
              codeLines: [
                '.gallery {',
                '  display: grid;',
                '  grid-template-columns: repeat(auto-fit, minmax(1fr, 200px));',
                '  gap: 12px;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Nilai minimum dalam minmax(min, max) tidak boleh berupa satuan fleksibel fr.',
                en: 'The minimum argument of minmax(min, max) cannot use a flexible fr unit.',
              },
              explanation: {
                id: 'fr hanya sah sebagai argumen maksimum; ubah menjadi minmax(200px, 1fr).',
                en: 'fr is only valid as the maximum; write minmax(200px, 1fr).',
              },
              mistake_diagnosis: {
                id: 'Baris 3 menukar urutan menjadi minmax(1fr, 200px) yang tidak valid menurut spesifikasi CSS Grid.',
                en: 'Line 3 swaps the arguments into invalid minmax(1fr, 200px).',
              },
            },
            {
              id: 'web_u8_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kata kunci CSS Grid dengan perilakunya saat item lebih sedikit dari kapasitas baris.',
                en: 'Match each CSS Grid keyword with its behavior when items do not fill a full row.',
              },
              pairs: [
                { id: 'p1', left: 'auto-fit', right: { id: 'Ciutkan track kosong agar item melebar penuh', en: 'Collapse empty tracks so items stretch' } },
                { id: 'p2', left: 'auto-fill', right: { id: 'Pertahankan track kosong sebagai ruang cadangan', en: 'Keep empty tracks reserved in the row' } },
                { id: 'p3', left: '1fr', right: { id: 'Bagian proporsional dari sisa ruang bebas', en: 'Proportional share of remaining free space' } },
              ],
              conceptHint: {
                id: 'fit menciutkan ruang kosong agar pas, fill menjaga slot kosong tetap terisi track.',
                en: 'fit collapses empty tracks to fit items; fill preserves empty track slots.',
              },
              explanation: {
                id: 'Memilih auto-fit vs auto-fill mengendalikan apakah 2 kartu di desktop melebar atau tetap seukuran kartu standar.',
                en: 'Choosing auto-fit vs auto-fill controls whether 2 cards stretch wide or keep fixed proportions.',
              },
              mistake_diagnosis: {
                id: 'auto-fill menjaga slot kosong, sedangkan auto-fit menciutkannya.',
                en: 'auto-fill keeps empty track slots, whereas auto-fit collapses them.',
              },
            },
            {
              id: 'web_u8_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti pendek untuk mengatur jarak vertikal dan horizontal antar sel grid sekaligus.',
                en: 'Fill in the shorthand property that sets both row and column spacing in CSS Grid.',
              },
              codeBefore: '.board {\n  display: grid;\n  ',
              codeAfter: ': 16px;\n}',
              options: ['gap', 'grid-spacing', 'cell-margin', 'gutter'],
              correctAnswer: 'gap',
              conceptHint: {
                id: 'Properti modern satu kata ini juga bekerja di Flexbox.',
                en: 'This single-word modern property works in both Grid and Flexbox.',
              },
              explanation: {
                id: 'gap: 16px memberi jarak konsisten di antara item tanpa margin berlebih di tepi luar.',
                en: 'gap: 16px creates even spacing between items without stray outer margins.',
              },
              mistake_diagnosis: {
                id: 'CSS standar memakai gap, bukan grid-spacing atau gutter.',
                en: 'Standard CSS uses gap, not grid-spacing or gutter.',
              },
            },
          ],
        },
        {
          id: 'web_u8_l2',
          title: { id: 'grid-template-areas & Penempatan', en: 'grid-template-areas & Placement' },
          subtitle: {
            id: 'Merancang layout editorial multi-zona yang bersih dan mudah dirombak.',
            en: 'Design multi-region editorial layouts that read clearly and reflow cleanly.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'web_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti pada elemen anak agar menempati area bernama "sidebar".',
                en: 'Fill in the child property that places an element into the named "sidebar" region.',
              },
              codeBefore: '.aside-panel {\n  ',
              codeAfter: ': sidebar;\n}',
              options: ['grid-area', 'grid-name', 'area-name', 'grid-slot'],
              correctAnswer: 'grid-area',
              conceptHint: {
                id: 'Properti ini menghubungkan elemen anak ke nama dalam grid-template-areas induk.',
                en: 'This property binds a child element to a name in the parent grid-template-areas.',
              },
              explanation: {
                id: 'grid-area: sidebar menempatkan elemen tepat ke zona bernama sidebar tanpa menghitung nomor garis.',
                en: 'grid-area: sidebar places the item into the named zone without manual line numbers.',
              },
              mistake_diagnosis: {
                id: 'Gunakan grid-area tanpa tanda kutip pada namanya.',
                en: 'Use grid-area with an unquoted identifier name.',
              },
            },
            {
              id: 'web_u8_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun grid-template-areas dengan header penuh di atas, lalu nav dan main di bawahnya.',
                en: 'Arrange grid-template-areas with a full-width header above nav and main.',
              },
              blocks: ['grid-template-areas:', '  "header header"', '  "nav main";'],
              correctOrder: ['grid-template-areas:', '  "header header"', '  "nav main";'],
              conceptHint: {
                id: 'Mulai dengan properti grid-template-areas:, baris pertama header, baris kedua nav main.',
                en: 'Start with grid-template-areas:, first row header, second row nav main.',
              },
              explanation: {
                id: 'Setiap string mewakili satu baris dan jumlah kolom antar baris harus selalu sama.',
                en: 'Each quoted string defines one row and all rows must have the same number of tokens.',
              },
              mistake_diagnosis: {
                id: 'Baris header harus berada di atas baris nav main.',
                en: 'The header row belongs above the nav main row.',
              },
              livePreviewHtml:
                '<div style="display:grid;grid-template-columns:1fr 2fr;grid-template-areas:\'h h\' \'n m\';gap:6px;font-family:sans-serif;font-size:11px;font-weight:700;color:#F7EFF1;"><div style="grid-area:h;padding:8px;border-radius:8px;background:#3D2E33;text-align:center;">header</div><div style="grid-area:n;padding:10px;border-radius:8px;background:#261D20;border:1px solid #3D2E33;text-align:center;">nav</div><div style="grid-area:m;padding:10px;border-radius:8px;background:#261D20;border:1px solid #FF8FA3;text-align:center;">main</div></div>',
            },
            {
              id: 'web_u8_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug bentuk area non-persegi panjang (huruf L) yang tidak valid dalam grid-template-areas.',
                en: 'Find the invalid L-shaped area definition that breaks grid-template-areas.',
              },
              codeLines: [
                '.layout {',
                '  display: grid;',
                '  grid-template-areas:',
                '    "hero hero"',
                '    "hero side";',
                '}',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Setiap nama area di CSS Grid wajib membentuk persegi panjang utuh.',
                en: 'Every named region in CSS Grid must form a complete rectangle.',
              },
              explanation: {
                id: 'Area "hero" berbentuk huruf L ditolak oleh browser; ubah baris 5 menjadi "main side" atau "hero hero".',
                en: 'An L-shaped "hero" region is rejected by CSS Grid; keep every named area rectangular.',
              },
              mistake_diagnosis: {
                id: 'Baris 5 mengulang "hero" hanya di kolom kiri sehingga membentuk huruf L.',
                en: 'Line 5 repeats "hero" in only one column, producing an illegal L shape.',
              },
            },
            {
              id: 'web_u8_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi simbol khusus untuk menandai sel kosong di dalam grid-template-areas.',
                en: 'Fill in the special token that represents an empty cell in grid-template-areas.',
              },
              codeBefore: 'grid-template-areas:\n  "logo ',
              codeAfter: ' actions";',
              options: ['.', '_', 'none', 'empty'],
              correctAnswer: '.',
              conceptHint: {
                id: 'CSS Grid memakai satu tanda titik (atau beberapa titik berurutan) untuk sel kosong.',
                en: 'CSS Grid uses a single dot (or consecutive dots) for an empty cell.',
              },
              explanation: {
                id: 'Tanda titik (.) menyisakan sel grid kosong tanpa perlu membuat elemen div pembantu.',
                en: 'A dot (.) leaves a grid cell empty without needing dummy spacer divs.',
              },
              mistake_diagnosis: {
                id: 'Gunakan tanda titik (.), bukan none atau empty.',
                en: 'Use a period (.), not none or empty.',
              },
            },
            {
              id: 'web_u8_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti penempatan CSS Grid dengan fungsinya.',
                en: 'Match each CSS Grid placement property with its role.',
              },
              pairs: [
                { id: 'p1', left: 'grid-column: span 2', right: { id: 'Bentangkan item selebar 2 kolom', en: 'Span an item across 2 columns' } },
                { id: 'p2', left: 'grid-area: hero', right: { id: 'Masukkan item ke zona bernama hero', en: 'Place item into named hero zone' } },
                { id: 'p3', left: 'place-items: center', right: { id: 'Tengahkan item vertikal & horizontal', en: 'Center items both vertically & horizontally' } },
              ],
              conceptHint: {
                id: 'Cocokkan span kolom, zona bernama, dan perataan dua sumbu.',
                en: 'Match column spanning, named zones, and two-axis alignment.',
              },
              explanation: {
                id: 'Properti singkat ini membuat layout kompleks dapat ditulis hanya dalam beberapa baris CSS.',
                en: 'These concise properties express complex layouts in just a few lines of CSS.',
              },
              mistake_diagnosis: {
                id: 'place-items: center adalah singkatan dari align-items + justify-items.',
                en: 'place-items: center combines align-items and justify-items.',
              },
            },
          ],
        },
        {
          id: 'web_u8_l3',
          title: { id: 'Tipografi Fluida & clamp()', en: 'Fluid Typography & clamp()' },
          subtitle: {
            id: 'Menjaga keterbacaan teks dan spasi dengan clamp(), rem, dan text-wrap: balance.',
            en: 'Scale type and spacing gracefully using clamp(), rem, and text-wrap: balance.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'web_u8_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan tipografi fluida untuk judul h1 dari 1.5rem sampai 2.5rem.',
                en: 'Arrange a fluid typography rule for h1 scaling from 1.5rem to 2.5rem.',
              },
              blocks: ['font-size: ', 'clamp(', '1.5rem, ', '1rem + 2.5vw, ', '2.5rem);'],
              correctOrder: ['font-size: ', 'clamp(', '1.5rem, ', '1rem + 2.5vw, ', '2.5rem);'],
              conceptHint: {
                id: 'Urutan argumen clamp selalu (minimum, ideal, maksimum).',
                en: 'clamp arguments always follow (minimum, preferred, maximum).',
              },
              explanation: {
                id: 'Menambahkan 1rem + 2.5vw memastikan judul tetap merespons zoom browser pengguna (aksesibilitas WCAG).',
                en: 'Combining 1rem + 2.5vw ensures headings still scale when users zoom the browser (WCAG).',
              },
              mistake_diagnosis: {
                id: 'Pastikan 1.5rem di posisi pertama, 1rem + 2.5vw di tengah, dan 2.5rem di akhir.',
                en: 'Keep 1.5rem first, 1rem + 2.5vw in the middle, and 2.5rem last.',
              },
            },
            {
              id: 'web_u8_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai text-wrap modern agar baris judul multi-baris terbagi seimbang tanpa satu kata yatim.',
                en: 'Fill in the modern text-wrap value that balances multi-line headings cleanly.',
              },
              codeBefore: 'h1, h2 {\n  text-wrap: ',
              codeAfter: ';\n}',
              options: ['balance', 'even', 'center', 'smart'],
              correctAnswer: 'balance',
              conceptHint: {
                id: 'Kata ini berarti menyeimbangkan panjang tiap baris judul.',
                en: 'This keyword literally means balancing line lengths in a heading.',
              },
              explanation: {
                id: 'text-wrap: balance mencegah satu kata terisolasi di baris terakhir judul.',
                en: 'text-wrap: balance prevents awkward single orphan words on the last line of headings.',
              },
              mistake_diagnosis: {
                id: 'Nilai resminya adalah text-wrap: balance (untuk judul) atau pretty (untuk paragraf).',
                en: 'The standard value is text-wrap: balance (for headings) or pretty (for body copy).',
              },
            },
            {
              id: 'web_u8_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris clamp() yang menghalangi pengguna memperbesar teks saat browser zoom 200%.',
                en: 'Find the clamp() declaration that fails browser zoom accessibility because preferred size uses only vw.',
              },
              codeLines: [
                'h1 {',
                '  line-height: 1.15;',
                '  font-size: clamp(18px, 4vw, 40px);',
                '  text-wrap: balance;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Nilai ideal murni vw (tanpa rem) tidak ikut membesar saat pengguna melakukan zoom teks.',
                en: 'A pure vw preferred value (without rem) ignores user text zoom preferences.',
              },
              explanation: {
                id: 'Campurkan rem dan vw, misalnya clamp(1.125rem, 1rem + 2vw, 2.5rem), agar ramah zoom WCAG.',
                en: 'Mix rem and vw, such as clamp(1.125rem, 1rem + 2vw, 2.5rem), for WCAG zoom compliance.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memakai 4vw murni dan satuan px tetap alih-alih rem.',
                en: 'Line 3 uses pure 4vw and fixed px bounds instead of rem.',
              },
            },
            {
              id: 'web_u8_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi satuan CSS relatif terhadap lebar karakter "0" yang ideal untuk membatasi panjang baris baca.',
                en: 'Fill in the CSS unit tied to the width of "0", ideal for readable paragraph line lengths.',
              },
              codeBefore: '.article-body {\n  max-width: 65',
              codeAfter: ';\n}',
              options: ['ch', 'em', 'vw', 'px'],
              correctAnswer: 'ch',
              conceptHint: {
                id: 'Batas nyaman baca artikel editorial biasanya 60 sampai 70 karakter per baris.',
                en: 'Comfortable reading measure is typically 60 to 70 characters per line.',
              },
              explanation: {
                id: 'max-width: 65ch otomatis menyesuaikan batas lebar paragraf berdasarkan font yang aktif.',
                en: 'max-width: 65ch automatically adapts paragraph width to the active font metrics.',
              },
              mistake_diagnosis: {
                id: 'Satuan karakter adalah ch, bukan em atau vw.',
                en: 'The character-measure unit is ch, not em or vw.',
              },
            },
            {
              id: 'web_u8_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti/satuan tipografi CSS dengan kegunaannya.',
                en: 'Match each CSS typography tool with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'clamp(min, val, max)', right: { id: 'Skala fluida dengan batas aman', en: 'Fluid scaling with safe bounds' } },
                { id: 'p2', left: '65ch', right: { id: 'Batas panjang baris paragraf nyaman', en: 'Optimal paragraph reading measure' } },
                { id: 'p3', left: 'tabular-nums', right: { id: 'Lebar angka seragam untuk timer/skor', en: 'Equal-width digits for timers/scores' } },
              ],
              conceptHint: {
                id: 'Cocokkan skala fluida, lebar baca paragraf, dan angka sejajar.',
                en: 'Match fluid scaling, reading measure, and aligned numeric digits.',
              },
              explanation: {
                id: 'Ketiganya membuat tampilan antarmuka web terasa presisi dan profesional.',
                en: 'Together these give web interfaces crisp, editorial typographic precision.',
              },
              mistake_diagnosis: {
                id: 'tabular-nums menjaga angka timer seperti 04:59:58 tidak bergeser-geser.',
                en: 'tabular-nums keeps live timers like 04:59:58 from jittering horizontally.',
              },
            },
          ],
        },
        {
          id: 'web_u8_l4',
          title: { id: 'Ujian Unit 8: Layout Editorial', en: 'Unit 8 Checkpoint: Editorial Layouts' },
          subtitle: {
            id: 'Uji ketepatan CSS Grid adaptif, template areas, dan tipografi fluida ramah aksesibilitas.',
            en: 'Verify mastery of adaptive CSS Grid, template areas, and accessible fluid typography.',
          },
          xpReward: 65,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u8_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan grid aman overflow untuk kartu 240px dengan gap 16px.',
                en: 'Arrange an overflow-safe responsive grid for 240px cards with 16px gap.',
              },
              blocks: ['.cards {', '  display: grid;', '  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));', '  gap: 16px;\n}'],
              correctOrder: ['.cards {', '  display: grid;', '  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));', '  gap: 16px;\n}'],
              conceptHint: {
                id: 'Selektor .cards -> display: grid -> grid-template-columns -> gap.',
                en: 'Selector .cards -> display: grid -> grid-template-columns -> gap.',
              },
              explanation: {
                id: 'Pola ini adalah resep grid paling tangguh dari layar 320px hingga 2560px tanpa satu pun media query.',
                en: 'This recipe works seamlessly from 320px phones to 2560px monitors with zero media queries.',
              },
              mistake_diagnosis: {
                id: 'Pastikan display: grid berada di dalam blok .cards.',
                en: 'Keep display: grid inside the .cards block.',
              },
            },
            {
              id: 'web_u8_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi CSS untuk menjaga proporsi kartu gambar 16:9 tanpa lompatan layout (CLS).',
                en: 'Fill in the CSS property that reserves a 16/9 box ratio to prevent layout shift (CLS).',
              },
              codeBefore: '.preview-card {\n  ',
              codeAfter: ': 16 / 9;\n}',
              options: ['aspect-ratio', 'ratio', 'box-ratio', 'size-ratio'],
              correctAnswer: 'aspect-ratio',
              conceptHint: {
                id: 'Properti standar dua kata dipisah tanda hubung ini menerima pecahan seperti 16 / 9.',
                en: 'This hyphenated standard property accepts ratios like 16 / 9.',
              },
              explanation: {
                id: 'aspect-ratio: 16 / 9 mengunci tinggi sebelum gambar selesai dimuat sehingga bebas CLS.',
                en: 'aspect-ratio: 16 / 9 reserves exact height before media loads, eliminating CLS.',
              },
              mistake_diagnosis: {
                id: 'Nama properti standarnya adalah aspect-ratio, bukan box-ratio.',
                en: 'The standard property name is aspect-ratio, not box-ratio.',
              },
            },
            {
              id: 'web_u8_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris dengan jumlah kolom tidak sama di grid-template-areas.',
                en: 'Find the row with a mismatched column count in grid-template-areas.',
              },
              codeLines: [
                '.dashboard {',
                '  display: grid;',
                '  grid-template-areas:',
                '    "top top top"',
                '    "nav main";',
                '}',
              ],
              bugLineIndex: 4,
              conceptHint: {
                id: 'Baris pertama memiliki 3 kolom, sedangkan baris kedua hanya menulis 2 token.',
                en: 'Row 1 declares 3 columns while row 2 only lists 2 tokens.',
              },
              explanation: {
                id: 'Setiap baris grid-template-areas wajib memiliki jumlah kolom identik, mis. "nav main main".',
                en: 'Every row in grid-template-areas must declare the exact same column count, e.g. "nav main main".',
              },
              mistake_diagnosis: {
                id: 'Baris 5 hanya punya 2 kolom ("nav main") sedangkan baris 4 punya 3 kolom.',
                en: 'Line 5 has only 2 tokens ("nav main") while line 4 has 3.',
              },
            },
            {
              id: 'web_u8_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti modern CSS dengan efek visualnya.',
                en: 'Match each modern CSS property with its visual effect.',
              },
              pairs: [
                { id: 'p1', left: 'aspect-ratio: 1 / 1', right: { id: 'Kunci bentuk persegi sempurna', en: 'Lock a perfect square shape' } },
                { id: 'p2', left: 'text-wrap: balance', right: { id: 'Seimbangkan panjang baris judul', en: 'Balance heading line lengths' } },
                { id: 'p3', left: 'font-variant-numeric: tabular-nums', right: { id: 'Cegah angka timer melompat', en: 'Stop live timer digits jittering' } },
              ],
              conceptHint: {
                id: 'Cocokkan rasio kotak, keseimbangan judul, dan angka tabular.',
                en: 'Match box ratios, balanced headings, and tabular digits.',
              },
              explanation: {
                id: 'Detail visual kecil ini langsung membedakan UI standar dari UI berkualitas studio.',
                en: 'These subtle details separate average pages from studio-grade UI.',
              },
              mistake_diagnosis: {
                id: 'tabular-nums mengatur lebar digit angka, bukan rasio kotak.',
                en: 'tabular-nums aligns numeric digits, not box ratios.',
              },
            },
            {
              id: 'web_u8_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi satuan tinggi viewport dinamis modern agar bottom sheet pas saat bilah alamat ponsel muncul/hilang.',
                en: 'Fill in the dynamic viewport height unit so mobile sheets fit accurately as address bars hide/show.',
              },
              codeBefore: '.sheet {\n  max-height: 88',
              codeAfter: ';\n}',
              options: ['dvh', 'vh', 'vw', 'vmin'],
              correctAnswer: 'dvh',
              conceptHint: {
                id: 'Versi dinamis dari vh diawali huruf d (dynamic viewport height).',
                en: 'The dynamic counterpart of vh starts with d (dynamic viewport height).',
              },
              explanation: {
                id: '88dvh menyesuaikan otomatis terhadap bilah browser mobile sehingga bagian bawah sheet tidak terpotong.',
                en: '88dvh adapts dynamically to mobile browser chrome so sheet footers never clip.',
              },
              mistake_diagnosis: {
                id: 'vh klasik bisa terpotong di browser mobile; gunakan dvh.',
                en: 'Classic vh can clip behind mobile browser toolbars; use dvh.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u9',
      title: {
        id: 'Aksesibilitas ARIA, Fokus & CSS :has()',
        en: 'ARIA Accessibility, Focus & CSS :has()',
      },
      description: {
        id: 'Bangun antarmuka inklusif dengan :focus-visible, atribut ARIA presisi, selektor :has(), dan prefers-reduced-motion.',
        en: 'Build inclusive interfaces with :focus-visible, accurate ARIA attributes, :has(), and prefers-reduced-motion.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Aksesibilitas & CSS Modern',
          en: 'Accessibility & Modern CSS Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Cincin Fokus Keyboard :focus-visible', en: 'Keyboard Focus Rings :focus-visible' },
            description: {
              id: 'Tampilkan outline fokus tegas saat navigasi keyboard tanpa mengganggu klik mouse biasa.',
              en: 'Show crisp focus outlines for keyboard users without cluttering mouse clicks.',
            },
            syntax: 'button:focus-visible {\n  outline: 2px solid var(--app-accent);\n  outline-offset: 2px;\n}',
          },
          {
            title: { id: 'Selektor Induk :has()', en: 'Parent Selector :has()' },
            description: {
              id: 'Beri gaya kartu induk berdasarkan status elemen anak (misalnya checkbox tercentang atau input invalid).',
              en: 'Style a parent card based on child state (such as a checked input or invalid field).',
            },
            syntax: '.option-card:has(input:checked) {\n  border-color: var(--app-accent);\n}',
          },
          {
            title: { id: 'Hormati prefers-reduced-motion', en: 'Respect prefers-reduced-motion' },
            description: {
              id: 'Nonaktifkan gerak besar dan lompatan animasi bagi pengguna yang sensitif terhadap gerakan.',
              en: 'Disable large motion and bounces for users who prefer reduced motion.',
            },
            syntax: '@media (prefers-reduced-motion: reduce) {\n  .sheet { animation: none; }\n}',
          },
        ],
        exampleTitle: { id: 'Tombol Ikon Aksesibel & Kartu :has()', en: 'Accessible Icon Button & :has() Card' },
        exampleCode:
          '<button type="button" aria-label="Buka Pengaturan" aria-expanded="false">\n  <svg aria-hidden="true"></svg>\n</button>',
        livePreviewHtml:
          '<div style="display:flex;align-items:center;gap:10px;font-family:sans-serif;"><button type="button" style="height:44px;width:44px;border-radius:9999px;border:2px solid #FF8FA3;background:#261D20;color:#F7EFF1;font-weight:700;cursor:pointer;">i</button><span style="color:#F7EFF1;font-size:12px;font-weight:600;">44x44px touch target + 2px focus ring</span></div>',
      },
      lessons: [
        {
          id: 'web_u9_l1',
          title: { id: 'ARIA, Tombol Ikon & Fokus Keyboard', en: 'ARIA, Icon Buttons & Keyboard Focus' },
          subtitle: {
            id: 'Memastikan tombol ikon, dialog, dan status dinamis terbaca oleh screen reader.',
            en: 'Make icon buttons, dialogs, and live status updates accessible to screen readers.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'web_u9_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi atribut wajib pada tombol ikon tanpa teks terlihat agar screen reader tahu fungsinya.',
                en: 'Fill in the required attribute on an icon-only button so screen readers announce its purpose.',
              },
              codeBefore: '<button type="button" ',
              codeAfter: '="Pengaturan">\n  <svg aria-hidden="true"></svg>\n</button>',
              options: ['aria-label', 'data-label', 'alt', 'placeholder'],
              correctAnswer: 'aria-label',
              conceptHint: {
                id: 'Atribut alt hanya untuk <img>; tombol memakai atribut ARIA standar.',
                en: 'alt is only for <img>; buttons use a standard ARIA naming attribute.',
              },
              explanation: {
                id: 'aria-label memberi nama aksesibel bagi tombol ikon sekaligus menyembunyikan SVG dekoratif dengan aria-hidden="true".',
                en: 'aria-label gives icon buttons an accessible name while aria-hidden="true" hides decorative SVGs.',
              },
              mistake_diagnosis: {
                id: 'Tombol HTML tidak memakai atribut alt; gunakan aria-label.',
                en: 'HTML buttons do not use alt; use aria-label.',
              },
            },
            {
              id: 'web_u9_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan fokus keyboard yang jelas memakai :focus-visible.',
                en: 'Arrange a clear keyboard focus rule using :focus-visible.',
              },
              blocks: ['button:focus-visible {', '  outline: 2px solid var(--app-accent);', '  outline-offset: 2px;', '}'],
              correctOrder: ['button:focus-visible {', '  outline: 2px solid var(--app-accent);', '  outline-offset: 2px;', '}'],
              conceptHint: {
                id: 'Selektor button:focus-visible {, lalu outline, lalu outline-offset, lalu tutup }.',
                en: 'Selector button:focus-visible {, then outline, then outline-offset, then closing }.',
              },
              explanation: {
                id: 'outline-offset: 2px memberi ruang bernapas antara cincin fokus dan tepi tombol.',
                en: 'outline-offset: 2px adds crisp breathing room between the focus ring and button border.',
              },
              mistake_diagnosis: {
                id: 'Pastikan deklarasi outline berada di dalam kurung kurawal button:focus-visible.',
                en: 'Ensure outline declarations sit inside the button:focus-visible braces.',
              },
            },
            {
              id: 'web_u9_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris anti-pattern aksesibilitas yang menghapus indikator fokus keyboard tanpa pengganti.',
                en: 'Find the accessibility anti-pattern that removes keyboard focus rings with no replacement.',
              },
              codeLines: [
                'button {',
                '  cursor: pointer;',
                '  outline: none;',
                '  border-radius: 12px;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Menghapus outline secara global membuat pengguna keyboard tidak tahu tombol mana yang sedang aktif.',
                en: 'Stripping outline globally leaves keyboard users unable to tell which button is focused.',
              },
              explanation: {
                id: 'Jangan pernah menghapus outline tanpa gaya :focus-visible yang kontras tinggi.',
                en: 'Never remove outline without providing a high-contrast :focus-visible indicator.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 menulis outline: none; tanpa pengganti :focus-visible.',
                en: 'Line 3 sets outline: none; without a :focus-visible fallback.',
              },
            },
            {
              id: 'web_u9_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan atribut ARIA dengan kegunaannya pada komponen UI.',
                en: 'Match each ARIA attribute with its UI component role.',
              },
              pairs: [
                { id: 'p1', left: 'aria-hidden="true"', right: { id: 'Sembunyikan ikon dekoratif dari screen reader', en: 'Hide decorative icons from screen readers' } },
                { id: 'p2', left: 'aria-modal="true"', right: { id: 'Tandai modal dialog yang menampung fokus', en: 'Mark a dialog modal trapping context' } },
                { id: 'p3', left: 'role="status"', right: { id: 'Umumkan pesan notifikasi secara sopan', en: 'Politely announce status messages' } },
                { id: 'p4', left: 'aria-pressed="true"', right: { id: 'Status aktif pada tombol toggle', en: 'Active state on a toggle button' } },
              ],
              conceptHint: {
                id: 'Cocokkan ikon dekoratif, dialog modal, toast status, dan tombol toggle.',
                en: 'Match decorative icons, modal dialogs, status notices, and toggle buttons.',
              },
              explanation: {
                id: 'Penggunaan ARIA yang tepat menjadikan aplikasi web ramah untuk semua pengguna.',
                en: 'Accurate ARIA attributes make web applications welcoming to every user.',
              },
              mistake_diagnosis: {
                id: 'aria-pressed dipakai pada tombol toggle, sedangkan aria-modal pada dialog.',
                en: 'aria-pressed is for toggle buttons, whereas aria-modal is for dialogs.',
              },
            },
            {
              id: 'web_u9_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi elemen HTML semantik yang seharusnya dipakai untuk aksi klik, bukan <div>.',
                en: 'Fill in the semantic HTML element that should be used for clickable actions instead of <div>.',
              },
              codeBefore: '<',
              codeAfter: ' type="button" onClick={openSheet}>Buka</button>',
              options: ['button', 'div', 'span', 'section'],
              correctAnswer: 'button',
              conceptHint: {
                id: 'Elemen bawaan ini otomatis mendukung tombol Enter, Space, dan urutan Tab keyboard.',
                en: 'This native element automatically supports Enter, Space, and keyboard Tab order.',
              },
              explanation: {
                id: 'Menggunakan <button type="button"> langsung memberi aksesibilitas keyboard gratis tanpa kode ekstra.',
                en: 'Using <button type="button"> provides native keyboard accessibility for free.',
              },
              mistake_diagnosis: {
                id: 'div dan span tidak bisa difokuskan atau ditekan via keyboard secara bawaan.',
                en: 'div and span are neither keyboard-focusable nor activatable by default.',
              },
            },
          ],
        },
        {
          id: 'web_u9_l2',
          title: { id: 'Selektor Modern :has(), :is() & :where()', en: 'Modern Selectors :has(), :is() & :where()' },
          subtitle: {
            id: 'Menulis aturan CSS kontekstual yang kuat tanpa JavaScript tambahan.',
            en: 'Write powerful context-aware CSS rules without extra JavaScript.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'web_u9_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pseudo-class CSS modern untuk menyorot kartu induk saat input di dalamnya tercentang.',
                en: 'Fill in the modern CSS pseudo-class to highlight a parent card when its child input is checked.',
              },
              codeBefore: '.theme-card:',
              codeAfter: '(input:checked) {\n  border-color: var(--app-accent);\n}',
              options: ['has', 'contains', 'parent', 'with'],
              correctAnswer: 'has',
              conceptHint: {
                id: 'Pseudo-class relasional standar CSS ini hanya terdiri dari tiga huruf.',
                en: 'This standard relational CSS pseudo-class is just three letters.',
              },
              explanation: {
                id: ':has() memungkinkan styling berbasis kondisi anak atau saudara secara murni di CSS.',
                en: ':has() enables styling parents based on child or sibling state purely in CSS.',
              },
              mistake_diagnosis: {
                id: 'Gunakan :has(...), bukan :contains(...) atau :parent(...).',
                en: 'Use :has(...), not :contains(...) or :parent(...).',
              },
            },
            {
              id: 'web_u9_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun selektor ringkas dengan :is() untuk menargetkan h1, h2, dan h3 di dalam .article.',
                en: 'Arrange a concise :is() selector targeting h1, h2, and h3 inside .article.',
              },
              blocks: ['.article ', ':is(h1, h2, h3) {', '  color: var(--app-text);', '}'],
              correctOrder: ['.article ', ':is(h1, h2, h3) {', '  color: var(--app-text);', '}'],
              conceptHint: {
                id: 'Awali dengan .article diikuti :is(h1, h2, h3) { lalu properti warna.',
                en: 'Start with .article followed by :is(h1, h2, h3) { then the color property.',
              },
              explanation: {
                id: ':is() menghindari pengulangan .article h1, .article h2, .article h3.',
                en: ':is() eliminates repeating .article h1, .article h2, .article h3.',
              },
              mistake_diagnosis: {
                id: 'Induk .article harus diletakkan sebelum :is(h1, h2, h3).',
                en: 'Parent .article must precede :is(h1, h2, h3).',
              },
            },
            {
              id: 'web_u9_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pseudo-class yang bekerja seperti :is() tetapi selalu memiliki spesifisitas 0 agar mudah ditimpa.',
                en: 'Fill in the pseudo-class that works like :is() but always keeps zero specificity.',
              },
              codeBefore: ':',
              codeAfter: '(h1, h2, h3) {\n  margin-top: 0;\n}',
              options: ['where', 'is', 'not', 'any'],
              correctAnswer: 'where',
              conceptHint: {
                id: 'Sangat berguna untuk CSS reset atau library karena tidak pernah memenangkan perang spesifisitas.',
                en: 'Ideal for CSS resets and libraries because its specificity is always (0, 0, 0).',
              },
              explanation: {
                id: ':where() menjaga spesifisitas 0 sehingga kelas utilitas tunggal apa pun dapat menimpanya dengan mudah.',
                en: ':where() contributes zero specificity so any single utility class overrides it effortlessly.',
              },
              mistake_diagnosis: {
                id: ':is() mengambil spesifisitas tertinggi di argumennya; untuk spesifisitas 0 gunakan :where().',
                en: ':is() adopts its highest argument specificity; for 0 specificity use :where().',
              },
            },
            {
              id: 'web_u9_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa tanda kurung tutup pada pseudo-class :has().',
                en: 'Find the line with a broken :has() selector missing its closing parenthesis.',
              },
              codeLines: [
                '.field {',
                '  border: 1px solid var(--app-border);',
                '}',
                '.field:has(input:invalid {',
                '  border-color: var(--app-error);',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Periksa jumlah tanda kurung buka dan tutup di selektor baris 4.',
                en: 'Count the opening and closing parentheses on line 4.',
              },
              explanation: {
                id: 'Tulis .field:has(input:invalid) { dengan kurung tutup sebelum kurung kurawal.',
                en: 'Write .field:has(input:invalid) { with the closing parenthesis before the brace.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 kurang tanda ) sebelum {.',
                en: 'Line 4 is missing ) before {.',
              },
            },
            {
              id: 'web_u9_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pseudo-class CSS modern dengan fungsinya.',
                en: 'Match each modern CSS pseudo-class with its function.',
              },
              pairs: [
                { id: 'p1', left: ':has(...)', right: { id: 'Pilih induk berdasar elemen anak', en: 'Match parent based on child state' } },
                { id: 'p2', left: ':is(...)', right: { id: 'Kelompokkan selektor dengan spesifisitas tertinggi', en: 'Group selectors keeping highest specificity' } },
                { id: 'p3', left: ':where(...)', right: { id: 'Kelompokkan selektor dengan spesifisitas 0', en: 'Group selectors with 0 specificity' } },
              ],
              conceptHint: {
                id: 'Cocokkan :has, :is, dan :where dengan perilaku spesifisitas dan relasinya.',
                en: 'Match :has, :is, and :where by their relation and specificity rules.',
              },
              explanation: {
                id: 'Ketiga pseudo-class ini membuat arsitektur CSS modern jauh lebih ringkas dan mudah dipelihara.',
                en: 'These three pseudo-classes make modern CSS cleaner and easier to maintain.',
              },
              mistake_diagnosis: {
                id: ':where() berspesifisitas 0, sedangkan :is() memakai spesifisitas tertinggi dari daftar argumennya.',
                en: ':where() has 0 specificity, while :is() takes its highest-specificity argument.',
              },
            },
          ],
        },
        {
          id: 'web_u9_l3',
          title: { id: 'prefers-reduced-motion & Kontras WCAG', en: 'prefers-reduced-motion & WCAG Contrast' },
          subtitle: {
            id: 'Memastikan animasi nyaman bagi semua mata dan rasio kontras memenuhi WCAG AA.',
            en: 'Keep motion comfortable for everyone and maintain crisp WCAG AA contrast.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'web_u9_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun media query untuk mematikan animasi gerak saat pengguna memilih reduced motion.',
                en: 'Arrange a media query disabling motion animations when users prefer reduced motion.',
              },
              blocks: ['@media (prefers-reduced-motion: reduce) {', '  .animate-bounce {', '    animation: none;', '  }\n}'],
              correctOrder: ['@media (prefers-reduced-motion: reduce) {', '  .animate-bounce {', '    animation: none;', '  }\n}'],
              conceptHint: {
                id: 'Buka @media (prefers-reduced-motion: reduce) {, lalu aturan .animate-bounce, lalu tutup.',
                en: 'Open @media (prefers-reduced-motion: reduce) {, then the .animate-bounce rule, then close.',
              },
              explanation: {
                id: 'Media query ini menghormati pengaturan sistem operasi pengguna secara otomatis.',
                en: 'This media query respects the user OS accessibility motion preference automatically.',
              },
              mistake_diagnosis: {
                id: 'Pastikan aturan .animate-bounce berada di dalam blok @media.',
                en: 'Keep the .animate-bounce rule inside the @media block.',
              },
            },
            {
              id: 'web_u9_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi rasio kontras minimum WCAG AA untuk teks paragraf ukuran normal.',
                en: 'Select the minimum WCAG AA contrast ratio required for normal body text.',
              },
              codeBefore: '/* WCAG AA minimum body text contrast: ',
              codeAfter: ':1 */',
              options: ['4.5', '2.0', '3.0', '1.5'],
              correctAnswer: '4.5',
              conceptHint: {
                id: 'Teks besar membutuhkan minimal 3:1, sedangkan teks normal lebih ketat lagi.',
                en: 'Large text needs 3:1, while normal body text requires a stricter ratio.',
              },
              explanation: {
                id: 'Rasio kontras >= 4.5:1 memastikan teks tetap tajam di bawah cahaya terang maupun pada pengguna low-vision.',
                en: 'A >= 4.5:1 ratio keeps body copy crisp in bright light and for low-vision readers.',
              },
              mistake_diagnosis: {
                id: '3.0:1 hanya cukup untuk teks besar atau komponen UI; teks normal wajib 4.5:1.',
                en: '3.0:1 applies to large text or UI controls; normal body text requires 4.5:1.',
              },
            },
            {
              id: 'web_u9_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa satuan target sentuh minimal 44px pada tombol mobile.',
                en: 'Find the line that sets an overly tiny touch target below the 44px mobile minimum.',
              },
              codeLines: [
                '.icon-btn {',
                '  width: 24px;',
                '  height: 24px;',
                '  border-radius: 9999px;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Tombol 24x24px terlalu kecil untuk ibu jari di layar sentuh.',
                en: 'A 24x24px button is too tiny to tap accurately on touchscreens.',
              },
              explanation: {
                id: 'Gunakan minimal 44px x 44px untuk area klik tombol ikon mobile.',
                en: 'Keep mobile icon tap targets at least 44px by 44px.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 dan 3 menetapkan 24px; naikkan menjadi min-width/min-height 44px.',
                en: 'Lines 2 and 3 set 24px; raise them to at least 44px.',
              },
            },
            {
              id: 'web_u9_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi CSS modern untuk mencampur warna tema secara proporsional tanpa variabel ekstra.',
                en: 'Fill in the modern CSS function that blends two theme colors dynamically.',
              },
              codeBefore: 'background: ',
              codeAfter: '(in srgb, var(--app-accent) 16%, transparent);',
              options: ['color-mix', 'mix-color', 'blend', 'rgba-mix'],
              correctAnswer: 'color-mix',
              conceptHint: {
                id: 'Fungsi standar CSS Color 5 ini diawali kata color-.',
                en: 'This standard CSS Color 5 function starts with color-.',
              },
              explanation: {
                id: 'color-mix(in srgb, ...) menurunkan warna tonal lembut langsung dari token tema aktif.',
                en: 'color-mix(in srgb, ...) derives soft tonal tints directly from active theme tokens.',
              },
              mistake_diagnosis: {
                id: 'Nama fungsi standar CSS adalah color-mix, bukan mix-color atau blend.',
                en: 'The standard CSS function is color-mix, not mix-color or blend.',
              },
            },
            {
              id: 'web_u9_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan standar aksesibilitas UI dengan angka atau aturannya.',
                en: 'Match each UI accessibility standard with its guideline.',
              },
              pairs: [
                { id: 'p1', left: 'Kontras teks normal AA', right: { id: 'Minimal 4.5 : 1', en: 'At least 4.5 : 1' } },
                { id: 'p2', left: 'Target sentuh mobile', right: { id: 'Minimal 44px x 44px', en: 'At least 44px x 44px' } },
                { id: 'p3', left: 'prefers-reduced-motion', right: { id: 'Kurangi atau matikan animasi gerak', en: 'Reduce or disable motion animations' } },
              ],
              conceptHint: {
                id: 'Hubungkan 4.5:1, 44px, dan pengurangan animasi.',
                en: 'Match 4.5:1, 44px, and motion reduction.',
              },
              explanation: {
                id: 'Mengikuti tiga panduan ini memastikan produkmu nyaman dipakai di semua perangkat.',
                en: 'Following these three guidelines ensures comfort across all users and devices.',
              },
              mistake_diagnosis: {
                id: '44px adalah ukuran tombol sentuh, sedangkan 4.5:1 adalah kontras warna teks.',
                en: '44px is touch target size, whereas 4.5:1 is text color contrast.',
              },
            },
          ],
        },
        {
          id: 'web_u9_l4',
          title: { id: 'Ujian Unit 9: UI Inklusif', en: 'Unit 9 Checkpoint: Inclusive UI' },
          subtitle: {
            id: 'Uji ketepatan ARIA, fokus keyboard, selektor :has(), dan aksesibilitas gerak.',
            en: 'Verify mastery of ARIA, keyboard focus, :has(), and reduced-motion accessibility.',
          },
          xpReward: 70,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u9_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun markup dialog modal aksesibel dengan role, aria-modal, dan aria-labelledby.',
                en: 'Arrange accessible modal dialog attributes using role, aria-modal, and aria-labelledby.',
              },
              blocks: ['<div', ' role="dialog"', ' aria-modal="true"', ' aria-labelledby="sheet-title">'],
              correctOrder: ['<div', ' role="dialog"', ' aria-modal="true"', ' aria-labelledby="sheet-title">'],
              conceptHint: {
                id: 'Buka <div, lalu role="dialog", aria-modal="true", dan aria-labelledby="sheet-title">.',
                en: 'Start with <div, then role="dialog", aria-modal="true", and aria-labelledby="sheet-title">.',
              },
              explanation: {
                id: 'Kombinasi tiga atribut ini membuat screen reader mengumumkan judul dan konteks modal dengan jelas.',
                en: 'These three attributes let screen readers announce the modal context and heading clearly.',
              },
              mistake_diagnosis: {
                id: 'Pembuka tag <div harus di awal dan penutup > di blok terakhir.',
                en: 'Tag opener <div goes first and closing > sits on the last block.',
              },
            },
            {
              id: 'web_u9_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan <div onClick> alih-alih <button> sehingga tidak bisa diakses keyboard.',
                en: 'Find the clickable <div> that breaks keyboard navigation instead of using <button>.',
              },
              codeLines: [
                '<header>',
                '  <h1>Bitloop</h1>',
                '  <div class="gear-btn" onClick={openSettings}>',
                '    <svg aria-hidden="true"></svg>',
                '  </div>',
                '</header>',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Elemen interaktif harus berupa <button type="button" aria-label="Settings">.',
                en: 'Interactive controls should be <button type="button" aria-label="Settings">.',
              },
              explanation: {
                id: 'Mengganti <div> dengan <button> otomatis mendukung fokus Tab, Enter, Space, dan role tombol.',
                en: 'Replacing <div> with <button> automatically supports Tab focus, Enter, Space, and button semantics.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memakai <div onClick> tanpa semantik tombol.',
                en: 'Line 3 uses <div onClick> instead of a semantic <button>.',
              },
            },
            {
              id: 'web_u9_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi atribut agar label teks terhubung langsung ke input slider volume.',
                en: 'Fill in the HTML label attribute that binds a <label> directly to an input id.',
              },
              codeBefore: '<label ',
              codeAfter: '="sfx-slider">Volume SFX</label>\n<input id="sfx-slider" type="range" />',
              options: ['for', 'target', 'bind', 'input'],
              correctAnswer: 'for',
              conceptHint: {
                id: 'Di HTML standar atributnya for (dan htmlFor di React JSX).',
                en: 'In standard HTML the attribute is for (and htmlFor in React JSX).',
              },
              explanation: {
                id: 'Menghubungkan <label for="sfx-slider"> memperluas area klik sekaligus memberi nama aksesibel pada input.',
                en: 'Binding <label for="sfx-slider"> expands click targets and names the control for assistive tech.',
              },
              mistake_diagnosis: {
                id: 'HTML memakai atribut for="id", bukan target atau bind.',
                en: 'HTML uses the for="id" attribute, not target or bind.',
              },
            },
            {
              id: 'web_u9_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kebutuhan aksesibilitas dengan solusi HTML/CSS yang tepat.',
                en: 'Match each accessibility need with the right HTML/CSS solution.',
              },
              pairs: [
                { id: 'p1', left: 'Tombol ikon tanpa teks', right: { id: 'aria-label + aria-hidden di SVG', en: 'aria-label + aria-hidden on SVG' } },
                { id: 'p2', left: 'Fokus keyboard tajam', right: { id: ':focus-visible outline', en: ':focus-visible outline' } },
                { id: 'p3', left: 'Induk berubah saat input valid', right: { id: '.box:has(input:valid)', en: '.box:has(input:valid)' } },
              ],
              conceptHint: {
                id: 'Cocokkan tombol ikon, fokus keyboard, dan selektor induk.',
                en: 'Match icon buttons, keyboard focus, and parent selectors.',
              },
              explanation: {
                id: 'Pola-pola ini memastikan aksesibilitas kuat tanpa mengorbankan estetika visual.',
                en: 'These patterns deliver rock-solid accessibility without sacrificing visual polish.',
              },
              mistake_diagnosis: {
                id: ':focus-visible khusus fokus keyboard, sedangkan :has() memilih induk berdasarkan anak.',
                en: ':focus-visible targets keyboard focus, while :has() styles a parent based on children.',
              },
            },
            {
              id: 'web_u9_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai properti overflow-x yang memotong luapan animasi tanpa membuat scroll container kedua.',
                en: 'Fill in the overflow-x value that clips animation overflow without creating a second scroll container.',
              },
              codeBefore: 'html, body {\n  overflow-x: ',
              codeAfter: ';\n}',
              options: ['clip', 'hidden', 'scroll', 'auto'],
              correctAnswer: 'clip',
              conceptHint: {
                id: 'overflow-x: hidden di body bisa memicu double scrollbar; versi modern ini memotong bersih.',
                en: 'overflow-x: hidden on body can create a second scroll container; this modern value clips cleanly.',
              },
              explanation: {
                id: 'overflow-x: clip memotong elemen meluap tanpa menciptakan scroll container baru dan tetap ramah position: sticky.',
                en: 'overflow-x: clip prevents horizontal bleed without creating a scroll container or breaking sticky positioning.',
              },
              mistake_diagnosis: {
                id: 'Gunakan overflow-x: clip agar tidak memicu bug double scrollbar di Chromium.',
                en: 'Use overflow-x: clip to prevent Chromium double-scrollbar bugs.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u10',
      title: {
        id: 'Sistem Komponen, @layer & Ujian Final',
        en: 'Component Systems, @layer & Final Boss',
      },
      description: {
        id: 'Kendalikan cascade CSS dengan @layer, properti logis, performa 60fps tanpa GPU blur berat, dan taklukkan Ujian Final Web.',
        en: 'Control the CSS cascade with @layer, logical properties, 60fps rendering audits, and conquer the HTML & CSS Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Arsitektur CSS Skala Besar',
          en: 'Scalable CSS Architecture Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Cascade Layers (@layer)', en: 'Cascade Layers (@layer)' },
            description: {
              id: 'Urutkan prioritas lapisan base, components, dan utilities secara eksplisit tanpa !important.',
              en: 'Declare explicit priority order for base, components, and utilities without !important.',
            },
            syntax: '@layer base, components, utilities;\n@layer components { .card { padding: 16px; } }',
          },
          {
            title: { id: 'Properti Logis (inline / block)', en: 'Logical Properties (inline / block)' },
            description: {
              id: 'Gunakan padding-inline dan margin-block agar komponen siap untuk arah teks LTR maupun RTL.',
              en: 'Use padding-inline and margin-block so components adapt naturally to LTR and RTL layouts.',
            },
            syntax: '.pill {\n  padding-inline: 14px;\n  padding-block: 6px;\n}',
          },
          {
            title: { id: 'Animasi 60fps (transform & opacity)', en: '60fps Motion (transform & opacity)' },
            description: {
              id: 'Animasikan hanya transform dan opacity serta hindari backdrop-filter blur pada overlay penuh.',
              en: 'Animate only transform and opacity and avoid heavy backdrop-filter blur on full-screen overlays.',
            },
            syntax: '.sheet { transform: translate3d(0, 0, 0); contain: paint; }',
          },
        ],
        exampleTitle: { id: 'Komponen Kartu 60fps dengan @layer', en: '60fps Layered Card Component' },
        exampleCode:
          '@layer base, components;\n@layer components {\n  .studio-card {\n    padding-inline: 18px;\n    padding-block: 14px;\n    border-radius: 16px;\n    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);\n  }\n  .studio-card:hover { transform: translate3d(0, -2px, 0); }\n}',
        livePreviewHtml:
          '<div style="padding:14px 18px;border-radius:16px;background:#261D20;border:1px solid #3D2E33;border-bottom:3px solid #C86377;color:#F7EFF1;font-family:sans-serif;display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:13px;">Layered Studio Card</strong><span style="padding:4px 10px;border-radius:9999px;background:rgba(255,143,163,0.16);color:#FF8FA3;font-size:11px;font-weight:700;">60fps</span></div>',
      },
      lessons: [
        {
          id: 'web_u10_l1',
          title: { id: 'Cascade Layers (@layer)', en: 'Cascade Layers (@layer)' },
          subtitle: {
            id: 'Mengatur urutan prioritas gaya CSS secara deterministik tanpa !important.',
            en: 'Control CSS cascade precedence deterministically without !important.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'web_u10_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi urutan @layer dari prioritas terendah ke tertinggi.',
                en: 'Arrange an @layer order declaration from lowest to highest priority.',
              },
              blocks: ['@layer ', 'reset, ', 'components, ', 'utilities;'],
              correctOrder: ['@layer ', 'reset, ', 'components, ', 'utilities;'],
              conceptHint: {
                id: 'Lapisan terakhir dalam daftar memiliki prioritas tertinggi (utilities menimpa components).',
                en: 'The last layer in the list wins (utilities override components).',
              },
              explanation: {
                id: 'Dengan @layer reset, components, utilities;, aturan di utilities selalu menang atas components.',
                en: 'With @layer reset, components, utilities;, utilities always win over components cleanly.',
              },
              mistake_diagnosis: {
                id: 'Urutan yang benar adalah reset -> components -> utilities.',
                en: 'The right priority order is reset -> components -> utilities.',
              },
            },
            {
              id: 'web_u10_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi at-rule CSS untuk membungkus gaya dasar agar mudah ditimpa kelas utilitas.',
                en: 'Fill in the CSS at-rule to wrap base rules so utility classes override them cleanly.',
              },
              codeBefore: '',
              codeAfter: ' base {\n  html { scrollbar-gutter: stable; }\n}',
              options: ['@layer', '@scope', '@group', '@priority'],
              correctAnswer: '@layer',
              conceptHint: {
                id: 'At-rule standar CSS Cascade Level 5 ini dipakai juga oleh Tailwind v4.',
                en: 'This CSS Cascade Level 5 at-rule is also used natively by Tailwind v4.',
              },
              explanation: {
                id: '@layer base menempatkan aturan dasar pada lapisan terendah dalam cascade.',
                en: '@layer base places foundational rules in the lowest cascade layer.',
              },
              mistake_diagnosis: {
                id: 'Gunakan @layer, bukan @group atau @priority.',
                en: 'Use @layer, not @group or @priority.',
              },
            },
            {
              id: 'web_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris dengan !important berlebihan yang merusak sistem cascade @layer.',
                en: 'Find the unnecessary !important that breaks clean @layer cascade overrides.',
              },
              codeLines: [
                '@layer components {',
                '  .btn {',
                '    background: var(--app-surface) !important;',
                '    border-radius: 12px;',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Pada @layer, aturan !important di lapisan bawah justru berbalik memenangkan prioritas.',
                en: 'Inside @layer, !important in an earlier layer actually reverses priority and beats later layers.',
              },
              explanation: {
                id: 'Hapus !important di @layer components agar kelas utilitas bisa menimpa background dengan bersih.',
                en: 'Remove !important from @layer components so utility classes can override backgrounds cleanly.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memakai !important di dalam @layer components.',
                en: 'Line 3 uses !important inside @layer components.',
              },
            },
            {
              id: 'web_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti scrollbar modern untuk mencegah lompatan layout horizontal saat scrollbar muncul.',
                en: 'Fill in the modern CSS property that prevents horizontal layout shift when scrollbars toggle.',
              },
              codeBefore: 'html {\n  ',
              codeAfter: ': stable;\n}',
              options: ['scrollbar-gutter', 'scrollbar-lock', 'scroll-reserve', 'overflow-gutter'],
              correctAnswer: 'scrollbar-gutter',
              conceptHint: {
                id: 'Properti ini memesan ruang jalur scrollbar tetap di elemen html.',
                en: 'This property reserves consistent scrollbar space on the root html element.',
              },
              explanation: {
                id: 'scrollbar-gutter: stable menjaga lebar halaman konsisten 0px geser saat modal dibuka.',
                en: 'scrollbar-gutter: stable keeps page width rock-steady with 0px shift when modals open.',
              },
              mistake_diagnosis: {
                id: 'Nama properti resminya adalah scrollbar-gutter: stable;.',
                en: 'The standard property is scrollbar-gutter: stable;.',
              },
            },
            {
              id: 'web_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur CSS Cascade & Scroll dengan fungsinya.',
                en: 'Match each CSS Cascade & Scroll feature with its function.',
              },
              pairs: [
                { id: 'p1', left: '@layer', right: { id: 'Atur prioritas lapisan CSS eksplisit', en: 'Declare explicit CSS layer priority' } },
                { id: 'p2', left: 'scrollbar-gutter: stable', right: { id: 'Cegah pergeseran layout saat scroll lock', en: 'Prevent layout shift on scroll lock' } },
                { id: 'p3', left: 'overscroll-behavior: contain', right: { id: 'Cegah scroll sheet bocor ke halaman belakang', en: 'Stop sheet scroll chaining to background' } },
              ],
              conceptHint: {
                id: 'Cocokkan lapisan cascade, ruang scrollbar stabil, dan penahanan scroll modal.',
                en: 'Match cascade layers, stable scrollbar gutter, and modal scroll containment.',
              },
              explanation: {
                id: 'Tiga properti ini menyelesaikan masalah klasik UI web modern secara murni di CSS.',
                en: 'These three CSS features solve classic web UI glitches cleanly without JS hacks.',
              },
              mistake_diagnosis: {
                id: 'overscroll-behavior: contain mencegah scroll bocor ke halaman latar.',
                en: 'overscroll-behavior: contain prevents scroll chaining to the background page.',
              },
            },
          ],
        },
        {
          id: 'web_u10_l2',
          title: { id: 'Properti Logis & Containment', en: 'Logical Properties & Containment' },
          subtitle: {
            id: 'Menulis CSS internasional yang siap RTL dan mengisolasi repaint dengan contain.',
            en: 'Write RTL-ready logical CSS and isolate repaints using contain.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'web_u10_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti logis pengganti padding-left dan padding-right sekaligus.',
                en: 'Fill in the logical property that replaces both padding-left and padding-right.',
              },
              codeBefore: '.btn {\n  ',
              codeAfter: ': 16px;\n}',
              options: ['padding-inline', 'padding-block', 'padding-horizontal', 'padding-x'],
              correctAnswer: 'padding-inline',
              conceptHint: {
                id: 'Sumbu horizontal aliran teks disebut inline, sedangkan vertikal disebut block.',
                en: 'The horizontal text-flow axis is inline, while the vertical stacking axis is block.',
              },
              explanation: {
                id: 'padding-inline: 16px mengatur kedua sisi horizontal sekaligus dan mendukung penulisan vertikal/RTL.',
                en: 'padding-inline: 16px sets both start and end inline edges cleanly across writing modes.',
              },
              mistake_diagnosis: {
                id: 'padding-block untuk atas-bawah; untuk kiri-kanan pakai padding-inline.',
                en: 'padding-block is top-bottom; for left-right use padding-inline.',
              },
            },
            {
              id: 'web_u10_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti isolasi render agar latar dekoratif SVG tidak memicu repaint elemen lain.',
                en: 'Fill in the CSS containment property to isolate decorative background repaints.',
              },
              codeBefore: '.bg-schematics {\n  ',
              codeAfter: ': paint;\n}',
              options: ['contain', 'isolate', 'layer', 'clip'],
              correctAnswer: 'contain',
              conceptHint: {
                id: 'Properti performa CSS ini memberi tahu browser bahwa gambar tidak keluar dari kotak elemen.',
                en: 'This CSS performance property tells browsers painting stays inside the element bounds.',
              },
              explanation: {
                id: 'contain: paint membantu browser mengisolasi layer latar agar scrolling mobile tetap 60fps.',
                en: 'contain: paint isolates the background paint boundary to keep mobile scrolling at 60fps.',
              },
              mistake_diagnosis: {
                id: 'Properti standarnya adalah contain: paint;, bukan isolate: paint;.',
                en: 'The standard property is contain: paint;, not isolate: paint;.',
              },
            },
            {
              id: 'web_u10_l2_q3',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemusatan blok secara horizontal menggunakan properti logis margin-inline.',
                en: 'Arrange horizontal block centering using logical margin-inline.',
              },
              blocks: ['.container {', '  inline-size: min(100%, 64rem);', '  margin-inline: auto;', '}'],
              correctOrder: ['.container {', '  inline-size: min(100%, 64rem);', '  margin-inline: auto;', '}'],
              conceptHint: {
                id: 'Buka .container {, atur inline-size, tengahkan dengan margin-inline: auto;, lalu tutup }.',
                en: 'Open .container {, set inline-size, center with margin-inline: auto;, then close }.',
              },
              explanation: {
                id: 'inline-size dan margin-inline: auto adalah versi logis modern dari max-width dan margin: 0 auto.',
                en: 'inline-size and margin-inline: auto are the modern logical equivalents of max-width and margin: 0 auto.',
              },
              mistake_diagnosis: {
                id: 'Deklarasi inline-size dan margin-inline harus berada di dalam blok .container.',
                en: 'Keep inline-size and margin-inline inside the .container block.',
              },
            },
            {
              id: 'web_u10_l2_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa menonaktifkan interaksi klik pada latar dekoratif fixed.',
                en: 'Find the missing or wrong pointer-events line that blocks clicks behind a fixed backdrop.',
              },
              codeLines: [
                '.bg-grid {',
                '  position: fixed;',
                '  inset: 0;',
                '  pointer-events: auto;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Lapisan dekoratif tidak boleh mencegat sentuhan atau klik pengguna.',
                en: 'A decorative overlay must never intercept user taps or clicks.',
              },
              explanation: {
                id: 'Ganti menjadi pointer-events: none; agar seluruh tombol di layar tetap bisa diklik.',
                en: 'Change it to pointer-events: none; so all interactive controls remain clickable.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 memakai pointer-events: auto; yang dapat menghalangi klik.',
                en: 'Line 4 sets pointer-events: auto; which can block clicks.',
              },
            },
            {
              id: 'web_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti logis CSS dengan padanan fisiknya di mode LTR.',
                en: 'Match each CSS logical property with its LTR physical counterpart.',
              },
              pairs: [
                { id: 'p1', left: 'margin-inline', right: { id: 'margin-left & margin-right', en: 'margin-left & margin-right' } },
                { id: 'p2', left: 'padding-block', right: { id: 'padding-top & padding-bottom', en: 'padding-top & padding-bottom' } },
                { id: 'p3', left: 'inset: 0', right: { id: 'top, right, bottom, left = 0', en: 'top, right, bottom, left = 0' } },
              ],
              conceptHint: {
                id: 'inline = horizontal, block = vertikal, inset = keempat sisi.',
                en: 'inline = horizontal, block = vertical, inset = all four sides.',
              },
              explanation: {
                id: 'Properti logis membuat kode lebih singkat sekaligus siap multi-bahasa.',
                en: 'Logical properties shorten your CSS while preparing layouts for global writing systems.',
              },
              mistake_diagnosis: {
                id: 'padding-block mengatur atas & bawah, sedangkan margin-inline mengatur kiri & kanan.',
                en: 'padding-block controls top & bottom, while margin-inline controls left & right.',
              },
            },
          ],
        },
        {
          id: 'web_u10_l3',
          title: { id: 'Audit Performa 60fps & Animasi GPU', en: '60fps Performance Audits & GPU Motion' },
          subtitle: {
            id: 'Menghindari layout thrashing, blur GPU berat, dan jebakan animation forwards.',
            en: 'Avoid layout thrashing, heavy GPU blurs, and animation-fill-mode forwards traps.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'web_u10_l3_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris animasi yang memicu layout reflow di setiap frame alih-alih memakai transform GPU.',
                en: 'Find the animated property that triggers expensive layout reflows every frame instead of GPU transform.',
              },
              codeLines: [
                '@keyframes slideUp {',
                '  from { margin-top: 64px; opacity: 0; }',
                '  to { margin-top: 0; opacity: 1; }',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Menganimasikan margin-top memaksa browser menghitung ulang tata letak 60 kali per detik.',
                en: 'Animating margin-top forces layout recalculation 60 times per second.',
              },
              explanation: {
                id: 'Ganti margin-top dengan transform: translate3d(0, 64px, 0) agar seluruh animasi berjalan di compositor GPU.',
                en: 'Replace margin-top with transform: translate3d(0, 64px, 0) so the GPU compositor handles every frame.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 menganimasikan margin-top alih-alih transform: translate3d.',
                en: 'Line 2 animates margin-top instead of transform: translate3d.',
              },
            },
            {
              id: 'web_u10_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi transform GPU-accelerated yang menggeser bottom sheet 64px dari bawah.',
                en: 'Fill in the GPU-accelerated transform function to offset a bottom sheet 64px downward.',
              },
              codeBefore: '@keyframes sheetIn {\n  from { opacity: 0; transform: ',
              codeAfter: '(0, 64px, 0); }\n  to { opacity: 1; transform: translate3d(0, 0, 0); }\n}',
              options: ['translate3d', 'moveY', 'offset3d', 'shiftY'],
              correctAnswer: 'translate3d',
              conceptHint: {
                id: 'Cocokkan nama fungsinya dengan baris to di bawahnya.',
                en: 'Match the function name used on the to keyframe below it.',
              },
              explanation: {
                id: 'translate3d mempromosikan animasi ke jalur compositor sehingga terasa halus 60fps di ponsel.',
                en: 'translate3d promotes smooth compositor-thread rendering at 60fps on mobile GPUs.',
              },
              mistake_diagnosis: {
                id: 'CSS menggunakan translate3d(x, y, z), bukan moveY atau shiftY.',
                en: 'CSS uses translate3d(x, y, z), not moveY or shiftY.',
              },
            },
            {
              id: 'web_u10_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan properti berat GPU yang membuat ponsel cepat drop FPS saat dipasang pada overlay fullscreen.',
                en: 'Find the heavy GPU filter that causes mobile frame drops on full-screen modal overlays.',
              },
              codeLines: [
                '.modal-scrim {',
                '  position: fixed;',
                '  inset: 0;',
                '  backdrop-filter: blur(24px);',
                '  background: rgba(0, 0, 0, 0.5);',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Blur real-time besar di seluruh layar sangat berat untuk GPU seluler kelas menengah.',
                en: 'Large real-time fullscreen blur is very expensive on mobile GPUs.',
              },
              explanation: {
                id: 'Gunakan scrim warna solid semi-transparan saja (tanpa backdrop-filter blur) demi 60fps konsisten.',
                en: 'Use a clean semi-opaque tonal scrim without backdrop-filter blur for rock-solid 60fps.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 memasang backdrop-filter: blur(24px) pada overlay penuh.',
                en: 'Line 4 applies backdrop-filter: blur(24px) across the whole viewport.',
              },
            },
            {
              id: 'web_u10_l3_q4',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun animasi bottom sheet halus dengan kurva overshoot lembut 280ms tanpa forwards.',
                en: 'Arrange a smooth 280ms bottom-sheet animation with gentle overshoot and no forwards lock.',
              },
              blocks: ['.animate-bottom-sheet-in {', '  animation: bottomSheetSpringIn 280ms ', 'cubic-bezier(0.22, 1.06, 0.36, 1);', '}'],
              correctOrder: ['.animate-bottom-sheet-in {', '  animation: bottomSheetSpringIn 280ms ', 'cubic-bezier(0.22, 1.06, 0.36, 1);', '}'],
              conceptHint: {
                id: 'Selektor -> nama animasi + durasi 280ms -> kurva cubic-bezier -> tutup kurawal.',
                en: 'Selector -> animation name + 280ms -> cubic-bezier curve -> closing brace.',
              },
              explanation: {
                id: 'Menghilangkan forwards pada animasi masuk membebaskan layer GPU setelah 280ms dan menjaga position: fixed di dalamnya.',
                en: 'Omitting forwards on entrance animations frees GPU layers after 280ms and preserves fixed descendants.',
              },
              mistake_diagnosis: {
                id: 'Kurva cubic-bezier mengikuti nama animasi dan durasi 280ms.',
                en: 'The cubic-bezier timing function follows the animation name and 280ms duration.',
              },
            },
            {
              id: 'web_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan praktik performa CSS dengan dampaknya.',
                en: 'Match each CSS performance practice with its impact.',
              },
              pairs: [
                { id: 'p1', left: 'Hanya transform & opacity', right: { id: 'Animasi mulus di compositor GPU', en: 'Smooth GPU-composited motion' } },
                { id: 'p2', left: 'Tanpa forwards di route masuk', right: { id: 'Bebaskan layer GPU & jaga fixed', en: 'Release GPU layer & preserve fixed' } },
                { id: 'p3', left: 'Scrim solid tanpa blur', right: { id: 'Hemat baterai & 60fps di ponsel', en: 'Save battery & keep 60fps on mobile' } },
              ],
              conceptHint: {
                id: 'Cocokkan compositor GPU, pembebasan layer, dan scrim solid.',
                en: 'Match GPU compositing, layer release, and solid scrims.',
              },
              explanation: {
                id: 'Tiga prinsip ini adalah kunci animasi web yang terasa secepat aplikasi native.',
                en: 'These three principles make web motion feel as crisp as native apps.',
              },
              mistake_diagnosis: {
                id: 'Scrim solid menghindari beban GPU blur, sedangkan melepas forwards mencegah lock transform.',
                en: 'Solid scrims avoid blur overhead, while dropping forwards avoids permanent transform locks.',
              },
            },
          ],
        },
        {
          id: 'web_u10_l4',
          title: { id: 'Ujian Final HTML & CSS', en: 'HTML & CSS Final Boss' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 10 unit Web untuk gelar Master UI Studio.',
            en: 'The ultimate challenge across all 10 Web units to prove UI studio mastery.',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'web_u10_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan root CSS yang mencegah double scrollbar dan layout shift.',
                en: 'Arrange the root CSS rules that prevent double scrollbars and layout shifts.',
              },
              blocks: ['html { scrollbar-gutter: stable; }', 'html, body {', '  overflow-x: clip;', '}'],
              correctOrder: ['html { scrollbar-gutter: stable; }', 'html, body {', '  overflow-x: clip;', '}'],
              conceptHint: {
                id: 'scrollbar-gutter: stable hanya di html, lalu overflow-x: clip di html, body.',
                en: 'scrollbar-gutter: stable on html only, then overflow-x: clip on html, body.',
              },
              explanation: {
                id: 'Disiplin single scroll root ini menghilangkan scrollbar ganda berkedip saat transisi halaman atau sheet.',
                en: 'Single-scroll-root discipline eliminates flashing double scrollbars on route and sheet transitions.',
              },
              mistake_diagnosis: {
                id: 'Pastikan overflow-x: clip; berada di dalam blok html, body { ... }.',
                en: 'Ensure overflow-x: clip; sits inside html, body { ... }.',
              },
            },
            {
              id: 'web_u10_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang masih memakai overflow-x: hidden di body dan memicu scroll container ganda.',
                en: 'Find the line using overflow-x: hidden on body that creates a second scroll container.',
              },
              codeLines: [
                'html { scrollbar-gutter: stable; }',
                'body {',
                '  min-height: 100%;',
                '  overflow-x: hidden;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Di Chromium, overflow-x: hidden pada body bisa memaksa overflow-y menjadi auto secara diam-diam.',
                en: 'In Chromium, overflow-x: hidden on body implicitly computes overflow-y: auto.',
              },
              explanation: {
                id: 'Ganti overflow-x: hidden; menjadi overflow-x: clip; agar tetap satu scroll root tunggal.',
                en: 'Replace overflow-x: hidden; with overflow-x: clip; to keep a single scroll root.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 memakai overflow-x: hidden; alih-alih overflow-x: clip;.',
                en: 'Line 4 uses overflow-x: hidden; instead of overflow-x: clip;.',
              },
            },
            {
              id: 'web_u10_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi CSS untuk judul responsif yang tetap mematuhi zoom browser pengguna.',
                en: 'Fill in the CSS function for fluid headings with safe min and max bounds.',
              },
              codeBefore: 'h1 {\n  font-size: ',
              codeAfter: '(1.5rem, 1rem + 2.5vw, 2.5rem);\n}',
              options: ['clamp', 'minmax', 'calc', 'scale'],
              correctAnswer: 'clamp',
              conceptHint: {
                id: 'minmax hanya untuk Grid; untuk font-size dan padding gunakan fungsi tiga argumen ini.',
                en: 'minmax is for Grid tracks; for font-size and padding use this three-argument function.',
              },
              explanation: {
                id: 'clamp(min, ideal, max) menjaga tipografi tetap elegan di semua ukuran viewport.',
                en: 'clamp(min, preferred, max) keeps typography poised across every viewport width.',
              },
              mistake_diagnosis: {
                id: 'minmax tidak valid pada font-size; gunakan clamp(...).',
                en: 'minmax is invalid on font-size; use clamp(...).',
              },
            },
            {
              id: 'web_u10_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik CSS & HTML modern dengan masalah yang diselesaikannya.',
                en: 'Match each modern HTML & CSS technique with the problem it solves.',
              },
              pairs: [
                { id: 'p1', left: '@layer', right: { id: 'Kendalikan cascade tanpa !important', en: 'Control cascade without !important' } },
                { id: 'p2', left: ':has()', right: { id: 'Gaya induk berdasar status anak', en: 'Style parent from child state' } },
                { id: 'p3', left: 'overflow-x: clip', right: { id: 'Potong luapan tanpa scroll ganda', en: 'Clip bleed without double scrollbars' } },
                { id: 'p4', left: 'aria-label', right: { id: 'Beri nama aksesibel tombol ikon', en: 'Name icon-only buttons accessibly' } },
              ],
              conceptHint: {
                id: 'Hubungkan cascade, selektor induk, scroll root, dan aksesibilitas.',
                en: 'Map cascade control, parent selection, scroll root, and accessibility.',
              },
              explanation: {
                id: 'Penguasaan keempat pilar ini menjadikanmu pembuat antarmuka web modern yang andal.',
                en: 'Mastering these four pillars marks true modern frontend craft.',
              },
              mistake_diagnosis: {
                id: '@layer mengatur urutan prioritas CSS, sedangkan :has() memilih induk berdasarkan anak.',
                en: '@layer controls CSS precedence, while :has() styles parents based on children.',
              },
            },
            {
              id: 'web_u10_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris animasi tidak ramah aksesibilitas karena mengabaikan prefers-reduced-motion.',
                en: 'Find the line inside reduced-motion media query that mistakenly keeps a heavy infinite bounce running.',
              },
              codeLines: [
                '@media (prefers-reduced-motion: reduce) {',
                '  .hero-badge {',
                '    animation: bounce 1.5s infinite;',
                '  }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Di dalam prefers-reduced-motion: reduce, animasi gerak harus dimatikan (animation: none).',
                en: 'Inside prefers-reduced-motion: reduce, motion animations must be turned off (animation: none).',
              },
              explanation: {
                id: 'Set animation: none; di dalam blok prefers-reduced-motion agar pengguna sensitif gerak tetap nyaman.',
                en: 'Set animation: none; inside prefers-reduced-motion to respect motion-sensitive users.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 justru menjalankan animation: bounce infinite di dalam media query reduce.',
                en: 'Line 3 runs an infinite bounce inside the reduce motion media query.',
              },
            },
            {
              id: 'web_u10_l4_q6',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi kelas/properti logis agar padding kiri dan kanan kartu selalu simetris.',
                en: 'Fill in the logical CSS property for symmetrical left and right card padding.',
              },
              codeBefore: '.card {\n  ',
              codeAfter: ': 20px;\n  padding-block: 16px;\n}',
              options: ['padding-inline', 'padding-side', 'padding-row', 'padding-width'],
              correctAnswer: 'padding-inline',
              conceptHint: {
                id: 'Pasangan dari padding-block untuk sumbu horizontal.',
                en: 'The horizontal counterpart to padding-block.',
              },
              explanation: {
                id: 'padding-inline dan padding-block membentuk pasangan logis paling bersih di CSS modern.',
                en: 'padding-inline and padding-block form the cleanest logical spacing pair in modern CSS.',
              },
              mistake_diagnosis: {
                id: 'Gunakan padding-inline sebagai pasangan padding-block.',
                en: 'Use padding-inline as the counterpart to padding-block.',
              },
              livePreviewHtml:
                '<div style="padding-inline:20px;padding-block:16px;border-radius:14px;background:#261D20;border:1px solid #FF8FA3;color:#F7EFF1;font-family:sans-serif;font-size:13px;font-weight:700;text-align:center;">Mastered HTML &amp; CSS!</div>',
            },
          ],
        },
      ],
    },
  ],
};

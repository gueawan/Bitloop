import { CourseExpansionPack } from './composeCourse';

export const webExpansion: CourseExpansionPack = {
  subtitle: {
    id: 'Dari HTML5 semantik & Box Model hingga Flexbox, Grid, Container Queries, dan Ujian Final.',
    en: 'From semantic HTML5 & Box Model to Flexbox, Grid, Container Queries, and the Final Boss.',
  },
  extraLessonsByUnitId: {
    web_u1: {
      id: 'web_u1_l2b',
      title: { id: 'Media, Tabel & Atribut Alt', en: 'Media, Tables & Alt Attributes' },
      subtitle: {
        id: 'Menampilkan gambar yang aksesibel, elemen figure, dan struktur tabel semantik.',
        en: 'Embed accessible images, figure captions, and clean semantic data tables.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'web_u1_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun tag gambar <img> yang menyertakan sumber file dan teks alt aksesibel.',
            en: 'Arrange the blocks for an accessible <img> tag with src and alt text.',
          },
          blocks: ['<img', 'src="logo.svg"', 'alt="Bitloop Logo"', '/>'],
          correctOrder: ['<img', 'src="logo.svg"', 'alt="Bitloop Logo"', '/>'],
          livePreviewHtml:
            '<div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:#0f172a;color:#f8fafc;font-family:sans-serif"><div style="width:40px;height:40px;border-radius:10px;background:#38bdf8;color:#0f172a;display:grid;place-items:center;font-weight:800">&gt;_</div><div><div style="font-weight:700">Bitloop Logo</div><div style="font-size:12px;opacity:.75">alt="Bitloop Logo"</div></div></div>',
          conceptHint: {
            id: 'Buka dengan <img, cantumkan atribut src lalu alt, dan tutup dengan />.',
            en: 'Start with <img, add src and alt attributes, then close with />.',
          },
          explanation: {
            id: 'Atribut alt membantu pembaca layar dan tampil sebagai teks cadangan jika gambar gagal dimuat.',
            en: 'The alt attribute assists screen readers and acts as fallback text when images fail.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah <img src="logo.svg" alt="Bitloop Logo" />.',
            en: 'The valid order is <img src="logo.svg" alt="Bitloop Logo" />.',
          },
        },
        {
          id: 'web_u1_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih tag HTML semantik untuk sel header pada baris kepala tabel.',
            en: 'Choose the semantic HTML tag for a header cell inside a table header row.',
          },
          codeBefore: '<table>\n  <thead><tr><',
          codeAfter: '>Bahasa</th></tr></thead>\n</table>',
          options: ['th', 'td', 'tr', 'head'],
          correctAnswer: 'th',
          conceptHint: {
            id: 'Sel data biasa memakai <td>, sedangkan sel judul kolom memakai huruf h.',
            en: 'Regular table cells use <td>, while column header cells end with h.',
          },
          explanation: {
            id: '<th> menandai judul kolom secara semantik untuk pembaca layar dan otomatis tebal.',
            en: '<th> semantically marks column headers for assistive tech and defaults to bold.',
          },
          mistake_diagnosis: {
            id: '<td> adalah sel data biasa, dan <tr> adalah pembungkus baris.',
            en: '<td> is a data cell and <tr> wraps a table row.',
          },
        },
        {
          id: 'web_u1_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang memakai atribut yang keliru untuk memberi teks deskripsi pada gambar.',
            en: 'Tap the line using the wrong attribute name for an image text alternative.',
          },
          codeLines: [
            '<figure>',
            '  <img src="chart.png" description="Grafik XP" />',
            '  <figcaption>Perkembangan XP Mingguan</figcaption>',
            '</figure>',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'HTML standar memakai atribut alt, bukan description.',
            en: 'Standard HTML uses the alt attribute, not description.',
          },
          explanation: {
            id: 'Ganti description="Grafik XP" menjadi alt="Grafik XP" agar lulus standar aksesibilitas.',
            en: 'Replace description="Grafik XP" with alt="Grafik XP" for valid accessible HTML.',
          },
          mistake_diagnosis: {
            id: 'Periksa baris <img> yang memakai atribut buatan description.',
            en: 'Look at the <img> line using a non-standard description attribute.',
          },
        },
        {
          id: 'web_u1_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan elemen HTML5 semantik dengan kegunaannya.',
            en: 'Match each semantic HTML5 element with its role.',
          },
          pairs: [
            { id: 'p1', left: '<figure>', right: { id: "Membungkus media beserta keterangannya", en: "Wraps media alongside its caption" } },
            { id: 'p2', left: '<figcaption>', right: { id: "Judul atau keterangan untuk elemen figure", en: "Caption describing the enclosing figure" } },
            { id: 'p3', left: '<time>', right: { id: "Menandai tanggal atau waktu terbaca mesin", en: "Marks machine-readable dates or timestamps" } },
          ],
          conceptHint: {
            id: 'figure membungkus media, figcaption memberi keterangan, time untuk tanggal.',
            en: 'figure wraps media, figcaption adds a caption, time encodes timestamps.',
          },
          explanation: {
            id: 'Elemen semantik meningkatkan SEO sekaligus memperjelas struktur dokumen bagi pembaca layar.',
            en: 'Semantic elements improve SEO and document navigation for assistive technologies.',
          },
          mistake_diagnosis: {
            id: '<figcaption> berada di dalam <figure> untuk menulis keterangan gambar.',
            en: '<figcaption> sits inside <figure> to caption the media.',
          },
        },
        {
          id: 'web_u1_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan atribut native HTML agar gambar di bawah lipatan layar dimuat tunda secara otomatis.',
            en: 'Add the native HTML attribute value so below-the-fold images lazy load automatically.',
          },
          codeBefore: '<img src="banner.webp" alt="Banner" loading="',
          codeAfter: '" />',
          options: ['lazy', 'defer', 'async', 'delay'],
          correctAnswer: 'lazy',
          conceptHint: {
            id: 'Nilai atribut loading standar untuk gambar adalah "eager" atau "lazy".',
            en: 'Standard values for the image loading attribute are "eager" or "lazy".',
          },
          explanation: {
            id: 'loading="lazy" menghemat kuota dan mempercepat pemuatan awal halaman web.',
            en: 'loading="lazy" saves bandwidth and speeds up initial page rendering.',
          },
          mistake_diagnosis: {
            id: 'defer dan async digunakan untuk tag <script>, bukan atribut loading pada <img>.',
            en: 'defer and async belong on <script> tags, not on <img> loading.',
          },
        },
      ],
    },
    web_u2: {
      id: 'web_u2_l2b',
      title: { id: 'Pseudo-Class & Spesifisitas CSS', en: 'Pseudo-Classes & CSS Specificity' },
      subtitle: {
        id: 'Mengatur state :hover, :focus-visible, :nth-child, serta memahami bobot spesifisitas.',
        en: 'Style :hover, :focus-visible, :nth-child states and master selector specificity.',
      },
      xpReward: 30,
      gemReward: 12,
      questions: [
        {
          id: 'web_u2_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun aturan CSS agar tombol menampilkan garis fokus hanya untuk navigasi keyboard.',
            en: 'Arrange the CSS rule to show a focus outline only for keyboard focus.',
          },
          blocks: ['.btn:focus-visible', '{', 'outline:', '2px solid #38bdf8;', '}'],
          correctOrder: ['.btn:focus-visible', '{', 'outline:', '2px solid #38bdf8;', '}'],
          livePreviewHtml:
            '<div style="padding:14px;background:#0f172a;border-radius:12px;display:flex;justify-content:center"><button style="padding:10px 18px;border-radius:999px;background:#1e293b;color:#f8fafc;border:1px solid #334155;outline:2px solid #38bdf8;outline-offset:3px;font-weight:700">Focus Ring</button></div>',
          conceptHint: {
            id: 'Pseudo-class :focus-visible memunculkan ring fokus untuk keyboard tanpa mengganggu klik mouse.',
            en: ':focus-visible displays focus rings for keyboard users without cluttering mouse clicks.',
          },
          explanation: {
            id: '.btn:focus-visible menjaga aksesibilitas keyboard tetap jelas dan rapi.',
            en: '.btn:focus-visible maintains crisp, accessible keyboard focus indicators.',
          },
          mistake_diagnosis: {
            id: 'Susun selektor .btn:focus-visible lalu kurung kurawal berisi outline: 2px solid #38bdf8;.',
            en: 'Order the selector .btn:focus-visible followed by { outline: 2px solid #38bdf8; }.',
          },
        },
        {
          id: 'web_u2_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih pseudo-class untuk mewarnai setiap baris genap pada daftar item.',
            en: 'Choose the pseudo-class targeting every even-numbered item in a list.',
          },
          codeBefore: 'li:',
          codeAfter: '(even) { background: #1e293b; }',
          options: ['nth-child', 'even-child', 'index', 'every'],
          correctAnswer: 'nth-child',
          conceptHint: {
            id: 'CSS memakai pseudo-class fungsional nth-child(even) atau nth-child(2n).',
            en: 'CSS uses the functional pseudo-class nth-child(even) or nth-child(2n).',
          },
          explanation: {
            id: 'li:nth-child(even) memberi efek zebra-striping tanpa menambahkan class manual di HTML.',
            en: 'li:nth-child(even) creates zebra striping without extra HTML classes.',
          },
          mistake_diagnosis: {
            id: 'even-child bukan pseudo-class CSS standar; gunakan nth-child(even).',
            en: 'even-child is not standard CSS; use nth-child(even).',
          },
        },
        {
          id: 'web_u2_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris selektor yang tidak valid karena memakai satu titik dua untuk pseudo-element ::before.',
            en: 'Tap the line with an invalid combinator attempting to style a pseudo-class hover.',
          },
          codeLines: [
            '.card { border: 1px solid #334155; }',
            '.card : hover { border-color: #38bdf8; }',
            '.card:active { transform: scale(0.98); }',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Spasi di antara .card dan :hover mengubah artinya menjadi elemen anak, dan spasi sesudah : tidak sah.',
            en: 'Spaces around the colon break pseudo-class syntax in CSS.',
          },
          explanation: {
            id: 'Tulis .card:hover rapat tanpa spasi di sekitar tanda titik dua.',
            en: 'Write .card:hover with no spaces around the colon.',
          },
          mistake_diagnosis: {
            id: 'Periksa baris `.card : hover` yang memiliki spasi keliru di sekitar tanda titik dua.',
            en: 'Look at `.card : hover` which has invalid whitespace around the colon.',
          },
        },
        {
          id: 'web_u2_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan selektor CSS dengan bobot spesifisitasnya (ID, Class, Element).',
            en: 'Match each CSS selector with its specificity weight (ID, Class, Element).',
          },
          pairs: [
            { id: 'p1', left: 'p', right: { id: "(0, 0, 1) paling rendah", en: "(0, 0, 1) lowest element weight" } },
            { id: 'p2', left: '.btn:hover', right: { id: "(0, 2, 0) dua tingkat class", en: "(0, 2, 0) class plus pseudo-class weight" } },
            { id: 'p3', left: '#hero', right: { id: "(1, 0, 0) tingkat ID tertinggi", en: "(1, 0, 0) highest ID weight" } },
          ],
          conceptHint: {
            id: 'ID menempati kolom pertama, class dan pseudo-class di kolom kedua, tag di kolom ketiga.',
            en: 'IDs score in column 1, classes and pseudo-classes in column 2, elements in column 3.',
          },
          explanation: {
            id: 'Menjaga spesifisitas tetap rendah (memakai class dibanding ID) membuat stylesheet mudah dirawat.',
            en: 'Keeping specificity flat with classes instead of IDs makes CSS far easier to maintain.',
          },
          mistake_diagnosis: {
            id: '.btn:hover menghitung 1 class + 1 pseudo-class sehingga bobotnya (0, 2, 0).',
            en: '.btn:hover counts 1 class + 1 pseudo-class for a weight of (0, 2, 0).',
          },
        },
        {
          id: 'web_u2_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih pseudo-class modern untuk memilih semua tombol kecuali yang bertanda .primary.',
            en: 'Choose the pseudo-class matching every button except those with .primary.',
          },
          codeBefore: 'button:',
          codeAfter: '(.primary) { opacity: 0.85; }',
          options: ['not', 'except', 'without', 'exclude'],
          correctAnswer: 'not',
          conceptHint: {
            id: 'Negasi selektor di CSS ditulis dengan :not(...).',
            en: 'Selector negation in CSS uses :not(...).',
          },
          explanation: {
            id: 'button:not(.primary) menerapkan gaya ke semua tombol sekunder tanpa class tambahan.',
            en: 'button:not(.primary) targets secondary buttons cleanly without extra helper classes.',
          },
          mistake_diagnosis: {
            id: 'CSS hanya mengenal :not(), bukan :except() atau :exclude().',
            en: 'CSS defines :not(), not :except() or :exclude().',
          },
        },
      ],
    },
    web_u3: {
      id: 'web_u3_l2b',
      title: { id: 'Grid Auto-Fit, Clamp & Tipografi Cair', en: 'Grid Auto-Fit, Clamp & Fluid Typography' },
      subtitle: {
        id: 'Membuat grid kartu responsif otomatis tanpa media query memakai repeat(auto-fit) dan clamp().',
        en: 'Build self-adapting card grids without media queries using repeat(auto-fit) and clamp().',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'web_u3_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun deklarasi CSS Grid responsif otomatis dengan lebar kartu minimal 220px.',
            en: 'Arrange the CSS Grid rule for auto-fitting columns with a 220px minimum width.',
          },
          blocks: ['grid-template-columns:', 'repeat(', 'auto-fit,', 'minmax(220px, 1fr)', ');'],
          correctOrder: ['grid-template-columns:', 'repeat(', 'auto-fit,', 'minmax(220px, 1fr)', ');'],
          livePreviewHtml:
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px;padding:10px;background:#0f172a;border-radius:12px;color:#f8fafc;font-family:sans-serif;font-size:12px;text-align:center"><div style="background:#1e293b;padding:10px;border-radius:8px;border:1px solid #334155">Card 1</div><div style="background:#1e293b;padding:10px;border-radius:8px;border:1px solid #334155">Card 2</div><div style="background:#1e293b;padding:10px;border-radius:8px;border:1px solid #334155">Card 3</div></div>',
          conceptHint: {
            id: 'repeat(auto-fit, minmax(220px, 1fr)) membagi baris secara otomatis sesuai lebar layar.',
            en: 'repeat(auto-fit, minmax(220px, 1fr)) automatically adapts column count to available width.',
          },
          explanation: {
            id: 'Pola RAM (Repeat, Auto, Minmax) menghasilkan tata letak kartu responsif hanya dalam satu baris CSS.',
            en: 'The RAM pattern (Repeat, Auto, Minmax) creates responsive card grids in one line of CSS.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah grid-template-columns: repeat( auto-fit, minmax(220px, 1fr) );.',
            en: 'The valid rule is grid-template-columns: repeat( auto-fit, minmax(220px, 1fr) );.',
          },
        },
        {
          id: 'web_u3_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih fungsi matematika CSS untuk membatasi ukuran font di antara batas minimum, ideal, dan maksimum.',
            en: 'Choose the CSS math function bounding font size between min, preferred, and max values.',
          },
          codeBefore: 'h1 { font-size: ',
          codeAfter: '(1.5rem, 3vw, 2.75rem); }',
          options: ['clamp', 'minmax', 'calc', 'range'],
          correctAnswer: 'clamp',
          conceptHint: {
            id: 'Fungsi ini menerima tiga argumen: (minimum, nilai cair, maksimum).',
            en: 'This function accepts three arguments: (minimum, fluid preferred, maximum).',
          },
          explanation: {
            id: 'clamp(1.5rem, 3vw, 2.75rem) menjaga judul tetap terbaca di ponsel dan tidak raksasa di monitor lebar.',
            en: 'clamp(1.5rem, 3vw, 2.75rem) scales smoothly across mobile and widescreen viewports.',
          },
          mistake_diagnosis: {
            id: 'minmax() hanya berlaku di CSS Grid track, bukan untuk font-size; gunakan clamp().',
            en: 'minmax() only works on CSS Grid tracks; use clamp() for fluid typography.',
          },
        },
        {
          id: 'web_u3_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang menyebabkan elemen lebar tetap 420px meluber horizontal pada layar ponsel 360px.',
            en: 'Tap the line forcing a fixed 420px width that overflows a 360px mobile viewport.',
          },
          codeLines: [
            '.panel {',
            '  width: 420px;',
            '  padding: 16px;',
            '  box-sizing: border-box;',
            '}',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'Lebar tetap 420px lebih besar dari lebar layar 360px; seharusnya memakai width: 100%; max-width: 420px;.',
            en: 'A rigid width: 420px exceeds a 360px phone screen; use max-width with width: 100%.',
          },
          explanation: {
            id: 'Mengganti `width: 420px` menjadi `width: 100%; max-width: 420px;` mencegah scroll horizontal.',
            en: 'Using `width: 100%; max-width: 420px;` eliminates horizontal mobile overflow.',
          },
          mistake_diagnosis: {
            id: 'box-sizing: border-box sudah baik; penyebab overflow adalah `width: 420px;`.',
            en: 'border-box is helpful; the overflow culprit is the rigid `width: 420px;`.',
          },
        },
        {
          id: 'web_u3_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan properti CSS modern dengan masalah tata letak yang dipecahkannya.',
            en: 'Match each modern CSS property with the layout problem it solves.',
          },
          pairs: [
            { id: 'p1', left: 'aspect-ratio: 16 / 9', right: { id: "Menjaga proporsi media sebelum gambar termuat", en: "Preserves media aspect ratio before image loads" } },
            { id: 'p2', left: 'gap: 16px', right: { id: "Jarak konsisten antar item Flex dan Grid", en: "Consistent spacing between Flex and Grid items" } },
            { id: 'p3', left: 'min-width: 0', right: { id: "Mencegah teks panjang mendorong kolom Grid melebar", en: "Stops long text from forcing Grid columns wider" } },
          ],
          conceptHint: {
            id: 'aspect-ratio mengunci rasio, gap mengatur jarak, min-width: 0 mengizinkan item menyusut.',
            en: 'aspect-ratio locks proportions, gap adds spacing, min-width: 0 lets grid children shrink.',
          },
          explanation: {
            id: 'min-width: 0 adalah trik wajib agar truncate teks bekerja normal di dalam Flexbox dan Grid.',
            en: 'min-width: 0 is essential so text truncation works properly inside Flex and Grid items.',
          },
          mistake_diagnosis: {
            id: 'min-width: 0 mengatasi overflow anak Grid/Flex karena defaultnya min-width: auto.',
            en: 'min-width: 0 fixes Flex/Grid child overflow caused by default min-width: auto.',
          },
        },
        {
          id: 'web_u3_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Gunakan properti pintas CSS Grid untuk memusatkan item secara horizontal dan vertikal sekaligus.',
            en: 'Use the CSS Grid shorthand property to center an item both horizontally and vertically.',
          },
          codeBefore: '.center-box {\n  display: grid;\n  ',
          codeAfter: ': center;\n}',
          options: ['place-items', 'align-all', 'center-items', 'flex-center'],
          correctAnswer: 'place-items',
          conceptHint: {
            id: 'Shorthand gabungan align-items dan justify-items adalah place-items.',
            en: 'The shorthand combining align-items and justify-items is place-items.',
          },
          explanation: {
            id: 'display: grid; place-items: center; adalah cara paling ringkas memusatkan elemen di CSS modern.',
            en: 'display: grid; place-items: center; is the cleanest two-line centering idiom in CSS.',
          },
          mistake_diagnosis: {
            id: 'align-all dan center-items bukan properti CSS; gunakan place-items.',
            en: 'align-all and center-items do not exist; use place-items.',
          },
        },
      ],
    },
    web_u4: {
      id: 'web_u4_l2b',
      title: { id: 'Prefers-Reduced-Motion & Stacking Context', en: 'Prefers-Reduced-Motion & Stacking Context' },
      subtitle: {
        id: 'Menghormati preferensi aksesibilitas gerak dan mengendalikan z-index dengan isolation.',
        en: 'Respect reduced-motion preferences and control z-index cleanly with isolation.',
      },
      xpReward: 35,
      gemReward: 15,
      questions: [
        {
          id: 'web_u4_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun media query aksesibilitas untuk menonaktifkan animasi bagi pengguna sensitif gerak.',
            en: 'Arrange the media query honoring user reduced-motion accessibility settings.',
          },
          blocks: ['@media', '(', 'prefers-reduced-motion:', 'reduce', ')', '{ ... }'],
          correctOrder: ['@media', '(', 'prefers-reduced-motion:', 'reduce', ')', '{ ... }'],
          conceptHint: {
            id: 'Media feature standar sistem operasi untuk pengurangan gerak adalah prefers-reduced-motion: reduce.',
            en: 'The OS accessibility media feature is prefers-reduced-motion: reduce.',
          },
          explanation: {
            id: 'Menghormati prefers-reduced-motion mencegah rasa pusing bagi pengguna dengan sensitivitas vestibular.',
            en: 'Honoring prefers-reduced-motion protects users with vestibular motion sensitivities.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah @media ( prefers-reduced-motion: reduce ) { ... }.',
            en: 'The valid query is @media ( prefers-reduced-motion: reduce ) { ... }.',
          },
        },
        {
          id: 'web_u4_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Pilih properti yang selalu mulus 60fps di GPU tanpa memicu layout reflow.',
            en: 'Choose the GPU-composited property running at 60fps without triggering layout reflow.',
          },
          codeBefore: '.toast { transition: ',
          codeAfter: ' 220ms ease-out, opacity 220ms ease-out; }',
          options: ['transform', 'top', 'margin-top', 'height'],
          correctAnswer: 'transform',
          conceptHint: {
            id: 'Hanya transform dan opacity yang diproses langsung di compositor thread GPU.',
            en: 'Only transform and opacity animate directly on the GPU compositor thread.',
          },
          explanation: {
            id: 'Menganimasikan transform (translateY/scale) menjaga frame rate 60fps bahkan di ponsel kelas menengah.',
            en: 'Animating transform keeps 60fps smoothness even on budget mobile devices.',
          },
          mistake_diagnosis: {
            id: 'top, margin-top, dan height memaksa browser menghitung ulang layout setiap frame.',
            en: 'top, margin-top, and height trigger expensive layout recalculations every frame.',
          },
        },
        {
          id: 'web_u4_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang membuat z-index: 20 tidak berpengaruh sama sekali pada elemen.',
            en: 'Tap the line that prevents z-index: 20 from having any effect on the badge.',
          },
          codeLines: [
            '.badge {',
            '  position: static;',
            '  z-index: 20;',
            '  background: #2563eb;',
            '}',
          ],
          bugLineIndex: 1,
          conceptHint: {
            id: 'z-index tidak bekerja pada elemen berposisi static (kecuali anak flex/grid).',
            en: 'z-index is ignored on position: static elements outside flex/grid contexts.',
          },
          explanation: {
            id: 'Ubah menjadi position: relative atau absolute agar z-index aktif.',
            en: 'Switch to position: relative or absolute so z-index participates in stacking.',
          },
          mistake_diagnosis: {
            id: 'Baris `position: static;` adalah nilai default yang mengabaikan z-index.',
            en: '`position: static;` causes the browser to ignore z-index.',
          },
        },
        {
          id: 'web_u4_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan properti CSS layer dan performa dengan fungsinya.',
            en: 'Match each CSS layering and performance property with its behavior.',
          },
          pairs: [
            { id: 'p1', left: 'isolation: isolate', right: { id: "Membuat stacking context baru tanpa z-index", en: "Creates an isolated stacking context without z-index" } },
            { id: 'p2', left: 'contain: paint', right: { id: "Membatasi area cat ulang browser di dalam komponen", en: "Bounds browser paint updates inside the component" } },
            { id: 'p3', left: 'position: sticky', right: { id: "Menempel saat digulir dalam batas induknya", en: "Sticks during scroll within its parent bounds" } },
          ],
          conceptHint: {
            id: 'isolation memisahkan stacking context, contain: paint membatasi repaint, sticky menempel saat scroll.',
            en: 'isolation scopes z-index, contain: paint bounds repaints, sticky pins while scrolling.',
          },
          explanation: {
            id: 'isolation: isolate dan contain: paint menjaga UI kompleks tetap rapi dan hemat baterai.',
            en: 'isolation: isolate and contain: paint keep complex overlays crisp and battery-friendly.',
          },
          mistake_diagnosis: {
            id: 'contain: paint mengoptimalkan rendering cat browser, bukan membuat elemen menempel saat scroll.',
            en: 'contain: paint scopes browser painting rather than pinning scroll headers.',
          },
        },
        {
          id: 'web_u4_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan properti agar elemen overlay dekoratif tidak memblokir klik tombol di bawahnya.',
            en: 'Add the CSS property so a decorative overlay never blocks clicks underneath it.',
          },
          codeBefore: '.backdrop-grid {\n  pointer-events: ',
          codeAfter: ';\n}',
          options: ['none', 'ignore', 'passthrough', 'false'],
          correctAnswer: 'none',
          conceptHint: {
            id: 'Nilai pointer-events untuk meneruskan sentuhan dan klik adalah none.',
            en: 'The pointer-events value that lets clicks pass straight through is none.',
          },
          explanation: {
            id: 'pointer-events: none membuat lapisan dekorasi transparan terhadap sentuhan dan klik mouse.',
            en: 'pointer-events: none makes decorative layers completely transparent to taps and clicks.',
          },
          mistake_diagnosis: {
            id: 'CSS hanya menerima pointer-events: none atau auto, bukan passthrough.',
            en: 'CSS accepts pointer-events: none or auto, not passthrough.',
          },
        },
      ],
    },
    web_u5: {
      id: 'web_u5_l2b',
      title: { id: 'ARIA, Fokus & Kontras WCAG AA', en: 'ARIA, Focus & WCAG AA Contrast' },
      subtitle: {
        id: 'Memberi label tombol ikon dengan aria-label, dialog aksesibel, dan rasio kontras teks.',
        en: 'Label icon buttons with aria-label, build accessible dialogs, and meet WCAG AA contrast.',
      },
      xpReward: 40,
      gemReward: 15,
      questions: [
        {
          id: 'web_u5_l2b_q1',
          type: 'arrange_blocks',
          prompt: {
            id: 'Susun tombol ikon bantuan yang aksesibel bagi pembaca layar.',
            en: 'Arrange the blocks for a screen-reader accessible icon help button.',
          },
          blocks: ['<button', 'type="button"', 'aria-label="Panduan Aplikasi"', '>?</button>'],
          correctOrder: ['<button', 'type="button"', 'aria-label="Panduan Aplikasi"', '>?</button>'],
          conceptHint: {
            id: 'Tombol ikon wajib menyertakan type="button" dan aria-label deskriptif.',
            en: 'Icon-only buttons need type="button" and a descriptive aria-label.',
          },
          explanation: {
            id: 'Pembaca layar akan membacakan "Panduan Aplikasi, tombol" alih-alih sekadar "tanda tanya".',
            en: 'Screen readers announce "Panduan Aplikasi, button" instead of an ambiguous glyph.',
          },
          mistake_diagnosis: {
            id: 'Urutannya adalah <button type="button" aria-label="Panduan Aplikasi">?</button>.',
            en: 'The valid markup is <button type="button" aria-label="Panduan Aplikasi">?</button>.',
          },
        },
        {
          id: 'web_u5_l2b_q2',
          type: 'fill_blank',
          prompt: {
            id: 'Tambahkan atribut agar ikon SVG dekoratif di dalam tombol berteks tidak dibacakan ganda.',
            en: 'Add the attribute so a decorative SVG icon next to button text is skipped by screen readers.',
          },
          codeBefore: '<button><svg ',
          codeAfter: '="true"></svg> Lanjut</button>',
          options: ['aria-hidden', 'aria-skip', 'hidden-text', 'role-none'],
          correctAnswer: 'aria-hidden',
          conceptHint: {
            id: 'Atribut ARIA untuk menyembunyikan elemen dekoratif dari pohon aksesibilitas adalah aria-hidden.',
            en: 'The ARIA attribute hiding decorative elements from assistive tech is aria-hidden.',
          },
          explanation: {
            id: 'aria-hidden="true" menjaga pembaca layar fokus pada label teks "Lanjut" saja.',
            en: 'aria-hidden="true" lets assistive tools read only the clean text label.',
          },
          mistake_diagnosis: {
            id: 'Gunakan atribut standar aria-hidden="true".',
            en: 'Use the standard attribute aria-hidden="true".',
          },
        },
        {
          id: 'web_u5_l2b_q3',
          type: 'bug_hunter',
          prompt: {
            id: 'Ketuk baris yang memakai <div> klik alih-alih tombol asli sehingga tidak bisa diakses lewat keyboard Tab.',
            en: 'Tap the line using a clickable <div> instead of a native button, breaking keyboard Tab access.',
          },
          codeLines: [
            '<nav aria-label="Utama">',
            '  <a href="#home">Beranda</a>',
            '  <div class="btn" onclick="openHelp()">Bantuan</div>',
            '</nav>',
          ],
          bugLineIndex: 2,
          conceptHint: {
            id: 'Elemen <div> tidak memiliki fokus Tab bawaan maupun dukungan tombol Enter/Space.',
            en: 'A <div> lacks built-in Tab focus and Enter/Space keyboard activation.',
          },
          explanation: {
            id: 'Ganti menjadi <button type="button"> untuk mendapat aksesibilitas keyboard otomatis.',
            en: 'Use a native <button type="button"> for free keyboard and screen-reader support.',
          },
          mistake_diagnosis: {
            id: 'Tag <a href> sah untuk tautan; masalahnya ada pada <div onclick="openHelp()">.',
            en: '<a href> is valid for links; the accessibility bug is the clickable <div>.',
          },
        },
        {
          id: 'web_u5_l2b_q4',
          type: 'match_pairs',
          prompt: {
            id: 'Cocokkan standar aksesibilitas UI dengan kriterianya.',
            en: 'Match each UI accessibility rule with its requirement.',
          },
          pairs: [
            { id: 'p1', left: 'WCAG AA teks normal', right: { id: "Rasio kontras minimal 4.5 : 1", en: "Minimum 4.5 : 1 contrast ratio" } },
            { id: 'p2', left: 'Target sentuh mobile', right: { id: "Ukuran minimal 44 x 44 piksel", en: "Minimum 44 x 44 pixel tap area" } },
            { id: 'p3', left: 'aria-live="polite"', right: { id: "Mengumumkan status dinamis tanpa memotong bacaan", en: "Announces dynamic updates politely without interrupting" } },
          ],
          conceptHint: {
            id: '4.5:1 untuk kontras teks, 44px untuk sentuhan jari, aria-live untuk notifikasi dinamis.',
            en: '4.5:1 for text contrast, 44px for touch targets, aria-live for dynamic announcements.',
          },
          explanation: {
            id: 'Ketiga standar ini membuat aplikasi web nyaman digunakan oleh semua pengguna di semua perangkat.',
            en: 'These three rules ensure comfortable usability across every user and device.',
          },
          mistake_diagnosis: {
            id: 'Teks normal memerlukan kontras 4.5:1 (3:1 hanya untuk teks besar atau komponen UI).',
            en: 'Normal body text requires 4.5:1 contrast, whereas touch targets require 44x44px.',
          },
        },
        {
          id: 'web_u5_l2b_q5',
          type: 'fill_blank',
          prompt: {
            id: 'Hubungkan <label> dengan input email melalui atribut yang cocok dengan id="user-email".',
            en: 'Bind a <label> to an input with id="user-email" using the matching HTML attribute.',
          },
          codeBefore: '<label ',
          codeAfter: '="user-email">Email</label>\n<input id="user-email" type="email" />',
          options: ['for', 'target', 'bind', 'name'],
          correctAnswer: 'for',
          conceptHint: {
            id: 'Di HTML murni atributnya bernama for (atau htmlFor di React JSX).',
            en: 'In standard HTML the attribute is for (written htmlFor in React JSX).',
          },
          explanation: {
            id: 'Mengetuk label yang terhubung otomatis memfokuskan input dan memperbesar area sentuh.',
            en: 'Tapping a linked label focuses the input and enlarges the interactive touch target.',
          },
          mistake_diagnosis: {
            id: 'name dipakai pada <input>, sedangkan <label> memakai for.',
            en: 'name belongs on <input>; <label> binds via for.',
          },
        },
      ],
    },
  },
  additionalUnits: [
    {
      id: 'web_u6',
      title: { id: 'Variabel CSS, Container Queries & Subgrid', en: 'CSS Variables, Container Queries & Subgrid' },
      description: {
        id: 'Membangun sistem tema dengan custom properties, @container queries, dan @layer cascade.',
        en: 'Build theme systems with custom properties, @container queries, and @layer cascade.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 6: CSS Arsitektur Modern', en: 'Unit 6 Cheat Sheet: Modern CSS Architecture' },
        livePreviewHtml:
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;background:#0f172a;border-radius:12px;font-family:sans-serif;color:#f8fafc"><div style="background:#1e293b;padding:10px;border-radius:10px;border:1px solid #38bdf8"><div style="font-size:11px;color:#38bdf8;font-weight:700">--accent</div><div style="font-weight:700;margin-top:4px">Token Tema</div></div><div style="background:#1e293b;padding:10px;border-radius:10px;border:1px solid #334155"><div style="font-size:11px;color:#a78bfa;font-weight:700">@container</div><div style="font-weight:700;margin-top:4px">Kartu Adaptif</div></div></div>',
        rules: [
          {
            title: { id: 'CSS Custom Properties', en: 'CSS Custom Properties' },
            syntax: ':root { --surface: #111827; --accent: #38bdf8; }\n.card { background: var(--surface); border-color: var(--accent); }',
            description: {
              id: 'Token warna dinamis yang langsung berubah saat tema gelap/terang berganti.',
              en: 'Dynamic design tokens that update instantly when switching dark or light themes.',
            },
          },
          {
            title: { id: 'Container Queries', en: 'Container Queries' },
            syntax: '.card-wrap { container-type: inline-size; }\n@container (min-width: 380px) {\n  .card { flex-direction: row; }\n}',
            description: {
              id: 'Komponen beradaptasi berdasarkan lebar wadahnya sendiri, bukan lebar layar penuh.',
              en: 'Components adapt to their own parent container width instead of the global viewport.',
            },
          },
          {
            title: { id: 'CSS Subgrid', en: 'CSS Subgrid' },
            syntax: '.card { display: grid; grid-template-rows: subgrid; grid-row: span 3; }',
            description: {
              id: 'Menyelaraskan judul, isi, dan tombol antar kartu dalam satu baris grid induk.',
              en: 'Aligns headers, bodies, and footers seamlessly across neighboring grid cards.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: ':root { --surface: #111827; --accent: #38bdf8; }\n.card { background: var(--surface); border-color: var(--accent); }',
      },
      lessons: [
        {
          id: 'web_u6_l1',
          title: { id: 'CSS Custom Properties & Tema Token', en: 'CSS Custom Properties & Theme Tokens' },
          subtitle: {
            id: 'Mendefinisikan variabel --token di :root dan menyediakan nilai cadangan pada var().',
            en: 'Define --token variables on :root and provide safe fallback values in var().',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'web_u6_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemakaian variabel CSS --accent dengan warna cadangan #2563eb.',
                en: 'Arrange the blocks to apply --accent with a fallback of #2563eb.',
              },
              blocks: ['color:', 'var(', '--accent,', '#2563eb', ');'],
              correctOrder: ['color:', 'var(', '--accent,', '#2563eb', ');'],
              livePreviewHtml:
                '<div style="padding:12px;border-radius:12px;background:#0f172a;color:#38bdf8;font-family:sans-serif;font-weight:700;text-align:center">color: var(--accent, #2563eb);</div>',
              conceptHint: {
                id: 'Nama variabel CSS selalu diawali dua tanda hubung (--), dan cadangan dipisahkan koma.',
                en: 'CSS custom properties start with double hyphens (--) with a comma before the fallback.',
              },
              explanation: {
                id: 'var(--accent, #2563eb) memakai #2563eb jika --accent belum didefinisikan.',
                en: 'var(--accent, #2563eb) falls back to #2563eb whenever --accent is undefined.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah color: var( --accent, #2563eb );.',
                en: 'The valid declaration is color: var( --accent, #2563eb );.',
              },
            },
            {
              id: 'web_u6_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih pseudo-class global tempat token tema :root biasa dideklarasikan.',
                en: 'Choose the document root pseudo-class where global theme tokens are declared.',
              },
              codeBefore: ':',
              codeAfter: ' {\n  --surface: #0f172a;\n  --text: #f8fafc;\n}',
              options: ['root', 'global', 'theme', 'document'],
              correctAnswer: 'root',
              conceptHint: {
                id: 'Pseudo-class :root menunjuk langsung ke elemen <html> tertinggi.',
                en: 'The :root pseudo-class matches the top-level <html> element.',
              },
              explanation: {
                id: 'Semua custom property di :root otomatis diwariskan ke seluruh elemen halaman.',
                en: 'Custom properties declared on :root inherit down to every element in the document.',
              },
              mistake_diagnosis: {
                id: ':global dan :document bukan pseudo-class CSS standar; gunakan :root.',
                en: ':global and :document are not standard CSS; use :root.',
              },
            },
            {
              id: 'web_u6_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa menambahkan awalan tanda hubung ganda (--) saat mendeklarasikan variabel CSS.',
                en: 'Tap the line missing the required double-hyphen (--) prefix on a CSS variable.',
              },
              codeLines: [
                ':root {',
                '  --radius: 16px;',
                '  accent-color-token: #38bdf8;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Custom property CSS wajib diawali -- seperti --accent-color-token.',
                en: 'CSS custom properties must start with -- such as --accent-color-token.',
              },
              explanation: {
                id: 'Tanpa awalan --, browser menganggap accent-color-token sebagai properti tak dikenal dan mengabaikannya.',
                en: 'Without --, the browser ignores accent-color-token as an unknown property.',
              },
              mistake_diagnosis: {
                id: 'Baris `--radius: 16px;` benar; periksa baris ketiga yang tanpa `--`.',
                en: '`--radius: 16px;` is valid; line 3 is missing the leading `--`.',
              },
            },
            {
              id: 'web_u6_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik warna CSS modern dengan kemampuannya.',
                en: 'Match each modern CSS color technique with its capability.',
              },
              pairs: [
                { id: 'p1', left: 'color-mix(in srgb, var(--accent) 18%, transparent)', right: { id: "Membuat latar tonal halus dari token tema", en: "Creates subtle tonal tints from theme tokens" } },
                { id: 'p2', left: 'accent-color: var(--accent)', right: { id: "Mewarnai checkbox dan radio bawaan browser", en: "Tints native browser checkboxes and radios" } },
                { id: 'p3', left: 'color-scheme: dark light', right: { id: "Menyesuaikan scrollbar dan kontrol bawaan OS", en: "Adapts OS scrollbars and native controls to theme" } },
              ],
              conceptHint: {
                id: 'color-mix mencampur warna, accent-color mewarnai input native, color-scheme mengatur UI browser.',
                en: 'color-mix blends colors, accent-color tints native inputs, color-scheme adapts OS UI.',
              },
              explanation: {
                id: 'Fitur warna CSS modern memungkinkan tema gelap dan terang yang konsisten tanpa gambar tambahan.',
                en: 'Modern CSS color features keep dark and light themes cohesive with minimal code.',
              },
              mistake_diagnosis: {
                id: 'accent-color khusus untuk kontrol formulir seperti checkbox dan range slider.',
                en: 'accent-color specifically styles native form controls like checkboxes and sliders.',
              },
            },
            {
              id: 'web_u6_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Timpa nilai token warna hanya saat atribut data-theme="light" aktif pada dokumen.',
                en: 'Override theme tokens cleanly using an attribute selector for light mode.',
              },
              codeBefore: '[data-theme="',
              codeAfter: '"] {\n  --surface: #f8fafc;\n}',
              options: ['light', 'day', 'bright', 'white'],
              correctAnswer: 'light',
              conceptHint: {
                id: 'Sesuaikan nilai atribut dengan mode tema terang ("light").',
                en: 'Match the attribute value for light mode ("light").',
              },
              explanation: {
                id: 'Cukup ubah atribut data-theme pada root untuk mengganti seluruh palet aplikasi seketika.',
                en: 'Flipping data-theme on the root element instantly re-themes the entire app.',
              },
              mistake_diagnosis: {
                id: 'Gunakan nilai yang konsisten dengan tema terang: "light".',
                en: 'Use the standard light theme attribute value: "light".',
              },
            },
          ],
        },
        {
          id: 'web_u6_l2',
          title: { id: 'Container Queries & Subgrid', en: 'Container Queries & Subgrid' },
          subtitle: {
            id: 'Membuat komponen mandiri dengan @container dan menyelaraskan baris dengan subgrid.',
            en: 'Create self-aware components with @container and align tracks using subgrid.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'web_u6_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan CSS agar elemen .wrapper menjadi kontainer ukuran inline bagi anaknya.',
                en: 'Arrange the CSS rule declaring .wrapper as an inline-size query container.',
              },
              blocks: ['.wrapper', '{', 'container-type:', 'inline-size;', '}'],
              correctOrder: ['.wrapper', '{', 'container-type:', 'inline-size;', '}'],
              conceptHint: {
                id: 'Properti container-type: inline-size memungkinkan anak menanyakan lebar wadah.',
                en: 'container-type: inline-size lets descendants query the container width.',
              },
              explanation: {
                id: 'Dengan inline-size, komponen yang sama bisa tampil vertikal di sidebar dan horizontal di area utama.',
                en: 'With inline-size, one component can stack in a sidebar and expand horizontally in main content.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah .wrapper { container-type: inline-size; }.',
                en: 'The valid rule is .wrapper { container-type: inline-size; }.',
              },
            },
            {
              id: 'web_u6_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih at-rule CSS untuk menulis breakpoint berdasarkan lebar wadah induk.',
                en: 'Choose the CSS at-rule for writing breakpoints relative to a parent container.',
              },
              codeBefore: '@',
              codeAfter: ' (min-width: 420px) {\n  .course-card { flex-direction: row; }\n}',
              options: ['container', 'media', 'scope', 'supports'],
              correctAnswer: 'container',
              conceptHint: {
                id: '@media mengecek lebar jendela viewport, sedangkan at-rule ini mengecek wadah terdekat.',
                en: '@media checks viewport width, whereas this at-rule checks the nearest query container.',
              },
              explanation: {
                id: '@container menjadikan komponen benar-benar modular dan bisa dipasang di layout mana pun.',
                en: '@container makes components genuinely modular across any layout slot.',
              },
              mistake_diagnosis: {
                id: '@media selalu merujuk ukuran layar penuh, bukan ukuran wadah komponen.',
                en: '@media measures the viewport, not the enclosing component container.',
              },
            },
            {
              id: 'web_u6_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru karena sebuah container mencoba mengubah gayanya sendiri lewat @container.',
                en: 'Tap the line that fails because a container cannot query its own size directly.',
              },
              codeLines: [
                '.card { container-type: inline-size; }',
                '@container (min-width: 400px) {',
                '  .card { grid-template-columns: 1fr 1fr; }',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Aturan di dalam @container harus menargetkan elemen ANAK di dalam wadah, bukan wadah itu sendiri.',
                en: 'Rules inside @container must style a descendant inside the container, not the container itself.',
              },
              explanation: {
                id: 'Jadikan pembungkus `.card-shell` sebagai container lalu ubah gaya `.card` di dalamnya.',
                en: 'Make an outer `.card-shell` the container and style `.card` inside it.',
              },
              mistake_diagnosis: {
                id: 'Baris `.card` di dalam @container tidak akan cocok karena `.card` adalah container-nya sendiri.',
                en: 'Targeting `.card` inside its own @container never matches; target an inner child.',
              },
            },
            {
              id: 'web_u6_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan satuan dan fitur tata letak CSS modern dengan artinya.',
                en: 'Match each modern CSS layout unit or keyword with its meaning.',
              },
              pairs: [
                { id: 'p1', left: 'cqi', right: { id: "1% dari lebar inline container induk", en: "1% of the enclosing container inline width" } },
                { id: 'p2', left: 'subgrid', right: { id: "Anak grid mewarisi jalur baris atau kolom induk", en: "Grid children inherit aligned parent row/column tracks" } },
                { id: 'p3', left: 'dvh', right: { id: "Tinggi viewport dinamis ramah bilah alamat mobile", en: "Dynamic viewport height adapting to mobile address bars" } },
              ],
              conceptHint: {
                id: 'cqi = container query inline, subgrid mewarisi track induk, dvh = dynamic viewport height.',
                en: 'cqi is container inline %, subgrid inherits parent tracks, dvh tracks mobile viewport height.',
              },
              explanation: {
                id: '100dvh mencegah tombol bawah terpotong oleh bilah alamat browser pada ponsel.',
                en: '100dvh prevents bottom CTAs from hiding behind mobile browser address bars.',
              },
              mistake_diagnosis: {
                id: 'dvh berkaitan dengan tinggi layar mobile dinamis, bukan lebar container.',
                en: 'dvh tracks dynamic mobile viewport height, whereas cqi measures container width.',
              },
            },
            {
              id: 'web_u6_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nilai grid-template-rows agar kartu mewarisi baris sejajar dari grid induk.',
                en: 'Complete grid-template-rows so the card inherits aligned row tracks from its parent grid.',
              },
              codeBefore: '.card {\n  display: grid;\n  grid-row: span 3;\n  grid-template-rows: ',
              codeAfter: ';\n}',
              options: ['subgrid', 'inherit', 'auto', 'contents'],
              correctAnswer: 'subgrid',
              conceptHint: {
                id: 'Nilai khusus CSS Grid Level 2 untuk menyambung jalur anak ke induk adalah subgrid.',
                en: 'The CSS Grid Level 2 keyword linking child tracks to parent tracks is subgrid.',
              },
              explanation: {
                id: 'subgrid membuat seluruh tombol aksi di bagian bawah kartu selalu sejajar rapi.',
                en: 'subgrid keeps all card footers and CTA buttons perfectly aligned across rows.',
              },
              mistake_diagnosis: {
                id: 'inherit menyalin definisi properti, bukan menyatukan track grid induk; gunakan subgrid.',
                en: 'inherit copies the property declaration rather than sharing parent tracks; use subgrid.',
              },
            },
          ],
        },
        {
          id: 'web_u6_l3',
          title: { id: 'Selektor :has() & Cascade @layer', en: ':has() Selector & @layer Cascade' },
          subtitle: {
            id: 'Memilih elemen induk secara kondisional dengan :has() dan menata prioritas CSS memakai @layer.',
            en: 'Style parent elements conditionally with :has() and organize cascade order with @layer.',
          },
          xpReward: 40,
          gemReward: 15,
          questions: [
            {
              id: 'web_u6_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi urutan prioritas cascade layers dari base, components, hingga utilities.',
                en: 'Arrange the blocks to declare cascade layer priority from base to utilities.',
              },
              blocks: ['@layer', 'base,', 'components,', 'utilities', ';'],
              correctOrder: ['@layer', 'base,', 'components,', 'utilities', ';'],
              conceptHint: {
                id: 'Layer yang ditulis lebih belakang memiliki prioritas lebih tinggi dalam cascade.',
                en: 'Layers listed later in @layer take higher precedence in the cascade.',
              },
              explanation: {
                id: '@layer base, components, utilities memastikan kelas utilitas selalu menang tanpa !important.',
                en: '@layer base, components, utilities lets utilities override cleanly without !important.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah @layer base, components, utilities;.',
                en: 'The valid declaration is @layer base, components, utilities;.',
              },
            },
            {
              id: 'web_u6_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih pseudo-class relasional untuk menyorot kartu yang berisi input berstatus :invalid.',
                en: 'Choose the relational pseudo-class highlighting a card containing an :invalid input.',
              },
              codeBefore: '.field-card:',
              codeAfter: '(input:invalid) { border-color: #ef4444; }',
              options: ['has', 'contains', 'parent', 'with'],
              correctAnswer: 'has',
              conceptHint: {
                id: 'Selektor induk yang lama dinantikan di CSS modern bernama :has().',
                en: 'The modern CSS relational parent selector is :has().',
              },
              explanation: {
                id: '.field-card:has(input:invalid) memberi umpan balik visual otomatis tanpa JavaScript tambahan.',
                en: '.field-card:has(input:invalid) highlights validation errors in pure CSS without JS.',
              },
              mistake_diagnosis: {
                id: 'contains dan parent bukan selektor CSS standar; gunakan :has().',
                en: 'contains and parent do not exist in CSS; use :has().',
              },
            },
            {
              id: 'web_u6_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang berlebihan memakai !important sehingga merusak sistem @layer.',
                en: 'Tap the line abusing !important to fight specificity instead of using cascade layers.',
              },
              codeLines: [
                '@layer base, components, utilities;',
                '@layer components { .btn { padding: 12px 16px; } }',
                '@layer base { button { padding: 4px !important; } }',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Di CSS Cascade Layers, aturan !important pada layer lebih rendah justru mengalahkan layer lebih tinggi.',
                en: 'In Cascade Layers, !important reverses priority so lower layers beat higher layers.',
              },
              explanation: {
                id: '!important di dalam @layer base akan menimpa .btn di @layer components secara tidak terduga.',
                en: '!important inside @layer base unexpectedly overrides .btn inside @layer components.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `@layer base` yang mencantumkan `!important`.',
                en: 'Look at the `@layer base` rule carrying `!important`.',
              },
            },
            {
              id: 'web_u6_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan selektor CSS modern dengan perilakunya pada spesifisitas.',
                en: 'Match each modern CSS pseudo-class with its specificity behavior.',
              },
              pairs: [
                { id: 'p1', left: ':where(.card h2)', right: { id: "Spesifisitas selalu nol (0, 0, 0)", en: "Always contributes zero (0, 0, 0) specificity" } },
                { id: 'p2', left: ':is(#hero, .card)', right: { id: "Mengambil spesifisitas argumen tertinggi", en: "Adopts the specificity of its strongest argument" } },
                { id: 'p3', left: ':has(> img)', right: { id: "Memilih induk yang punya anak langsung img", en: "Selects a parent containing a direct img child" } },
              ],
              conceptHint: {
                id: ':where() berspesifisitas 0, :is() mengikuti argumen terkuat, :has() mengecek isi anak.',
                en: ':where() has 0 specificity, :is() takes the strongest argument, :has() inspects children.',
              },
              explanation: {
                id: ':where() sangat bagus untuk gaya reset karena sangat mudah ditimpa oleh kelas komponen.',
                en: ':where() is ideal for base resets because any component class overrides it easily.',
              },
              mistake_diagnosis: {
                id: ':where() memiliki spesifisitas nol, sedangkan :is() mewarisi bobot argumen terkuatnya.',
                en: ':where() has zero specificity, whereas :is() adopts its highest-weight argument.',
              },
            },
            {
              id: 'web_u6_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi CSS Nesting native agar menyasar status :hover pada tombol di dalamnya.',
                en: 'Complete native CSS Nesting to target the :hover state of the parent selector.',
              },
              codeBefore: '.pill-btn {\n  background: var(--surface);\n  ',
              codeAfter: ':hover { background: var(--accent); }\n}',
              options: ['&', '$', '@', 'this'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Simbol nesting selector untuk merujuk elemen induk di CSS native adalah ampersand.',
                en: 'The nesting selector referencing the parent rule in native CSS is the ampersand.',
              },
              explanation: {
                id: '&:hover dalam CSS Nesting native setara dengan .pill-btn:hover tanpa preprocessor.',
                en: '&:hover in native CSS Nesting compiles straight to .pill-btn:hover in browsers.',
              },
              mistake_diagnosis: {
                id: 'CSS Nesting memakai `&`, bukan `this` atau `$`.',
                en: 'Native CSS Nesting uses `&`, not `this` or `$`.',
              },
            },
          ],
        },
        {
          id: 'web_u6_l4',
          title: { id: 'Ujian Unit 6: CSS Arsitektur Modern', en: 'Unit 6 Checkpoint: Modern CSS Architecture' },
          subtitle: {
            id: 'Uji penguasaan custom properties, @container, subgrid, :has(), dan @layer.',
            en: 'Test your mastery of custom properties, @container, subgrid, :has(), and @layer.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u6_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun media query @container bernama card yang aktif mulai lebar 360px.',
                en: 'Arrange the named @container query activating at 360px width.',
              },
              blocks: ['@container', 'card', '(min-width: 360px)', '{ ... }'],
              correctOrder: ['@container', 'card', '(min-width: 360px)', '{ ... }'],
              conceptHint: {
                id: 'Nama container ditulis tepat setelah @container dan sebelum kondisi ukuran.',
                en: 'The container name sits right after @container and before the size condition.',
              },
              explanation: {
                id: 'Named container queries memungkinkan komponen merujuk wadah spesifik meski ada kontainer bersarang.',
                en: 'Named container queries target a specific ancestor even inside nested containers.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah @container card (min-width: 360px) { ... }.',
                en: 'The valid order is @container card (min-width: 360px) { ... }.',
              },
            },
            {
              id: 'web_u6_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan properti CSS agar elemen modal memakai tinggi layar dinamis mobile.',
                en: 'Set the height unit that adapts smoothly to mobile browser address bars.',
              },
              codeBefore: '.splash {\n  min-height: 100',
              codeAfter: ';\n}',
              options: ['dvh', 'vw', 'em', 'cqw'],
              correctAnswer: 'dvh',
              conceptHint: {
                id: 'Satuan dynamic viewport height menyingkat d, v, dan h.',
                en: 'Dynamic viewport height is abbreviated as dvh.',
              },
              explanation: {
                id: '100dvh memastikan splash screen dan tombol CTA pas penuh di iOS maupun Android.',
                en: '100dvh ensures fullscreen layouts fit cleanly on both iOS and Android browsers.',
              },
              mistake_diagnosis: {
                id: 'vw adalah lebar layar, bukan tinggi; gunakan dvh untuk tinggi dinamis.',
                en: 'vw measures viewport width, not height; use dvh for dynamic height.',
              },
            },
            {
              id: 'web_u6_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa memberi fungsi var() saat membaca custom property --border.',
                en: 'Tap the line that forgets var() when referencing custom property --border.',
              },
              codeLines: [
                ':root { --border: #334155; }',
                '.card {',
                '  border: 1px solid --border;',
                '  border-radius: 16px;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Custom property harus dibungkus dengan var(--border) saat dipakai sebagai nilai.',
                en: 'Custom properties must be wrapped in var(--border) when read as values.',
              },
              explanation: {
                id: 'Tulis `border: 1px solid var(--border);` agar warna garis terbaca oleh browser.',
                en: 'Write `border: 1px solid var(--border);` so the browser resolves the token.',
              },
              mistake_diagnosis: {
                id: 'Baris `border: 1px solid --border;` kehilangan pembungkus `var(...)`.',
                en: '`border: 1px solid --border;` is missing the `var(...)` wrapper.',
              },
            },
            {
              id: 'web_u6_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur CSS modern dengan perannya dalam sistem desain.',
                en: 'Match each modern CSS feature with its design system role.',
              },
              pairs: [
                { id: 'p1', left: ':root { --accent: ... }', right: { id: "Sumber tunggal token warna aplikasi", en: "Single source of truth for app color tokens" } },
                { id: 'p2', left: 'grid-template-rows: subgrid', right: { id: "Menyelaraskan elemen dalam kartu grid", en: "Aligns internal sections across sibling grid cards" } },
                { id: 'p3', left: '@layer utilities', right: { id: "Menjamin override rapi tanpa !important", en: "Guarantees clean cascade overrides without !important" } },
              ],
              conceptHint: {
                id: ':root untuk token warna, subgrid untuk keselarasan kartu, @layer untuk urutan cascade.',
                en: ':root stores tokens, subgrid aligns cards, @layer manages cascade order.',
              },
              explanation: {
                id: 'Ketiganya membentuk pondasi arsitektur CSS modern yang sangat mudah dipelihara.',
                en: 'Together these form a rock-solid, scalable modern CSS architecture.',
              },
              mistake_diagnosis: {
                id: '@layer mengatur urutan prioritas cascade, bukan penyelarasan jalur grid.',
                en: '@layer controls cascade precedence rather than grid track alignment.',
              },
            },
            {
              id: 'web_u6_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan pseudo-class :where() agar selektor reset tidak menaikkan spesifisitas.',
                en: 'Use the zero-specificity pseudo-class so reset rules stay easy to override.',
              },
              codeBefore: ':',
              codeAfter: '(h1, h2, p) { margin: 0; }',
              options: ['where', 'is', 'not', 'has'],
              correctAnswer: 'where',
              conceptHint: {
                id: 'Berbeda dengan :is(), pseudo-class ini selalu menyumbang bobot 0.',
                en: 'Unlike :is(), this pseudo-class always contributes zero specificity.',
              },
              explanation: {
                id: ':where(h1, h2, p) memungkinkan kelas sederhana seperti `.title` langsung menimpa margin.',
                en: ':where(h1, h2, p) allows any simple class like `.title` to override margin effortlessly.',
              },
              mistake_diagnosis: {
                id: ':is() masih mempertahankan spesifisitas argumennya; gunakan :where() untuk 0.',
                en: ':is() retains argument specificity; use :where() for zero specificity.',
              },
            },
            {
              id: 'web_u6_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun selektor yang memberi padding tambahan pada .card hanya bila berisi .badge.',
                en: 'Arrange the selector styling .card only when it contains .badge.',
              },
              blocks: ['.card', ':has(', '.badge', ')', '{ padding-top: 24px; }'],
              correctOrder: ['.card', ':has(', '.badge', ')', '{ padding-top: 24px; }'],
              conceptHint: {
                id: 'Tempelkan :has(.badge) langsung di belakang .card.',
                en: 'Attach :has(.badge) directly to .card.',
              },
              explanation: {
                id: '.card:has(.badge) menyesuaikan ruang tata letak secara otomatis berdasarkan konten anak.',
                en: '.card:has(.badge) adapts card spacing automatically based on child presence.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah .card:has(.badge) { padding-top: 24px; }.',
                en: 'The valid rule is .card:has(.badge) { padding-top: 24px; }.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u7',
      title: { id: 'Performa Web, Design System & Ujian Final', en: 'Web Performance, Design Systems & Final Boss' },
      description: {
        id: 'Menguasai Core Web Vitals, animasi 60fps tanpa blur berat, safe-area mobile, dan Ujian Final.',
        en: 'Master Core Web Vitals, blur-free 60fps rendering, mobile safe-area, and the Final Boss.',
      },
      cheatSheet: {
        title: { id: 'Ringkasan Unit 7: Performa 60fps & Sistem UI', en: 'Unit 7 Cheat Sheet: 60fps Performance & UI Systems' },
        livePreviewHtml:
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:14px;background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:sans-serif"><div><div style="font-size:11px;color:#38bdf8;font-weight:700">60FPS READY</div><div style="font-size:13px;font-weight:700">Transform + Safe Area</div></div><div style="padding:8px 14px;border-radius:999px;background:#38bdf8;color:#0f172a;font-weight:800;font-size:12px">44px+ CTA</div></div>',
        rules: [
          {
            title: { id: 'Mobile Safe Area Inset', en: 'Mobile Safe Area Insets' },
            syntax: '.bottom-bar {\n  padding-bottom: max(16px, env(safe-area-inset-bottom));\n}',
            description: {
              id: 'Menjaga tombol bawah tidak tertutup bilah navigasi gestur iOS dan Android.',
              en: 'Keeps bottom action bars clear of iOS and Android gesture indicator bars.',
            },
          },
          {
            title: { id: 'Zero Layout Shift (CLS)', en: 'Zero Layout Shift (CLS)' },
            syntax: '<img src="hero.webp" width="800" height="450" alt="Hero" />',
            description: {
              id: 'Menentukan width dan height memesan ruang gambar sebelum file selesai diunduh.',
              en: 'Declaring width and height reserves image space before the asset downloads.',
            },
          },
          {
            title: { id: 'Content Visibility', en: 'Content Visibility' },
            syntax: '.unit-section {\n  content-visibility: auto;\n  contain-intrinsic-size: 320px;\n}',
            description: {
              id: 'Menunda rendering bagian di luar layar untuk mempercepat interaksi pertama.',
              en: 'Skips off-screen layout and paint work to speed up initial rendering.',
            },
          },
        ],
        exampleTitle: { id: 'Contoh Praktis', en: 'Practical Example' },
        exampleCode: '.bottom-bar {\n  padding-bottom: max(16px, env(safe-area-inset-bottom));\n}',
      },
      lessons: [
        {
          id: 'web_u7_l1',
          title: { id: 'Core Web Vitals & Zero CLS', en: 'Core Web Vitals & Zero CLS' },
          subtitle: {
            id: 'Menghilangkan lompatan tata letak (CLS) dan mempercepat LCP dengan atribut HTML & CSS tepat.',
            en: 'Eliminate layout shifts (CLS) and accelerate LCP with proper HTML & CSS hints.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'web_u7_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tag gambar hero LCP berprioritas tinggi dengan dimensi eksplisit.',
                en: 'Arrange the high-priority LCP hero <img> with explicit dimensions.',
              },
              blocks: ['<img', 'src="hero.webp"', 'width="800"', 'height="450"', 'fetchpriority="high"', '/>'],
              correctOrder: ['<img', 'src="hero.webp"', 'width="800"', 'height="450"', 'fetchpriority="high"', '/>'],
              conceptHint: {
                id: 'Sertakan width dan height untuk rasio aspek, serta fetchpriority="high" bagi gambar utama.',
                en: 'Include width and height for aspect ratio plus fetchpriority="high" for the main hero.',
              },
              explanation: {
                id: 'Dimensi eksplisit mencegah CLS=0 lompatan teks, dan fetchpriority mempercepat LCP.',
                en: 'Explicit dimensions prevent CLS jumps while fetchpriority accelerates LCP.',
              },
              mistake_diagnosis: {
                id: 'Urutannya: <img src="hero.webp" width="800" height="450" fetchpriority="high" />.',
                en: 'The valid markup is <img src="hero.webp" width="800" height="450" fetchpriority="high" />.',
              },
            },
            {
              id: 'web_u7_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih nilai CSS font-display agar teks tetap langsung terbaca memakai font sistem sambil font web diunduh.',
                en: 'Choose the CSS font-display value showing fallback text immediately while web fonts load.',
              },
              codeBefore: '@font-face {\n  font-family: "Plus Jakarta Sans";\n  font-display: ',
              codeAfter: ';\n}',
              options: ['swap', 'block', 'hide', 'wait'],
              correctAnswer: 'swap',
              conceptHint: {
                id: 'Nilai ini langsung menampilkan teks dengan font cadangan lalu menukarnya begitu font web siap.',
                en: 'This value renders fallback text immediately and swaps once the web font finishes.',
              },
              explanation: {
                id: 'font-display: swap mencegah FOIT (teks tak terlihat) dan memperbaiki skor First Contentful Paint.',
                en: 'font-display: swap eliminates invisible text flash and improves First Contentful Paint.',
              },
              mistake_diagnosis: {
                id: 'block menyembunyikan teks hingga beberapa detik; gunakan swap.',
                en: 'block hides text while loading; swap renders text right away.',
              },
            },
            {
              id: 'web_u7_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat browser lambat pada ponsel karena memicu blur GPU berulang setiap scroll.',
                en: 'Tap the line hurting mobile scroll smoothness with an expensive full-screen GPU blur.',
              },
              codeLines: [
                '.overlay {',
                '  background: rgba(10, 15, 28, 0.72);',
                '  backdrop-filter: blur(24px);',
                '  pointer-events: auto;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'backdrop-filter: blur(24px) di atas layar penuh sangat berat bagi GPU ponsel.',
                en: 'Large-radius backdrop-filter blur over full viewports taxes mobile GPUs heavily.',
              },
              explanation: {
                id: 'Scrim semi-transparan pekat tanpa backdrop-filter blur tetap kontras dan menjaga 60fps.',
                en: 'A clean semi-transparent scrim without blur preserves WCAG contrast at a locked 60fps.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `backdrop-filter: blur(24px);` yang menjadi bottleneck rendering.',
                en: 'Look at `backdrop-filter: blur(24px);` which causes heavy GPU compositing cost.',
              },
            },
            {
              id: 'web_u7_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metrik Core Web Vitals dengan apa yang diukurnya.',
                en: 'Match each Core Web Vital metric with what it measures.',
              },
              pairs: [
                { id: 'p1', left: 'LCP', right: { id: "Kecepatan tampil konten terbesar di layar", en: "Time until the largest visible element renders" } },
                { id: 'p2', left: 'CLS', right: { id: "Kestabilan tata letak dari pergeseran mendadak", en: "Visual stability against unexpected layout jumps" } },
                { id: 'p3', left: 'INP', right: { id: "Responsivitas antarmuka terhadap interaksi klik", en: "Responsiveness latency after user taps or clicks" } },
              ],
              conceptHint: {
                id: 'L = Largest Paint, C = Cumulative Shift, I = Interaction to Next Paint.',
                en: 'L = Largest Paint, C = Cumulative Shift, I = Interaction to Next Paint.',
              },
              explanation: {
                id: 'Mengoptimalkan LCP, CLS, dan INP membuat aplikasi web terasa gesit seperti aplikasi native.',
                en: 'Optimizing LCP, CLS, and INP makes web apps feel as snappy as native apps.',
              },
              mistake_diagnosis: {
                id: 'INP mengukur jeda respons klik/ketuk, bukan pergeseran tata letak (CLS).',
                en: 'INP tracks interaction responsiveness, whereas CLS tracks layout stability.',
              },
            },
            {
              id: 'web_u7_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Aktifkan rendering tunda otomatis untuk daftar panjang bagian pelajaran di luar layar.',
                en: 'Enable automatic off-screen rendering skipping for long lesson lists.',
              },
              codeBefore: '.unit-card {\n  content-visibility: ',
              codeAfter: ';\n  contain-intrinsic-size: 280px;\n}',
              options: ['auto', 'lazy', 'skip', 'defer'],
              correctAnswer: 'auto',
              conceptHint: {
                id: 'Nilai standar content-visibility untuk melewati layout/paint elemen di luar layar adalah auto.',
                en: 'The standard content-visibility value skipping off-screen work is auto.',
              },
              explanation: {
                id: 'content-visibility: auto mempercepat render awal halaman dengan banyak unit belajar.',
                en: 'content-visibility: auto slashes initial rendering cost on long learning paths.',
              },
              mistake_diagnosis: {
                id: 'lazy dipakai di atribut HTML loading; properti CSS content-visibility memakai auto.',
                en: 'lazy is for HTML loading attributes; CSS content-visibility takes auto.',
              },
            },
          ],
        },
        {
          id: 'web_u7_l2',
          title: { id: 'Responsive Mobile-First & Safe Area', en: 'Mobile-First Responsiveness & Safe Area' },
          subtitle: {
            id: 'Merancang layout bebas overflow 360px hingga 1440px memakai env(safe-area-inset) dan touch-action.',
            en: 'Design overflow-free 360px to 1440px layouts with env(safe-area-inset) and touch-action.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'web_u7_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun padding bawah yang selalu minimal 16px atau mengikuti safe-area perangkat mobile.',
                en: 'Arrange the bottom padding respecting mobile safe-area insets with a 16px floor.',
              },
              blocks: ['padding-bottom:', 'max(', '16px,', 'env(safe-area-inset-bottom)', ');'],
              correctOrder: ['padding-bottom:', 'max(', '16px,', 'env(safe-area-inset-bottom)', ');'],
              conceptHint: {
                id: 'Fungsi max() memilih nilai terbesar antara 16px dan env(safe-area-inset-bottom).',
                en: 'max() picks whichever is larger between 16px and env(safe-area-inset-bottom).',
              },
              explanation: {
                id: 'Pola ini mencegah tombol utama terpotong home indicator iPhone sekaligus tetap lega di desktop.',
                en: 'This protects bottom CTAs from phone home bars while keeping balanced spacing on desktop.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah padding-bottom: max( 16px, env(safe-area-inset-bottom) );.',
                en: 'The valid rule is padding-bottom: max( 16px, env(safe-area-inset-bottom) );.',
              },
            },
            {
              id: 'web_u7_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan aturan CSS pada tombol agar ketukan cepat di layar sentuh tidak memicu zoom ganda.',
                en: 'Add the CSS touch-action value eliminating double-tap zoom delay on interactive buttons.',
              },
              codeBefore: 'button {\n  touch-action: ',
              codeAfter: ';\n}',
              options: ['manipulation', 'fast', 'click-only', 'instant'],
              correctAnswer: 'manipulation',
              conceptHint: {
                id: 'touch-action: manipulation mengizinkan gulir/pinch namun menonaktifkan delay double-tap zoom.',
                en: 'touch-action: manipulation allows panning/pinch while removing double-tap zoom delay.',
              },
              explanation: {
                id: 'Tombol chip kode terasa jauh lebih responsif saat diketuk beruntun di ponsel.',
                en: 'Code chips feel noticeably snappier during rapid tapping on touchscreens.',
              },
              mistake_diagnosis: {
                id: 'Nilai standar CSS untuk respons sentuh cepat adalah manipulation.',
                en: 'The standard CSS keyword is touch-action: manipulation.',
              },
            },
            {
              id: 'web_u7_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat teks blok kode panjang merusak lebar halaman mobile.',
                en: 'Tap the line that prevents long code lines from scrolling cleanly inside a container.',
              },
              codeLines: [
                '.code-box {',
                '  max-width: 100%;',
                '  overflow-x: visible;',
                '  white-space: pre;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Kombinasi white-space: pre dengan overflow-x: visible akan meluber keluar layar.',
                en: 'white-space: pre paired with overflow-x: visible overflows past the viewport edge.',
              },
              explanation: {
                id: 'Ganti menjadi `overflow-x: auto;` agar kode panjang bisa digulir rapi di dalam kotaknya sendiri.',
                en: 'Use `overflow-x: auto;` so long code lines scroll neatly inside the code box.',
              },
              mistake_diagnosis: {
                id: 'Periksa baris `overflow-x: visible;` yang membiarkan konten meluber ke samping.',
                en: 'Look at `overflow-x: visible;` which lets wide code spill horizontally.',
              },
            },
            {
              id: 'web_u7_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti mobile UX dengan manfaat langsungnya.',
                en: 'Match each mobile UX CSS property with its direct benefit.',
              },
              pairs: [
                { id: 'p1', left: 'overscroll-behavior: contain', right: { id: "Mencegah scroll modal menyeret halaman belakang", en: "Prevents modal scroll from chaining to the background" } },
                { id: 'p2', left: 'min-height: 44px', right: { id: "Memenuhi ukuran minimal target sentuh jari", en: "Meets minimum comfortable finger tap height" } },
                { id: 'p3', left: 'scroll-margin-top: 80px', right: { id: "Memberi jarak aman di bawah sticky header", en: "Offsets scroll targets cleanly below sticky headers" } },
              ],
              conceptHint: {
                id: 'overscroll mengisolasi guliran, 44px untuk sentuhan, scroll-margin memberi jarak header.',
                en: 'overscroll traps scroll chaining, 44px aids tapping, scroll-margin clears sticky headers.',
              },
              explanation: {
                id: 'Detail kecil CSS ini membedakan web mobile yang terasa kasar dari aplikasi berkelas.',
                en: 'These subtle CSS details separate clunky mobile pages from polished app experiences.',
              },
              mistake_diagnosis: {
                id: 'scroll-margin-top khusus untuk jarak posisi tujuan saat scrollIntoView di bawah sticky bar.',
                en: 'scroll-margin-top specifically offsets scrollIntoView below sticky headers.',
              },
            },
            {
              id: 'web_u7_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tambahkan properti CSS agar kata atau URL super panjang mematahkan baris tanpa meluber.',
                en: 'Add the CSS property allowing very long words or URLs to wrap inside narrow containers.',
              },
              codeBefore: '.tooltip-text {\n  overflow-wrap: ',
              codeAfter: ';\n}',
              options: ['anywhere', 'overflow', 'nowrap', 'clip'],
              correctAnswer: 'anywhere',
              conceptHint: {
                id: 'overflow-wrap: anywhere atau break-word mencegah teks menembus batas kartu kecil.',
                en: 'overflow-wrap: anywhere or break-word prevents long tokens from escaping narrow cards.',
              },
              explanation: {
                id: 'overflow-wrap: anywhere memastikan tooltip 320px di ponsel tetap rapi tanpa scroll samping.',
                en: 'overflow-wrap: anywhere keeps narrow mobile tooltips clean with zero horizontal spill.',
              },
              mistake_diagnosis: {
                id: 'nowrap justru melarang pematahan baris; gunakan anywhere.',
                en: 'nowrap forbids line breaks; use anywhere to wrap safely.',
              },
            },
          ],
        },
        {
          id: 'web_u7_l3',
          title: { id: 'Arsitektur Design System & Token', en: 'Design System & Token Architecture' },
          subtitle: {
            id: 'Memisahkan token primitif, token semantik, dan komponen tonal yang konsisten di semua tema.',
            en: 'Separate primitive tokens, semantic tokens, and tonal surfaces consistent across themes.',
          },
          xpReward: 45,
          gemReward: 18,
          questions: [
            {
              id: 'web_u7_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemetaan token semantik --surface-card yang merujuk token primitif --slate-900.',
                en: 'Arrange the semantic token --surface-card referencing primitive --slate-900.',
              },
              blocks: ['--surface-card:', 'var(', '--slate-900', ')', ';'],
              correctOrder: ['--surface-card:', 'var(', '--slate-900', ')', ';'],
              conceptHint: {
                id: 'Token semantik mengambil nilainya dari token primitif menggunakan var().',
                en: 'Semantic tokens alias primitive tokens through var().',
              },
              explanation: {
                id: 'Pemisahan token semantik memungkinkan pergantian seluruh preset tema tanpa menyentuh komponen.',
                en: 'Semantic aliasing lets you swap entire theme presets without editing component CSS.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah --surface-card: var( --slate-900 );.',
                en: 'The valid declaration is --surface-card: var( --slate-900 );.',
              },
            },
            {
              id: 'web_u7_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih fitur font-variant-numeric agar angka XP dan timer tidak bergeser lebar saat berubah.',
                en: 'Choose the font-variant-numeric value keeping XP counters aligned without width jitter.',
              },
              codeBefore: '.xp-counter {\n  font-variant-numeric: ',
              codeAfter: ';\n}',
              options: ['tabular-nums', 'mono-nums', 'fixed-digits', 'equal-nums'],
              correctAnswer: 'tabular-nums',
              conceptHint: {
                id: 'Nilai standar CSS untuk lebar digit seragam seperti tabel adalah tabular-nums.',
                en: 'The standard CSS value giving every digit equal table width is tabular-nums.',
              },
              explanation: {
                id: 'tabular-nums menjaga penghitung skor, langkah tur (1/6), dan progres tetap stabil tanpa gemetar.',
                en: 'tabular-nums keeps counters, tour step badges (1/6), and scores rock-steady.',
              },
              mistake_diagnosis: {
                id: 'mono-nums dan fixed-digits bukan nilai CSS valid; gunakan tabular-nums.',
                en: 'mono-nums and fixed-digits are invalid; use tabular-nums.',
              },
            },
            {
              id: 'web_u7_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mengunci warna teks secara hardcoded sehingga tidak terbaca pada mode terang.',
                en: 'Tap the line hardcoding white text, breaking readability when switching to light mode.',
              },
              codeLines: [
                '.banner {',
                '  background: var(--surface-tonal);',
                '  color: #ffffff;',
                '  border: 1px solid var(--border-subtle);',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Latar memakai token adaptif var(--surface-tonal), tetapi warna teks dikunci putih murni #ffffff.',
                en: 'Background adapts via var(--surface-tonal), while text is hardcoded to pure white #ffffff.',
              },
              explanation: {
                id: 'Ganti `color: #ffffff;` menjadi `color: var(--on-surface);` agar kontras WCAG AA terjaga di semua tema.',
                en: 'Use `color: var(--on-surface);` so WCAG AA contrast holds across light and dark themes.',
              },
              mistake_diagnosis: {
                id: 'Baris `color: #ffffff;` akan menyatu dengan latar terang di tema light.',
                en: '`color: #ffffff;` disappears against light tonal surfaces in light mode.',
              },
            },
            {
              id: 'web_u7_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan lapisan token Material 3 tonal dengan perannya.',
                en: 'Match each Material 3 tonal surface role with its purpose.',
              },
              pairs: [
                { id: 'p1', left: '--bg-canvas', right: { id: "Latar utama halaman di lapisan paling bawah", en: "Base page background on the lowest visual layer" } },
                { id: 'p2', left: '--surface-elevated', right: { id: "Kartu interaktif dengan kontras tonal lembut", en: "Interactive card with subtle tonal separation" } },
                { id: 'p3', left: '--on-accent', right: { id: "Warna teks kontras tinggi di atas tombol aksen", en: "High-contrast foreground text atop accent fills" } },
              ],
              conceptHint: {
                id: 'canvas untuk latar dasar, elevated untuk kartu, on-accent untuk teks di atas warna aksen.',
                en: 'canvas is the base background, elevated is cards, on-accent sits atop accent fills.',
              },
              explanation: {
                id: 'Pasangan warna surface dan on-surface menjamin keterbacaan konsisten di setiap preset warna.',
                en: 'Pairing surface and on-surface tokens guarantees readability across every color preset.',
              },
              mistake_diagnosis: {
                id: '--on-accent selalu berarti warna teks atau ikon yang berdiri di atas latar aksen.',
                en: '--on-accent specifically styles foreground text/icons placed on accent buttons.',
              },
            },
            {
              id: 'web_u7_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Atur lebar maksimum kolom baca agar panjang baris tetap nyaman 60 sampai 70 karakter.',
                en: 'Cap paragraph line length to a comfortable 65-character measure using a CSS unit.',
              },
              codeBefore: '.lesson-copy {\n  max-width: 65',
              codeAfter: ';\n}',
              options: ['ch', 'px', 'vw', 'vh'],
              correctAnswer: 'ch',
              conceptHint: {
                id: 'Satuan karakter CSS yang setara lebar angka "0" adalah ch.',
                en: 'The CSS character unit equal to the width of the "0" glyph is ch.',
              },
              explanation: {
                id: 'max-width: 65ch secara otomatis mengikuti ukuran font untuk kenyamanan baca optimal.',
                en: 'max-width: 65ch scales naturally with font size for optimal reading ergonomics.',
              },
              mistake_diagnosis: {
                id: '65px terlalu sempit; gunakan 65ch untuk batas jumlah karakter per baris.',
                en: '65px is tiny; use 65ch for an ideal character-count line measure.',
              },
            },
          ],
        },
        {
          id: 'web_u7_l4',
          title: { id: 'Ujian Final HTML & CSS: Master Frontend UI', en: 'HTML & CSS Final Boss: Frontend UI Master' },
          subtitle: {
            id: 'Tantangan pamungkas menggabungkan semantik, Grid, Container Queries, aksesibilitas, dan performa 60fps.',
            en: 'Ultimate challenge combining semantics, Grid, Container Queries, accessibility, and 60fps performance.',
          },
          xpReward: 100,
          gemReward: 40,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'web_u7_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun grid responsif tanpa media query yang membagi kartu minimal 260px.',
                en: 'Arrange the media-query-free responsive CSS Grid with 260px minimum columns.',
              },
              blocks: ['grid-template-columns:', 'repeat(', 'auto-fit,', 'minmax(260px, 1fr)', ');'],
              correctOrder: ['grid-template-columns:', 'repeat(', 'auto-fit,', 'minmax(260px, 1fr)', ');'],
              livePreviewHtml:
                '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;padding:12px;background:#0f172a;border-radius:12px;color:#f8fafc;font-family:sans-serif;font-size:12px;font-weight:700;text-align:center"><div style="background:#1e293b;border:1px solid #38bdf8;border-radius:10px;padding:10px">Unit 6</div><div style="background:#1e293b;border:1px solid #f59e0b;border-radius:10px;padding:10px">Final Boss</div></div>',
              conceptHint: {
                id: 'Gunakan pola repeat(auto-fit, minmax(260px, 1fr)).',
                en: 'Use the repeat(auto-fit, minmax(260px, 1fr)) pattern.',
              },
              explanation: {
                id: 'Tata letak kartu langsung beradaptasi mulus dari 1 kolom mobile hingga multi-kolom desktop.',
                en: 'Cards adapt seamlessly from a 1-column phone stack to multi-column desktop grids.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah grid-template-columns: repeat( auto-fit, minmax(260px, 1fr) );.',
                en: 'The valid CSS declaration is grid-template-columns: repeat( auto-fit, minmax(260px, 1fr) );.',
              },
            },
            {
              id: 'web_u7_l4_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lindungi elemen modal agar latar warna teks selalu adaptif dan kontras terhadap aksen.',
                en: 'Complete the semantic CSS token ensuring text stays readable across every theme.',
              },
              codeBefore: '.cta-pill {\n  background: var(--accent);\n  color: ',
              codeAfter: ';\n}',
              options: ['var(--on-accent)', '#000000', 'transparent', 'inherit'],
              correctAnswer: 'var(--on-accent)',
              conceptHint: {
                id: 'Pasangkan --accent dengan token foreground yang sesuai agar kontras WCAG AA terjamin.',
                en: 'Pair --accent with its matching foreground token to guarantee WCAG AA contrast.',
              },
              explanation: {
                id: 'var(--on-accent) otomatis memilih teks gelap atau terang tergantung kecerahan warna aksen.',
                en: 'var(--on-accent) automatically adapts foreground contrast to each accent palette.',
              },
              mistake_diagnosis: {
                id: '#000000 bisa sulit dibaca di atas aksen biru gelap; gunakan var(--on-accent).',
                en: 'Hardcoded #000000 fails contrast on deep accents; use var(--on-accent).',
              },
            },
            {
              id: 'web_u7_l4_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris animasi yang memicu layout reflow setiap frame sehingga menurunkan fps.',
                en: 'Find the animation line causing per-frame layout reflow and dropping frame rate.',
              },
              codeLines: [
                '@keyframes slideIn {',
                '  from { opacity: 0; margin-left: 32px; }',
                '  to { opacity: 1; margin-left: 0; }',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Menganimasikan margin-left memicu reflow layout; ganti dengan transform: translateX(32px).',
                en: 'Animating margin-left triggers layout reflow; use transform: translateX(32px) instead.',
              },
              explanation: {
                id: 'Menggunakan transform: translateX() dan opacity menjaga animasi 100% GPU-accelerated pada 60fps.',
                en: 'Switching margin-left to transform: translateX() keeps the animation GPU-composited at 60fps.',
              },
              mistake_diagnosis: {
                id: 'Periksa properti `margin-left: 32px;` yang memaksa kalkulasi ulang layout.',
                en: 'Look at `margin-left: 32px;` which triggers expensive layout recalculations.',
              },
            },
            {
              id: 'web_u7_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan praktik terbaik UI produksi dengan dampaknya.',
                en: 'Match each production UI best practice with its user-facing outcome.',
              },
              pairs: [
                { id: 'p1', left: 'prefers-reduced-motion: reduce', right: { id: "Menghormati preferensi kenyamanan gerak OS", en: "Honors OS reduced-motion accessibility settings" } },
                { id: 'p2', left: 'env(safe-area-inset-bottom)', right: { id: "Menghindari tabrakan tombol dengan bar gestur", en: "Keeps bottom actions clear of mobile gesture bars" } },
                { id: 'p3', left: 'font-variant-numeric: tabular-nums', right: { id: "Menstabilkan lebar angka penghitung XP", en: "Prevents horizontal jitter on changing XP digits" } },
              ],
              conceptHint: {
                id: 'reduced-motion untuk gerak, safe-area untuk ponsel modern, tabular-nums untuk angka.',
                en: 'reduced-motion respects motion settings, safe-area clears gestures, tabular-nums stabilizes numbers.',
              },
              explanation: {
                id: 'Menggabungkan aksesibilitas, responsivitas, dan 60fps adalah standar aplikasi web modern.',
                en: 'Combining accessibility, responsive care, and 60fps polish defines top-tier web UI.',
              },
              mistake_diagnosis: {
                id: 'tabular-nums mencegah angka bergetar secara horizontal, bukan mengatur safe-area.',
                en: 'tabular-nums stabilizes numeric widths rather than offsetting mobile safe areas.',
              },
            },
            {
              id: 'web_u7_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi atribut tombol ikon penutup modal agar terbaca jelas oleh teknologi bantu.',
                en: 'Complete the accessible attribute on an icon-only close button.',
              },
              codeBefore: '<button type="button" ',
              codeAfter: '="Tutup dialog">X</button>',
              options: ['aria-label', 'alt', 'data-name', 'placeholder'],
              correctAnswer: 'aria-label',
              conceptHint: {
                id: 'alt hanya untuk <img>; tombol memakai atribut ARIA untuk label aksesibel.',
                en: 'alt belongs only on <img>; interactive buttons use an ARIA label attribute.',
              },
              explanation: {
                id: 'aria-label="Tutup dialog" memberi konteks jelas tanpa mengubah tampilan minimalis tombol.',
                en: 'aria-label="Tutup dialog" gives screen readers clear intent without altering visual minimalism.',
              },
              mistake_diagnosis: {
                id: 'Atribut alt tidak valid pada elemen <button>; gunakan aria-label.',
                en: 'alt is invalid on <button>; use aria-label instead.',
              },
            },
            {
              id: 'web_u7_l4_q6',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan :focus-visible agar tombol memiliki ring fokus kontras saat diakses keyboard.',
                en: 'Arrange the :focus-visible rule giving buttons a clear keyboard focus ring.',
              },
              blocks: ['button:focus-visible', '{', 'outline:', '2px solid var(--accent);', '}'],
              correctOrder: ['button:focus-visible', '{', 'outline:', '2px solid var(--accent);', '}'],
              conceptHint: {
                id: 'Gunakan button:focus-visible diikuti blok outline 2px solid var(--accent).',
                en: 'Use button:focus-visible followed by outline: 2px solid var(--accent);.',
              },
              explanation: {
                id: 'outline tidak menggeser ukuran kotak seperti border sehingga bebas layout shift.',
                en: 'outline never shifts box dimensions like border, keeping focus indicators shift-free.',
              },
              mistake_diagnosis: {
                id: 'Urutannya adalah button:focus-visible { outline: 2px solid var(--accent); }.',
                en: 'The valid CSS rule is button:focus-visible { outline: 2px solid var(--accent); }.',
              },
            },
          ],
        },
      ],
    },
  ],
};

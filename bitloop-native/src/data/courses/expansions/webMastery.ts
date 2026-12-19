import { CourseMasteryPack } from './composeCourse';

export const webMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Aksesibilitas ARIA, Motion 60fps & Audit UI',
    en: 'ARIA Accessibility, 60fps Motion & UI Audits',
  },
  subtitle: {
    id: '12 Unit lengkap: dari HTML5 semantik & Box Model hingga Flexbox, Grid, Container Queries, :has(), Cascade Layers, dan Ujian Final.',
    en: '12 complete units: from semantic HTML5 & Box Model to Flexbox, Grid, Container Queries, :has(), Cascade Layers, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    web_u1_l1: [
      {
        id: 'web_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik elemen heading utama HTML5 yang menampilkan teks "Bitloop".',
          en: 'Type the primary HTML5 heading element displaying "Bitloop".',
        },
        placeholder: '<h1>Bitloop</h1>',
        acceptedAnswers: ['<h1>Bitloop</h1>'],
        helperChips: ['<h1>', '</h1>', 'Bitloop', '<p>', '</p>'],
        conceptHint: {
          id: 'Heading level tertinggi memakai tag pembuka <h1> dan penutup </h1>.',
          en: 'The top-level heading uses opening <h1> and closing </h1> tags.',
        },
        explanation: {
          id: '<h1>Bitloop</h1> menandai judul utama halaman bagi pengguna dan pembaca layar.',
          en: '<h1>Bitloop</h1> marks the primary page heading for users and screen readers.',
        },
      },
      {
        id: 'web_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Bagaimana tampilan tautan berikut ketika dibuka di browser?',
          en: 'How does this HTML anchor element behave when rendered?',
        },
        codeSnippet: '<a href="#materi">Lompat ke Materi</a>',
        options: [
          'Menggulir ke elemen dengan id="materi"',
          'Membuka tab browser baru',
          'Mengunduh file bernama materi',
          'Menampilkan tombol nonaktif',
        ],
        correctAnswer: 'Menggulir ke elemen dengan id="materi"',
        conceptHint: {
          id: 'Tanda pagar (#) di dalam href merujuk pada atribut id elemen di halaman yang sama.',
          en: 'A hash (#) inside href targets an element id on the same page.',
        },
        explanation: {
          id: 'Fragment identifier #materi mengarahkan viewport browser langsung ke elemen ber-id="materi".',
          en: 'The #materi fragment scrolls the browser directly to the element with id="materi".',
        },
      },
    ],
    web_u1_l2: [
      {
        id: 'web_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Evaluasi pernyataan mengenai atribut alt pada elemen gambar HTML.',
          en: 'Evaluate this statement about the alt attribute on HTML images.',
        },
        statement: {
          id: 'Atribut alt membantu pembaca layar menjelaskan gambar serta tampil saat gambar gagal dimuat.',
          en: 'The alt attribute helps screen readers describe images and appears as fallback if loading fails.',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'Aksesibilitas web mewajibkan alt deskriptif (atau alt="" untuk gambar dekoratif murni).',
          en: 'Web accessibility relies on descriptive alt text (or alt="" for purely decorative images).',
        },
        explanation: {
          id: 'Benar! Atribut alt adalah standar wajib HTML semantik untuk aksesibilitas dan keandalan tampilan.',
          en: 'True! The alt attribute is essential for semantic HTML accessibility and resilient UI.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'web_u11',
      title: {
        id: 'CSS Modern: :has(), Subgrid & Cascade Layers',
        en: 'Modern CSS: :has(), Subgrid & Cascade Layers',
      },
      description: {
        id: 'Kuasai selektor induk :has(), penyelarasan kartu dengan subgrid, @layer tanpa !important, dan CSS Nesting native.',
        en: 'Master the :has() parent selector, aligned cards with subgrid, !important-free @layer, and native CSS Nesting.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 11: CSS Modern',
          en: 'HTML & CSS Unit 11 Cheat Sheet: Modern CSS',
        },
        rules: [
          {
            title: { id: 'Selektor Relasional :has()', en: 'Relational :has() Selector' },
            description: {
              id: 'Gayakan elemen induk berdasarkan keberadaan atau status elemen anak di dalamnya.',
              en: 'Style a parent element based on the presence or state of its descendants.',
            },
            syntax: '.card:has(input:checked) {\n  border-color: var(--app-accent);\n}',
          },
          {
            title: { id: 'Cascade Layers (@layer)', en: 'Cascade Layers (@layer)' },
            description: {
              id: 'Atur urutan prioritas gaya (base, components, utilities) secara deterministik tanpa perang spesifisitas.',
              en: 'Control style precedence (base, components, utilities) deterministically without specificity wars.',
            },
            syntax: '@layer base, components, utilities;\n@layer utilities { .hidden { display: none; } }',
          },
          {
            title: { id: 'CSS Subgrid', en: 'CSS Subgrid' },
            description: {
              id: 'Izinkan elemen anak mewarisi jalur track grid milik induk agar judul dan tombol sejajar rapi.',
              en: 'Let child grids inherit parent tracks so card headings and footers align cleanly.',
            },
            syntax: '.card { display: grid; grid-template-rows: subgrid; grid-row: span 3; }',
          },
        ],
        exampleTitle: { id: 'Kartu Interaktif dengan :has()', en: 'Interactive Card with :has()' },
        exampleCode:
          '.option-card:has(input:focus-visible) {\n  outline: 2px solid var(--app-accent);\n  outline-offset: 2px;\n}',
      },
      lessons: [
        {
          id: 'web_u11_l1',
          title: { id: 'Selektor :has() & :is() / :where()', en: ':has(), :is() & :where() Selectors' },
          subtitle: {
            id: 'Menulis selektor induk tanpa JavaScript dan mengendalikan spesifisitas secara presisi.',
            en: 'Write parent selectors without JavaScript and control specificity cleanly.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'web_u11_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik selektor CSS untuk memilih elemen .card yang di dalamnya terdapat tag img.',
                en: 'Type the CSS selector matching a .card element that contains an img tag.',
              },
              placeholder: '.card:has(img)',
              acceptedAnswers: ['.card:has(img)'],
              helperChips: ['.card', ':has', '(', 'img', ')'],
              conceptHint: {
                id: 'Gunakan pseudo-class relasional :has(...) menempel pada .card.',
                en: 'Attach the relational :has(...) pseudo-class directly to .card.',
              },
              explanation: {
                id: '.card:has(img) mencocokkan kartu hanya jika ia memiliki elemen gambar di dalamnya.',
                en: '.card:has(img) styles a card only when it contains an img descendant.',
              },
            },
            {
              id: 'web_u11_l1_q2',
              type: 'predict_output',
              prompt: {
                id: 'Berapa nilai spesifisitas yang disumbangkan oleh selektor :where(#hero .title)?',
                en: 'How much specificity does :where(#hero .title) contribute?',
              },
              codeSnippet: ':where(#hero .title) { color: gray; }',
              options: ['(0, 0, 0) alias nol', '(1, 1, 0)', '(0, 1, 0)', '(1, 0, 0)'],
              correctAnswer: '(0, 0, 0) alias nol',
              conceptHint: {
                id: 'Keunggulan utama :where() adalah spesifisitasnya selalu 0 sehingga mudah ditimpa.',
                en: 'The key trait of :where() is always having zero specificity so overrides stay effortless.',
              },
              explanation: {
                id: ':where() selalu memiliki spesifisitas (0, 0, 0), berbeda dengan :is() yang mengambil spesifisitas tertinggi argumennya.',
                en: ':where() always has (0, 0, 0) specificity, unlike :is() which adopts its highest-specificity argument.',
              },
            },
            {
              id: 'web_u11_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai pseudo-class :focus-visible.',
                en: 'Evaluate this statement about the :focus-visible pseudo-class.',
              },
              statement: {
                id: ':focus-visible menampilkan ring fokus saat navigasi keyboard tanpa memunculkan garis kotak mengganggu saat klik mouse biasa pada tombol.',
                en: ':focus-visible shows focus rings for keyboard navigation without distracting rings on standard mouse clicks.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Browser menerapkan heuristik modalitas input pada :focus-visible.',
                en: 'Browsers apply input modality heuristics for :focus-visible.',
              },
              explanation: {
                id: 'Benar! :focus-visible menjaga aksesibilitas keyboard tetap jelas sekaligus menjaga estetika klik.',
                en: 'True! :focus-visible preserves crisp keyboard accessibility while keeping pointer clicks clean.',
              },
            },
            {
              id: 'web_u11_l1_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA kegunaan praktis dari selektor :has() di CSS modern.',
                en: 'Select ALL practical uses of the :has() selector in modern CSS.',
              },
              options: [
                { id: 'a', label: { id: 'Menyorot kartu form ketika input di dalamnya :invalid', en: 'Highlighting a form card when an inner input is :invalid' } },
                { id: 'b', label: { id: 'Mengubah grid layout bila kartu punya elemen gambar', en: 'Switching grid layout when a card contains an image' } },
                { id: 'c', label: { id: 'Mengirim permintaan HTTP POST ke server', en: 'Sending an HTTP POST request to a server' } },
                { id: 'd', label: { id: 'Mengunci scroll body saat modal dialog[open] aktif', en: 'Locking body scroll when dialog[open] is active' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'CSS :has() hanya mengatur tampilan relasional di DOM, bukan komunikasi jaringan.',
                en: 'CSS :has() handles relational DOM styling, not network requests.',
              },
              explanation: {
                id: ':has() menggantikan banyak kode JS untuk styling berbasis status anak seperti validasi form dan modal.',
                en: ':has() replaces many JS class toggles for child-driven states like form validation and open dialogs.',
              },
            },
            {
              id: 'web_u11_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi selektor ringkas agar h1, h2, dan h3 di dalam article mendapat jarak baris sama.',
                en: 'Fill in the grouping pseudo-class to style h1, h2, and h3 inside article concisely.',
              },
              codeBefore: 'article :',
              codeAfter: '(h1, h2, h3) { line-height: 1.25; }',
              options: ['is', 'has', 'not', 'nth'],
              correctAnswer: 'is',
              conceptHint: {
                id: 'Pseudo-class dua huruf ini mencocokkan daftar selektor di dalamnya.',
                en: 'This two-letter pseudo-class matches any selector in its argument list.',
              },
              explanation: {
                id: 'article :is(h1, h2, h3) jauh lebih ringkas daripada mengulang article h1, article h2, article h3.',
                en: 'article :is(h1, h2, h3) avoids repeating the ancestor prefix for every heading level.',
              },
            },
          ],
        },
        {
          id: 'web_u11_l2',
          title: { id: 'Cascade Layers (@layer) & Nesting', en: 'Cascade Layers (@layer) & Nesting' },
          subtitle: {
            id: 'Mengatur urutan prioritas stylesheet secara bersih dan memakai CSS Nesting native.',
            en: 'Organize stylesheet priority cleanly and use native CSS Nesting.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'web_u11_l2_q1',
              type: 'predict_output',
              prompt: {
                id: 'Warna teks apa yang menang pada urutan deklarasi @layer berikut?',
                en: 'Which text color wins given this @layer order declaration?',
              },
              codeSnippet: '@layer base, theme;\n@layer theme { .btn { color: green; } }\n@layer base { #main .btn { color: red; } }',
              options: ['green', 'red', 'black', 'transparent'],
              correctAnswer: 'green',
              conceptHint: {
                id: 'Layer yang dideklarasikan lebih belakangan (theme) selalu mengalahkan layer sebelumnya (base), terlepas dari spesifisitas #main!',
                en: 'Later-declared layers (theme) always beat earlier layers (base), regardless of #main specificity!',
              },
              explanation: {
                id: 'Karena theme berada setelah base di @layer base, theme;, warna green menang walau spesifisitas base lebih tinggi.',
                en: 'Because theme follows base in @layer base, theme;, green wins even against an ID selector in base.',
              },
            },
            {
              id: 'web_u11_l2_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi urutan tiga cascade layer: reset, components, utilities.',
                en: 'Type the cascade layer order statement for reset, components, and utilities.',
              },
              placeholder: '@layer reset, components, utilities;',
              acceptedAnswers: ['@layer reset, components, utilities;'],
              helperChips: ['@layer', 'reset', 'components', 'utilities', ',', ';'],
              conceptHint: {
                id: 'Awali dengan @layer diikuti nama layer dipisahkan koma dan diakhiri titik koma.',
                en: 'Begin with @layer followed by comma-separated layer names and a semicolon.',
              },
              explanation: {
                id: 'Menetapkan urutan layer di baris pertama CSS memastikan prioritas tetap konsisten di seluruh aplikasi.',
                en: 'Declaring layer order at the top of CSS locks in deterministic cascade priority across the app.',
              },
            },
            {
              id: 'web_u11_l2_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai aturan CSS yang berada di luar @layer (unlayered).',
                en: 'Evaluate this statement about unlayered CSS rules alongside @layer.',
              },
              statement: {
                id: 'Aturan CSS biasa di luar @layer memiliki prioritas lebih tinggi daripada aturan di dalam @layer (untuk deklarasi normal).',
                en: 'Unlayered normal CSS rules take precedence over rules declared inside any @layer.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Gaya unlayered diperlakukan seolah-olah berada di lapisan paling akhir.',
                en: 'Unlayered styles behave as an implicit final layer with highest normal precedence.',
              },
              explanation: {
                id: 'Benar! Inilah sebabnya reset dan framework ditaruh di @layer agar override kustom mudah menimpanya.',
                en: 'True! Placing base resets in @layer ensures app overrides win cleanly without !important.',
              },
            },
            {
              id: 'web_u11_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi simbol nesting CSS native untuk merujuk pada selektor induk .button saat hover.',
                en: 'Fill in the native CSS nesting selector referencing parent .button on hover.',
              },
              codeBefore: '.button {\n  opacity: 0.9;\n  ',
              codeAfter: ':hover { opacity: 1; }\n}',
              options: ['&', '$', '@', '^'],
              correctAnswer: '&',
              conceptHint: {
                id: 'Simbol ampersand merepresentasikan selektor pembungkusnya.',
                en: 'The ampersand represents the enclosing parent selector.',
              },
              explanation: {
                id: '&:hover di dalam .button sama persis dengan .button:hover secara native di browser modern.',
                en: '&:hover inside .button natively resolves to .button:hover in modern browsers.',
              },
            },
            {
              id: 'web_u11_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur CSS modern dengan manfaat utamanya.',
                en: 'Match each modern CSS feature to its main benefit.',
              },
              pairs: [
                { id: 'p1', left: '@layer', right: { id: 'Mengatur urutan cascade tanpa !important', en: 'Controls cascade order without !important' } },
                { id: 'p2', left: ':has()', right: { id: 'Gayakan induk berdasarkan status anak', en: 'Styles parent based on child state' } },
                { id: 'p3', left: ':where()', right: { id: 'Kelompok selektor berspesifisitas nol', en: 'Zero-specificity selector grouping' } },
                { id: 'p4', left: 'subgrid', right: { id: 'Anak mewarisi ukuran track grid induk', en: 'Child inherits parent grid tracks' } },
              ],
              conceptHint: {
                id: 'Keempat fitur ini membuat CSS berskala besar tetap rapi dan mudah dipelihara.',
                en: 'These four features keep large CSS codebases predictable and maintainable.',
              },
              explanation: {
                id: 'Menguasai @layer, :has(), :where(), dan subgrid menghilangkan ketergantungan pada hack lama.',
                en: 'Mastering @layer, :has(), :where(), and subgrid removes legacy layout and specificity hacks.',
              },
            },
          ],
        },
        {
          id: 'web_u11_l3',
          title: { id: 'Subgrid, Logical Properties & clamp()', en: 'Subgrid, Logical Properties & clamp()' },
          subtitle: {
            id: 'Tipografi cair responsif, properti logis inline/block, dan kartu sejajar sempurna.',
            en: 'Fluid responsive typography, logical inline/block spacing, and aligned subgrid cards.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'web_u11_l3_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi CSS agar ukuran font cair minimal 1rem, ideal 2vw, maksimal 2rem.',
                en: 'Type the CSS declaration for fluid font-size: min 1rem, preferred 2vw, max 2rem.',
              },
              placeholder: 'font-size: clamp(1rem, 2vw, 2rem);',
              acceptedAnswers: ['font-size: clamp(1rem, 2vw, 2rem);', 'font-size: clamp(1rem, 2vw, 2rem)'],
              helperChips: ['font-size:', 'clamp', '(', '1rem', '2vw', '2rem', ',', ')', ';'],
              conceptHint: {
                id: 'Urutan argumen clamp adalah (minimum, ideal, maksimum).',
                en: 'clamp takes arguments in the order (min, preferred, max).',
              },
              explanation: {
                id: 'clamp(1rem, 2vw, 2rem) membuat teks membesar mulus di desktop tanpa terlalu kecil di ponsel.',
                en: 'clamp(1rem, 2vw, 2rem) scales typography smoothly across phones and desktops without breakpoints.',
              },
            },
            {
              id: 'web_u11_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti logis CSS yang mengatur padding kiri dan kanan sekaligus (adaptif LTR/RTL).',
                en: 'Fill in the logical CSS property setting horizontal start and end padding at once.',
              },
              codeBefore: '.pill { ',
              codeAfter: ': 16px; }',
              options: ['padding-inline', 'padding-block', 'padding-horizontal', 'padding-x'],
              correctAnswer: 'padding-inline',
              conceptHint: {
                id: 'Arah teks horizontal disebut sumbu inline, sedangkan vertikal disebut block.',
                en: 'The horizontal text axis is inline, while the vertical stacking axis is block.',
              },
              explanation: {
                id: 'padding-inline mengatur kiri-kanan pada bahasa LTR maupun RTL, sementara padding-block mengatur atas-bawah.',
                en: 'padding-inline controls start/end horizontally, while padding-block controls top/bottom.',
              },
            },
            {
              id: 'web_u11_l3_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai nilai grid-template-rows: subgrid.',
                en: 'Evaluate this statement about grid-template-rows: subgrid.',
              },
              statement: {
                id: 'Subgrid memungkinkan judul, isi, dan tombol footer pada beberapa kartu berdampingan sejajar horizontal meski panjang teks berbeda.',
                en: 'Subgrid keeps headings, bodies, and footers aligned across side-by-side cards even when text lengths differ.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Setiap kartu berbagi baris track yang sama dari kontainer grid induknya.',
                en: 'Sibling cards share the exact same row tracks defined by their parent grid.',
              },
              explanation: {
                id: 'Benar! Subgrid menyelesaikan masalah klasik tombol kartu tidak sejajar secara native.',
                en: 'True! Subgrid natively solves the classic misaligned card footer problem.',
              },
            },
            {
              id: 'web_u11_l3_q4',
              type: 'predict_output',
              prompt: {
                id: 'Berapa ukuran font efektif dari clamp(16px, 2vw, 24px) pada layar selebar 500px (2vw = 10px)?',
                en: 'What is the resolved font size of clamp(16px, 2vw, 24px) on a 500px viewport (2vw = 10px)?',
              },
              codeSnippet: 'h2 { font-size: clamp(16px, 2vw, 24px); }',
              options: ['16px', '10px', '24px', '20px'],
              correctAnswer: '16px',
              conceptHint: {
                id: 'Karena 10px lebih kecil dari batas minimum 16px, clamp menahannya di 16px.',
                en: 'Because 10px falls below the 16px minimum, clamp floors it at 16px.',
              },
              explanation: {
                id: 'clamp menjamin nilai tidak pernah turun di bawah batas minimum (16px) atau melewati maksimum (24px).',
                en: 'clamp guarantees the resolved value stays between min (16px) and max (24px).',
              },
            },
            {
              id: 'web_u11_l3_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun properti CSS agar elemen selalu mempertahankan rasio kotak 16 banding 9.',
                en: 'Arrange the CSS declaration locking an element to a 16 by 9 aspect ratio.',
              },
              blocks: ['16 / 9;', 'aspect-ratio:'],
              correctOrder: ['aspect-ratio:', '16 / 9;'],
              conceptHint: {
                id: 'Gunakan properti modern aspect-ratio dengan tanda garis miring.',
                en: 'Use the modern aspect-ratio property with a slash between width and height.',
              },
              explanation: {
                id: 'aspect-ratio: 16 / 9 mencegah layout shift (CLS) saat gambar atau video sedang dimuat.',
                en: 'aspect-ratio: 16 / 9 prevents Cumulative Layout Shift (CLS) while media loads.',
              },
            },
          ],
        },
        {
          id: 'web_u11_l4',
          title: { id: 'Ujian Unit 11: CSS Modern', en: 'Unit 11 Checkpoint: Modern CSS' },
          subtitle: {
            id: 'Selesaikan checkpoint :has(), @layer, subgrid, dan clamp() untuk membuka Unit 12.',
            en: 'Pass the :has(), @layer, subgrid, and clamp() checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil akhir clamp(14px, 4vw, 22px) ketika 4vw bernilai 32px di monitor lebar?',
                en: 'What does clamp(14px, 4vw, 22px) resolve to when 4vw equals 32px on a wide monitor?',
              },
              codeSnippet: 'p { font-size: clamp(14px, 4vw, 22px); }',
              options: ['22px', '32px', '14px', '18px'],
              correctAnswer: '22px',
              conceptHint: {
                id: '32px melewati batas atas 22px sehingga ditahan di batas maksimum.',
                en: '32px exceeds the 22px ceiling so clamp caps it at 22px.',
              },
              explanation: {
                id: 'clamp menahan nilai maksimum pada 22px agar teks tidak membengkak di layar ultra-lebar.',
                en: 'clamp caps the size at 22px so copy never balloons on ultrawide displays.',
              },
            },
            {
              id: 'web_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi CSS agar container grid anak mewarisi track baris dari induknya.',
                en: 'Type the CSS declaration making a child grid inherit row tracks from its parent.',
              },
              placeholder: 'grid-template-rows: subgrid;',
              acceptedAnswers: ['grid-template-rows: subgrid;', 'grid-template-rows: subgrid'],
              helperChips: ['grid-template-rows:', 'subgrid', ';'],
              conceptHint: {
                id: 'Gunakan nilai subgrid pada properti grid-template-rows.',
                en: 'Assign subgrid to the grid-template-rows property.',
              },
              explanation: {
                id: 'grid-template-rows: subgrid menyelaraskan isi vertikal antar kartu di dalam satu baris grid.',
                en: 'grid-template-rows: subgrid aligns vertical card sections cleanly across grid rows.',
              },
            },
            {
              id: 'web_u11_l4_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai margin-inline: auto; untuk memusatkan blok horizontal.',
                en: 'Evaluate this statement about margin-inline: auto; for horizontal centering.',
              },
              statement: {
                id: 'margin-inline: auto; memusatkan elemen blok secara horizontal tanpa menimpa margin-top atau margin-bottom.',
                en: 'margin-inline: auto; centers a block horizontally without overwriting margin-top or margin-bottom.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Shorthand margin: 0 auto menimpa margin vertikal, sedangkan margin-inline hanya menyentuh sumbu horizontal.',
                en: 'margin: 0 auto resets vertical margins, whereas margin-inline touches only the horizontal axis.',
              },
              explanation: {
                id: 'Benar! margin-inline: auto lebih aman dan ekspresif dibanding margin: 0 auto.',
                en: 'True! margin-inline: auto is cleaner and safer than margin: 0 auto.',
              },
            },
            {
              id: 'web_u11_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang merusak responsivitas lebar layar ponsel karena memberi lebar piksel kaku besar.',
                en: 'Tap the line that causes horizontal overflow on mobile screens with a rigid pixel width.',
              },
              codeLines: [
                '.panel {',
                '  width: 680px;',
                '  padding-inline: 16px;',
                '  border-radius: 16px;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Pada layar ponsel 390px, width: 680px pasti melebar keluar viewport.',
                en: 'On a 390px phone viewport, fixed width: 680px overflows horizontally.',
              },
              explanation: {
                id: 'Baris 2 seharusnya width: 100%; max-width: 680px; (atau width: min(100%, 680px);).',
                en: 'Line 2 should use width: 100%; max-width: 680px; (or width: min(100%, 680px);).',
              },
            },
            {
              id: 'web_u11_l4_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA pernyataan yang tepat tentang CSS modern.',
                en: 'Select ALL accurate statements about modern CSS.',
              },
              options: [
                { id: 'a', label: { id: ':where() selalu memiliki spesifisitas 0', en: ':where() always has zero specificity' } },
                { id: 'b', label: { id: '@layer menentukan prioritas sebelum perbandingan spesifisitas', en: '@layer resolves priority before specificity comparison' } },
                { id: 'c', label: { id: 'aspect-ratio mencegah loncatan layout saat gambar dimuat', en: 'aspect-ratio prevents layout shift while images load' } },
                { id: 'd', label: { id: 'margin-block mengatur margin kiri dan kanan', en: 'margin-block sets left and right margins' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'margin-block adalah sumbu vertikal (atas dan bawah), bukan kiri dan kanan.',
                en: 'margin-block controls top and bottom (vertical axis), not left and right.',
              },
              explanation: {
                id: ':where(), @layer, dan aspect-ratio memberi kendali penuh atas cascade dan stabilitas layout.',
                en: ':where(), @layer, and aspect-ratio give precise control over cascade and layout stability.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u12',
      title: {
        id: 'HTML Dialog, Design Tokens & Ujian Final Web',
        en: 'HTML Dialog, Design Tokens & Web Final Boss',
      },
      description: {
        id: 'Bangun modal semantik <dialog>, sistem design token kontras WCAG AA, dan taklukkan Ujian Final HTML & CSS.',
        en: 'Build semantic <dialog> modals, WCAG AA design token systems, and conquer the HTML & CSS Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 12: Design Tokens & Semantik',
          en: 'HTML & CSS Unit 12 Cheat Sheet: Design Tokens & Semantics',
        },
        rules: [
          {
            title: { id: 'Elemen Native <dialog> & <details>', en: 'Native <dialog> & <details>' },
            description: {
              id: 'Manfaatkan elemen HTML bawaan untuk modal fokus-terperangkap dan akordeon tanpa boilerplate berlebih.',
              en: 'Leverage built-in HTML elements for focus-trapped modals and accessible accordions.',
            },
            syntax: '<details>\n  <summary>Lihat Petunjuk</summary>\n  <p>Gunakan tag semantik.</p>\n</details>',
          },
          {
            title: { id: 'Preferensi Gerakan Pengguna', en: 'Reduced Motion Media Query' },
            description: {
              id: 'Selalu hormati prefers-reduced-motion: reduce agar pengguna sensitif tetap nyaman.',
              en: 'Always respect prefers-reduced-motion: reduce for motion-sensitive users.',
            },
            syntax: '@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; }\n}',
          },
          {
            title: { id: 'Target Sentuh & Kontras WCAG AA', en: 'Touch Targets & WCAG AA Contrast' },
            description: {
              id: 'Pastikan tombol minimal 44x44px dan rasio kontras teks normal minimal 4.5:1.',
              en: 'Keep buttons at least 44x44px and normal text contrast at least 4.5:1.',
            },
            syntax: 'button { min-width: 44px; min-height: 44px; }',
          },
        ],
        exampleTitle: { id: 'Token Tema Gelap & Terang', en: 'Dark & Light Theme Tokens' },
        exampleCode:
          ':root {\n  --surface: #ffffff;\n  --text: #1c1b1f;\n}\n[data-theme="dark"] {\n  --surface: #17171c;\n  --text: #f4f4f6;\n}',
      },
      lessons: [
        {
          id: 'web_u12_l1',
          title: { id: 'Elemen Interaktif Native HTML5', en: 'Native Interactive HTML5 Elements' },
          subtitle: {
            id: 'Menggunakan <dialog>, <details>, <summary>, dan atribut aria-live secara tepat.',
            en: 'Use <dialog>, <details>, <summary>, and aria-live regions accurately.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'web_u12_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun komponen akordeon native HTML5 tanpa JavaScript.',
                en: 'Arrange a zero-JavaScript native HTML5 accordion component.',
              },
              blocks: ['<summary>Buka FAQ</summary>', '<details>', '<p>Jawaban singkat.</p></details>'],
              correctOrder: ['<details>', '<summary>Buka FAQ</summary>', '<p>Jawaban singkat.</p></details>'],
              conceptHint: {
                id: 'Elemen <summary> adalah judul klik pertama di dalam <details>.',
                en: '<summary> acts as the clickable header inside <details>.',
              },
              explanation: {
                id: '<details> dan <summary> menyediakan akordeon aksesibel keyboard secara bawaan di semua browser.',
                en: '<details> and <summary> provide built-in keyboard-accessible accordions in all browsers.',
              },
            },
            {
              id: 'web_u12_l1_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik atribut ARIA pada banner notifikasi agar pembaca layar mengumumkannya dengan sopan.',
                en: 'Type the ARIA attribute making a status banner announce updates politely to screen readers.',
              },
              codePrefix: '<div role="status" ',
              codeSuffix: '>Tersimpan</div>',
              placeholder: 'aria-live="polite"',
              acceptedAnswers: ['aria-live="polite"', "aria-live='polite'"],
              helperChips: ['aria-live', '=', '"polite"', '"assertive"'],
              conceptHint: {
                id: 'Nilai polite menunggu pembaca layar selesai membaca kalimat saat ini.',
                en: 'The polite value waits for screen readers to finish the current utterance.',
              },
              explanation: {
                id: 'aria-live="polite" menyampaikan pesan status seperti umpan balik jawaban tanpa memotong kasar.',
                en: 'aria-live="polite" delivers status updates like answer feedback without jarring interruption.',
              },
            },
            {
              id: 'web_u12_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai tombol semantik <button> vs <div onClick>.',
                en: 'Evaluate this statement comparing semantic <button> vs <div onClick>.',
              },
              statement: {
                id: 'Elemen <button type="button"> otomatis mendukung fokus Tab, aktivasi Enter/Spasi, dan peran aksesibilitas tanpa kode tambahan.',
                en: 'A <button type="button"> automatically supports Tab focus, Enter/Space activation, and button ARIA role.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Elemen <div> tidak bisa difokuskan dengan Tab dan tidak bereaksi terhadap tombol Enter secara bawaan.',
                en: 'A plain <div> is not keyboard focusable and ignores Enter/Space by default.',
              },
              explanation: {
                id: 'Benar! Selalu pakai <button> untuk aksi dan <a href> untuk navigasi tautan.',
                en: 'True! Always use <button> for actions and <a href> for link navigation.',
              },
            },
            {
              id: 'web_u12_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi elemen HTML native untuk menampilkan jendela modal di top-layer browser.',
                en: 'Fill in the native HTML element for top-layer modal dialogs.',
              },
              codeBefore: '<',
              codeAfter: ' id="infoModal"><h2>Info</h2></dialog>',
              options: ['dialog', 'modal', 'popup', 'overlay'],
              correctAnswer: 'dialog',
              conceptHint: {
                id: 'Nama tagnya cocok dengan tag penutup </dialog>.',
                en: 'The opening tag matches the closing </dialog> tag.',
              },
              explanation: {
                id: '<dialog> yang dibuka dengan .showModal() menempatkan konten di top-layer dan mendukung tombol Escape.',
                en: '<dialog> opened via .showModal() renders in the top layer and handles Escape automatically.',
              },
            },
            {
              id: 'web_u12_l1_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa memberi label aksesibilitas pada tombol ikon saja.',
                en: 'Tap the line missing an accessible label on an icon-only button.',
              },
              codeLines: [
                '<header>',
                '  <h1>Bitloop</h1>',
                '  <button type="button"><svg></svg></button>',
                '</header>',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Tombol yang hanya berisi ikon SVG tanpa teks butuh aria-label.',
                en: 'A button containing only an SVG icon needs an aria-label.',
              },
              explanation: {
                id: 'Baris 3 tidak memiliki aria-label, sehingga pembaca layar hanya membacanya sebagai "button" kosong.',
                en: 'Line 3 lacks aria-label, leaving screen readers to announce only an unlabeled "button".',
              },
            },
          ],
        },
        {
          id: 'web_u12_l2',
          title: { id: 'Design Tokens, Kontras & Reduced Motion', en: 'Design Tokens, Contrast & Reduced Motion' },
          subtitle: {
            id: 'Merancang tema warna konsisten WCAG AA dan animasi ramah perangkat hemat daya.',
            en: 'Design WCAG AA color tokens and motion that respects user preferences.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'web_u12_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi media query untuk mematikan animasi berat bagi pengguna yang mengaktifkan kurangi gerakan.',
                en: 'Fill in the media feature that detects users preferring reduced motion.',
              },
              codeBefore: '@media (',
              codeAfter: ': reduce) {\n  .float { animation: none; }\n}',
              options: ['prefers-reduced-motion', 'reduced-animation', 'no-motion', 'motion-off'],
              correctAnswer: 'prefers-reduced-motion',
              conceptHint: {
                id: 'Media query standar diawali kata prefers-reduced-.',
                en: 'The standard media query starts with prefers-reduced-.',
              },
              explanation: {
                id: '@media (prefers-reduced-motion: reduce) membaca pengaturan aksesibilitas sistem operasi pengguna.',
                en: '@media (prefers-reduced-motion: reduce) honors the user operating system accessibility setting.',
              },
            },
            {
              id: 'web_u12_l2_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi CSS memakai variabel custom --app-accent dengan warna fallback #4ade80.',
                en: 'Type a CSS color declaration using custom property --app-accent with fallback #4ade80.',
              },
              placeholder: 'color: var(--app-accent, #4ade80);',
              acceptedAnswers: ['color: var(--app-accent, #4ade80);', 'color: var(--app-accent, #4ade80)'],
              helperChips: ['color:', 'var(', '--app-accent', ',', '#4ade80', ')', ';'],
              conceptHint: {
                id: 'Fungsi var() menerima argumen kedua sebagai nilai cadangan.',
                en: 'The var() function accepts a second argument as its fallback value.',
              },
              explanation: {
                id: 'var(--app-accent, #4ade80) otomatis memakai #4ade80 jika token --app-accent belum terdefinisi.',
                en: 'var(--app-accent, #4ade80) cleanly falls back to #4ade80 when --app-accent is undefined.',
              },
            },
            {
              id: 'web_u12_l2_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai rasio kontras standar WCAG AA untuk teks normal.',
                en: 'Evaluate this statement about WCAG AA contrast ratio for normal body text.',
              },
              statement: {
                id: 'Standar WCAG AA mensyaratkan rasio kontras minimal 4.5:1 untuk teks berukuran normal.',
                en: 'WCAG AA requires a minimum contrast ratio of 4.5:1 for normal-sized body text.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Teks besar minimal 3:1, sedangkan teks normal minimal 4.5:1.',
                en: 'Large text requires 3:1 while normal body text requires at least 4.5:1.',
              },
              explanation: {
                id: 'Benar! Rasio 4.5:1 memastikan teks tetap tajam terbaca baik di mode terang maupun gelap.',
                en: 'True! A 4.5:1 ratio keeps copy crisp and legible across both light and dark themes.',
              },
            },
            {
              id: 'web_u12_l2_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik yang menjaga UI tetap mulus 60fps di ponsel.',
                en: 'Select ALL practices that keep mobile UI rendering at a smooth 60fps.',
              },
              options: [
                { id: 'a', label: { id: 'Menganimasikan transform dan opacity saja', en: 'Animating only transform and opacity' } },
                { id: 'b', label: { id: 'Menghindari backdrop-filter: blur() pada overlay layar penuh', en: 'Avoiding backdrop-filter: blur() on large overlays' } },
                { id: 'c', label: { id: 'Menyediakan ukuran target sentuh minimal 44x44px', en: 'Providing touch targets of at least 44x44px' } },
                { id: 'd', label: { id: 'Menjalankan box-shadow blur 80px pada ratusan kartu bergerak', en: 'Applying 80px box-shadow blur on hundreds of moving cards' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: 'Blur radius raksasa pada banyak kartu membebani GPU mobile secara drastis.',
                en: 'Huge blur radii across many animated cards heavily tax mobile GPUs.',
              },
              explanation: {
                id: 'Animasi compositor GPU, menghindari blur berat, dan target sentuh 44px menjaga responsivitas mobile.',
                en: 'GPU compositor animations, avoiding heavy blurs, and 44px touch targets keep mobile UI snappy.',
              },
            },
            {
              id: 'web_u12_l2_q5',
              type: 'predict_output',
              prompt: {
                id: 'Mengapa menaruh properti overscroll-behavior: contain pada bottom sheet sangat membantu di ponsel?',
                en: 'What does overscroll-behavior: contain achieve on a scrollable mobile bottom sheet?',
              },
              codeSnippet: '.sheet-body {\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}',
              options: [
                'Mencegah scroll di sheet ikut menggulir halaman belakang',
                'Menghapus scrollbar secara permanen',
                'Mempercepat ukuran font di layar kecil',
                'Mengunci orientasi layar menjadi potret',
              ],
              correctAnswer: 'Mencegah scroll di sheet ikut menggulir halaman belakang',
              conceptHint: {
                id: 'Ini menghentikan efek "scroll chaining" dari modal ke body halaman.',
                en: 'It stops scroll chaining from leaking out of the sheet into the page behind it.',
              },
              explanation: {
                id: 'overscroll-behavior: contain menahan guliran di dalam sheet sehingga latar belakang tetap diam.',
                en: 'overscroll-behavior: contain traps scrolling inside the sheet so the background stays still.',
              },
            },
          ],
        },
        {
          id: 'web_u12_l3',
          title: { id: 'Stacking Context & Safe-Area Mobile', en: 'Stacking Contexts & Mobile Safe Areas' },
          subtitle: {
            id: 'Menata z-index secara disiplin tanpa bentrok header/nav dan mendukung notch ponsel.',
            en: 'Architect clean z-index layers without header overlaps and support notched screens.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'web_u12_l3_q1',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai stacking context pada properti transform di CSS.',
                en: 'Evaluate this statement about CSS stacking contexts created by transform.',
              },
              statement: {
                id: 'Memberikan transform atau opacity < 1 pada elemen induk menciptakan stacking context baru yang membatasi ruang lingkup z-index anaknya.',
                en: 'Applying transform or opacity < 1 to a parent creates a new stacking context that scopes its children z-index values.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Anak dengan z-index: 9999 di dalam induk ber-z-index: 10 tetap berada di bawah saudara ber-z-index: 20.',
                en: 'A child with z-index: 9999 inside a z-index: 10 parent stays beneath a z-index: 20 sibling.',
              },
              explanation: {
                id: 'Benar! Memahami stacking context membantu menata backdrop, header sticky, bottom nav, dan modal tanpa bug tumpang tindih.',
                en: 'True! Understanding stacking contexts prevents sticky headers, nav bars, and modals from colliding.',
              },
            },
            {
              id: 'web_u12_l3_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi CSS agar header menempel di puncak viewport dengan z-index 20.',
                en: 'Type the CSS declaration making a header stick to the top edge of the viewport.',
              },
              codeSuffix: '\n  top: 0;\n  z-index: 20;',
              placeholder: 'position: sticky;',
              acceptedAnswers: ['position: sticky;', 'position: sticky'],
              helperChips: ['position:', 'sticky', 'fixed', ';'],
              conceptHint: {
                id: 'Berbeda dengan fixed, nilai ini tetap mengambil ruang normal di alur dokumen.',
                en: 'Unlike fixed, this position value stays in normal document flow until scrolled.',
              },
              explanation: {
                id: 'position: sticky; top: 0; menjaga header tetap terlihat tanpa menutupi konten awal di bawahnya.',
                en: 'position: sticky; top: 0; keeps headers visible without overlapping initial content beneath.',
              },
            },
            {
              id: 'web_u12_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi CSS untuk menambahkan bantalan aman (safe area) bawah pada layar ponsel ber-gesture bar.',
                en: 'Fill in the CSS function providing device safe-area inset padding on notched phones.',
              },
              codeBefore: 'padding-bottom: ',
              codeAfter: '(safe-area-inset-bottom, 0px);',
              options: ['env', 'var', 'calc', 'safe'],
              correctAnswer: 'env',
              conceptHint: {
                id: 'Variabel lingkungan perangkat dibaca memakai fungsi 3 huruf env().',
                en: 'Device environment variables are read with the 3-letter env() function.',
              },
              explanation: {
                id: 'env(safe-area-inset-bottom, 0px) mencegah tombol bawah tertutup bar gestur home di iOS/Android.',
                en: 'env(safe-area-inset-bottom, 0px) keeps bottom bars clear of OS gesture indicators.',
              },
            },
            {
              id: 'web_u12_l3_q4',
              type: 'predict_output',
              prompt: {
                id: 'Elemen mana yang tampil paling atas jika ketiganya bersaudara langsung di root?',
                en: 'Which sibling element renders on top if all three share the same stacking context?',
              },
              codeSnippet: '.content { position: relative; z-index: 10; }\n.header { position: sticky; z-index: 20; }\n.nav { position: fixed; z-index: 30; }',
              options: ['.nav (z-index 30)', '.header (z-index 20)', '.content (z-index 10)', 'Tergantung warna latar'],
              correctAnswer: '.nav (z-index 30)',
              conceptHint: {
                id: 'Dalam stacking context yang sama, nilai z-index lebih tinggi selalu digambar di depan.',
                en: 'Within the same stacking context, higher z-index values paint in front.',
              },
              explanation: {
                id: 'Tangga z-index bersih (10 konten < 20 header < 30 bottom nav < 40 modal) mencegah elemen saling menimpa.',
                en: 'A disciplined z-index ladder (10 content < 20 header < 30 nav < 40 modal) eliminates overlap bugs.',
              },
            },
            {
              id: 'web_u12_l3_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang membuat position: sticky gagal menempel karena nenek moyangnya memakai overflow: hidden.',
                en: 'Tap the line on an ancestor container that breaks position: sticky inside it.',
              },
              codeLines: [
                '.page-shell {',
                '  overflow: hidden;',
                '  min-height: 100vh;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Gunakan overflow-x: clip alih-alih overflow: hidden agar position: sticky tetap berfungsi.',
                en: 'Use overflow-x: clip instead of overflow: hidden so position: sticky continues to work.',
              },
              explanation: {
                id: 'Baris 2 (overflow: hidden) mematahkan sticky positioning. Ganti dengan overflow-x: clip.',
                en: 'Line 2 (overflow: hidden) breaks sticky positioning. Replace it with overflow-x: clip.',
              },
            },
          ],
        },
        {
          id: 'web_u12_l4',
          title: { id: 'Ujian Final Mastery: HTML & CSS', en: 'Final Mastery Boss: HTML & CSS' },
          subtitle: {
            id: 'Ujian puncak lintas HTML semantik, Grid/Flexbox, :has(), @layer, aksesibilitas, dan performa.',
            en: 'Ultimate exam spanning semantic HTML, Grid/Flexbox, :has(), @layer, accessibility, and performance.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'web_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Berapa lebar total terender dari kotak ini dengan box-sizing: border-box?',
                en: 'What is the total rendered width of this element with box-sizing: border-box?',
              },
              codeSnippet: '.box {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 20px;\n  border: 2px solid #333;\n}',
              options: ['240px', '284px', '280px', '244px'],
              correctAnswer: '240px',
              conceptHint: {
                id: 'border-box memasukkan padding dan border ke dalam hitungan width.',
                en: 'border-box absorbs padding and border inside the declared width.',
              },
              explanation: {
                id: 'Dengan border-box, lebar total kotak tetap tepat 240px tanpa melebar akibat padding atau border.',
                en: 'With border-box, total width stays exactly 240px regardless of padding and border.',
              },
            },
            {
              id: 'web_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik aturan CSS Grid agar dua kolom membagi ruang sama rata.',
                en: 'Type the CSS Grid declaration creating two equal-width columns.',
              },
              placeholder: 'grid-template-columns: repeat(2, 1fr);',
              acceptedAnswers: ['grid-template-columns: repeat(2, 1fr);', 'grid-template-columns: 1fr 1fr;', 'grid-template-columns: repeat(2, minmax(0, 1fr));'],
              helperChips: ['grid-template-columns:', 'repeat', '(', '2', ',', '1fr', ')', ';'],
              conceptHint: {
                id: 'Gunakan satuan fr atau fungsi repeat(2, 1fr).',
                en: 'Use fr units or repeat(2, 1fr).',
              },
              explanation: {
                id: 'repeat(2, 1fr) atau 1fr 1fr membagi ruang grid menjadi dua kolom simetris.',
                en: 'repeat(2, 1fr) or 1fr 1fr divides the grid into two symmetrical columns.',
              },
            },
            {
              id: 'web_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA elemen landmark HTML5 semantik yang sah.',
                en: 'Select ALL valid semantic HTML5 landmark elements.',
              },
              options: [
                { id: 'a', label: { id: '<main>', en: '<main>' } },
                { id: 'b', label: { id: '<nav>', en: '<nav>' } },
                { id: 'c', label: { id: '<header> dan <footer>', en: '<header> and <footer>' } },
                { id: 'd', label: { id: '<box>', en: '<box>' } },
              ],
              correctOptionIds: ['a', 'b', 'c'],
              conceptHint: {
                id: '<box> bukan elemen standar HTML5.',
                en: '<box> is not a standard HTML5 element.',
              },
              explanation: {
                id: '<main>, <nav>, <header>, dan <footer> memberi peta navigasi jelas bagi pembaca layar dan mesin pencari.',
                en: '<main>, <nav>, <header>, and <footer> give screen readers and crawlers a clear landmark map.',
              },
            },
            {
              id: 'web_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menghapus indikator fokus keyboard tanpa menyediakan pengganti.',
                en: 'Tap the line that removes keyboard focus outlines without providing an accessible replacement.',
              },
              codeLines: [
                'button {',
                '  border-radius: 12px;',
                '  outline: none;',
                '  cursor: pointer;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Menghapus outline polos membutakan pengguna keyboard saat menekan Tab.',
                en: 'Stripping outline outright hides focus location for keyboard users pressing Tab.',
              },
              explanation: {
                id: 'Baris 3 (outline: none) merusak aksesibilitas. Gunakan :focus-visible dengan outline kontras tinggi.',
                en: 'Line 3 (outline: none) harms accessibility. Always pair with a high-contrast :focus-visible ring.',
              },
            },
            {
              id: 'web_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Pertanyaan penutup! Evaluasi prinsip desain web modern berikut.',
                en: 'Final question! Evaluate this modern web engineering principle.',
              },
              statement: {
                id: 'Memadukan HTML5 semantik, CSS Grid/Flexbox, design tokens WCAG AA, dan animasi GPU-only menghasilkan UI web cepat dan inklusif.',
                en: 'Combining semantic HTML5, CSS Grid/Flexbox, WCAG AA design tokens, and GPU-only motion builds fast, inclusive web UI.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Semantik, kontras, responsivitas, dan performa 60fps adalah fondasi antarmuka profesional.',
                en: 'Semantics, contrast, responsiveness, and 60fps performance form the bedrock of great web UI.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menaklukkan seluruh 12 Unit jalur penguasaan HTML & CSS di Bitloop.',
                en: 'True! Congratulations on conquering all 12 units of the HTML & CSS mastery path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

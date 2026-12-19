import { Course } from '../../models/types';
import { composeExpandedCourse } from './expansions/composeCourse';
import { webExpansion } from './expansions/webExpansion';
import { webAdvanced } from './expansions/webAdvanced';
import { webMastery } from './expansions/webMastery';
import { webCapstone } from './expansions/webCapstone';

const baseWebCourse: Course = {
  id: 'web_basics',
  languageKey: 'web',
  title: { id: 'HTML & CSS', en: 'HTML & CSS' },
  subtitle: {
    id: 'Struktur semantik HTML5, tata letak CSS Flexbox & Grid, dan pratinjau langsung.',
    en: 'Semantic HTML5 structure, CSS Flexbox & Grid layouts, and live visual previews.',
  },
  units: [
    {
      id: 'web_u1',
      title: { id: 'Struktur HTML Semantik', en: 'Semantic HTML Structure' },
      description: {
        id: 'Bangun kerangka halaman web memakai tag semantik, tautan, gambar, dan formulir.',
        en: 'Build web page structure with semantic tags, links, images, and forms.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 1: Struktur Semantik',
          en: 'HTML & CSS Unit 1 Cheat Sheet: Semantic Structure',
        },
        rules: [
          {
            title: { id: 'Tag Pembuka & Penutup', en: 'Opening & Closing Tags' },
            description: {
              id: 'Sebagian besar elemen HTML memiliki tag pembuka <tag> dan tag penutup </tag>.',
              en: 'Most HTML elements wrap content between an opening <tag> and closing </tag>.',
            },
            syntax: '<header>\n  <h1>Bitloop</h1>\n</header>',
          },
          {
            title: { id: 'Atribut Elemen', en: 'Element Attributes' },
            description: {
              id: 'Tulis atribut di dalam tag pembuka seperti href pada tautan dan alt pada gambar.',
              en: 'Place attributes inside opening tags, such as href on links and alt on images.',
            },
            syntax: '<a href="https://example.com">Kunjungi</a>\n<img src="cover.png" alt="Sampul" />',
          },
          {
            title: { id: 'Elemen Semantik Utama', en: 'Core Semantic Landmarks' },
            description: {
              id: 'Gunakan <main>, <nav>, <section>, dan <article> demi aksesibilitas yang jelas.',
              en: 'Use <main>, <nav>, <section>, and <article> for clear document accessibility.',
            },
            syntax: '<main>\n  <article><h2>Judul</h2></article>\n</main>',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 1', en: 'Unit 1 Complete Example' },
        exampleCode:
          '<article class="card">\n  <h2>Belajar HTML</h2>\n  <p>Tag semantik memudahkan pembaca layar.</p>\n  <a href="#mulai">Mulai Sekarang</a>\n</article>',
        livePreviewHtml:
          '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f8f9fa;color:#1c1e21}.card{background:#fff;border:1px solid #d6dadf;border-radius:12px;padding:14px}h2{margin:0 0 6px;font-size:16px}p{margin:0 0 10px;font-size:13px;color:#4a5058}a{display:inline-block;padding:6px 12px;border-radius:8px;background:#1c1e21;color:#fff;text-decoration:none;font-size:12px;font-weight:600}</style><article class="card"><h2>Belajar HTML</h2><p>Tag semantik memudahkan pembaca layar.</p><a href="#mulai">Mulai Sekarang</a></article>',
      },
      lessons: [
        {
          id: 'web_u1_l1',
          title: { id: 'Tag Dasar & Judul', en: 'Core Tags & Headings' },
          subtitle: {
            id: 'Menyusun judul, paragraf, dan daftar item yang rapi.',
            en: 'Structure headings, paragraphs, and clean lists.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'web_u1_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun elemen judul utama <h1> dengan teks "Halo Web".',
                en: 'Arrange a main <h1> heading element with text "Halo Web".',
              },
              blocks: ['Halo Web', '</h1>', '<h1>'],
              correctOrder: ['<h1>', 'Halo Web', '</h1>'],
              conceptHint: {
                id: 'Tag pembuka tanpa garis miring berada di depan, tag penutup memakai garis miring.',
                en: 'The opening tag has no slash; the closing tag begins with a slash.',
              },
              explanation: {
                id: '<h1>Halo Web</h1> menampilkan judul tingkat pertama pada halaman HTML.',
                en: '<h1>Halo Web</h1> renders the primary top-level heading on the page.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif;background:#faf6f0;color:#231b12}h1{margin:0;font-size:22px;letter-spacing:-0.02em}</style>{{USER_CODE}}',
            },
            {
              id: 'web_u1_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tag HTML untuk membuat satu paragraf teks.',
                en: 'Choose the HTML tag that defines a text paragraph.',
              },
              codeBefore: '<',
              codeAfter: '>Belajar coding setiap hari.</p>',
              options: ['p', 'text', 'para', 'h1'],
              correctAnswer: 'p',
              conceptHint: {
                id: 'Sesuaikan dengan tag penutup </p> di ujung baris.',
                en: 'Match the closing </p> tag at the end of the line.',
              },
              explanation: {
                id: 'Elemen <p> menandai paragraf teks standar dalam dokumen HTML.',
                en: 'The <p> element marks a standard text paragraph in HTML.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:14px;font-family:system-ui,sans-serif;background:#f5f7f4;color:#1b261e}p{margin:0;font-size:14px;line-height:1.5}</style><p>Belajar coding setiap hari.</p>',
            },
            {
              id: 'web_u1_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang tag penutupnya tidak cocok dengan tag pembukanya.',
                en: 'Tap the line whose closing tag does not match its opening tag.',
              },
              codeLines: [
                '<section>',
                '  <h2>Ringkasan</h2>',
                '  <p>Teks pembuka.</div>',
                '</section>',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Periksa pasangan pembuka dan penutup pada baris paragraf.',
                en: 'Check the opening and closing tag pair on the paragraph line.',
              },
              explanation: {
                id: 'Baris 3 dibuka dengan <p> tetapi ditutup dengan </div>; seharusnya ditutup </p>.',
                en: 'Line 3 opens with <p> but closes with </div> instead of </p>.',
              },
            },
            {
              id: 'web_u1_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan tag HTML dengan fungsinya.',
                en: 'Match each HTML tag with its purpose.',
              },
              pairs: [
                { id: 'p1', left: '<h1>', right: { id: 'Judul utama halaman', en: 'Primary page heading' } },
                { id: 'p2', left: '<ul>', right: { id: 'Daftar poin tanpa nomor', en: 'Unordered bullet list' } },
                { id: 'p3', left: '<li>', right: { id: 'Satu item di dalam daftar', en: 'Single item inside a list' } },
                { id: 'p4', left: '<strong>', right: { id: 'Teks penekanan penting', en: 'Strong semantic importance' } },
              ],
              conceptHint: {
                id: '<ul> adalah singkatan dari unordered list dan <li> adalah list item.',
                en: '<ul> stands for unordered list and <li> stands for list item.',
              },
              explanation: {
                id: 'Tag struktural yang tepat membuat konten mudah dibaca browser dan pembaca layar.',
                en: 'Proper structural tags make content clear for browsers and assistive technology.',
              },
            },
            {
              id: 'web_u1_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi atribut penting pada gambar agar aksesibel bagi pembaca layar.',
                en: 'Complete the essential accessibility attribute for an image element.',
              },
              codeBefore: '<img src="diagram.png" ',
              codeAfter: '="Alur kode" />',
              options: ['alt', 'title', 'label', 'text'],
              correctAnswer: 'alt',
              conceptHint: {
                id: 'Atribut tiga huruf yang menampilkan teks pengganti saat gambar gagal dimuat.',
                en: 'A three-letter attribute providing alternative text when images cannot load.',
              },
              explanation: {
                id: 'Atribut alt mendeskripsikan isi gambar bagi pembaca layar dan saat gambar tidak tersedia.',
                en: 'The alt attribute describes the image for screen readers and fallback display.',
              },
            },
          ],
        },
        {
          id: 'web_u1_l2',
          title: { id: 'Tautan, Formulir & Semantik', en: 'Links, Forms & Semantics' },
          subtitle: {
            id: 'Menghubungkan halaman dengan <a>, membuat input dengan <label>, dan landmark.',
            en: 'Connect pages with <a>, pair <label> with inputs, and organize landmarks.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'web_u1_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun elemen tautan menuju "/kursus" dengan teks "Lihat Kursus".',
                en: 'Arrange a link element pointing to "/kursus" with text "Lihat Kursus".',
              },
              blocks: ['Lihat Kursus', '<a', 'href="/kursus">', '</a>'],
              correctOrder: ['<a', 'href="/kursus">', 'Lihat Kursus', '</a>'],
              conceptHint: {
                id: 'Atribut href ditempatkan di dalam tag pembuka <a>.',
                en: 'Place the href attribute inside the opening <a> tag.',
              },
              explanation: {
                id: '<a href="/kursus">Lihat Kursus</a> membentuk tautan navigasi standar.',
                en: '<a href="/kursus">Lihat Kursus</a> creates a standard navigation link.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:14px;font-family:system-ui,sans-serif;background:#f8f9fa}a{color:#3e6b48;font-weight:700;font-size:14px;text-decoration:underline}</style>{{USER_CODE}}',
            },
            {
              id: 'web_u1_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih atribut untuk menghubungkan <label> ke input dengan id="email".',
                en: 'Choose the attribute linking a <label> to the input with id="email".',
              },
              codeBefore: '<label ',
              codeAfter: '="email">Alamat Email</label>',
              options: ['for', 'target', 'bind', 'id'],
              correctAnswer: 'for',
              conceptHint: {
                id: 'Atribut tiga huruf yang merujuk langsung ke id input.',
                en: 'A three-letter attribute pointing to the matching input id.',
              },
              explanation: {
                id: 'Atribut for="email" menautkan label dengan <input id="email"> sehingga klik label memfokuskan input.',
                en: 'for="email" connects the label to <input id="email"> so clicking focuses the field.',
              },
            },
            {
              id: 'web_u1_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memakai atribut tujuan tautan yang salah.',
                en: 'Tap the line using the wrong URL attribute on an anchor tag.',
              },
              codeLines: [
                '<nav>',
                '  <a src="/home">Beranda</a>',
                '  <a href="/about">Tentang</a>',
                '</nav>',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Tag <a> memakai href untuk alamat tujuan, bukan src.',
                en: 'Anchor tags use href for destinations, not src.',
              },
              explanation: {
                id: 'Baris 2 memakai src="/home"; elemen <a> wajib memakai href="/home".',
                en: 'Line 2 writes src="/home", whereas <a> requires href="/home".',
              },
            },
            {
              id: 'web_u1_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan elemen semantik HTML5 dengan bagian halamannya.',
                en: 'Match each semantic HTML5 element with its page role.',
              },
              pairs: [
                { id: 'p1', left: '<nav>', right: { id: 'Kelompok tautan navigasi', en: 'Group of navigation links' } },
                { id: 'p2', left: '<main>', right: { id: 'Konten inti utama halaman', en: 'Primary unique page content' } },
                { id: 'p3', left: '<button>', right: { id: 'Aksi interaktif yang bisa ditekan', en: 'Interactive clickable action' } },
                { id: 'p4', left: '<footer>', right: { id: 'Informasi penutup bagian/halaman', en: 'Closing page or section info' } },
              ],
              conceptHint: {
                id: 'Setiap halaman sebaiknya hanya memiliki satu <main> yang terlihat.',
                en: 'Each document should have a single visible <main> landmark.',
              },
              explanation: {
                id: 'Landmark semantik membantu navigasi keyboard dan SEO secara langsung.',
                en: 'Semantic landmarks improve keyboard navigation and document clarity.',
              },
            },
            {
              id: 'web_u1_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Atur tipe tombol agar tidak secara otomatis mengirim form saat diklik.',
                en: 'Set the button type so it does not submit an enclosing form.',
              },
              codeBefore: '<button type="',
              codeAfter: '">Batal</button>',
              options: ['button', 'cancel', 'none', 'click'],
              correctAnswer: 'button',
              conceptHint: {
                id: 'Nilai default tombol di dalam <form> adalah submit; kita ingin tombol biasa.',
                en: 'Buttons inside forms default to submit; specify a plain button instead.',
              },
              explanation: {
                id: 'type="button" memastikan tombol hanya memicu aksi biasa tanpa submit form.',
                en: 'type="button" prevents unintended form submission.',
              },
            },
          ],
        },
        {
          id: 'web_u1_l3',
          title: { id: 'Ujian Unit 1: HTML Semantik', en: 'Unit 1 Checkpoint: Semantic HTML' },
          subtitle: {
            id: 'Uji pemahaman tag semantik, tautan, gambar, dan formulir HTML5.',
            en: 'Verify your mastery of semantic tags, links, images, and HTML5 forms.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u1_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun tombol HTML bertuliskan "Simpan" dengan type="submit".',
                en: 'Arrange an HTML submit button labeled "Simpan".',
              },
              blocks: ['Simpan', '<button', '</button>', 'type="submit">'],
              correctOrder: ['<button', 'type="submit">', 'Simpan', '</button>'],
              conceptHint: {
                id: 'Gabungkan tag pembuka <button dengan atribut type="submit"> lalu teks dan penutup.',
                en: 'Combine <button with type="submit">, followed by label text and </button>.',
              },
              explanation: {
                id: '<button type="submit">Simpan</button> membuat tombol kirim formulir yang aksesibel.',
                en: '<button type="submit">Simpan</button> builds an accessible form submit button.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:14px;font-family:system-ui,sans-serif;background:#f5f7f4}button{padding:8px 16px;border-radius:10px;border:none;background:#3e6b48;color:#fff;font-weight:700;font-size:13px}</style>{{USER_CODE}}',
            },
            {
              id: 'web_u1_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih tipe input khusus untuk meminta alamat email yang tervalidasi.',
                en: 'Choose the specialized input type for validating an email address.',
              },
              codeBefore: '<input type="',
              codeAfter: '" required />',
              options: ['email', 'mail', 'address', 'string'],
              correctAnswer: 'email',
              conceptHint: {
                id: 'HTML5 menyediakan tipe input khusus dengan nama yang sama dengan fungsinya.',
                en: 'HTML5 provides a built-in input type named directly after email.',
              },
              explanation: {
                id: 'type="email" mengaktifkan validasi format email bawaan browser dan papan ketik mobile yang sesuai.',
                en: 'type="email" enables native format validation and tailored mobile keyboards.',
              },
            },
            {
              id: 'web_u1_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang melanggar aturan peletakan item daftar <li>.',
                en: 'Tap the line that misuses an <li> list item outside its list container.',
              },
              codeLines: [
                '<ul>',
                '  <li>Python</li>',
                '</ul>',
                '<li>SQL</li>',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Elemen <li> harus selalu menjadi anak langsung dari <ul> atau <ol>.',
                en: 'An <li> element must always be nested directly inside <ul> or <ol>.',
              },
              explanation: {
                id: 'Baris 4 menempatkan <li>SQL</li> di luar wadah <ul>.',
                en: 'Line 4 places <li>SQL</li> outside the closing </ul> container.',
              },
            },
            {
              id: 'web_u1_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan atribut HTML dengan fungsinya.',
                en: 'Match each HTML attribute with what it controls.',
              },
              pairs: [
                { id: 'p1', left: 'href', right: { id: 'URL tujuan pada <a>', en: 'Destination URL on <a>' } },
                { id: 'p2', left: 'src', right: { id: 'Sumber berkas gambar/media', en: 'Source path for image or media' } },
                { id: 'p3', left: 'required', right: { id: 'Input wajib diisi sebelum kirim', en: 'Requires input before submission' } },
                { id: 'p4', left: 'placeholder', right: { id: 'Teks petunjuk sementara di input', en: 'Hint text inside an empty input' } },
              ],
              conceptHint: {
                id: 'required adalah atribut boolean tanpa perlu nilai teks.',
                en: 'required is a boolean attribute needing no string value.',
              },
              explanation: {
                id: 'Atribut bawaan HTML menyelesaikan navigasi, media, dan validasi dasar tanpa JavaScript.',
                en: 'Built-in HTML attributes handle links, media, and basic validation with zero JavaScript.',
              },
            },
            {
              id: 'web_u1_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tag daftar apa yang otomatis memberi penomoran 1, 2, 3?',
                en: 'Which list tag automatically renders numbered items 1, 2, 3?',
              },
              codeBefore: '<',
              codeAfter: '><li>Langkah 1</li></ol>',
              options: ['ol', 'ul', 'nl', 'dl'],
              correctAnswer: 'ol',
              conceptHint: {
                id: 'Singkatan dari ordered list (daftar berurutan).',
                en: 'Short for ordered list.',
              },
              explanation: {
                id: '<ol> membuat daftar berurutan dengan nomor otomatis, cocok untuk langkah tutorial.',
                en: '<ol> creates an ordered numbered list ideal for sequential steps.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u2',
      title: { id: 'Selektor & Box Model CSS', en: 'CSS Selectors & Box Model' },
      description: {
        id: 'Kuasai selektor kelas, padding, margin, border, warna, dan tipografi CSS modern.',
        en: 'Master class selectors, padding, margin, borders, colors, and clean CSS typography.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 2: Box Model',
          en: 'HTML & CSS Unit 2 Cheat Sheet: Box Model',
        },
        rules: [
          {
            title: { id: 'Selektor Class & ID', en: 'Class & ID Selectors' },
            description: {
              id: 'Gunakan titik (.card) untuk memilih class dan pagar (#hero) untuk ID unik.',
              en: 'Prefix class selectors with a dot (.card) and unique IDs with a hash (#hero).',
            },
            syntax: '.card {\n  background: #ffffff;\n  border: 1px solid #d6dadf;\n}',
          },
          {
            title: { id: 'Box Sizing border-box', en: 'border-box Sizing' },
            description: {
              id: 'box-sizing: border-box memasukkan padding dan border ke dalam total lebar elemen.',
              en: 'box-sizing: border-box includes padding and border within the declared width.',
            },
            syntax: '* {\n  box-sizing: border-box;\n}',
          },
          {
            title: { id: 'Padding vs Margin', en: 'Padding vs Margin' },
            description: {
              id: 'padding memberi ruang di dalam batas kartu; margin memberi jarak antar elemen di luar batas.',
              en: 'padding creates inner breathing room inside the border; margin creates outer spacing.',
            },
            syntax: '.badge {\n  padding: 6px 12px;\n  margin-bottom: 12px;\n  border-radius: 10px;\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 2', en: 'Unit 2 Complete Example' },
        exampleCode:
          '.pill-box {\n  padding: 12px 16px;\n  border: 1px solid #d3ddd0;\n  border-radius: 12px;\n  background: #e9efe7;\n  color: #1c2b20;\n}',
        livePreviewHtml:
          '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f5f7f4}.pill-box{padding:12px 16px;border:1px solid #d3ddd0;border-radius:12px;background:#e9efe7;color:#1c2b20;font-size:13px;font-weight:600}</style><div class="pill-box">Box Model: Padding 12px 16px + Border 1px</div>',
      },
      lessons: [
        {
          id: 'web_u2_l1',
          title: { id: 'Selektor & Deklarasi CSS', en: 'CSS Selectors & Declarations' },
          subtitle: {
            id: 'Menargetkan elemen dengan class, mengubah warna teks, dan mengatur radius sudut.',
            en: 'Target elements with classes, set colors, and round corners cleanly.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'web_u2_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan CSS untuk mengatur warna latar kelas .box menjadi #e9efe7.',
                en: 'Arrange a CSS rule setting the background of class .box to #e9efe7.',
              },
              blocks: ['background:', '.box', '{', '#e9efe7;', '}'],
              correctOrder: ['.box', '{', 'background:', '#e9efe7;', '}'],
              conceptHint: {
                id: 'Selektor diletakkan sebelum kurung kurawal, lalu pasangan properti: nilai;',
                en: 'Place the selector before the braces, then property: value;',
              },
              explanation: {
                id: '.box { background: #e9efe7; } menerapkan latar belakang lembut ke semua elemen berkelas box.',
                en: '.box { background: #e9efe7; } applies a soft background to every element with class box.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f5f7f4}.box{padding:12px;border-radius:10px;border:1px solid #d3ddd0;color:#1a271d;font-size:13px;font-weight:600}{{USER_CODE}}</style><div class="box">Pratinjau .box</div>',
            },
            {
              id: 'web_u2_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih awalan selektor CSS untuk menargetkan class="card".',
                en: 'Choose the CSS selector prefix to target class="card".',
              },
              codeBefore: '',
              codeAfter: 'card { padding: 16px; }',
              options: ['.', '#', '@', '*'],
              correctAnswer: '.',
              conceptHint: {
                id: 'Selektor class selalu diawali tanda titik.',
                en: 'Class selectors always start with a dot.',
              },
              explanation: {
                id: '.card memilih setiap elemen yang memiliki atribut class="card".',
                en: '.card matches every element carrying class="card".',
              },
            },
            {
              id: 'web_u2_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris CSS yang memakai tanda = alih-alih titik dua (:).',
                en: 'Tap the CSS line mistakenly using = instead of a colon (:).',
              },
              codeLines: [
                '.title {',
                '  font-size: 20px;',
                '  color = #1c1e21;',
                '  font-weight: 700;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Deklarasi CSS memisahkan properti dan nilai dengan titik dua.',
                en: 'CSS declarations separate property and value with a colon.',
              },
              explanation: {
                id: 'Baris 3 menulis color = #1c1e21; sintaks CSS yang benar adalah color: #1c1e21;.',
                en: 'Line 3 writes color = #1c1e21 instead of color: #1c1e21;.',
              },
            },
            {
              id: 'web_u2_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti CSS dengan efek visualnya.',
                en: 'Match each CSS property with its visual effect.',
              },
              pairs: [
                { id: 'p1', left: 'color', right: { id: 'Mengatur warna teks', en: 'Sets text foreground color' } },
                { id: 'p2', left: 'border-radius', right: { id: 'Membulatkan sudut elemen', en: 'Rounds element corners' } },
                { id: 'p3', left: 'font-weight', right: { id: 'Mengatur ketebalan huruf', en: 'Controls typeface boldness' } },
                { id: 'p4', left: 'line-height', right: { id: 'Mengatur jarak antar baris teks', en: 'Controls vertical line spacing' } },
              ],
              conceptHint: {
                id: 'color hanya mengubah warna teks, bukan warna latar belakang.',
                en: 'color changes text color, not the element background.',
              },
              explanation: {
                id: 'Empat properti ini adalah fondasi keterbacaan dan tampilan kartu yang rapi.',
                en: 'These four properties are the foundation of legible cards and typography.',
              },
            },
            {
              id: 'web_u2_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi pseudo-class untuk mengubah gaya tombol saat kursor diarahkan ke atasnya.',
                en: 'Complete the pseudo-class that styles a button when hovered by a pointer.',
              },
              codeBefore: 'button:',
              codeAfter: ' { opacity: 0.9; }',
              options: ['hover', 'over', 'click', 'enter'],
              correctAnswer: 'hover',
              conceptHint: {
                id: 'Nama pseudo-class standar saat pointer melayang di atas elemen.',
                en: 'The standard CSS pseudo-class for pointer hover states.',
              },
              explanation: {
                id: 'button:hover aktif saat pengguna mengarahkan kursor ke tombol.',
                en: 'button:hover applies whenever the pointer rests over the button.',
              },
            },
          ],
        },
        {
          id: 'web_u2_l2',
          title: { id: 'Padding, Margin & Border', en: 'Padding, Margin & Borders' },
          subtitle: {
            id: 'Mengontrol ruang dalam, jarak luar, batas tipis, dan box-sizing.',
            en: 'Control inner spacing, outer gaps, subtle borders, and box-sizing.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'web_u2_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi padding 16px dan border-radius 12px di dalam blok .panel.',
                en: 'Arrange padding 16px and border-radius 12px inside a .panel rule.',
              },
              blocks: ['padding: 16px;', '.panel {', 'border-radius: 12px;', '}'],
              correctOrder: ['.panel {', 'padding: 16px;', 'border-radius: 12px;', '}'],
              conceptHint: {
                id: 'Buka dengan .panel {, masukkan deklarasi padding lalu border-radius, tutup }.',
                en: 'Open with .panel {, place padding then border-radius, and close with }.',
              },
              explanation: {
                id: 'padding memberi ruang napas di dalam kartu sementara border-radius melembutkan sudutnya.',
                en: 'padding gives internal breathing room while border-radius softens corners.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#fdf6f8}.panel{background:#f5e6eb;border:1px solid #e5ccd5;color:#2b151e;font-size:13px;font-weight:600}{{USER_CODE}}</style><div class="panel">Kartu .panel dengan ruang rapi</div>',
            },
            {
              id: 'web_u2_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Properti mana yang memberi ruang di dalam garis tepi (border) elemen?',
                en: 'Which property adds space inside an element border?',
              },
              codeBefore: '.card { ',
              codeAfter: ': 16px; border: 1px solid #d6dadf; }',
              options: ['padding', 'margin', 'outline', 'inset'],
              correctAnswer: 'padding',
              conceptHint: {
                id: 'Ruang antara konten dan border disebut padding.',
                en: 'The cushion between content and border is padding.',
              },
              explanation: {
                id: 'padding menambah jarak internal antara konten dan garis tepi border.',
                en: 'padding adds internal space between the content box and its border.',
              },
            },
            {
              id: 'web_u2_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris CSS yang kehilangan satuan panjang pada nilai margin.',
                en: 'Tap the CSS line missing a length unit on a non-zero margin.',
              },
              codeLines: [
                '.card {',
                '  padding: 12px;',
                '  margin-bottom: 16;',
                '  border-radius: 8px;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Nilai selain 0 di CSS wajib memiliki satuan seperti px atau rem.',
                en: 'Non-zero CSS lengths require a unit such as px or rem.',
              },
              explanation: {
                id: 'Baris 3 menulis margin-bottom: 16; tanpa satuan px atau rem sehingga diabaikan browser.',
                en: 'Line 3 omits px or rem on 16, causing browsers to ignore the rule.',
              },
            },
            {
              id: 'web_u2_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan lapisan CSS Box Model dari dalam ke luar.',
                en: 'Match each CSS Box Model layer with its position.',
              },
              pairs: [
                { id: 'p1', left: 'Content', right: { id: 'Area teks atau gambar inti', en: 'Inner text or image area' } },
                { id: 'p2', left: 'Padding', right: { id: 'Ruang di antara konten dan border', en: 'Space between content and border' } },
                { id: 'p3', left: 'Border', right: { id: 'Garis tepi mengelilingi padding', en: 'Edge frame around padding' } },
                { id: 'p4', left: 'Margin', right: { id: 'Jarak kosong di luar border', en: 'Outer space outside the border' } },
              ],
              conceptHint: {
                id: 'Urutannya selalu: Content, Padding, Border, Margin.',
                en: 'The box model order is always Content, Padding, Border, Margin.',
              },
              explanation: {
                id: 'Memahami empat lapisan Box Model membuat ukuran tata letak mudah diprediksi.',
                en: 'Knowing all four box model layers makes layout sizing predictable.',
              },
            },
            {
              id: 'web_u2_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih nilai box-sizing agar padding tidak menambah total lebar elemen.',
                en: 'Choose the box-sizing value so padding does not expand total width.',
              },
              codeBefore: '* { box-sizing: ',
              codeAfter: '; }',
              options: ['border-box', 'content-box', 'padding-box', 'fixed-box'],
              correctAnswer: 'border-box',
              conceptHint: {
                id: 'Nilai ini menyertakan padding dan border ke dalam width/height.',
                en: 'This value includes padding and border inside width and height.',
              },
              explanation: {
                id: 'box-sizing: border-box adalah standar desain web modern agar lebar kartu konsisten.',
                en: 'box-sizing: border-box is the modern CSS standard for predictable sizing.',
              },
            },
          ],
        },
        {
          id: 'web_u2_l3',
          title: { id: 'Ujian Unit 2: Box Model', en: 'Unit 2 Checkpoint: Box Model' },
          subtitle: {
            id: 'Selesaikan ujian selektor CSS, tipografi, warna, dan Box Model.',
            en: 'Complete the checkpoint on CSS selectors, typography, color, and Box Model.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u2_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun deklarasi border 1px solid #d3ddd0 pada kartu.',
                en: 'Arrange a 1px solid #d3ddd0 border declaration.',
              },
              blocks: ['solid', 'border:', '1px', '#d3ddd0;'],
              correctOrder: ['border:', '1px', 'solid', '#d3ddd0;'],
              conceptHint: {
                id: 'Shorthand border mengikuti urutan: ketebalan, gaya garis, warna.',
                en: 'The border shorthand follows width, style, then color.',
              },
              explanation: {
                id: 'border: 1px solid #d3ddd0; menggambar garis tepi 1 piksel yang bersih.',
                en: 'border: 1px solid #d3ddd0; draws a crisp 1-pixel solid border.',
              },
            },
            {
              id: 'web_u2_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Shorthand padding: 10px 20px mengatur ruang vertikal 10px dan ruang ... 20px.',
                en: 'In padding: 10px 20px, 10px is vertical and 20px applies to ... sides.',
              },
              codeBefore: '/* 10px top/bottom, 20px ',
              codeAfter: ' */',
              options: ['left/right', 'top only', 'bottom only', 'all sides'],
              correctAnswer: 'left/right',
              conceptHint: {
                id: 'Dua nilai pada padding mewakili atas-bawah lalu kiri-kanan.',
                en: 'Two values on padding specify top/bottom first, then left/right.',
              },
              explanation: {
                id: 'padding: 10px 20px memberi 10px di atas/bawah dan 20px di kiri/kanan.',
                en: 'padding: 10px 20px applies 10px top/bottom and 20px left/right.',
              },
            },
            {
              id: 'web_u2_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris CSS yang salah menuliskan tanda titik koma penutup.',
                en: 'Tap the CSS line missing its terminating semicolon.',
              },
              codeLines: [
                '.btn {',
                '  background: #3e6b48;',
                '  color: #ffffff',
                '  border-radius: 10px;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Perhatikan akhir baris deklarasi color.',
                en: 'Look closely at the end of the color declaration.',
              },
              explanation: {
                id: 'Baris 3 tidak memiliki titik koma sehingga merusak parsing properti baris 4.',
                en: 'Line 3 misses its semicolon, breaking the following border-radius line.',
              },
            },
            {
              id: 'web_u2_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan selektor CSS dengan targetnya.',
                en: 'Match each CSS selector with what it targets.',
              },
              pairs: [
                { id: 'p1', left: '.badge', right: { id: 'Elemen dengan class="badge"', en: 'Elements with class="badge"' } },
                { id: 'p2', left: '#main-nav', right: { id: 'Elemen unik ber-id main-nav', en: 'Unique element with id main-nav' } },
                { id: 'p3', left: 'a:focus-visible', right: { id: 'Tautan yang difokus keyboard', en: 'Link focused via keyboard' } },
                { id: 'p4', left: 'ul > li', right: { id: 'Anak langsung li di dalam ul', en: 'Direct li children of ul' } },
              ],
              conceptHint: {
                id: ':focus-visible menampilkan cincin fokus jelas untuk pengguna keyboard.',
                en: ':focus-visible displays clear focus rings for keyboard navigation.',
              },
              explanation: {
                id: 'Menguasai selektor class, ID, anak langsung, dan focus-visible menjaga CSS terstruktur.',
                en: 'Mastering class, ID, child combinator, and focus-visible selectors keeps CSS clean.',
              },
            },
            {
              id: 'web_u2_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih cara memusatkan blok selebar 600px secara horizontal.',
                en: 'Choose the margin value that centers a 600px block horizontally.',
              },
              codeBefore: '.container { max-width: 600px; margin: 0 ',
              codeAfter: '; }',
              options: ['auto', 'center', '50%', 'middle'],
              correctAnswer: 'auto',
              conceptHint: {
                id: 'Browser membagi sisa ruang kiri dan kanan sama rata memakai nilai auto.',
                en: 'The browser splits leftover horizontal space evenly with auto.',
              },
              explanation: {
                id: 'margin: 0 auto memusatkan elemen blok berlebar tertentu di tengah wadahnya.',
                en: 'margin: 0 auto centers a constrained block element horizontally.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u3',
      title: { id: 'Flexbox, Grid & Responsif', en: 'Flexbox, Grid & Responsive Design' },
      description: {
        id: 'Susun tata letak adaptif satu dimensi dengan Flexbox, dua dimensi dengan Grid, dan media query.',
        en: 'Compose adaptive 1D layouts with Flexbox, 2D grids with CSS Grid, and media queries.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 3: Flexbox & Grid',
          en: 'HTML & CSS Unit 3 Cheat Sheet: Flexbox & Grid',
        },
        rules: [
          {
            title: { id: 'Baris Flexbox', en: 'Flexbox Row Alignment' },
            description: {
              id: 'Aktifkan display: flex lalu atur perataan utama (justify-content), silang (align-items), dan gap.',
              en: 'Enable display: flex, then align with justify-content, align-items, and gap.',
            },
            syntax: '.row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}',
          },
          {
            title: { id: 'CSS Grid Kolom', en: 'CSS Grid Columns' },
            description: {
              id: 'Gunakan grid-template-columns dengan satuan fr untuk membagi kolom secara proporsional.',
              en: 'Use grid-template-columns with fr units to divide available width proportionally.',
            },
            syntax: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}',
          },
          {
            title: { id: 'Media Query Responsif', en: 'Responsive Media Queries' },
            description: {
              id: 'Ubah jumlah kolom sesuai lebar layar dengan @media (min-width: 768px).',
              en: 'Adapt column counts to viewport width using @media (min-width: 768px).',
            },
            syntax: '@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Lengkap Unit 3', en: 'Unit 3 Complete Example' },
        exampleCode:
          '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}',
        livePreviewHtml:
          '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#faf6f0}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cell{background:#efe8dc;border:1px solid #dcd0bc;border-radius:10px;padding:10px;text-align:center;font-size:12px;font-weight:700;color:#2b1f12}</style><div class="grid"><div class="cell">Kolom 1</div><div class="cell">Kolom 2</div><div class="cell">Kolom 3</div></div>',
      },
      lessons: [
        {
          id: 'web_u3_l1',
          title: { id: 'Tata Letak Flexbox', en: 'Flexbox Layouts' },
          subtitle: {
            id: 'Menyejajarkan item dalam baris atau kolom dengan justify-content dan gap.',
            en: 'Align items in rows or columns with justify-content and gap.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'web_u3_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun CSS Flexbox agar .bar meratakan isi ke tengah secara vertikal dengan gap 12px.',
                en: 'Arrange Flexbox CSS so .bar vertically centers items with a 12px gap.',
              },
              blocks: ['align-items: center;', '.bar {', 'gap: 12px;', 'display: flex;', '}'],
              correctOrder: ['.bar {', 'display: flex;', 'align-items: center;', 'gap: 12px;', '}'],
              conceptHint: {
                id: 'Aktifkan display: flex terlebih dahulu sebelum align-items dan gap.',
                en: 'Declare display: flex first, followed by align-items and gap.',
              },
              explanation: {
                id: 'display: flex bersama align-items: center dan gap: 12px menciptakan baris sejajar yang bersih.',
                en: 'display: flex with align-items: center and gap: 12px produces an evenly spaced row.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f8f9fa}.chip{background:#eceef0;border:1px solid #d6dadf;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:600;color:#1c1e21}{{USER_CODE}}</style><div class="bar"><div class="chip">A</div><div class="chip">B</div><div class="chip">C</div></div>',
            },
            {
              id: 'web_u3_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih nilai justify-content untuk mendorong dua item ke ujung kiri dan kanan.',
                en: 'Select the justify-content value that pushes two items to opposite ends.',
              },
              codeBefore: '.header { display: flex; justify-content: ',
              codeAfter: '; }',
              options: ['space-between', 'center', 'flex-start', 'stretch'],
              correctAnswer: 'space-between',
              conceptHint: {
                id: 'Nilai ini menempatkan seluruh sisa ruang di antara item pertama dan terakhir.',
                en: 'This value places all extra space between the first and last items.',
              },
              explanation: {
                id: 'justify-content: space-between ideal untuk header dengan logo di kiri dan tombol di kanan.',
                en: 'justify-content: space-between is ideal for headers with left branding and right actions.',
              },
            },
            {
              id: 'web_u3_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang lupa mengaktifkan display: flex sehingga gap tidak bekerja.',
                en: 'Tap the line using display: block where flex is required for gap and align-items.',
              },
              codeLines: [
                '.toolbar {',
                '  display: block;',
                '  align-items: center;',
                '  gap: 10px;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'align-items dan gap tidak berfungsi pada kontainer display: block.',
                en: 'align-items and gap have no effect on display: block containers.',
              },
              explanation: {
                id: 'Baris 2 seharusnya display: flex; agar align-items dan gap aktif.',
                en: 'Line 2 should be display: flex; so align-items and gap take effect.',
              },
            },
            {
              id: 'web_u3_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti Flexbox dengan fungsinya.',
                en: 'Match each Flexbox property with its effect.',
              },
              pairs: [
                { id: 'p1', left: 'flex-direction: column', right: { id: 'Menumpuk item secara vertikal', en: 'Stacks items vertically' } },
                { id: 'p2', left: 'flex-wrap: wrap', right: { id: 'Pindah baris saat ruang penuh', en: 'Wraps items onto new lines' } },
                { id: 'p3', left: 'gap: 16px', right: { id: 'Jarak konsisten antar item', en: 'Consistent spacing between items' } },
                { id: 'p4', left: 'flex: 1', right: { id: 'Item mengisi sisa ruang tersedia', en: 'Item grows to fill remaining space' } },
              ],
              conceptHint: {
                id: 'flex-wrap: wrap mencegah overflow horizontal pada layar sempit.',
                en: 'flex-wrap: wrap prevents horizontal overflow on narrow viewports.',
              },
              explanation: {
                id: 'Kombinasi flex-direction, flex-wrap, gap, dan flex: 1 menyelesaikan hampir semua baris UI.',
                en: 'Combining flex-direction, flex-wrap, gap, and flex: 1 solves most 1D UI layouts.',
              },
            },
            {
              id: 'web_u3_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti agar tombol di dalam baris bisa turun ke baris baru di layar mobile.',
                en: 'Complete the property allowing items to wrap onto a new line on mobile.',
              },
              codeBefore: '.chips { display: flex; ',
              codeAfter: ': wrap; gap: 8px; }',
              options: ['flex-wrap', 'flex-flow-line', 'wrap-items', 'overflow-wrap'],
              correctAnswer: 'flex-wrap',
              conceptHint: {
                id: 'Properti Flexbox dua kata yang mengatur pembungkusan baris.',
                en: 'The two-word Flexbox property that controls line wrapping.',
              },
              explanation: {
                id: 'flex-wrap: wrap membiarkan chip turun ke baris berikutnya tanpa melebar keluar layar.',
                en: 'flex-wrap: wrap lets chips flow cleanly onto multiple rows without overflow.',
              },
            },
          ],
        },
        {
          id: 'web_u3_l2',
          title: { id: 'CSS Grid & Media Query', en: 'CSS Grid & Media Queries' },
          subtitle: {
            id: 'Membuat kisi multi-kolom dengan repeat() dan menyesuaikan breakpoint layar.',
            en: 'Build multi-column grids with repeat() and adapt across viewport breakpoints.',
          },
          xpReward: 25,
          gemReward: 10,
          questions: [
            {
              id: 'web_u3_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun CSS Grid 2 kolom sama lebar dengan jarak 12px.',
                en: 'Arrange a 2-equal-column CSS Grid with a 12px gap.',
              },
              blocks: ['grid-template-columns: repeat(2, 1fr);', '.cards {', 'gap: 12px;', 'display: grid;', '}'],
              correctOrder: ['.cards {', 'display: grid;', 'grid-template-columns: repeat(2, 1fr);', 'gap: 12px;', '}'],
              conceptHint: {
                id: 'Mulai dengan display: grid; lalu grid-template-columns dan gap.',
                en: 'Start with display: grid;, then grid-template-columns and gap.',
              },
              explanation: {
                id: 'repeat(2, 1fr) membagi lebar kontainer menjadi dua kolom seimbang.',
                en: 'repeat(2, 1fr) divides container width into two equal columns.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f5f7f4}.item{background:#e9efe7;border:1px solid #d3ddd0;border-radius:10px;padding:10px;text-align:center;font-size:12px;font-weight:700;color:#1d2b20}{{USER_CODE}}</style><div class="cards"><div class="item">Kartu 1</div><div class="item">Kartu 2</div></div>',
            },
            {
              id: 'web_u3_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Satuan CSS Grid apa yang mewakili satu bagian proporsional dari sisa ruang?',
                en: 'Which CSS Grid unit represents one proportional fraction of free space?',
              },
              codeBefore: 'grid-template-columns: 1',
              codeAfter: ' 2fr;',
              options: ['fr', 'px', 'em', 'vw'],
              correctAnswer: 'fr',
              conceptHint: {
                id: 'Singkatan dua huruf dari kata fraction.',
                en: 'Two-letter abbreviation of fraction.',
              },
              explanation: {
                id: 'Satuan fr membagi sisa ruang fleksibel sesuai rasio kolom (misal 1fr dan 2fr).',
                en: 'The fr unit distributes remaining space proportionally (such as 1fr and 2fr).',
              },
            },
            {
              id: 'web_u3_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris media query yang salah menuliskan tanda @.',
                en: 'Tap the media query line with an invalid at-rule keyword.',
              },
              codeLines: [
                '.grid { display: grid; grid-template-columns: 1fr; }',
                'media (min-width: 768px) {',
                '  .grid { grid-template-columns: 1fr 1fr; }',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Aturan media query CSS wajib diawali simbol @.',
                en: 'CSS media queries must begin with the @ symbol.',
              },
              explanation: {
                id: 'Baris 2 seharusnya ditulis @media (min-width: 768px) {.',
                en: 'Line 2 must be @media (min-width: 768px) {.',
              },
            },
            {
              id: 'web_u3_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik desain responsif dengan manfaatnya.',
                en: 'Match each responsive CSS tool with its benefit.',
              },
              pairs: [
                { id: 'p1', left: 'max-width: 100%', right: { id: 'Mencegah gambar melampaui kontainer', en: 'Prevents images overflowing containers' } },
                { id: 'p2', left: 'min-width: 768px', right: { id: 'Aturan mobile-first untuk tablet/desktop', en: 'Mobile-first rule for tablet and desktop' } },
                { id: 'p3', left: 'repeat(3, 1fr)', right: { id: 'Membuat 3 kolom sama lebar', en: 'Creates 3 equal-width columns' } },
                { id: 'p4', left: 'min-height: 44px', right: { id: 'Target sentuh nyaman di layar mobile', en: 'Comfortable touch target on mobile' } },
              ],
              conceptHint: {
                id: 'Pendekatan mobile-first menulis gaya dasar untuk ponsel lalu memperluas lewat min-width.',
                en: 'Mobile-first writes base styles for phones and expands with min-width.',
              },
              explanation: {
                id: 'Menggabungkan max-width, min-width, Grid, dan target sentuh 44px menjamin tampilan responsif.',
                en: 'Combining max-width, min-width, Grid, and 44px targets ensures reliable responsive UX.',
              },
            },
            {
              id: 'web_u3_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi sintaks CSS custom property (variabel tema) untuk warna latar.',
                en: 'Complete the CSS custom property lookup for a theme surface color.',
              },
              codeBefore: 'background: ',
              codeAfter: '(--surface);',
              options: ['var', 'env', 'get', 'css'],
              correctAnswer: 'var',
              conceptHint: {
                id: 'Fungsi tiga huruf untuk membaca variabel CSS berawalan --.',
                en: 'The three-letter CSS function that reads a -- custom property.',
              },
              explanation: {
                id: 'var(--surface) membaca variabel CSS sehingga tema gelap dan terang berganti seketika.',
                en: 'var(--surface) reads a CSS variable so dark and light themes switch seamlessly.',
              },
            },
          ],
        },
        {
          id: 'web_u3_l3',
          title: { id: 'Ujian Unit 3: Tata Letak Modern', en: 'Unit 3 Checkpoint: Modern Layouts' },
          subtitle: {
            id: 'Selesaikan ujian akhir HTML & CSS meliputi Flexbox, Grid, variabel CSS, dan responsif.',
            en: 'Complete the final HTML & CSS checkpoint on Flexbox, Grid, CSS variables, and responsiveness.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u3_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan CSS agar .center memusatkan elemen anak di tengah secara horizontal dan vertikal.',
                en: 'Arrange CSS so .center aligns its child horizontally and vertically.',
              },
              blocks: ['place-items: center;', '.center {', 'display: grid;', '}'],
              correctOrder: ['.center {', 'display: grid;', 'place-items: center;', '}'],
              conceptHint: {
                id: 'Aktifkan display: grid; lalu gunakan shorthand place-items: center;.',
                en: 'Enable display: grid; then use the place-items: center; shorthand.',
              },
              explanation: {
                id: 'display: grid; place-items: center; adalah cara tercepat memusatkan konten di kedua sumbu.',
                en: 'display: grid; place-items: center; centers content along both axes in two lines.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:10px;font-family:system-ui,sans-serif;background:#f8f9fa}.center{height:72px;border:1px dashed #9aa3ad;border-radius:10px}.tag{background:#1c1e21;color:#fff;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700}{{USER_CODE}}</style><div class="center"><span class="tag">Tepat di Tengah</span></div>',
            },
            {
              id: 'web_u3_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih properti CSS Grid yang membuat kartu melebar melintasi 2 kolom.',
                en: 'Select the CSS Grid property making a card span across 2 columns.',
              },
              codeBefore: '.featured { ',
              codeAfter: ': span 2; }',
              options: ['grid-column', 'column-span', 'grid-width', 'flex-span'],
              correctAnswer: 'grid-column',
              conceptHint: {
                id: 'Properti yang mengontrol rentang kolom sebuah item di dalam grid.',
                en: 'The grid item property controlling how many columns it spans.',
              },
              explanation: {
                id: 'grid-column: span 2; membuat kartu menempati dua jalur kolom bersebelahan.',
                en: 'grid-column: span 2; lets the grid item occupy two adjacent column tracks.',
              },
            },
            {
              id: 'web_u3_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang mendefinisikan variabel CSS tanpa dua tanda hubung (--).',
                en: 'Tap the line defining a CSS custom property without the required -- prefix.',
              },
              codeLines: [
                ':root {',
                '  --bg: #181214;',
                '  accent: #ff8fa3;',
                '  --border: #3d2e33;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Semua CSS custom property harus dimulai dengan --.',
                en: 'All CSS custom properties must start with double dashes (--).',
              },
              explanation: {
                id: 'Baris 3 menulis accent alih-alih --accent sehingga tidak terdaftar sebagai variabel CSS.',
                en: 'Line 3 writes accent instead of --accent, so it is ignored as an invalid property.',
              },
            },
            {
              id: 'web_u3_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kebutuhan tata letak dengan solusi CSS paling tepat.',
                en: 'Match each layout need with the cleanest CSS tool.',
              },
              pairs: [
                { id: 'p1', left: 'Navbar satu baris', right: { id: 'display: flex', en: 'display: flex' } },
                { id: 'p2', left: 'Galeri kartu 3x3', right: { id: 'display: grid', en: 'display: grid' } },
                { id: 'p3', left: 'Tema warna dinamis', right: { id: 'var(--accent)', en: 'var(--accent)' } },
                { id: 'p4', left: 'Adaptasi lebar layar', right: { id: '@media (min-width: ...)', en: '@media (min-width: ...)' } },
              ],
              conceptHint: {
                id: 'Flexbox unggul untuk satu sumbu; Grid unggul untuk baris dan kolom sekaligus.',
                en: 'Flexbox excels along one axis; Grid excels in rows and columns together.',
              },
              explanation: {
                id: 'Memilih Flexbox untuk baris dan Grid untuk kisi dua dimensi menjaga CSS tetap sederhana.',
                en: 'Using Flexbox for 1D bars and Grid for 2D layouts keeps stylesheets simple.',
              },
            },
            {
              id: 'web_u3_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih nilai overflow untuk mencegah seluruh halaman bergeser menyamping di mobile.',
                en: 'Choose the overflow-x value that prevents horizontal page drift.',
              },
              codeBefore: 'body { overflow-x: ',
              codeAfter: '; }',
              options: ['hidden', 'scroll', 'visible', 'wrap'],
              correctAnswer: 'hidden',
              conceptHint: {
                id: 'Nilai ini menyembunyikan luapan horizontal di tepi viewport.',
                en: 'This value clips accidental horizontal overflow at the viewport edge.',
              },
              explanation: {
                id: 'overflow-x: hidden (bersama tata letak responsif) menjaga pengalaman gulir vertikal tetap mulus.',
                en: 'overflow-x: hidden paired with responsive sizing keeps vertical scrolling clean.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u4',
      title: { id: 'Posisi, Transisi & Animasi 60fps', en: 'Positioning, Transitions & 60fps Motion' },
      description: {
        id: 'Atur tumpukan layer dengan position sticky/absolute, transisi halus GPU, dan hormati prefers-reduced-motion.',
        en: 'Control layering with sticky/absolute positioning, GPU-only transitions, and prefers-reduced-motion.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 4: Posisi & Motion',
          en: 'HTML & CSS Unit 4 Cheat Sheet: Positioning & Motion',
        },
        rules: [
          {
            title: { id: 'Relative, Absolute & Sticky', en: 'Relative, Absolute & Sticky' },
            description: {
              id: 'Elemen absolute berpatokan pada leluhur terdekat yang berposisi relative; sticky menempel saat halaman digulir.',
              en: 'Absolute elements anchor to the nearest positioned ancestor; sticky pins while scrolling.',
            },
            syntax: '.header { position: sticky; top: 0; z-index: 20; }',
          },
          {
            title: { id: 'Animasi GPU-Only 60fps', en: '60fps GPU-Only Transitions' },
            description: {
              id: 'Animasikan transform dan opacity (bukan top/left/width) agar browser tidak memicu reflow berat.',
              en: 'Animate transform and opacity instead of top/left/width to avoid layout reflow.',
            },
            syntax: '.card { transition: transform 180ms ease-out; }\n.card:hover { transform: translateY(-2px); }',
          },
          {
            title: { id: 'Hormati Reduced Motion', en: 'Respect Reduced Motion' },
            description: {
              id: 'Nonaktifkan atau persingkat animasi saat pengguna mengaktifkan preferensi aksesibilitas gerak minimal.',
              en: 'Disable or shorten motion whenever the user prefers reduced motion.',
            },
            syntax: '@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}',
          },
        ],
        exampleTitle: { id: 'Contoh Badge Posisi & Transisi', en: 'Positioned Badge & Transition Example' },
        exampleCode: '.card { position: relative; padding: 14px; }\n.badge { position: absolute; top: 8px; right: 8px; }',
        livePreviewHtml:
          '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#faf6f0}.card{position:relative;background:#efe8dc;border:1px solid #dcd0bc;border-radius:12px;padding:14px;color:#2b1f12}.badge{position:absolute;top:10px;right:10px;background:#3e6b48;color:#fff;font-size:10px;font-weight:700;padding:3px 8px;border-radius:99px}</style><div class="card"><strong>Unit 4</strong><div style="font-size:12px;margin-top:4px">Kartu dengan lencana absolute.</div><span class="badge">LIVE</span></div>',
      },
      lessons: [
        {
          id: 'web_u4_l1',
          title: { id: 'Position Sticky, Relative & Absolute', en: 'Sticky, Relative & Absolute Positioning' },
          subtitle: {
            id: 'Menempelkan header saat gulir dan menaruh lencana sudut secara presisi.',
            en: 'Pin sticky headers on scroll and anchor corner badges accurately.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'web_u4_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan CSS agar .topbar tetap menempel di sisi atas layar saat digulir.',
                en: 'Arrange CSS so .topbar stays pinned at the top of the viewport while scrolling.',
              },
              blocks: ['top: 0;', '.topbar {', 'position: sticky;', '}'],
              correctOrder: ['.topbar {', 'position: sticky;', 'top: 0;', '}'],
              conceptHint: {
                id: 'position: sticky membutuhkan offset seperti top: 0 agar tahu kapan harus menempel.',
                en: 'position: sticky requires an inset offset like top: 0 to activate.',
              },
              explanation: {
                id: 'position: sticky; top: 0; menjaga bilah navigasi tetap terjangkau tanpa memutus alur dokumen.',
                en: 'position: sticky; top: 0; pins the header without removing it from normal layout flow.',
              },
              mistake_diagnosis: {
                id: 'Letakkan position: sticky; lalu top: 0; di dalam blok .topbar { ... }.',
                en: 'Declare position: sticky; followed by top: 0; inside .topbar { ... }.',
              },
            },
            {
              id: 'web_u4_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Atur posisi kontainer induk agar anak berposisi absolute mengacu padanya.',
                en: 'Set the parent container position so an absolute child anchors to it.',
              },
              codeBefore: '.card { position: ',
              codeAfter: '; }\n.corner-dot { position: absolute; top: 6px; right: 6px; }',
              options: ['relative', 'static', 'inline', 'float'],
              correctAnswer: 'relative',
              conceptHint: {
                id: 'Elemen static (default) dilewati oleh anak absolute; nilai ini membuat induk menjadi jangkar.',
                en: 'Static parents are ignored by absolute children; this value creates a positioning context.',
              },
              explanation: {
                id: 'position: relative pada .card menjadi acuan koordinat top/right milik .corner-dot.',
                en: 'position: relative on .card establishes the containing block for .corner-dot.',
              },
              mistake_diagnosis: {
                id: 'static adalah default dan tidak membentuk jangkar koordinat; gunakan position: relative pada induk.',
                en: 'static does not create a containing block; set position: relative on the parent.',
              },
            },
            {
              id: 'web_u4_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan z-index tidak bekerja karena elemen masih position: static.',
                en: 'Tap the line causing z-index to be ignored because position is static.',
              },
              codeLines: [
                '.modal {',
                '  position: static;',
                '  z-index: 50;',
                '  background: #ffffff;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Properti z-index hanya berlaku pada elemen yang diposisikan (relative, absolute, fixed, sticky) atau item flex/grid.',
                en: 'z-index has no effect on plain position: static block elements.',
              },
              explanation: {
                id: 'Baris 2 memakai position: static sehingga z-index: 50 diabaikan; gunakan fixed atau relative.',
                en: 'Line 2 uses position: static so z-index: 50 is ignored; switch to fixed or relative.',
              },
              mistake_diagnosis: {
                id: 'z-index tidak aktif pada elemen position: static; ubah menjadi fixed, sticky, relative, atau absolute.',
                en: 'z-index does nothing on position: static; use fixed, sticky, relative, or absolute.',
              },
            },
            {
              id: 'web_u4_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan nilai CSS position dengan perilakunya.',
                en: 'Match each CSS position value with its behavior.',
              },
              pairs: [
                { id: 'm1', left: 'position: relative', right: { id: 'Tetap di alur & jadi jangkar anak', en: 'Stays in flow & anchors absolute children' } },
                { id: 'm2', left: 'position: absolute', right: { id: 'Keluar alur, mengacu induk terdekat', en: 'Removed from flow, anchored to parent' } },
                { id: 'm3', left: 'position: fixed', right: { id: 'Menempel ke viewport saat scroll', en: 'Pinned to the viewport on scroll' } },
                { id: 'm4', left: 'position: sticky', right: { id: 'Mengikuti scroll lalu menempel di offset', en: 'Scrolls normally then sticks at offset' } },
              ],
              conceptHint: {
                id: 'fixed selalu menempel ke layar (viewport), sedangkan sticky menempel di dalam kontainernya.',
                en: 'fixed anchors to the viewport, whereas sticky pins within its scroll container.',
              },
              explanation: {
                id: 'Memilih nilai position yang tepat menjaga header, modal, dan lencana tetap presisi.',
                en: 'Choosing the right position mode keeps headers, modals, and badges predictable.',
              },
              mistake_diagnosis: {
                id: 'Bedakan fixed (selalu mengacu viewport) dari sticky (ikut bergulir lalu menempel pada batas top/bottom).',
                en: 'Distinguish fixed (always anchored to viewport) from sticky (sticks after reaching its offset).',
              },
            },
            {
              id: 'web_u4_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Pastikan layer latar dekoratif tidak pernah menghalangi klik tombol di bawahnya.',
                en: 'Ensure a decorative background overlay never blocks button clicks beneath it.',
              },
              codeBefore: '.blueprint-bg { pointer-events: ',
              codeAfter: '; }',
              options: ['none', 'ignore', 'pass', 'hidden'],
              correctAnswer: 'none',
              conceptHint: {
                id: 'Nilai empat huruf yang membuat elemen tembus terhadap klik dan sentuhan.',
                en: 'The four-letter value making an element transparent to clicks and taps.',
              },
              explanation: {
                id: 'pointer-events: none membuat dekorasi latar tidak menangkap klik pengguna.',
                en: 'pointer-events: none lets mouse and touch events pass straight through decorative layers.',
              },
              mistake_diagnosis: {
                id: 'Properti pointer-events menerima nilai none (bukan ignore atau hidden) untuk meloloskan klik.',
                en: 'pointer-events takes none (not ignore or hidden) to let clicks pass through.',
              },
            },
          ],
        },
        {
          id: 'web_u4_l2',
          title: { id: 'Transisi 60fps & Reduced Motion', en: '60fps Transitions & Reduced Motion' },
          subtitle: {
            id: 'Menganimasikan transform dan opacity tanpa jank serta menghormati preferensi pengguna.',
            en: 'Animate transform and opacity without layout jank and honor user motion settings.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'web_u4_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan hover agar tombol naik 2px secara halus menggunakan GPU transform.',
                en: 'Arrange a hover rule lifting a button 2px smoothly using GPU transform.',
              },
              blocks: ['transform: translateY(-2px);', '.btn:hover {', '}'],
              correctOrder: ['.btn:hover {', 'transform: translateY(-2px);', '}'],
              conceptHint: {
                id: 'Nilai negatif pada translateY menggeser elemen ke atas.',
                en: 'A negative translateY value moves the element upward.',
              },
              explanation: {
                id: 'translateY(-2px) berjalan di GPU compositor sehingga selalu mulus 60fps.',
                en: 'translateY(-2px) runs on the GPU compositor for effortless 60fps motion.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:14px;font-family:system-ui,sans-serif;background:#f8f9fa}.btn{display:inline-block;padding:8px 14px;border-radius:10px;background:#3e6b48;color:#fff;font-size:12px;font-weight:700;transition:transform 180ms ease-out}{{USER_CODE}}</style><div class="btn">Arahkan Kursor</div>',
              mistake_diagnosis: {
                id: 'Bungkus deklarasi transform: translateY(-2px); di dalam selektor .btn:hover { ... }.',
                en: 'Place transform: translateY(-2px); inside the .btn:hover { ... } block.',
              },
            },
            {
              id: 'web_u4_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih properti CSS yang paling ringan dianimasikan di GPU bersama opacity.',
                en: 'Choose the CSS property that animates on the GPU compositor alongside opacity.',
              },
              codeBefore: '.card { transition: ',
              codeAfter: ' 180ms ease-out, opacity 180ms ease-out; }',
              options: ['transform', 'margin-top', 'height', 'top'],
              correctAnswer: 'transform',
              conceptHint: {
                id: 'margin-top, height, dan top memicu perhitungan ulang layout setiap frame.',
                en: 'margin-top, height, and top force layout recalculation every frame.',
              },
              explanation: {
                id: 'transform dan opacity dapat dikomposisi langsung oleh GPU tanpa layout reflow.',
                en: 'transform and opacity composite directly on the GPU without triggering reflow.',
              },
              mistake_diagnosis: {
                id: 'Menganimasikan margin-top, top, atau height menyebabkan lag; selalu gunakan transform.',
                en: 'Animating margin-top, top, or height triggers reflow; animate transform instead.',
              },
            },
            {
              id: 'web_u4_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memakai transition: all sehingga tidak sengaja menganimasikan properti berat.',
                en: 'Tap the line using transition: all instead of targeting specific GPU properties.',
              },
              codeLines: [
                '.tile {',
                '  transition: all 300ms ease;',
                '  border-radius: 14px;',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'transition: all ikut menganimasikan warna, lebar, dan perubahan tema yang membuat frame tersendat.',
                en: 'transition: all animates layout and theme swaps indiscriminately, hurting smoothness.',
              },
              explanation: {
                id: 'Baris 2 memakai transition: all; ganti dengan transition: transform 180ms ease-out, opacity 180ms ease-out;.',
                en: 'Line 2 uses transition: all; target transform and opacity explicitly for crisp 60fps performance.',
              },
              mistake_diagnosis: {
                id: 'Hindari transition: all; tentukan secara eksplisit properti seperti transform dan opacity.',
                en: 'Avoid transition: all; list explicit properties such as transform and opacity.',
              },
            },
            {
              id: 'web_u4_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan teknik motion CSS dengan efeknya.',
                en: 'Match each CSS motion utility with its effect.',
              },
              pairs: [
                { id: 'm1', left: 'transform: scale(0.97)', right: { id: 'Efek tekan taktil saat tombol diklik', en: 'Tactile press-down feel on active' } },
                { id: 'm2', left: '@keyframes', right: { id: 'Mendefinisikan tahapan animasi kustom', en: 'Defines multi-step custom animations' } },
                { id: 'm3', left: 'prefers-reduced-motion: reduce', right: { id: 'Menghormati pengguna sensitif gerak', en: 'Honors reduced-motion accessibility' } },
                { id: 'm4', left: 'contain: paint', right: { id: 'Mengisolasi area repaint dekorasi', en: 'Isolates paint bounds for performance' } },
              ],
              conceptHint: {
                id: 'contain: paint memberi tahu browser bahwa lukisan elemen dekoratif tidak memengaruhi bagian lain.',
                en: 'contain: paint tells the browser a decorative element cannot paint outside its box.',
              },
              explanation: {
                id: 'scale(0.97), @keyframes, prefers-reduced-motion, dan contain: paint membangun motion profesional.',
                en: 'scale(0.97), @keyframes, prefers-reduced-motion, and contain: paint deliver polished motion.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan contain: paint untuk isolasi performa lukisan dan prefers-reduced-motion untuk aksesibilitas gerak.',
                en: 'Match contain: paint to paint isolation and prefers-reduced-motion to motion accessibility.',
              },
            },
            {
              id: 'web_u4_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi media query aksesibilitas untuk menonaktifkan animasi bagi pengguna sensitif gerak.',
                en: 'Complete the accessibility media query disabling motion for sensitive users.',
              },
              codeBefore: '@media (prefers-reduced-motion: ',
              codeAfter: ') { * { animation: none; } }',
              options: ['reduce', 'off', 'none', 'disable'],
              correctAnswer: 'reduce',
              conceptHint: {
                id: 'Nilai standar enam huruf ketika sistem operasi meminta pengurangan animasi.',
                en: 'The standard six-letter value when the OS requests reduced motion.',
              },
              explanation: {
                id: 'prefers-reduced-motion: reduce aktif otomatis bila pengguna menyalakan opsi kurangi gerakan di OS.',
                en: 'prefers-reduced-motion: reduce activates automatically when OS reduced motion is enabled.',
              },
              mistake_diagnosis: {
                id: 'Nilai valid untuk prefers-reduced-motion adalah reduce atau no-preference, bukan off atau none.',
                en: 'Valid values for prefers-reduced-motion are reduce or no-preference, not off or none.',
              },
            },
          ],
        },
        {
          id: 'web_u4_l3',
          title: { id: 'Ujian Unit 4: Posisi & Motion', en: 'Unit 4 Checkpoint: Positioning & Motion' },
          subtitle: {
            id: 'Uji ketepatan position, pointer-events, animasi GPU, dan aksesibilitas motion.',
            en: 'Verify mastery of positioning, pointer-events, GPU motion, and reduced motion.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u4_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun efek tekan tombol agar sedikit mengecil saat :active.',
                en: 'Arrange an active press rule scaling a button slightly down.',
              },
              blocks: ['transform: scale(0.97);', '.btn:active {', '}'],
              correctOrder: ['.btn:active {', 'transform: scale(0.97);', '}'],
              conceptHint: {
                id: 'Pseudo-class :active aktif tepat saat tombol ditekan jari atau mouse.',
                en: 'The :active pseudo-class applies during the press gesture.',
              },
              explanation: {
                id: 'transform: scale(0.97) pada :active memberi umpan balik tekan yang responsif dan ringan.',
                en: 'transform: scale(0.97) on :active delivers crisp tactile press feedback.',
              },
              mistake_diagnosis: {
                id: 'Letakkan transform: scale(0.97); di dalam selektor .btn:active { ... }.',
                en: 'Place transform: scale(0.97); inside .btn:active { ... }.',
              },
            },
            {
              id: 'web_u4_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Cegah strip tab horizontal menampilkan scrollbar vertikal kecil sambil tetap bisa digulir ke samping.',
                en: 'Prevent a horizontal tab strip from ever showing a vertical scrollbar while staying scrollable sideways.',
              },
              codeBefore: '.tab-strip { overflow-x: auto; overflow-y: ',
              codeAfter: '; }',
              options: ['hidden', 'auto', 'scroll', 'visible'],
              correctAnswer: 'hidden',
              conceptHint: {
                id: 'Sumbu vertikal harus dikunci agar browser tidak memunculkan panah gulir atas/bawah.',
                en: 'Lock the vertical axis so the browser never renders tiny up/down scroll arrows.',
              },
              explanation: {
                id: 'overflow-x: auto dipadukan dengan overflow-y: hidden dan flex-wrap: nowrap menjaga tab satu baris bersih.',
                en: 'Pairing overflow-x: auto with overflow-y: hidden and nowrap keeps single-row tabs clean.',
              },
              mistake_diagnosis: {
                id: 'overflow-y: auto dapat memicu scrollbar vertikal saat tinggi isi selisih 1px; gunakan overflow-y: hidden.',
                en: 'overflow-y: auto can spawn vertical scrollbars from 1px subpixel rounding; use overflow-y: hidden.',
              },
            },
            {
              id: 'web_u4_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menyebabkan backdrop blur berat di perangkat mobile kelas menengah.',
                en: 'Tap the line applying heavy full-screen backdrop blur that hurts mobile frame rates.',
              },
              codeLines: [
                '.overlay {',
                '  position: fixed;',
                '  inset: 0;',
                '  backdrop-filter: blur(24px);',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Efek kaca buram beradius besar memaksa GPU memproses ulang seluruh layar setiap frame.',
                en: 'Large-radius backdrop blur forces expensive full-screen GPU passes every frame.',
              },
              explanation: {
                id: 'Baris 4 memakai backdrop-filter: blur(24px); ganti dengan scrim tonal semi-transparan biasa agar tetap 60fps.',
                en: 'Line 4 uses backdrop-filter: blur(24px); replace with a solid semi-opaque tonal scrim for 60fps.',
              },
              mistake_diagnosis: {
                id: 'backdrop-filter: blur() sangat mahal di GPU mobile; gunakan warna scrim semi-transparan sebagai gantinya.',
                en: 'backdrop-filter: blur() is expensive on mobile GPUs; use a semi-opaque tonal scrim instead.',
              },
            },
            {
              id: 'web_u4_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti CSS modern dengan kegunaannya.',
                en: 'Match each modern CSS property with its purpose.',
              },
              pairs: [
                { id: 'm1', left: 'inset: 0', right: { id: 'Shorthand top/right/bottom/left bernilai 0', en: 'Shorthand for top/right/bottom/left: 0' } },
                { id: 'm2', left: 'scrollbar-width: thin', right: { id: 'Scrollbar tipis rapi di browser modern', en: 'Clean thin scrollbar in modern browsers' } },
                { id: 'm3', left: 'white-space: nowrap', right: { id: 'Mencegah label tab terpotong 2 baris', en: 'Prevents tab labels wrapping to 2 lines' } },
                { id: 'm4', left: 'mask-image: radial-gradient(...)', right: { id: 'Memudarkan tepi grid secara halus', en: 'Fades decorative grid edges smoothly' } },
              ],
              conceptHint: {
                id: 'inset: 0 menggantikan empat baris top: 0; right: 0; bottom: 0; left: 0;.',
                en: 'inset: 0 replaces top: 0; right: 0; bottom: 0; left: 0; in a single line.',
              },
              explanation: {
                id: 'inset, scrollbar-width, nowrap, dan mask-image menghasilkan antarmuka studio yang tajam dan ringan.',
                en: 'inset, scrollbar-width, nowrap, and mask-image create crisp, lightweight studio interfaces.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan white-space: nowrap untuk menjaga teks satu baris dan inset: 0 untuk mengisi seluruh kontainer.',
                en: 'Match white-space: nowrap to single-line labels and inset: 0 to full-bleed overlays.',
              },
            },
            {
              id: 'web_u4_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan shorthand modern untuk merentangkan overlay menutupi seluruh sisi atas, kanan, bawah, dan kiri.',
                en: 'Use the modern shorthand stretching an overlay to all four edges.',
              },
              codeBefore: '.backdrop { position: fixed; ',
              codeAfter: ': 0; }',
              options: ['inset', 'edges', 'bounds', 'cover'],
              correctAnswer: 'inset',
              conceptHint: {
                id: 'Properti lima huruf yang menetapkan top, right, bottom, dan left sekaligus.',
                en: 'The five-letter logical shorthand setting top, right, bottom, and left together.',
              },
              explanation: {
                id: 'inset: 0; merentangkan elemen fixed/absolute ke keempat tepi dengan sintaks super ringkas.',
                en: 'inset: 0; anchors all four edges of a fixed or absolute layer concisely.',
              },
              mistake_diagnosis: {
                id: 'CSS menyediakan properti standar inset: 0;, bukan edges atau cover.',
                en: 'CSS defines the standard shorthand inset: 0;, not edges or cover.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'web_u5',
      title: { id: 'Formulir, Aksesibilitas & CSS Modern', en: 'Forms, Accessibility & Modern CSS' },
      description: {
        id: 'Bangun formulir semantik berlabel jelas, fokus keyboard WCAG AA, ARIA, dan fungsi clamp() responsif.',
        en: 'Build labeled semantic forms, WCAG AA keyboard focus, ARIA attributes, and responsive clamp() sizing.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan HTML & CSS Unit 5: Formulir & Aksesibilitas',
          en: 'HTML & CSS Unit 5 Cheat Sheet: Forms & Accessibility',
        },
        rules: [
          {
            title: { id: 'Label Terhubung & Input Semantik', en: 'Paired Labels & Semantic Inputs' },
            description: {
              id: 'Hubungkan <label for="id"> dengan <input id="id"> agar klik label memfokuskan input dan pembaca layar jelas.',
              en: 'Connect <label for="id"> to <input id="id"> for screen readers and larger click targets.',
            },
            syntax: '<label for="email">Email</label>\n<input id="email" type="email" required />',
          },
          {
            title: { id: 'Kontras WCAG AA & Fokus Keyboard', en: 'WCAG AA Contrast & Keyboard Focus' },
            description: {
              id: 'Jaga rasio kontras teks minimal 4.5:1 dan pertahankan cincin fokus terlihat pada :focus-visible.',
              en: 'Maintain at least 4.5:1 text contrast and keep visible focus rings with :focus-visible.',
            },
            syntax: 'button:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}',
          },
          {
            title: { id: 'Tipografi Cair clamp()', en: 'Fluid Typography with clamp()' },
            description: {
              id: 'clamp(min, ideal, max) membuat ukuran judul membesar mulus di desktop tanpa meluap di ponsel.',
              en: 'clamp(min, preferred, max) scales headings smoothly across viewports without media query bloat.',
            },
            syntax: 'h1 { font-size: clamp(1.75rem, 3vw, 2.75rem); }',
          },
        ],
        exampleTitle: { id: 'Contoh Formulir Aksesibel', en: 'Accessible Form Example' },
        exampleCode: '<label for="goal">Target Harian</label>\n<input id="goal" type="number" min="10" value="30" />',
        livePreviewHtml:
          '<style>body{margin:0;padding:12px;font-family:system-ui,sans-serif;background:#f5f7f4;color:#1d2b20}label{display:block;font-size:12px;font-weight:700;margin-bottom:6px}input{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #9ab09e;background:#fff;font-size:13px;color:#1d2b20}</style><label for="goal">Target XP Harian</label><input id="goal" type="number" min="10" value="50" />',
      },
      lessons: [
        {
          id: 'web_u5_l1',
          title: { id: 'Formulir Semantik & Validasi HTML5', en: 'Semantic Forms & HTML5 Validation' },
          subtitle: {
            id: 'Menghubungkan label, memilih tipe input tepat, dan validasi bawaan browser.',
            en: 'Pair labels properly, choose input types, and use native HTML5 validation.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'web_u5_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun label aksesibel yang terhubung ke input ber-id "repo".',
                en: 'Arrange an accessible label bound to an input with id "repo".',
              },
              blocks: ['for="repo">', '<label', 'URL Repo</label>'],
              correctOrder: ['<label', 'for="repo">', 'URL Repo</label>'],
              conceptHint: {
                id: 'Atribut for pada <label> harus persis sama dengan atribut id pada <input>.',
                en: 'The for attribute on <label> must exactly match the <input> id.',
              },
              explanation: {
                id: '<label for="repo">URL Repo</label> memperluas area sentuh sekaligus dibacakan oleh screen reader.',
                en: '<label for="repo">URL Repo</label> improves both touch usability and screen-reader clarity.',
              },
              mistake_diagnosis: {
                id: 'Atribut for="repo" ditulis di dalam tag pembuka <label for="repo"> sebelum teks label.',
                en: 'Place for="repo" inside the opening <label for="repo"> tag before the label text.',
              },
            },
            {
              id: 'web_u5_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Atur tombol biasa di dalam <form> agar tidak secara tak sengaja mengirim formulir saat diklik.',
                en: 'Prevent a utility button inside a <form> from accidentally submitting the form.',
              },
              codeBefore: '<button type="',
              codeAfter: '">Batal</button>',
              options: ['button', 'cancel', 'none', 'plain'],
              correctAnswer: 'button',
              conceptHint: {
                id: 'Tanpa atribut type, tombol di dalam <form> default menjadi type="submit".',
                en: 'Without an explicit type, a <button> inside <form> defaults to type="submit".',
              },
              explanation: {
                id: 'type="button" membuat tombol hanya menjalankan aksi klik tanpa men-submit form.',
                en: 'type="button" prevents unintended form submissions for cancel or helper buttons.',
              },
              mistake_diagnosis: {
                id: 'Nilai valid atribut type tombol adalah button, submit, atau reset; gunakan type="button" untuk tombol batal.',
                en: 'Valid button types are button, submit, or reset; use type="button" for non-submit actions.',
              },
            },
            {
              id: 'web_u5_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang memakai <div> sebagai tombol sehingga pengguna keyboard tidak dapat menekan Enter.',
                en: 'Tap the line using a non-semantic <div> instead of a real interactive <button>.',
              },
              codeLines: [
                '<form>',
                '  <label for="name">Nama</label>',
                '  <input id="name" type="text" required />',
                '  <div class="btn" onclick="save()">Simpan</div>',
                '</form>',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: '<div> tidak menerima fokus Tab dan tidak merespons tombol Space/Enter secara bawaan.',
                en: 'A plain <div> is not keyboard-focusable and does not respond to Enter or Space.',
              },
              explanation: {
                id: 'Baris 4 seharusnya menggunakan <button type="submit">Simpan</button> agar aksesibel.',
                en: 'Line 4 should be <button type="submit">Simpan</button> for full keyboard accessibility.',
              },
              mistake_diagnosis: {
                id: 'Selalu pakai elemen <button> asli untuk aksi interaktif, jangan memakai <div> dengan onclick.',
                en: 'Always use a native <button> for interactive actions rather than a clickable <div>.',
              },
            },
            {
              id: 'web_u5_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan atribut formulir HTML5 dengan fungsinya.',
                en: 'Match each HTML5 form attribute with its function.',
              },
              pairs: [
                { id: 'm1', left: 'required', right: { id: 'Wajib diisi sebelum form dikirim', en: 'Must be filled before submission' } },
                { id: 'm2', left: 'type="email"', right: { id: 'Validasi format surel & keyboard @', en: 'Validates email & shows @ mobile keyboard' } },
                { id: 'm3', left: 'aria-label="..."', right: { id: 'Nama aksesibel untuk tombol ikon', en: 'Accessible name for icon-only buttons' } },
                { id: 'm4', left: 'aria-hidden="true"', right: { id: 'Sembunyikan ikon dekoratif dari screen reader', en: 'Hides decorative icons from screen readers' } },
              ],
              conceptHint: {
                id: 'Tombol yang hanya menampilkan ikon (tanpa teks) wajib diberi aria-label.',
                en: 'Icon-only buttons must include aria-label so assistive tech can announce them.',
              },
              explanation: {
                id: 'Kombinasi required, type semantik, aria-label, dan aria-hidden membuat form ramah semua pengguna.',
                en: 'Combining required, semantic input types, aria-label, and aria-hidden makes forms inclusive.',
              },
              mistake_diagnosis: {
                id: 'Bedakan aria-label (memberi nama tombol ikon) dari aria-hidden="true" (menyembunyikan dekorasi murni).',
                en: 'Distinguish aria-label (names icon buttons) from aria-hidden="true" (hides decorative visuals).',
              },
            },
            {
              id: 'web_u5_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Sembunyikan ikon SVG dekoratif di samping teks tombol dari pembaca layar.',
                en: 'Hide a decorative SVG icon next to visible button text from screen readers.',
              },
              codeBefore: '<svg aria-',
              codeAfter: '="true" viewBox="0 0 24 24"></svg>',
              options: ['hidden', 'label', 'silent', 'skip'],
              correctAnswer: 'hidden',
              conceptHint: {
                id: 'Atribut ARIA untuk menyembunyikan elemen visual yang sudah diwakili teks.',
                en: 'The ARIA attribute hiding decorative visuals already explained by text.',
              },
              explanation: {
                id: 'aria-hidden="true" mencegah pembaca layar mengucapkan elemen SVG dekoratif secara ganda.',
                en: 'aria-hidden="true" prevents screen readers from announcing redundant decorative SVGs.',
              },
              mistake_diagnosis: {
                id: 'Gunakan aria-hidden="true" pada ikon dekoratif, bukan aria-silent atau aria-skip.',
                en: 'Use aria-hidden="true" on decorative icons, not aria-silent or aria-skip.',
              },
            },
          ],
        },
        {
          id: 'web_u5_l2',
          title: { id: 'Aksesibilitas WCAG AA & CSS Modern', en: 'WCAG AA Accessibility & Modern CSS' },
          subtitle: {
            id: 'Menguasai clamp(), :focus-visible, rasio kontras 4.5:1, dan peran dialog ARIA.',
            en: 'Master clamp(), :focus-visible, 4.5:1 contrast ratios, and ARIA dialog roles.',
          },
          xpReward: 30,
          gemReward: 15,
          questions: [
            {
              id: 'web_u5_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun aturan fokus keyboard yang jelas pada tombol dengan :focus-visible.',
                en: 'Arrange a clear keyboard focus ring rule using :focus-visible.',
              },
              blocks: ['outline: 2px solid var(--accent);', 'button:focus-visible {', '}'],
              correctOrder: ['button:focus-visible {', 'outline: 2px solid var(--accent);', '}'],
              conceptHint: {
                id: ':focus-visible menampilkan cincin fokus saat navigasi Tab tanpa mengganggu klik mouse biasa.',
                en: ':focus-visible displays the focus ring for keyboard navigation without distracting mouse clicks.',
              },
              explanation: {
                id: 'outline: 2px solid var(--accent); pada :focus-visible menjaga tombol selalu terlihat saat di-Tab.',
                en: 'outline: 2px solid var(--accent); on :focus-visible keeps keyboard navigation crystal clear.',
              },
              mistake_diagnosis: {
                id: 'Tempatkan outline: 2px solid var(--accent); di dalam blok selektor button:focus-visible { ... }.',
                en: 'Place outline: 2px solid var(--accent); inside button:focus-visible { ... }.',
              },
            },
            {
              id: 'web_u5_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Gunakan fungsi CSS untuk membatasi ukuran huruf antara 1.5rem (min) hingga 2.5rem (maks).',
                en: 'Use the CSS math function bounding font size between 1.5rem (min) and 2.5rem (max).',
              },
              codeBefore: 'h1 { font-size: ',
              codeAfter: '(1.5rem, 3vw, 2.5rem); }',
              options: ['clamp', 'range', 'bound', 'scale'],
              correctAnswer: 'clamp',
              conceptHint: {
                id: 'Fungsi lima huruf yang menerima tiga argumen: (minimum, ideal, maksimum).',
                en: 'The five-letter CSS function taking (minimum, preferred, maximum).',
              },
              explanation: {
                id: 'clamp(1.5rem, 3vw, 2.5rem) membuat tipografi responsif mulus di segala ukuran layar.',
                en: 'clamp(1.5rem, 3vw, 2.5rem) produces fluid typography safely bounded at both ends.',
              },
              mistake_diagnosis: {
                id: 'Fungsi CSS standar untuk membatasi nilai antara min dan max adalah clamp(), bukan range() atau bound().',
                en: 'Standard CSS uses clamp(min, preferred, max), not range() or bound().',
              },
            },
            {
              id: 'web_u5_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang menghapus indikator fokus keyboard tanpa menyediakan pengganti.',
                en: 'Tap the line stripping keyboard focus outlines with no visible replacement.',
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
                id: 'Menghapus outline secara global membuat pengguna keyboard kehilangan jejak tombol aktif.',
                en: 'Removing outline without a replacement leaves keyboard users unable to see focus.',
              },
              explanation: {
                id: 'Baris 3 menulis outline: none; tanpa gaya :focus-visible pengganti sehingga melanggar aksesibilitas.',
                en: 'Line 3 sets outline: none; with no :focus-visible replacement, breaking keyboard usability.',
              },
              mistake_diagnosis: {
                id: 'Jangan pernah menghapus outline tanpa menyediakan cincin fokus kontras tinggi pada :focus-visible.',
                en: 'Never strip outline without supplying a clear, high-contrast :focus-visible ring.',
              },
            },
            {
              id: 'web_u5_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan standar aksesibilitas dan fitur CSS modern dengan tujuannya.',
                en: 'Match each accessibility standard or modern CSS feature with its goal.',
              },
              pairs: [
                { id: 'm1', left: '4.5:1 contrast', right: { id: 'Batas minimum WCAG AA teks normal', en: 'WCAG AA minimum for normal body text' } },
                { id: 'm2', left: 'role="dialog"', right: { id: 'Menandai modal bagi teknologi bantu', en: 'Identifies modal dialogs to assistive tech' } },
                { id: 'm3', left: 'aspect-ratio: 16 / 9', right: { id: 'Menjaga proporsi kotak tanpa hack padding', en: 'Maintains box proportions cleanly' } },
                { id: 'm4', left: 'accent-color', right: { id: 'Mewarnai checkbox & radio sesuai tema', en: 'Themes native checkboxes and radios' } },
              ],
              conceptHint: {
                id: 'Rasio 4.5:1 adalah standar minimum WCAG AA agar teks biasa mudah dibaca.',
                en: '4.5:1 is the WCAG AA contrast threshold for normal-sized text.',
              },
              explanation: {
                id: 'Kontras WCAG AA, role="dialog", aspect-ratio, dan accent-color menaikkan kualitas UI ke standar produksi.',
                en: 'WCAG AA contrast, role="dialog", aspect-ratio, and accent-color elevate UI to production polish.',
              },
              mistake_diagnosis: {
                id: 'Ingat batas WCAG AA teks normal adalah 4.5:1 dan modal memakai role="dialog".',
                en: 'Remember WCAG AA normal text requires 4.5:1 contrast and modals use role="dialog".',
              },
            },
            {
              id: 'web_u5_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Tandai modal pengaturan agar pembaca layar tahu dialog menonaktifkan konten di belakangnya.',
                en: 'Mark a settings modal so screen readers know background content is inert.',
              },
              codeBefore: '<div role="dialog" aria-',
              codeAfter: '="true">',
              options: ['modal', 'popup', 'overlay', 'locked'],
              correctAnswer: 'modal',
              conceptHint: {
                id: 'Atribut ARIA lima huruf yang selalu berpasangan dengan role="dialog".',
                en: 'The five-letter ARIA attribute paired with role="dialog".',
              },
              explanation: {
                id: 'role="dialog" aria-modal="true" memberi tahu pembaca layar agar memfokuskan navigasi di dalam modal.',
                en: 'role="dialog" aria-modal="true" informs assistive tech that focus is contained in the modal.',
              },
              mistake_diagnosis: {
                id: 'Spesifikasi WAI-ARIA memakai aria-modal="true" bersama role="dialog".',
                en: 'WAI-ARIA pairs role="dialog" with aria-modal="true".',
              },
            },
          ],
        },
        {
          id: 'web_u5_l3',
          title: { id: 'Ujian Akhir HTML & CSS: UI Siap Produksi', en: 'HTML & CSS Final Checkpoint: Production UI' },
          subtitle: {
            id: 'Selesaikan ujian puncak Unit 5 untuk menuntaskan seluruh jalur HTML & CSS.',
            en: 'Finish the Unit 5 final checkpoint to master the full HTML & CSS track.',
          },
          xpReward: 50,
          gemReward: 20,
          isCheckpoint: true,
          questions: [
            {
              id: 'web_u5_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kartu responsif yang menjaga jarak tepi aman dengan min() CSS.',
                en: 'Arrange a container rule bounding width safely with CSS min().',
              },
              blocks: ['width: min(100% - 2rem, 64rem);', '.shell {', 'margin-inline: auto;', '}'],
              correctOrder: ['.shell {', 'width: min(100% - 2rem, 64rem);', 'margin-inline: auto;', '}'],
              conceptHint: {
                id: 'min(100% - 2rem, 64rem) memberi ruang napas di mobile sekaligus membatasi lebar desktop.',
                en: 'min(100% - 2rem, 64rem) adds side padding on mobile and caps width on desktop.',
              },
              explanation: {
                id: 'width: min(100% - 2rem, 64rem) bersama margin-inline: auto adalah pola kontainer modern paling bersih.',
                en: 'width: min(100% - 2rem, 64rem) with margin-inline: auto is a clean modern container pattern.',
              },
              livePreviewHtml:
                '<style>body{margin:0;padding:12px 0;font-family:system-ui,sans-serif;background:#faf6f0}.shell{background:#efe8dc;border:1px solid #dcd0bc;border-radius:12px;padding:12px;text-align:center;font-size:12px;font-weight:700;color:#2b1f12}{{USER_CODE}}</style><div class="shell">Kontainer Responsif Modern</div>',
              mistake_diagnosis: {
                id: 'Susun blok .shell { diikuti width: min(...), margin-inline: auto;, lalu kurung tutup }.',
                en: 'Place width: min(...) and margin-inline: auto; inside .shell { ... }.',
              },
            },
            {
              id: 'web_u5_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Pilih properti logis CSS modern pengganti margin-left dan margin-right sekaligus.',
                en: 'Choose the modern CSS logical property setting both horizontal margins at once.',
              },
              codeBefore: '.panel { ',
              codeAfter: ': auto; }',
              options: ['margin-inline', 'margin-x', 'margin-sides', 'margin-row'],
              correctAnswer: 'margin-inline',
              conceptHint: {
                id: 'Sumbu horizontal teks kiri-ke-kanan disebut sumbu inline di CSS Logical Properties.',
                en: 'The horizontal text axis is called the inline axis in CSS Logical Properties.',
              },
              explanation: {
                id: 'margin-inline: auto; memusatkan elemen secara horizontal tanpa menimpa margin atas/bawah.',
                en: 'margin-inline: auto; centers horizontally without touching top or bottom margins.',
              },
              mistake_diagnosis: {
                id: 'CSS standar memakai margin-inline (bukan margin-x) untuk margin kiri dan kanan.',
                en: 'Standard CSS uses margin-inline (not margin-x) for horizontal margins.',
              },
            },
            {
              id: 'web_u5_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris tombol dengan warna teks putih di atas aksen pastel terang (gagal kontras WCAG AA).',
                en: 'Tap the line putting white text on a bright pastel pink button (fails WCAG AA contrast).',
              },
              codeLines: [
                '.pastel-btn {',
                '  background: #ff8fa3;',
                '  color: #ffffff;',
                '  border-radius: 12px;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Di atas tombol pastel cerah (#ff8fa3), teks putih memiliki rasio kontras di bawah 4.5:1.',
                en: 'White text on bright pastel pink (#ff8fa3) falls well below the 4.5:1 WCAG AA ratio.',
              },
              explanation: {
                id: 'Baris 3 seharusnya menggunakan warna teks gelap seperti #2b0f17 agar kontras di atas pastel melebihi 4.5:1.',
                en: 'Line 3 should use dark ink such as #2b0f17 so contrast on the pastel button exceeds 4.5:1.',
              },
              mistake_diagnosis: {
                id: 'Pada tombol aksen pastel cerah, selalu pakai warna teks gelap (onAccent gelap) agar memenuhi kontras WCAG AA.',
                en: 'On light pastel accent buttons, always use dark ink for WCAG AA contrast.',
              },
            },
            {
              id: 'web_u5_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti CSS modern dengan kegunaannya.',
                en: 'Match each modern CSS tool with its job.',
              },
              pairs: [
                { id: 'm1', left: 'margin-inline: auto', right: { id: 'Memusatkan blok pada sumbu horizontal', en: 'Centers block along horizontal axis' } },
                { id: 'm2', left: 'clamp(1rem, 2vw, 1.5rem)', right: { id: 'Ukuran cair dengan batas atas & bawah', en: 'Fluid size with min and max bounds' } },
                { id: 'm3', left: 'tabindex="-1"', right: { id: 'Bisa difokus lewat script, dilewati Tab', en: 'Programmatically focusable, skipped by Tab' } },
                { id: 'm4', left: 'aria-live="polite"', right: { id: 'Mengumumkan umpan balik tanpa memotong', en: 'Announces feedback without interrupting' } },
              ],
              conceptHint: {
                id: 'aria-live="polite" sangat berguna untuk banner umpan balik benar/salah di dalam kuis.',
                en: 'aria-live="polite" announces dynamic status banners cleanly to screen readers.',
              },
              explanation: {
                id: 'Menggabungkan properti logis, clamp(), tabindex, dan aria-live menghasilkan web modern yang inklusif.',
                en: 'Logical properties, clamp(), tabindex, and aria-live produce truly polished web apps.',
              },
              mistake_diagnosis: {
                id: 'Cocokkan aria-live="polite" untuk pengumuman umpan balik dinamis dan clamp() untuk skala cair terbatas.',
                en: 'Match aria-live="polite" to dynamic announcements and clamp() to bounded fluid sizing.',
              },
            },
            {
              id: 'web_u5_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Aktifkan pengumuman pembaca layar yang sopan saat banner hasil jawaban muncul.',
                en: 'Enable polite screen-reader announcements when the answer feedback sheet appears.',
              },
              codeBefore: '<div role="status" aria-live="',
              codeAfter: '">Benar!</div>',
              options: ['polite', 'soft', 'quiet', 'auto'],
              correctAnswer: 'polite',
              conceptHint: {
                id: 'Nilai standar ARIA yang menunggu pembaca layar selesai mengucapkan kalimat aktif.',
                en: 'The standard ARIA live value that waits until current speech finishes.',
              },
              explanation: {
                id: 'aria-live="polite" membacakan umpan balik kuis secara halus tanpa memotong pembacaan aktif.',
                en: 'aria-live="polite" announces quiz feedback smoothly without interrupting speech.',
              },
              mistake_diagnosis: {
                id: 'Atribut aria-live menerima nilai polite, assertive, atau off (bukan soft atau quiet).',
                en: 'aria-live accepts polite, assertive, or off (never soft or quiet).',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const webCourse: Course = composeExpandedCourse(
  baseWebCourse,
  webExpansion,
  webAdvanced,
  webMastery,
  webCapstone
);

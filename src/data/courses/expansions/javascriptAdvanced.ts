import { CourseAdvancedPack } from './composeCourse';

export const javascriptAdvanced: CourseAdvancedPack = {
  unit7TitleOverride: {
    id: 'Algoritma & Performa JS',
    en: 'JS Algorithms & Performance',
  },
  subtitle: {
    id: 'Dari variabel ES6 & loop hingga DOM, Fetch API, pola async, arsitektur modular, dan Ujian Final.',
    en: 'From ES6 variables & loops to DOM, Fetch API, async patterns, modular architecture, and the Final Boss.',
  },
  advancedUnits: [
    {
      id: 'js_u8',
      title: {
        id: 'DOM Interaktif, Event & Storage',
        en: 'Interactive DOM, Events & Storage',
      },
      description: {
        id: 'Manipulasi elemen DOM dengan aman, terapkan event delegation, dan simpan state di localStorage.',
        en: 'Manipulate DOM elements safely, apply event delegation, and persist state in localStorage.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan DOM, Event & Storage',
          en: 'DOM, Events & Storage Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Seleksi Aman & textContent', en: 'Safe Selection & textContent' },
            description: {
              id: 'Gunakan textContent dibanding innerHTML saat menampilkan teks pengguna agar bebas risiko XSS.',
              en: 'Prefer textContent over innerHTML for user text to prevent XSS injection.',
            },
            syntax: 'const title = document.querySelector("#title");\ntitle.textContent = userName;',
          },
          {
            title: { id: 'Event Delegation dengan closest()', en: 'Event Delegation with closest()' },
            description: {
              id: 'Pasang satu listener di container induk lalu deteksi tombol aktif memakai event.target.closest().',
              en: 'Attach one listener to a parent container and detect clicked items via event.target.closest().',
            },
            syntax: 'list.addEventListener("click", (e) => {\n  const btn = e.target.closest("button");\n  if (btn) handlePick(btn.dataset.id);\n});',
          },
          {
            title: { id: 'Simpan Objek di localStorage', en: 'Persist Objects in localStorage' },
            description: {
              id: 'localStorage hanya menyimpan string; bungkus dengan JSON.stringify dan baca lewat JSON.parse.',
              en: 'localStorage stores strings only; serialize with JSON.stringify and read via JSON.parse.',
            },
            syntax: 'localStorage.setItem("prefs", JSON.stringify(prefs));\nconst saved = JSON.parse(localStorage.getItem("prefs") || "{}");',
          },
        ],
        exampleTitle: { id: 'Delegasi Klik Daftar Kursus', en: 'Course List Click Delegation' },
        exampleCode:
          'const list = document.querySelector("#course-list");\nlist?.addEventListener("click", (event) => {\n  const item = event.target.closest("[data-course]");\n  if (!item) return;\n  localStorage.setItem("lastCourse", item.dataset.course);\n});',
      },
      lessons: [
        {
          id: 'js_u8_l1',
          title: { id: 'Seleksi DOM & textContent', en: 'DOM Selection & textContent' },
          subtitle: {
            id: 'Memilih node DOM modern dan memperbarui tampilan secara aman.',
            en: 'Query modern DOM nodes and update rendered text safely.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'js_u8_l1_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti DOM paling aman untuk mengisi teks biasa dari input pengguna.',
                en: 'Fill in the safest DOM property to render plain text from user input.',
              },
              codeBefore: 'const badge = document.querySelector(".badge");\nbadge.',
              codeAfter: ' = userInput;',
              options: ['textContent', 'innerHTML', 'outerHTML', 'insertAdjacentHTML'],
              correctAnswer: 'textContent',
              conceptHint: {
                id: 'Properti ini tidak mem-parse tag HTML sehingga aman dari injeksi skrip.',
                en: 'This property never parses HTML tags, preventing script injection.',
              },
              explanation: {
                id: 'textContent jauh lebih aman dan lebih cepat dibanding innerHTML untuk teks biasa.',
                en: 'textContent is safer and faster than innerHTML for plain text updates.',
              },
              mistake_diagnosis: {
                id: 'innerHTML akan mengeksekusi markup berbahaya jika userInput berisi tag HTML.',
                en: 'innerHTML parses raw markup and introduces XSS risk if userInput contains tags.',
              },
            },
            {
              id: 'js_u8_l1_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk menambahkan kelas active pada tombol yang ditemukan.',
                en: 'Arrange the code to add the active class to a queried button.',
              },
              blocks: ['const btn = document.querySelector("#save");', 'if (btn) {', '  btn.classList.add("active");', '}'],
              correctOrder: ['const btn = document.querySelector("#save");', 'if (btn) {', '  btn.classList.add("active");', '}'],
              conceptHint: {
                id: 'Pilih elemen dulu, periksa apakah ada (if (btn)), baru ubah classList.',
                en: 'Query the element first, guard with if (btn), then call classList.add.',
              },
              explanation: {
                id: 'Menjaga terhadap null mencegah TypeError jika elemen belum ada di halaman.',
                en: 'Guarding against null avoids TypeError if the element is absent.',
              },
              mistake_diagnosis: {
                id: 'btn harus dideklarasikan sebelum dicek di if (btn).',
                en: 'btn must be queried before checking if (btn).',
              },
            },
            {
              id: 'js_u8_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa tanda pagar # saat memilih elemen berdasarkan id.',
                en: 'Find the line that forgets the # prefix when querying by id.',
              },
              codeLines: [
                'const panel = document.querySelector("score-panel");',
                'if (panel) {',
                '  panel.textContent = "120 XP";',
                '}',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'querySelector memakai sintaks selektor CSS penuh (#id atau .class).',
                en: 'querySelector requires full CSS selector syntax (#id or .class).',
              },
              explanation: {
                id: 'Gunakan "#score-panel" agar querySelector mencari atribut id, bukan tag HTML <score-panel>.',
                en: 'Use "#score-panel" so querySelector matches the id attribute instead of a tag name.',
              },
              mistake_diagnosis: {
                id: 'Baris 1 menulis "score-panel" tanpa awalan # sehingga mengembalikan null.',
                en: 'Line 1 passes "score-panel" without # so it returns null.',
              },
            },
            {
              id: 'js_u8_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode classList dengan aksinya.',
                en: 'Match each classList method with what it does.',
              },
              pairs: [
                { id: 'p1', left: 'classList.add("on")', right: { id: 'Tambahkan kelas jika belum ada', en: 'Add class if missing' } },
                { id: 'p2', left: 'classList.remove("on")', right: { id: 'Hapus kelas dari elemen', en: 'Remove class from element' } },
                { id: 'p3', left: 'classList.toggle("on")', right: { id: 'Balik status ada/tidak kelas', en: 'Flip class presence on/off' } },
                { id: 'p4', left: 'classList.contains("on")', right: { id: 'Cek apakah kelas terpasang', en: 'Check if class is present' } },
              ],
              conceptHint: {
                id: 'Nama metode classList langsung menggambarkan efeknya: add, remove, toggle, contains.',
                en: 'Each classList method name matches its effect: add, remove, toggle, contains.',
              },
              explanation: {
                id: 'classList menjaga pengelolaan kelas CSS tetap bersih tanpa memotong string className.',
                en: 'classList manages CSS classes cleanly without manual string splitting.',
              },
              mistake_diagnosis: {
                id: 'toggle membalik status kelas, sedangkan contains hanya mengembalikan boolean.',
                en: 'toggle flips the class, while contains only returns a boolean.',
              },
            },
            {
              id: 'js_u8_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara membaca atribut data-unit-id="u8" dari elemen tombol.',
                en: 'Complete the syntax to read data-unit-id="u8" from a button element.',
              },
              codeBefore: 'const unitId = btn.dataset.',
              codeAfter: ';',
              options: ['unitId', 'unit-id', 'dataUnitId', 'id'],
              correctAnswer: 'unitId',
              conceptHint: {
                id: 'Atribut data-* dengan tanda hubung otomatis diubah menjadi camelCase di dataset.',
                en: 'Hyphenated data-* attributes convert automatically to camelCase on dataset.',
              },
              explanation: {
                id: 'data-unit-id dipetakan ke btn.dataset.unitId oleh spesifikasi HTML DOM.',
                en: 'data-unit-id maps to btn.dataset.unitId per the HTML DOM specification.',
              },
              mistake_diagnosis: {
                id: 'Hilangkan awalan data- dan ubah tanda hubung ke camelCase: unitId.',
                en: 'Drop the data- prefix and convert hyphens to camelCase: unitId.',
              },
            },
          ],
        },
        {
          id: 'js_u8_l2',
          title: { id: 'Event Delegation & Form', en: 'Event Delegation & Forms' },
          subtitle: {
            id: 'Menangani ratusan item dengan satu listener dan mencegah reload form.',
            en: 'Handle dynamic lists with one listener and prevent form reloads.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'js_u8_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode event untuk mencegah halaman reload saat form dikirim.',
                en: 'Fill in the event method to stop full page reload on form submission.',
              },
              codeBefore: 'form.addEventListener("submit", (e) => {\n  e.',
              codeAfter: '();\n  saveInput();\n});',
              options: ['preventDefault', 'stopReload', 'cancelEvent', 'halt'],
              correctAnswer: 'preventDefault',
              conceptHint: {
                id: 'Metode standar DOM untuk membatalkan perilaku bawaan browser.',
                en: 'The standard DOM method to cancel default browser behavior.',
              },
              explanation: {
                id: 'e.preventDefault() menjaga aplikasi SPA tetap mulus saat memproses submit form.',
                en: 'e.preventDefault() lets your SPA handle form submission without reloading.',
              },
              mistake_diagnosis: {
                id: 'Gunakan e.preventDefault(), bukan stopReload atau cancelEvent.',
                en: 'Use e.preventDefault(), not stopReload or cancelEvent.',
              },
            },
            {
              id: 'js_u8_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun event delegation untuk menangkap klik tombol di dalam ul.',
                en: 'Arrange event delegation to handle button clicks inside a list.',
              },
              blocks: ['  const btn = e.target.closest("button");', 'list.addEventListener("click", (e) => {', '  if (!btn) return;', '  selectItem(btn.dataset.id);\n});'],
              correctOrder: ['list.addEventListener("click", (e) => {', '  const btn = e.target.closest("button");', '  if (!btn) return;', '  selectItem(btn.dataset.id);\n});'],
              conceptHint: {
                id: 'Buka listener, cari tombol terdekat dengan closest(), periksa null, lalu panggil selectItem.',
                en: 'Open the listener, locate the nearest button with closest(), guard null, then call selectItem.',
              },
              explanation: {
                id: 'Delegasi menghemat memori dan tetap bekerja untuk item baru yang ditambahkan dinamis.',
                en: 'Delegation saves memory and automatically works for dynamically added items.',
              },
              mistake_diagnosis: {
                id: 'closest("button") harus dipanggil sebelum if (!btn) return;.',
                en: 'closest("button") must run before if (!btn) return;.',
              },
            },
            {
              id: 'js_u8_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug yang langsung mengeksekusi handler saat addEventListener dipasang.',
                en: 'Find the bug that invokes the handler immediately instead of waiting for a click.',
              },
              codeLines: [
                'function onStart() {',
                '  console.log("go");',
                '}',
                'startBtn.addEventListener("click", onStart());',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Tanda kurung () di belakang onStart memanggil fungsi seketika dan mengirim hasilnya (undefined).',
                en: 'Parentheses () after onStart execute it right away and pass its undefined result.',
              },
              explanation: {
                id: 'Kirim referensi fungsinya saja: startBtn.addEventListener("click", onStart).',
                en: 'Pass the function reference without parentheses: addEventListener("click", onStart).',
              },
              mistake_diagnosis: {
                id: 'Hapus () pada onStart() di baris 4 agar baru berjalan saat tombol diklik.',
                en: 'Remove () from onStart() on line 4 so it runs only on click.',
              },
            },
            {
              id: 'js_u8_l2_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti/metode Event DOM dengan fungsinya.',
                en: 'Match each DOM Event property/method with its role.',
              },
              pairs: [
                { id: 'p1', left: 'e.target', right: { id: 'Elemen terdalam yang diklik', en: 'Innermost clicked element' } },
                { id: 'p2', left: 'e.currentTarget', right: { id: 'Elemen tempat listener dipasang', en: 'Element the listener is attached to' } },
                { id: 'p3', left: 'e.preventDefault()', right: { id: 'Batalkan aksi bawaan browser', en: 'Cancel default browser action' } },
                { id: 'p4', left: 'e.stopPropagation()', right: { id: 'Hentikan bubbling ke induk', en: 'Stop event bubbling upward' } },
              ],
              conceptHint: {
                id: 'Bedakan e.target (asal klik) dan e.currentTarget (pemilik listener).',
                en: 'Distinguish e.target (origin) from e.currentTarget (listener owner).',
              },
              explanation: {
                id: 'Memahami alur bubbling dan target membuat interaksi UI kompleks tetap mudah dikendalikan.',
                en: 'Understanding bubbling and targets keeps complex UI interactions predictable.',
              },
              mistake_diagnosis: {
                id: 'preventDefault membatalkan aksi bawaan, sedangkan stopPropagation menghentikan bubbling.',
                en: 'preventDefault cancels browser defaults, while stopPropagation stops bubbling.',
              },
            },
            {
              id: 'js_u8_l2_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi opsi listener agar event hanya dijalankan satu kali lalu otomatis dilepas.',
                en: 'Fill in the listener option so the callback fires only once and auto-removes.',
              },
              codeBefore: 'btn.addEventListener("click", init, { ',
              codeAfter: ': true });',
              options: ['once', 'single', 'onlyOne', 'autoRemove'],
              correctAnswer: 'once',
              conceptHint: {
                id: 'Nama properti opsi standar addEventListener adalah satu kata pendek.',
                en: 'The standard addEventListener option property is a single short word.',
              },
              explanation: {
                id: '{ once: true } otomatis mencopot listener setelah terpanggil pertama kali.',
                en: '{ once: true } automatically removes the listener after its first invocation.',
              },
              mistake_diagnosis: {
                id: 'Gunakan opsi { once: true } yang didukung penuh oleh browser modern.',
                en: 'Use the standard { once: true } option supported by all modern browsers.',
              },
            },
          ],
        },
        {
          id: 'js_u8_l3',
          title: { id: 'Penyimpanan localStorage & JSON', en: 'localStorage & JSON Persistence' },
          subtitle: {
            id: 'Menyimpan dan memulihkan objek progres pengguna secara aman terhadap error.',
            en: 'Save and restore user progress objects with resilient JSON handling.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'js_u8_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun cara aman membaca objek progress dari localStorage.',
                en: 'Arrange safe code to read a progress object from localStorage.',
              },
              blocks: ['const raw = localStorage.getItem("progress");', 'const data = raw ? JSON.parse(raw) : { xp: 0 };'],
              correctOrder: ['const raw = localStorage.getItem("progress");', 'const data = raw ? JSON.parse(raw) : { xp: 0 };'],
              conceptHint: {
                id: 'Ambil string mentah dulu, lalu cek apakah ada sebelum JSON.parse.',
                en: 'Read the raw string first, then guard before calling JSON.parse.',
              },
              explanation: {
                id: 'Memeriksa raw sebelum JSON.parse memberi nilai awal bersih saat pengguna baru pertama kali membuka aplikasi.',
                en: 'Checking raw before JSON.parse provides clean defaults for first-time users.',
              },
              mistake_diagnosis: {
                id: 'raw harus diambil lewat getItem sebelum di-parse.',
                en: 'raw must be retrieved with getItem before parsing.',
              },
            },
            {
              id: 'js_u8_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menyimpan "[object Object]" alih-alih JSON valid.',
                en: 'Find the line that stores "[object Object]" instead of valid JSON.',
              },
              codeLines: [
                'const state = { xp: 50, streak: 3 };',
                'localStorage.setItem("bitloop", state);',
                'const raw = localStorage.getItem("bitloop");',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'localStorage otomatis memanggil String(value) jika bukan string.',
                en: 'localStorage coerces non-strings via String(value).',
              },
              explanation: {
                id: 'Ubah menjadi localStorage.setItem("bitloop", JSON.stringify(state)).',
                en: 'Change it to localStorage.setItem("bitloop", JSON.stringify(state)).',
              },
              mistake_diagnosis: {
                id: 'Baris 2 mengirim objek state mentah tanpa JSON.stringify.',
                en: 'Line 2 passes the raw state object without JSON.stringify.',
              },
            },
            {
              id: 'js_u8_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode localStorage untuk menghapus satu kunci spesifik saja.',
                en: 'Fill in the localStorage method that deletes one specific key only.',
              },
              codeBefore: 'localStorage.',
              codeAfter: '("draft_code");',
              options: ['removeItem', 'deleteItem', 'clear', 'unset'],
              correctAnswer: 'removeItem',
              conceptHint: {
                id: 'clear() menghapus SEMUA kunci; kita hanya ingin menghapus satu kunci.',
                en: 'clear() wipes ALL keys; we only want to remove a single key.',
              },
              explanation: {
                id: 'localStorage.removeItem(key) menghapus tepat satu entri tanpa mengganggu data lain.',
                en: 'localStorage.removeItem(key) removes a single entry without touching other keys.',
              },
              mistake_diagnosis: {
                id: 'Gunakan removeItem(key), bukan clear() atau deleteItem().',
                en: 'Use removeItem(key), not clear() or deleteItem().',
              },
            },
            {
              id: 'js_u8_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode Web Storage dengan fungsinya.',
                en: 'Match each Web Storage method with its purpose.',
              },
              pairs: [
                { id: 'p1', left: 'setItem(k, v)', right: { id: 'Simpan pasangan kunci dan string', en: 'Store key and string value' } },
                { id: 'p2', left: 'getItem(k)', right: { id: 'Ambil string atau null jika kosong', en: 'Read string or null if missing' } },
                { id: 'p3', left: 'removeItem(k)', right: { id: 'Hapus satu entri tertentu', en: 'Delete one specific entry' } },
              ],
              conceptHint: {
                id: 'Cocokkan set, get, dan remove dengan aksi penyimpanan.',
                en: 'Match set, get, and remove to storage actions.',
              },
              explanation: {
                id: 'API localStorage sederhana namun kuat bila dipasangkan dengan try/catch dan JSON.',
                en: 'The localStorage API is simple yet dependable when paired with try/catch and JSON.',
              },
              mistake_diagnosis: {
                id: 'getItem mengembalikan null saat kunci tidak ada.',
                en: 'getItem returns null whenever a key is absent.',
              },
            },
            {
              id: 'js_u8_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi blok pengaman agar JSON.parse pada data rusak tidak menjatuhkan aplikasi.',
                en: 'Fill in the safety wrapper so JSON.parse on corrupted data never crashes the app.',
              },
              codeBefore: '',
              codeAfter: ' {\n  return JSON.parse(raw);\n} catch {\n  return fallback;\n}',
              options: ['try', 'guard', 'safe', 'check'],
              correctAnswer: 'try',
              conceptHint: {
                id: 'Pasangan blok catch di JavaScript selalu diawali dengan try.',
                en: 'A catch block in JavaScript is always paired with try.',
              },
              explanation: {
                id: 'Membungkus JSON.parse dalam try/catch memastikan aplikasi selalu pulih ke nilai cadangan.',
                en: 'Wrapping JSON.parse in try/catch guarantees graceful recovery to a fallback value.',
              },
              mistake_diagnosis: {
                id: 'JavaScript memakai sintaks try { ... } catch { ... }.',
                en: 'JavaScript uses try { ... } catch { ... } syntax.',
              },
            },
          ],
        },
        {
          id: 'js_u8_l4',
          title: { id: 'Ujian Unit 8: DOM & Storage', en: 'Unit 8 Checkpoint: DOM & Storage' },
          subtitle: {
            id: 'Uji ketepatan manipulasi DOM aman, event delegation, dan penyimpanan lokal.',
            en: 'Verify your mastery of safe DOM updates, event delegation, and local storage.',
          },
          xpReward: 65,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u8_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi saveState yang aman terhadap QuotaExceededError.',
                en: 'Arrange a saveState function resilient to QuotaExceededError.',
              },
              blocks: ['  try {', '    localStorage.setItem(key, JSON.stringify(val));', '  } catch {\n    return false;\n  }', '  return true;'],
              correctOrder: ['  try {', '    localStorage.setItem(key, JSON.stringify(val));', '  } catch {\n    return false;\n  }', '  return true;'],
              conceptHint: {
                id: 'Simpan di dalam try, kembalikan false saat catch, dan true jika sukses.',
                en: 'Write inside try, return false in catch, and return true on success.',
              },
              explanation: {
                id: 'Pada mode privat atau penyimpanan penuh, setItem bisa melempar error sehingga try/catch sangat penting.',
                en: 'In restricted or full storage, setItem can throw, making try/catch essential.',
              },
              mistake_diagnosis: {
                id: 'return true; harus berada setelah blok try/catch selesai.',
                en: 'return true; belongs right after the try/catch block.',
              },
            },
            {
              id: 'js_u8_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang rentan XSS saat menampilkan nama pengguna ke DOM.',
                en: 'Find the XSS-vulnerable line when rendering a username into the DOM.',
              },
              codeLines: [
                'const el = document.querySelector("#greeting");',
                'const name = input.value.trim();',
                'el.innerHTML = "Hi, " + name;',
                'input.value = "";',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Data input pengguna tidak boleh disuntikkan langsung ke innerHTML.',
                en: 'User input must never be injected directly into innerHTML.',
              },
              explanation: {
                id: 'Ganti el.innerHTML menjadi el.textContent agar teks selalu di-escape otomatis.',
                en: 'Replace el.innerHTML with el.textContent so text is automatically escaped.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 memakai innerHTML untuk data mentah pengguna.',
                en: 'Line 3 assigns untrusted user text to innerHTML.',
              },
            },
            {
              id: 'js_u8_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode untuk mencocokkan tombol induk terdekat saat ikon di dalamnya diklik.',
                en: 'Fill in the DOM method to find the enclosing button when an inner icon is clicked.',
              },
              codeBefore: 'const button = event.target.',
              codeAfter: '("button[data-action]");',
              options: ['closest', 'parent', 'findUp', 'matches'],
              correctAnswer: 'closest',
              conceptHint: {
                id: 'Metode ini menelusuri elemen sendiri lalu naik ke leluhurnya.',
                en: 'This method checks the element itself and walks up its ancestors.',
              },
              explanation: {
                id: 'closest() membuat klik pada ikon SVG di dalam tombol tetap mengenali tombol pembungkusnya.',
                en: 'closest() ensures clicks on an inner SVG icon still resolve to the wrapping button.',
              },
              mistake_diagnosis: {
                id: 'matches() hanya mengembalikan boolean; gunakan closest() untuk mendapatkan elemennya.',
                en: 'matches() only returns a boolean; use closest() to retrieve the ancestor element.',
              },
            },
            {
              id: 'js_u8_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan kebutuhan DOM dengan API modern yang tepat.',
                en: 'Match each DOM task with the right modern API.',
              },
              pairs: [
                { id: 'p1', left: 'Render teks aman', right: { id: 'el.textContent', en: 'el.textContent' } },
                { id: 'p2', left: 'Baca data-step="2"', right: { id: 'el.dataset.step', en: 'el.dataset.step' } },
                { id: 'p3', left: 'Cegah submit reload', right: { id: 'e.preventDefault()', en: 'e.preventDefault()' } },
              ],
              conceptHint: {
                id: 'Cocokkan teks aman, atribut data, dan pencegahan submit.',
                en: 'Match safe text, data attributes, and submit prevention.',
              },
              explanation: {
                id: 'Ketiga API ini menjadi standar baku interaksi frontend modern.',
                en: 'These three APIs are everyday staples of modern frontend engineering.',
              },
              mistake_diagnosis: {
                id: 'dataset membaca atribut data-*, bukan textContent.',
                en: 'dataset reads data-* attributes, not textContent.',
              },
            },
            {
              id: 'js_u8_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi JSON untuk mengubah array tugas menjadi string sebelum disimpan.',
                en: 'Fill in the JSON method to convert a tasks array into a string for storage.',
              },
              codeBefore: 'localStorage.setItem("tasks", JSON.',
              codeAfter: '(tasks));',
              options: ['stringify', 'parse', 'encode', 'toText'],
              correctAnswer: 'stringify',
              conceptHint: {
                id: 'Kebalikan dari JSON.parse() adalah JSON.stringify().',
                en: 'The inverse of JSON.parse() is JSON.stringify().',
              },
              explanation: {
                id: 'JSON.stringify mengubah objek atau array JavaScript menjadi string JSON standar.',
                en: 'JSON.stringify serializes JavaScript objects or arrays into standard JSON text.',
              },
              mistake_diagnosis: {
                id: 'parse mengubah string ke objek; untuk objek ke string pakai stringify.',
                en: 'parse turns strings into objects; for objects to strings use stringify.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u9',
      title: {
        id: 'Pola Async, Fetch & AbortController',
        en: 'Async Patterns, Fetch & AbortController',
      },
      description: {
        id: 'Kelola permintaan paralel dengan Promise.allSettled, validasi res.ok pada fetch, dan batalkan request dengan AbortController.',
        en: 'Orchestrate parallel requests with Promise.allSettled, validate res.ok in fetch, and cancel work with AbortController.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Async & Fetch Produksi',
          en: 'Production Async & Fetch Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Selalu Cek response.ok', en: 'Always Check response.ok' },
            description: {
              id: 'fetch() tidak otomatis melempar error untuk status HTTP 404 atau 500; periksa response.ok secara eksplisit.',
              en: 'fetch() does not reject on HTTP 404 or 500; check response.ok explicitly.',
            },
            syntax: 'const res = await fetch(url);\nif (!res.ok) throw new Error(`HTTP ${res.status}`);',
          },
          {
            title: { id: 'Batas Waktu dengan AbortController', en: 'Timeouts with AbortController' },
            description: {
              id: 'Kirim controller.signal ke fetch() dan panggil controller.abort() saat batas waktu tercapai.',
              en: 'Pass controller.signal to fetch() and call controller.abort() on timeout.',
            },
            syntax: 'const ctrl = new AbortController();\nsetTimeout(() => ctrl.abort(), 3500);\nawait fetch(url, { signal: ctrl.signal });',
          },
          {
            title: { id: 'Promise.all vs Promise.allSettled', en: 'Promise.all vs Promise.allSettled' },
            description: {
              id: 'Promise.all gagal cepat saat satu promise ditolak; allSettled menunggu semuanya dan melaporkan status masing-masing.',
              en: 'Promise.all fails fast on the first rejection; allSettled waits for all and reports each status.',
            },
            syntax: 'const results = await Promise.allSettled([p1, p2]);',
          },
        ],
        exampleTitle: { id: 'Helper safeFetch dengan Timeout', en: 'safeFetch Helper with Timeout' },
        exampleCode:
          'async function safeFetchJson(url, ms = 3500) {\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), ms);\n  try {\n    const res = await fetch(url, { signal: ctrl.signal });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  } finally {\n    clearTimeout(timer);\n  }\n}',
      },
      lessons: [
        {
          id: 'js_u9_l1',
          title: { id: 'Fetch API & Validasi res.ok', en: 'Fetch API & res.ok Checks' },
          subtitle: {
            id: 'Memeriksa status HTTP dengan benar sebelum mem-parse body JSON.',
            en: 'Validate HTTP status codes properly before parsing JSON bodies.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'js_u9_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan fetch yang memvalidasi status HTTP sebelum membaca JSON.',
                en: 'Arrange a fetch call that validates HTTP status before reading JSON.',
              },
              blocks: ['if (!res.ok) throw new Error("Failed");', 'const res = await fetch(url);', 'return await res.json();'],
              correctOrder: ['const res = await fetch(url);', 'if (!res.ok) throw new Error("Failed");', 'return await res.json();'],
              conceptHint: {
                id: 'Tunggu fetch dulu, cek !res.ok, baru panggil res.json().',
                en: 'Await fetch first, check !res.ok, then parse res.json().',
              },
              explanation: {
                id: 'Mengecek res.ok mencegah error parse aneh saat server mengembalikan halaman error 404/500.',
                en: 'Checking res.ok avoids cryptic parse failures when a server returns a 404/500 body.',
              },
              mistake_diagnosis: {
                id: 'res harus diperoleh dari fetch sebelum memeriksa res.ok.',
                en: 'res must be awaited from fetch before checking res.ok.',
              },
            },
            {
              id: 'js_u9_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti boolean pada Response yang bernilai true untuk status 200 sampai 299.',
                en: 'Fill in the boolean Response property that is true for status codes 200 through 299.',
              },
              codeBefore: 'if (!response.',
              codeAfter: ') {\n  throw new Error(`Status ${response.status}`);\n}',
              options: ['ok', 'success', 'valid', 'done'],
              correctAnswer: 'ok',
              conceptHint: {
                id: 'Properti standar Fetch Response hanya terdiri dari dua huruf.',
                en: 'The standard Fetch Response property is just two letters.',
              },
              explanation: {
                id: 'response.ok bernilai true untuk rentang status sukses HTTP 2xx.',
                en: 'response.ok is true for all HTTP 2xx success statuses.',
              },
              mistake_diagnosis: {
                id: 'Fetch Response memakai response.ok, bukan response.success.',
                en: 'Fetch Response uses response.ok, not response.success.',
              },
            },
            {
              id: 'js_u9_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa kata kunci await saat memanggil res.json().',
                en: 'Find the line that forgets await when calling res.json().',
              },
              codeLines: [
                'async function loadReleases(url) {',
                '  const res = await fetch(url);',
                '  const data = res.json();',
                '  return data.length;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'res.json() mengembalikan Promise, sehingga data.length akan bernilai undefined.',
                en: 'res.json() returns a Promise, making data.length undefined.',
              },
              explanation: {
                id: 'Tulis const data = await res.json(); agar data berisi array hasil parsing.',
                en: 'Write const data = await res.json(); so data holds the parsed array.',
              },
              mistake_diagnosis: {
                id: 'Baris 3 lupa await pada res.json().',
                en: 'Line 3 is missing await before res.json().',
              },
            },
            {
              id: 'js_u9_l1_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan properti/metode Fetch Response dengan hasilnya.',
                en: 'Match each Fetch Response property/method with what it returns.',
              },
              pairs: [
                { id: 'p1', left: 'res.ok', right: { id: 'Boolean status 200-299', en: 'Boolean for 200-299 status' } },
                { id: 'p2', left: 'res.status', right: { id: 'Angka kode HTTP (mis. 404)', en: 'Numeric HTTP code (e.g. 404)' } },
                { id: 'p3', left: 'res.json()', right: { id: 'Promise objek hasil JSON', en: 'Promise resolving to parsed JSON' } },
                { id: 'p4', left: 'res.text()', right: { id: 'Promise isi teks mentah', en: 'Promise resolving to raw text' } },
              ],
              conceptHint: {
                id: 'Bedakan properti sinkron (ok, status) dan metode async (json, text).',
                en: 'Separate sync properties (ok, status) from async body methods (json, text).',
              },
              explanation: {
                id: 'Menguasai antarmuka Response membuat integrasi API publik bebas kejutan.',
                en: 'Mastering the Response interface keeps public API calls predictable.',
              },
              mistake_diagnosis: {
                id: 'res.status berupa angka (200), sedangkan res.ok berupa boolean.',
                en: 'res.status is a number (200), while res.ok is a boolean.',
              },
            },
            {
              id: 'js_u9_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi header Accept agar API GitHub mengembalikan JSON versi terbaru.',
                en: 'Fill in the Fetch options key used to pass HTTP request headers.',
              },
              codeBefore: 'await fetch(url, {\n  ',
              codeAfter: ': { Accept: "application/json" }\n});',
              options: ['headers', 'meta', 'head', 'config'],
              correctAnswer: 'headers',
              conceptHint: {
                id: 'Opsi standar fetch untuk mengirim HTTP header bernama headers.',
                en: 'The standard fetch option for request headers is headers.',
              },
              explanation: {
                id: 'Properti headers mengirim pasangan kunci-nilai HTTP pada permintaan fetch.',
                en: 'The headers option attaches HTTP key-value pairs to the request.',
              },
              mistake_diagnosis: {
                id: 'Gunakan headers (jamak), bukan head atau meta.',
                en: 'Use headers (plural), not head or meta.',
              },
            },
          ],
        },
        {
          id: 'js_u9_l2',
          title: { id: 'AbortController & Timeout', en: 'AbortController & Timeouts' },
          subtitle: {
            id: 'Membatalkan request lambat secara bersih agar UI tidak pernah macet.',
            en: 'Cancel slow requests cleanly so the UI never hangs.',
          },
          xpReward: 45,
          gemReward: 20,
          questions: [
            {
              id: 'js_u9_l2_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemasangan AbortController dengan batas waktu 3500ms.',
                en: 'Arrange an AbortController setup with a 3500ms timeout.',
              },
              blocks: ['const timer = setTimeout(() => ctrl.abort(), 3500);', 'const ctrl = new AbortController();', 'const res = await fetch(url, { signal: ctrl.signal });'],
              correctOrder: ['const ctrl = new AbortController();', 'const timer = setTimeout(() => ctrl.abort(), 3500);', 'const res = await fetch(url, { signal: ctrl.signal });'],
              conceptHint: {
                id: 'Buat AbortController, pasang timer abort, lalu teruskan ctrl.signal ke fetch.',
                en: 'Create AbortController, schedule abort timer, then pass ctrl.signal to fetch.',
              },
              explanation: {
                id: 'AbortController menghentikan koneksi menggantung sehingga aplikasi tetap responsif.',
                en: 'AbortController cancels stalled requests so the app stays responsive.',
              },
              mistake_diagnosis: {
                id: 'ctrl harus dibuat dulu sebelum timer dan fetch dapat memakai ctrl.',
                en: 'ctrl must be instantiated before timer and fetch reference it.',
              },
            },
            {
              id: 'js_u9_l2_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti AbortController yang dikirimkan ke opsi fetch.',
                en: 'Fill in the AbortController property passed into fetch options.',
              },
              codeBefore: 'await fetch(url, { signal: controller.',
              codeAfter: ' });',
              options: ['signal', 'token', 'abort', 'channel'],
              correctAnswer: 'signal',
              conceptHint: {
                id: 'Nama propertinya sama persis dengan kunci opsi fetch di sebelah kiri.',
                en: 'Its property name matches the fetch option key on the left.',
              },
              explanation: {
                id: 'controller.signal adalah objek AbortSignal yang didengarkan oleh fetch.',
                en: 'controller.signal is the AbortSignal observed by fetch.',
              },
              mistake_diagnosis: {
                id: 'controller.abort() adalah metode pemicunya, sedangkan controller.signal yang dikirim ke fetch.',
                en: 'controller.abort() triggers cancellation, while controller.signal is passed to fetch.',
              },
            },
            {
              id: 'js_u9_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa membersihkan timer timeout setelah fetch selesai.',
                en: 'Find the block that leaks the timeout timer after fetch completes.',
              },
              codeLines: [
                'const ctrl = new AbortController();',
                'const id = setTimeout(() => ctrl.abort(), 3000);',
                'try {',
                '  return await fetch(url, { signal: ctrl.signal });',
                '} finally {',
                '  // missing cleanup',
                '}',
              ],
              bugLineIndex: 5,
              conceptHint: {
                id: 'Timer harus dihentikan dengan clearTimeout(id) di dalam finally.',
                en: 'The timer should be cleared with clearTimeout(id) inside finally.',
              },
              explanation: {
                id: 'Memanggil clearTimeout(id) di finally mencegah kebocoran timer dan pembatalan tak sengaja.',
                en: 'Calling clearTimeout(id) in finally prevents timer leaks and stray aborts.',
              },
              mistake_diagnosis: {
                id: 'Baris 6 kosong tanpa clearTimeout(id).',
                en: 'Line 6 omits clearTimeout(id).',
              },
            },
            {
              id: 'js_u9_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi nama error standar saat fetch dibatalkan oleh AbortController.',
                en: 'Fill in the standard error name thrown when fetch is cancelled by AbortController.',
              },
              codeBefore: 'catch (err) {\n  if (err.name === "',
              codeAfter: '") return null;\n}',
              options: ['AbortError', 'CancelError', 'TimeoutError', 'StopError'],
              correctAnswer: 'AbortError',
              conceptHint: {
                id: 'Namanya diawali kata Abort diikuti Error.',
                en: 'Its name starts with Abort followed by Error.',
              },
              explanation: {
                id: 'Memeriksa err.name === "AbortError" membedakan pembatalan disengaja dari error tak terduga.',
                en: 'Checking err.name === "AbortError" separates intentional cancellation from real failures.',
              },
              mistake_diagnosis: {
                id: 'Browser melempar DOMException dengan name "AbortError".',
                en: 'Browsers throw a DOMException whose name is "AbortError".',
              },
            },
            {
              id: 'js_u9_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan komponen pembatalan request dengan perannya.',
                en: 'Match each cancellation component with its role.',
              },
              pairs: [
                { id: 'p1', left: 'controller.abort()', right: { id: 'Picu pembatalan request aktif', en: 'Trigger cancellation of active request' } },
                { id: 'p2', left: 'controller.signal', right: { id: 'Sinyal yang dikirim ke fetch', en: 'Signal passed into fetch' } },
                { id: 'p3', left: 'clearTimeout(id)', right: { id: 'Hentikan timer di blok finally', en: 'Clear timer inside finally' } },
              ],
              conceptHint: {
                id: 'Cocokkan abort(), signal, dan clearTimeout().',
                en: 'Match abort(), signal, and clearTimeout().',
              },
              explanation: {
                id: 'Tiga langkah ini adalah pola standar emas untuk fetch tahan banting.',
                en: 'These three steps form the gold-standard pattern for resilient fetch calls.',
              },
              mistake_diagnosis: {
                id: 'abort() membatalkan, signal meneruskan sinyal, clearTimeout membersihkan timer.',
                en: 'abort() cancels, signal forwards the state, clearTimeout cleans the timer.',
              },
            },
          ],
        },
        {
          id: 'js_u9_l3',
          title: { id: 'Promise Combinators & Debounce', en: 'Promise Combinators & Debounce' },
          subtitle: {
            id: 'Menggabungkan banyak tugas paralel dan menahan event input beruntun.',
            en: 'Combine concurrent promises and tame rapid-fire user input events.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'js_u9_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi combinator Promise yang menunggu semua tugas selesai meski sebagian gagal.',
                en: 'Fill in the Promise combinator that waits for every promise even if some reject.',
              },
              codeBefore: 'const outcomes = await Promise.',
              codeAfter: '([fetchA(), fetchB()]);',
              options: ['allSettled', 'all', 'race', 'any'],
              correctAnswer: 'allSettled',
              conceptHint: {
                id: 'Promise.all berhenti di error pertama; combinator ini mengembalikan semua hasil.',
                en: 'Promise.all rejects on the first error; this combinator reports every outcome.',
              },
              explanation: {
                id: 'Promise.allSettled mengembalikan array berisi status "fulfilled" atau "rejected" untuk tiap item.',
                en: 'Promise.allSettled returns an array of "fulfilled" or "rejected" outcome objects.',
              },
              mistake_diagnosis: {
                id: 'Promise.all gagal total bila satu saja gagal; gunakan Promise.allSettled.',
                en: 'Promise.all fails entirely if one rejects; use Promise.allSettled.',
              },
            },
            {
              id: 'js_u9_l3_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi debounce sederhana untuk menunda eksekusi hingga ketikan berhenti.',
                en: 'Arrange a clean debounce helper that waits until typing pauses.',
              },
              blocks: ['  let timer;', 'function debounce(fn, ms) {', '  return (...args) => {', '    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}'],
              correctOrder: ['function debounce(fn, ms) {', '  let timer;', '  return (...args) => {', '    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}'],
              conceptHint: {
                id: 'Simpan timer di closure luar, lalu reset clearTimeout di setiap pemanggilan.',
                en: 'Keep timer in the outer closure, then reset it with clearTimeout on each call.',
              },
              explanation: {
                id: 'Debounce mencegah pencarian atau penyimpanan berulang puluhan kali per detik.',
                en: 'Debouncing prevents firing dozens of redundant searches or saves per second.',
              },
              mistake_diagnosis: {
                id: 'let timer; harus berada di dalam debounce tetapi di luar fungsi return (...args).',
                en: 'let timer; belongs inside debounce but outside the returned (...args) function.',
              },
            },
            {
              id: 'js_u9_l3_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menjalankan dua fetch independen secara berurutan lambat alih-alih paralel.',
                en: 'Find the line that runs two independent fetches sequentially instead of in parallel.',
              },
              codeLines: [
                'async function loadDashboard() {',
                '  const user = await fetchUser();',
                '  const stats = await fetchStats();',
                '  return { user, stats };',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'fetchStats tidak bergantung pada user, namun terpaksa menunggu fetchUser selesai dulu.',
                en: 'fetchStats does not depend on user, yet waits for fetchUser to finish first.',
              },
              explanation: {
                id: 'Gunakan const [user, stats] = await Promise.all([fetchUser(), fetchStats()]); agar berjalan paralel.',
                en: 'Use const [user, stats] = await Promise.all([fetchUser(), fetchStats()]); to run concurrently.',
              },
              mistake_diagnosis: {
                id: 'Dua await berurutan menggandakan latensi; jalankan bersamaan dengan Promise.all.',
                en: 'Two sequential awaits double total latency; run them concurrently with Promise.all.',
              },
            },
            {
              id: 'js_u9_l3_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan setiap Promise combinator dengan perilakunya.',
                en: 'Match each Promise combinator with its behavior.',
              },
              pairs: [
                { id: 'p1', left: 'Promise.all', right: { id: 'Tunggu semua sukses, gagal cepat', en: 'Wait for all, fail fast' } },
                { id: 'p2', left: 'Promise.allSettled', right: { id: 'Tunggu semua selesai tanpa gagal cepat', en: 'Wait for all regardless of errors' } },
                { id: 'p3', left: 'Promise.race', right: { id: 'Ambil yang paling cepat selesai', en: 'Settle with the fastest promise' } },
                { id: 'p4', left: 'Promise.any', right: { id: 'Ambil yang pertama berhasil', en: 'Resolve with the first fulfillment' } },
              ],
              conceptHint: {
                id: 'Bedakan race (tercepat sukses/gagal) dan any (pertama sukses).',
                en: 'Distinguish race (first settled) from any (first fulfilled).',
              },
              explanation: {
                id: 'Memilih combinator yang tepat membuat alur konkurensi JS sangat ringkas.',
                en: 'Picking the right combinator makes JS concurrency concise and clear.',
              },
              mistake_diagnosis: {
                id: 'Promise.any mengabaikan rejection sampai satu berhasil; Promise.race mengambil yang pertama selesai.',
                en: 'Promise.any ignores rejections until one succeeds; Promise.race takes whichever settles first.',
              },
            },
            {
              id: 'js_u9_l3_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti status pada objek hasil Promise.allSettled saat promise berhasil.',
                en: 'Fill in the status string returned by Promise.allSettled when a promise succeeds.',
              },
              codeBefore: 'const okItems = outcomes.filter((o) => o.status === "',
              codeAfter: '");',
              options: ['fulfilled', 'resolved', 'success', 'ok'],
              correctAnswer: 'fulfilled',
              conceptHint: {
                id: 'Dua nilai status resmi allSettled adalah "fulfilled" dan "rejected".',
                en: 'The two official allSettled status strings are "fulfilled" and "rejected".',
              },
              explanation: {
                id: 'Setiap hasil sukses memiliki { status: "fulfilled", value }.',
                en: 'Each successful entry has shape { status: "fulfilled", value }.',
              },
              mistake_diagnosis: {
                id: 'Status resminya adalah "fulfilled", bukan "resolved" atau "success".',
                en: 'The spec status string is "fulfilled", not "resolved" or "success".',
              },
            },
          ],
        },
        {
          id: 'js_u9_l4',
          title: { id: 'Ujian Unit 9: Async Tangguh', en: 'Unit 9 Checkpoint: Resilient Async' },
          subtitle: {
            id: 'Uji penerapan fetch aman, pembatalan timeout, dan paralelisme Promise.',
            en: 'Test your command of safe fetch, timeout cancellation, and Promise concurrency.',
          },
          xpReward: 70,
          gemReward: 30,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u9_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pemanggilan paralel dua endpoint dengan Promise.all.',
                en: 'Arrange a parallel fetch of two endpoints using Promise.all.',
              },
              blocks: ['const [a, b] = await Promise.all([', '  fetchJson("/a"),', '  fetchJson("/b"),', ']);'],
              correctOrder: ['const [a, b] = await Promise.all([', '  fetchJson("/a"),', '  fetchJson("/b"),', ']);'],
              conceptHint: {
                id: 'Buka Promise.all([...]), masukkan kedua panggilan, lalu tutup array dan kurung.',
                en: 'Open Promise.all([...]), list both calls, then close the array and call.',
              },
              explanation: {
                id: 'Destructuring array hasil Promise.all membuat kode paralel sangat terbaca.',
                en: 'Array destructuring on Promise.all keeps parallel data loading super readable.',
              },
              mistake_diagnosis: {
                id: 'Pastikan pembuka Promise.all([ berada di baris pertama dan penutup ]); di akhir.',
                en: 'Place the opening Promise.all([ first and closing ]); last.',
              },
            },
            {
              id: 'js_u9_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug yang memodifikasi window.fetch secara global alih-alih membuat fungsi pembungkus.',
                en: 'Find the line that unsafely overwrites window.fetch instead of wrapping fetch in a helper.',
              },
              codeLines: [
                'const nativeFetch = window.fetch;',
                'window.fetch = (url) => nativeFetch(url);',
                'export async function loadData(url) {',
                '  return await fetch(url);',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Pada browser modern tertentu, window.fetch bisa berupa getter read-only.',
                en: 'In modern environments, window.fetch can be a read-only getter.',
              },
              explanation: {
                id: 'Jangan pernah monkey-patch window.fetch; buat helper seperti safeFetch(url) yang memanggil fetch() asli.',
                en: 'Never monkey-patch window.fetch; write a helper like safeFetch(url) wrapping native fetch().',
              },
              mistake_diagnosis: {
                id: 'Baris 2 menetapkan window.fetch yang memicu TypeError di browser dengan getter-only fetch.',
                en: 'Line 2 assigns window.fetch, throwing TypeError when fetch is getter-only.',
              },
            },
            {
              id: 'js_u9_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara menyambungkan dua sinyal abort atau membatalkan otomatis dalam 3 detik di browser modern.',
                en: 'Fill in the built-in AbortSignal helper that auto-aborts after a given millisecond timeout.',
              },
              codeBefore: 'await fetch(url, { signal: AbortSignal.',
              codeAfter: '(3000) });',
              options: ['timeout', 'after', 'delay', 'expire'],
              correctAnswer: 'timeout',
              conceptHint: {
                id: 'Metode statis modern ini bernama AbortSignal.timeout(ms).',
                en: 'This modern static helper is named AbortSignal.timeout(ms).',
              },
              explanation: {
                id: 'AbortSignal.timeout(3000) membuat sinyal timeout ringkas tanpa perlu mengelola setTimeout manual.',
                en: 'AbortSignal.timeout(3000) creates a timeout signal cleanly without manual timers.',
              },
              mistake_diagnosis: {
                id: 'Nama metode statis resminya adalah AbortSignal.timeout(ms).',
                en: 'The standard static method is AbortSignal.timeout(ms).',
              },
            },
            {
              id: 'js_u9_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan masalah async dengan solusi terbaiknya.',
                en: 'Match each async problem with its best solution.',
              },
              pairs: [
                { id: 'p1', left: 'Request menggantung terlalu lama', right: { id: 'AbortController + timeout', en: 'AbortController + timeout' } },
                { id: 'p2', left: 'Input pencarian terlalu sering menembak', right: { id: 'Debounce timer', en: 'Debounce timer' } },
                { id: 'p3', left: 'Status 404 lolos tanpa error', right: { id: 'Cek if (!res.ok)', en: 'Check if (!res.ok)' } },
              ],
              conceptHint: {
                id: 'Hubungkan timeout, input cepat, dan status 404 dengan pola penanganannya.',
                en: 'Pair timeouts, rapid input, and 404 status with their matching solutions.',
              },
              explanation: {
                id: 'Ketiga pola ini menjaga aplikasi web tetap cepat dan stabil dalam kondisi nyata.',
                en: 'These three patterns keep web apps fast and reliable in real-world usage.',
              },
              mistake_diagnosis: {
                id: 'Debounce menahan input cepat, sedangkan AbortController membatalkan request lambat.',
                en: 'Debounce tames rapid input, whereas AbortController cancels slow requests.',
              },
            },
            {
              id: 'js_u9_l4_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi klausa pembersihan agar indikator loading selalu dimatikan meski fetch gagal.',
                en: 'Fill in the cleanup block so the loading state always resets even if fetch throws.',
              },
              codeBefore: 'try {\n  await load();\n} ',
              codeAfter: ' {\n  setLoading(false);\n}',
              options: ['finally', 'always', 'after', 'done'],
              correctAnswer: 'finally',
              conceptHint: {
                id: 'Klausa ini selalu dieksekusi di akhir blok try/catch.',
                en: 'This clause always runs at the end of try/catch.',
              },
              explanation: {
                id: 'Meletakkan setLoading(false) di finally mencegah spinner macet selamanya saat terjadi error.',
                en: 'Putting setLoading(false) inside finally prevents stuck loading spinners on errors.',
              },
              mistake_diagnosis: {
                id: 'JavaScript memakai finally, bukan always atau after.',
                en: 'JavaScript uses finally, not always or after.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u10',
      title: {
        id: 'Arsitektur Modular & Ujian Final',
        en: 'Modular Architecture & Final Boss',
      },
      description: {
        id: 'Kuasai pembaruan state immutable, Map/WeakMap, pencegahan race condition, dan taklukkan Ujian Final JavaScript.',
        en: 'Master immutable state updates, Map/WeakMap, race condition fixes, and conquer the JavaScript Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan Arsitektur Modular JS',
          en: 'Modular JS Architecture Cheat Sheet',
        },
        rules: [
          {
            title: { id: 'Pembaruan State Immutable', en: 'Immutable State Updates' },
            description: {
              id: 'Gunakan spread, map, dan filter untuk membuat salinan baru tanpa memutasi objek lama.',
              en: 'Use spread, map, and filter to create fresh copies without mutating existing state.',
            },
            syntax: 'const next = { ...state, xp: state.xp + 25 };\nconst updated = items.map((x) => x.id === id ? { ...x, done: true } : x);',
          },
          {
            title: { id: 'structuredClone & Map', en: 'structuredClone & Map' },
            description: {
              id: 'structuredClone menyalin objek bersarang secara dalam; Map unggul untuk cache dengan kunci dinamis.',
              en: 'structuredClone deep-copies nested objects; Map excels for dynamic key caches.',
            },
            syntax: 'const copy = structuredClone(nestedObj);\nconst cache = new Map();',
          },
          {
            title: { id: 'Guard Race Condition', en: 'Race Condition Guard' },
            description: {
              id: 'Bandingkan requestId terbaru atau batalkan request lama agar respons usang tidak menimpa UI.',
              en: 'Compare the latest requestId or abort older requests so stale responses never overwrite UI.',
            },
            syntax: 'let activeReq = 0;\nconst reqId = ++activeReq;\nconst data = await load();\nif (reqId !== activeReq) return;',
          },
        ],
        exampleTitle: { id: 'Reducer State Murni', en: 'Pure State Reducer' },
        exampleCode:
          'function awardXp(state, lessonId, xp) {\n  if (state.done.includes(lessonId)) return state;\n  return {\n    ...state,\n    xp: state.xp + xp,\n    done: [...state.done, lessonId],\n  };\n}',
      },
      lessons: [
        {
          id: 'js_u10_l1',
          title: { id: 'State Immutable & structuredClone', en: 'Immutable State & structuredClone' },
          subtitle: {
            id: 'Memperbarui objek dan array bersarang tanpa efek samping tersembunyi.',
            en: 'Update nested objects and arrays without hidden side effects.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'js_u10_l1_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pembaruan immutable untuk menambah lessonId ke array completed.',
                en: 'Arrange an immutable update that appends lessonId to completed.',
              },
              blocks: ['const next = {', '  ...prev,', '  completed: [...prev.completed, lessonId],', '};'],
              correctOrder: ['const next = {', '  ...prev,', '  completed: [...prev.completed, lessonId],', '};'],
              conceptHint: {
                id: 'Salin seluruh properti prev dulu dengan ...prev, lalu timpa properti completed.',
                en: 'Spread ...prev first, then override the completed array with a new copy.',
              },
              explanation: {
                id: 'Membuat objek dan array baru menjaga deteksi perubahan React/UI tetap akurat.',
                en: 'Creating fresh object and array references keeps reactive UI change detection accurate.',
              },
              mistake_diagnosis: {
                id: '...prev harus muncul sebelum completed agar tidak menimpa nilai baru.',
                en: '...prev must appear before completed so it does not overwrite your update.',
              },
            },
            {
              id: 'js_u10_l1_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi bawaan modern JS untuk deep clone objek bersarang.',
                en: 'Fill in the built-in modern JS function to deep-clone a nested object.',
              },
              codeBefore: 'const copy = ',
              codeAfter: '(originalState);',
              options: ['structuredClone', 'deepCopy', 'Object.clone', 'JSON.clone'],
              correctAnswer: 'structuredClone',
              conceptHint: {
                id: 'Fungsi global standar browser/Node ini menangani Date, Map, dan objek bersarang.',
                en: 'This standard global function handles Dates, Maps, and nested objects.',
              },
              explanation: {
                id: 'structuredClone menyalin seluruh level objek secara mendalam tanpa trik JSON.parse(JSON.stringify).',
                en: 'structuredClone deep-copies nested structures cleanly without JSON round-trips.',
              },
              mistake_diagnosis: {
                id: 'Fungsi standarnya bernama structuredClone, bukan deepCopy atau Object.clone.',
                en: 'The standard built-in is named structuredClone, not deepCopy or Object.clone.',
              },
            },
            {
              id: 'js_u10_l1_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang memutasi array asli secara langsung saat mengurutkan skor.',
                en: 'Find the line that mutates the original scores array in place while sorting.',
              },
              codeLines: [
                'function topScores(scores) {',
                '  const sorted = scores.sort((a, b) => b - a);',
                '  return sorted.slice(0, 3);',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Array.prototype.sort() mengubah array aslinya secara in-place.',
                en: 'Array.prototype.sort() mutates the original array in place.',
              },
              explanation: {
                id: 'Gunakan [...scores].sort(...) atau scores.toSorted(...) agar array input tetap utuh.',
                en: 'Use [...scores].sort(...) or scores.toSorted(...) so the input array remains untouched.',
              },
              mistake_diagnosis: {
                id: 'Baris 2 memanggil scores.sort() langsung tanpa menyalin array lebih dulu.',
                en: 'Line 2 calls scores.sort() directly without copying the array first.',
              },
            },
            {
              id: 'js_u10_l1_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode array ES2023 yang mengembalikan array terurut baru tanpa mutasi.',
                en: 'Fill in the ES2023 array method that returns a new sorted array without mutating.',
              },
              codeBefore: 'const ranked = scores.',
              codeAfter: '((a, b) => b - a);',
              options: ['toSorted', 'sortCopy', 'sorted', 'sortImmutable'],
              correctAnswer: 'toSorted',
              conceptHint: {
                id: 'Metode copy-by-value ES2023 memakai awalan to... (seperti toReversed, toSorted).',
                en: 'ES2023 non-mutating array methods use the to... prefix (toReversed, toSorted).',
              },
              explanation: {
                id: 'toSorted() menyortir secara immutable dan tidak mengubah array asal.',
                en: 'toSorted() returns a freshly sorted array without mutating the original.',
              },
              mistake_diagnosis: {
                id: 'Nama metode resminya adalah toSorted, bukan sorted atau sortCopy.',
                en: 'The official method name is toSorted, not sorted or sortCopy.',
              },
            },
            {
              id: 'js_u10_l1_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan metode array immutable dengan fungsinya.',
                en: 'Match each non-mutating array method with its effect.',
              },
              pairs: [
                { id: 'p1', left: 'arr.map(fn)', right: { id: 'Ubah tiap elemen ke array baru', en: 'Transform each element into a new array' } },
                { id: 'p2', left: 'arr.filter(fn)', right: { id: 'Saring elemen ke array baru', en: 'Keep matching items in a new array' } },
                { id: 'p3', left: 'arr.toSorted()', right: { id: 'Urutkan tanpa ubah array asal', en: 'Sort without mutating original' } },
              ],
              conceptHint: {
                id: 'Ketiganya selalu menghasilkan array baru tanpa memutasi input.',
                en: 'All three return a fresh array without mutating the input.',
              },
              explanation: {
                id: 'Mengutamakan operasi non-mutasi meminimalkan bug state yang sulit dilacak.',
                en: 'Preferring non-mutating methods eliminates hard-to-trace state bugs.',
              },
              mistake_diagnosis: {
                id: 'map mentransformasi panjang yang sama, sedangkan filter menyaring elemen.',
                en: 'map transforms every item, while filter selects a subset.',
              },
            },
          ],
        },
        {
          id: 'js_u10_l2',
          title: { id: 'Map, Set & WeakMap Cache', en: 'Map, Set & WeakMap Caching' },
          subtitle: {
            id: 'Memilih koleksi kunci-nilai yang cepat dan bebas kebocoran memori.',
            en: 'Choose fast, memory-safe key-value collections for caching.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'js_u10_l2_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi koleksi yang otomatis membebaskan memori cache saat objek kunci dihapus GC.',
                en: 'Fill in the collection that lets garbage collection free entries when key objects disappear.',
              },
              codeBefore: 'const domMeta = new ',
              codeAfter: '();',
              options: ['WeakMap', 'Map', 'Set', 'Object'],
              correctAnswer: 'WeakMap',
              conceptHint: {
                id: 'Koleksi ini memegang referensi lemah (weak) terhadap objek kunci.',
                en: 'This collection holds weak references to its object keys.',
              },
              explanation: {
                id: 'WeakMap sangat cocok untuk metadata node DOM karena tidak menghalangi garbage collector.',
                en: 'WeakMap is ideal for DOM node metadata because it never blocks garbage collection.',
              },
              mistake_diagnosis: {
                id: 'Map biasa menahan referensi kuat yang bisa memicu memory leak untuk node DOM.',
                en: 'A regular Map holds strong references that can leak detached DOM nodes.',
              },
            },
            {
              id: 'js_u10_l2_q2',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi cache sederhana menggunakan Map.',
                en: 'Arrange a simple Map-backed cache lookup.',
              },
              blocks: ['  if (cache.has(id)) return cache.get(id);', 'function getCourse(id) {', '  const val = buildCourse(id);', '  cache.set(id, val);\n  return val;\n}'],
              correctOrder: ['function getCourse(id) {', '  if (cache.has(id)) return cache.get(id);', '  const val = buildCourse(id);', '  cache.set(id, val);\n  return val;\n}'],
              conceptHint: {
                id: 'Periksa cache.has(id) lebih dulu; jika belum ada, bangun, simpan via cache.set, lalu kembalikan.',
                en: 'Check cache.has(id) first; on miss, compute, store via cache.set, then return.',
              },
              explanation: {
                id: 'Map.has/get/set menawarkan pencarian O(1) dan bebas bentrok dengan properti Object.prototype.',
                en: 'Map.has/get/set gives O(1) lookup with zero Object.prototype key collisions.',
              },
              mistake_diagnosis: {
                id: 'Cek cache.has(id) harus dilakukan sebelum buildCourse(id).',
                en: 'Check cache.has(id) before computing buildCourse(id).',
              },
            },
            {
              id: 'js_u10_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang menggunakan string primitif sebagai kunci WeakMap (tidak diizinkan).',
                en: 'Find the line that uses a primitive string key in a WeakMap (forbidden).',
              },
              codeLines: [
                'const meta = new WeakMap();',
                'const node = { id: 1 };',
                'meta.set(node, "ok");',
                'meta.set("key", "bad");',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'Kunci WeakMap harus berupa objek (atau Symbol non-terdaftar), bukan string.',
                en: 'WeakMap keys must be objects (or non-registered Symbols), never strings.',
              },
              explanation: {
                id: 'meta.set("key", "bad") melempar TypeError; gunakan Map biasa jika kuncinya string.',
                en: 'meta.set("key", "bad") throws TypeError; use a standard Map for string keys.',
              },
              mistake_diagnosis: {
                id: 'Baris 4 memakai string "key" pada WeakMap.',
                en: 'Line 4 passes string "key" to WeakMap.set.',
              },
            },
            {
              id: 'js_u10_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara tercepat menghapus elemen duplikat dari array ID pelajaran.',
                en: 'Complete the cleanest one-liner to deduplicate an array of lesson IDs.',
              },
              codeBefore: 'const uniqueIds = [...new ',
              codeAfter: '(lessonIds)];',
              options: ['Set', 'Map', 'Array', 'WeakSet'],
              correctAnswer: 'Set',
              conceptHint: {
                id: 'Struktur koleksi ini hanya menyimpan nilai unik dan menjaga urutan penyisipan.',
                en: 'This collection stores unique values only while preserving insertion order.',
              },
              explanation: {
                id: '[...new Set(lessonIds)] menghapus duplikat dalam waktu O(n) dengan kode sangat ringkas.',
                en: '[...new Set(lessonIds)] deduplicates in O(n) time in a single readable expression.',
              },
              mistake_diagnosis: {
                id: 'Set menyimpan nilai unik dan bisa di-spread; WeakSet tidak iterable.',
                en: 'Set stores unique values and is iterable; WeakSet is not iterable.',
              },
            },
            {
              id: 'js_u10_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan koleksi JS modern dengan keunggulan utamanya.',
                en: 'Match each modern JS collection with its main strength.',
              },
              pairs: [
                { id: 'p1', left: 'Set', right: { id: 'Daftar nilai unik & cek has() O(1)', en: 'Unique values & O(1) has() check' } },
                { id: 'p2', left: 'Map', right: { id: 'Kunci bebas tipe & simpan urutan', en: 'Any key type & insertion order' } },
                { id: 'p3', left: 'WeakMap', right: { id: 'Cache metadata objek ramah GC', en: 'GC-friendly object metadata cache' } },
              ],
              conceptHint: {
                id: 'Bedakan nilai unik (Set), pasangan kunci-nilai (Map), dan referensi lemah (WeakMap).',
                en: 'Distinguish unique values (Set), key-value pairs (Map), and weak refs (WeakMap).',
              },
              explanation: {
                id: 'Memilih struktur koleksi modern membuat kode lebih cepat dan lebih bersih daripada trik objek biasa.',
                en: 'Using modern collections yields faster, cleaner code than plain-object workarounds.',
              },
              mistake_diagnosis: {
                id: 'WeakMap khusus kunci objek agar ramah GC, sedangkan Map menerima semua tipe kunci.',
                en: 'WeakMap requires object keys for GC safety, while Map accepts any key type.',
              },
            },
          ],
        },
        {
          id: 'js_u10_l3',
          title: { id: 'Race Condition & Debugging', en: 'Race Conditions & Debugging' },
          subtitle: {
            id: 'Menjaga konsistensi UI saat beberapa operasi async selesai di urutan tak terduga.',
            en: 'Keep UI consistent when overlapping async tasks finish out of order.',
          },
          xpReward: 50,
          gemReward: 25,
          questions: [
            {
              id: 'js_u10_l3_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pengaman race condition memakai penghitung requestId.',
                en: 'Arrange a race-condition guard using a monotonic requestId.',
              },
              blocks: ['  const data = await fetchCourse(id);', '  const req = ++latestReq;', '  if (req !== latestReq) return;', '  render(data);'],
              correctOrder: ['  const req = ++latestReq;', '  const data = await fetchCourse(id);', '  if (req !== latestReq) return;', '  render(data);'],
              conceptHint: {
                id: 'Catat req sebelum await, lalu cek apakah req masih sama dengan latestReq sesudah await.',
                en: 'Capture req before await, then verify req === latestReq after await.',
              },
              explanation: {
                id: 'Jika pengguna cepat berpindah tab, respons lama otomatis diabaikan sehingga UI tidak menampilkan data salah.',
                en: 'If a user switches tabs quickly, stale responses are discarded instead of overwriting the UI.',
              },
              mistake_diagnosis: {
                id: 'req = ++latestReq harus dijalankan sebelum await fetchCourse(id).',
                en: 'req = ++latestReq must execute before await fetchCourse(id).',
              },
            },
            {
              id: 'js_u10_l3_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug closure klasik dengan var di dalam loop setTimeout.',
                en: 'Find the classic closure bug caused by var inside a setTimeout loop.',
              },
              codeLines: [
                'for (var i = 0; i < 3; i++) {',
                '  setTimeout(() => {',
                '    console.log(i);',
                '  }, 100);',
                '}',
              ],
              bugLineIndex: 0,
              conceptHint: {
                id: 'var bersifat function-scoped sehingga ketiga callback mencetak angka 3.',
                en: 'var is function-scoped so all three callbacks print 3.',
              },
              explanation: {
                id: 'Ganti var menjadi let agar setiap iterasi memiliki binding i tersendiri.',
                en: 'Replace var with let so each loop iteration gets its own block-scoped i.',
              },
              mistake_diagnosis: {
                id: 'Baris 1 memakai var i alih-alih let i.',
                en: 'Line 1 uses var i instead of let i.',
              },
            },
            {
              id: 'js_u10_l3_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi operator nullish coalescing agar nilai 0 tetap dipertahankan (tidak tertimpa 10).',
                en: 'Fill in the nullish coalescing operator so 0 is preserved instead of falling back to 10.',
              },
              codeBefore: 'const volume = savedVolume ',
              codeAfter: ' 10;',
              options: ['??', '||', '&&', '?:'],
              correctAnswer: '??',
              conceptHint: {
                id: 'Operator || menganggap 0 falsy; kita butuh operator yang hanya jatuh ke default saat null/undefined.',
                en: 'The || operator treats 0 as falsy; we want fallback only for null or undefined.',
              },
              explanation: {
                id: 'savedVolume ?? 10 menjaga 0 (mute) tetap 0, sementara undefined diganti 10.',
                en: 'savedVolume ?? 10 keeps 0 (muted) intact while replacing undefined with 10.',
              },
              mistake_diagnosis: {
                id: 'Jika memakai ||, volume 0% akan salah direset menjadi 10.',
                en: 'With ||, a 0% muted volume would mistakenly reset to 10.',
              },
            },
            {
              id: 'js_u10_l3_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi metode Object yang mencegah penambahan atau pengubahan properti konfigurasi.',
                en: 'Fill in the Object method that locks a config object against edits.',
              },
              codeBefore: 'export const CONFIG = Object.',
              codeAfter: '({ timeoutMs: 3500 });',
              options: ['freeze', 'lock', 'const', 'readonly'],
              correctAnswer: 'freeze',
              conceptHint: {
                id: 'Nama metode standar JavaScript berarti membekukan objek.',
                en: 'The standard JavaScript method literally means to freeze an object.',
              },
              explanation: {
                id: 'Object.freeze membuat objek konfigurasi read-only di runtime.',
                en: 'Object.freeze prevents runtime mutations to shared configuration objects.',
              },
              mistake_diagnosis: {
                id: 'Gunakan Object.freeze(...), bukan Object.lock.',
                en: 'Use Object.freeze(...), not Object.lock.',
              },
            },
            {
              id: 'js_u10_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan jebakan JS halus dengan perbaikan yang tepat.',
                en: 'Match each subtle JS pitfall with its exact fix.',
              },
              pairs: [
                { id: 'p1', left: '0 || 70 menjadi 70', right: { id: 'Gunakan 0 ?? 70', en: 'Use 0 ?? 70' } },
                { id: 'p2', left: 'var i di loop async', right: { id: 'Ganti dengan let i', en: 'Switch to let i' } },
                { id: 'p3', left: 'Respons async usang menimpa UI', right: { id: 'AbortController / requestId', en: 'AbortController / requestId' } },
              ],
              conceptHint: {
                id: 'Hubungkan nullish coalescing, block scope let, dan guard race condition.',
                en: 'Match nullish coalescing, block-scoped let, and race guards.',
              },
              explanation: {
                id: 'Menghindari tiga jebakan ini langsung meningkatkan keandalan aplikasi JavaScript kamu.',
                en: 'Avoiding these three pitfalls immediately raises the reliability of your JS code.',
              },
              mistake_diagnosis: {
                id: '?? mengatasi falsy 0, sedangkan let mengatasi bug closure loop.',
                en: '?? fixes falsy 0, whereas let fixes loop closure bugs.',
              },
            },
          ],
        },
        {
          id: 'js_u10_l4',
          title: { id: 'Ujian Final JavaScript', en: 'JavaScript Final Boss' },
          subtitle: {
            id: 'Tantangan pamungkas lintas semua 10 unit JavaScript untuk gelar Master JS.',
            en: 'The ultimate challenge across all 10 JavaScript units to earn JS mastery.',
          },
          xpReward: 120,
          gemReward: 50,
          isCheckpoint: true,
          isFinalBoss: true,
          questions: [
            {
              id: 'js_u10_l4_q1',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun fungsi safeFetch yang memakai AbortController, cek res.ok, dan bersihkan timer.',
                en: 'Arrange a safeFetch helper with AbortController, res.ok validation, and timer cleanup.',
              },
              blocks: ['  const ctrl = new AbortController();\n  const t = setTimeout(() => ctrl.abort(), 3500);', '  try {\n    const res = await fetch(url, { signal: ctrl.signal });', '    if (!res.ok) throw new Error(String(res.status));\n    return await res.json();', '  } finally {\n    clearTimeout(t);\n  }'],
              correctOrder: ['  const ctrl = new AbortController();\n  const t = setTimeout(() => ctrl.abort(), 3500);', '  try {\n    const res = await fetch(url, { signal: ctrl.signal });', '    if (!res.ok) throw new Error(String(res.status));\n    return await res.json();', '  } finally {\n    clearTimeout(t);\n  }'],
              conceptHint: {
                id: 'Siapkan controller & timer -> try fetch -> cek res.ok & json -> finally clearTimeout.',
                en: 'Setup controller & timer -> try fetch -> check res.ok & json -> finally clearTimeout.',
              },
              explanation: {
                id: 'Pola lengkap ini aman, tidak memodifikasi window.fetch, dan selalu membersihkan timer.',
                en: 'This complete pattern is safe, never patches window.fetch, and always clears timers.',
              },
              mistake_diagnosis: {
                id: 'Pastikan finally { clearTimeout(t); } menutup blok try di urutan paling akhir.',
                en: 'Keep finally { clearTimeout(t); } closing the try block at the very end.',
              },
            },
            {
              id: 'js_u10_l4_q2',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug yang secara tidak sengaja memutasi state lama pada reducer.',
                en: 'Find the line that accidentally mutates previous state inside a reducer.',
              },
              codeLines: [
                'function addPoints(state, delta) {',
                '  state.points += delta;',
                '  return { ...state };',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Baris 2 mengubah properti state asli sebelum menyalinnya.',
                en: 'Line 2 mutates the original state property before spreading.',
              },
              explanation: {
                id: 'Kembalikan langsung { ...state, points: state.points + delta } tanpa memutasi state.',
                en: 'Return { ...state, points: state.points + delta } directly without mutating state.',
              },
              mistake_diagnosis: {
                id: 'state.points += delta langsung mengubah objek input.',
                en: 'state.points += delta mutates the incoming object directly.',
              },
            },
            {
              id: 'js_u10_l4_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara membaca nilai volume dari settings agar 0 tidak tertimpa default 70.',
                en: 'Complete the fallback expression so a saved 0 volume is not overwritten by 70.',
              },
              codeBefore: 'const vol = settings?.sfxVolume ',
              codeAfter: ' 70;',
              options: ['??', '||', '&&', '?.'],
              correctAnswer: '??',
              conceptHint: {
                id: 'Gunakan nullish coalescing untuk hanya menangani null dan undefined.',
                en: 'Use nullish coalescing to fallback only on null or undefined.',
              },
              explanation: {
                id: 'Kombinasi optional chaining (?.) dan nullish coalescing (??) sangat aman untuk objek konfigurasi.',
                en: 'Pairing optional chaining (?.) with nullish coalescing (??) is ideal for config objects.',
              },
              mistake_diagnosis: {
                id: 'Operator || akan menimpa angka 0 dengan 70; pakai ??.',
                en: 'The || operator replaces 0 with 70; use ??.',
              },
            },
            {
              id: 'js_u10_l4_q4',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan pola produksi JavaScript dengan tujuannya.',
                en: 'Match each production JavaScript pattern with its goal.',
              },
              pairs: [
                { id: 'p1', left: 'el.textContent', right: { id: 'Tampilkan teks bebas XSS', en: 'XSS-safe text rendering' } },
                { id: 'p2', left: 'Promise.allSettled', right: { id: 'Kumpulkan semua hasil async', en: 'Collect all async outcomes' } },
                { id: 'p3', left: 'structuredClone', right: { id: 'Deep copy objek bersarang', en: 'Deep copy nested objects' } },
                { id: 'p4', left: 'WeakMap', right: { id: 'Cache objek tanpa memory leak', en: 'Leak-free object caching' } },
              ],
              conceptHint: {
                id: 'Hubungkan XSS, semua hasil async, deep copy, dan cache ramah GC.',
                en: 'Connect XSS safety, all async outcomes, deep copy, and GC-friendly cache.',
              },
              explanation: {
                id: 'Menguasai keempat pola ini menandakan kesiapan membangun aplikasi JS skala produksi.',
                en: 'Mastering these four patterns marks readiness for production JS engineering.',
              },
              mistake_diagnosis: {
                id: 'Periksa kembali: structuredClone untuk deep copy, WeakMap untuk cache objek.',
                en: 'Double-check: structuredClone deep-copies, WeakMap caches object metadata.',
              },
            },
            {
              id: 'js_u10_l4_q5',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan bug sintaks async yang menggunakan await di dalam fungsi non-async.',
                en: 'Find the line that uses await inside a non-async callback.',
              },
              codeLines: [
                'async function syncAll(urls) {',
                '  return urls.map((url) => {',
                '    return await fetch(url);',
                '  });',
                '}',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Kata kunci async pada syncAll tidak otomatis membuat arrow callback di dalam map menjadi async.',
                en: 'async on syncAll does not make the inner arrow callback inside map async.',
              },
              explanation: {
                id: 'Tambahkan async pada callback map: urls.map(async (url) => ...) lalu bungkus dengan Promise.all.',
                en: 'Mark the callback async: urls.map(async (url) => ...) and wrap with Promise.all.',
              },
              mistake_diagnosis: {
                id: 'Callback (url) => pada baris 2 harus diberi awalan async agar await valid.',
                en: 'The (url) => callback on line 2 needs async before await can be used inside it.',
              },
            },
            {
              id: 'js_u10_l4_q6',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi cara membungkus hasil urls.map(async ...) agar mengembalikan satu Promise array hasil.',
                en: 'Fill in the combinator to await an array of promises returned by urls.map(async ...).',
              },
              codeBefore: 'const responses = await Promise.',
              codeAfter: '(urls.map((u) => fetch(u)));',
              options: ['all', 'join', 'merge', 'wait'],
              correctAnswer: 'all',
              conceptHint: {
                id: 'Combinator standar untuk menunggu array of Promises menjadi satu array hasil.',
                en: 'The standard combinator that resolves an array of Promises into an array of values.',
              },
              explanation: {
                id: 'Promise.all(urls.map(...)) menjalankan seluruh permintaan paralel dan mengembalikan array sesuai urutan.',
                en: 'Promise.all(urls.map(...)) runs all requests concurrently and preserves output order.',
              },
              mistake_diagnosis: {
                id: 'JavaScript memakai Promise.all(...), bukan Promise.wait atau Promise.join.',
                en: 'JavaScript uses Promise.all(...), not Promise.wait or Promise.join.',
              },
            },
          ],
        },
      ],
    },
  ],
};

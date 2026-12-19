import { CourseMasteryPack } from './composeCourse';

export const javascriptMastery: CourseMasteryPack = {
  unit10TitleOverride: {
    id: 'Performa Browser, Modul & Testing',
    en: 'Browser Performance, Modules & Testing',
  },
  subtitle: {
    id: '12 Unit lengkap: dari ES6 & DOM hingga async/await, event loop, Web APIs, keamanan, pola reaktif, dan Ujian Final.',
    en: '12 complete units: from ES6 & DOM to async/await, event loop, Web APIs, security, reactive patterns, and the Final Boss.',
  },
  injectQuestionsByLessonId: {
    js_u1_l1: [
      {
        id: 'js_u1_l1_v11_type',
        type: 'type_code',
        prompt: {
          id: 'Ketik deklarasi variabel konstan bernama app yang bernilai "Bitloop".',
          en: 'Type a constant variable declaration named app with value "Bitloop".',
        },
        placeholder: 'const app = "Bitloop";',
        acceptedAnswers: ['const app = "Bitloop";', 'const app = "Bitloop"', "const app = 'Bitloop';", "const app = 'Bitloop'"],
        helperChips: ['const', '=', '"', ';', 'let'],
        conceptHint: {
          id: 'Gunakan kata kunci const karena nilainya tidak berubah.',
          en: 'Use the const keyword because the binding will not be reassigned.',
        },
        explanation: {
          id: 'const app = "Bitloop"; mendeklarasikan ikatan tetap yang aman dari penimpaan tak sengaja.',
          en: 'const app = "Bitloop"; declares an immutable binding safe from accidental reassignment.',
        },
      },
      {
        id: 'js_u1_l1_v11_predict',
        type: 'predict_output',
        prompt: {
          id: 'Apa hasil yang dicetak console.log dari template literal berikut?',
          en: 'What does console.log print from this template literal?',
        },
        codeSnippet: 'const xp = 25;\nconsole.log(`XP: ${xp * 2}`);',
        options: ['XP: 50', 'XP: ${xp * 2}', 'XP: 252', '50'],
        correctAnswer: 'XP: 50',
        conceptHint: {
          id: 'Backtick (`) mengevaluasi ekspresi JavaScript di dalam ${...}.',
          en: 'Backticks (`) evaluate JavaScript expressions inside ${...}.',
        },
        explanation: {
          id: 'xp * 2 bernilai 50 lalu disisipkan ke string menjadi "XP: 50".',
          en: 'xp * 2 evaluates to 50 and interpolates into "XP: 50".',
        },
      },
    ],
    js_u1_l2: [
      {
        id: 'js_u1_l2_v11_tf',
        type: 'true_false',
        prompt: {
          id: 'Tentukan apakah pernyataan perbandingan ketat di JavaScript ini Benar atau Salah.',
          en: 'Decide whether this statement about strict equality in JavaScript is True or False.',
        },
        codeSnippet: 'console.log(5 === "5");',
        statement: {
          id: 'Ekspresi 5 === "5" menghasilkan false karena tipe number berbeda dengan string.',
          en: 'The expression 5 === "5" evaluates to false because number differs from string.',
        },
        correctBoolean: true,
        conceptHint: {
          id: 'Operator === memeriksa nilai sekaligus tipe data tanpa konversi otomatis.',
          en: 'The === operator checks both value and type with no implicit coercion.',
        },
        explanation: {
          id: 'Benar! 5 === "5" adalah false, sedangkan 5 == "5" melakukan konversi tipe sehingga bernilai true.',
          en: 'True! 5 === "5" is false, whereas loose == coerces types and returns true.',
        },
      },
    ],
  },
  masteryUnits: [
    {
      id: 'js_u11',
      title: {
        id: 'Web APIs Modern, Storage & Observers',
        en: 'Modern Web APIs, Storage & Observers',
      },
      description: {
        id: 'Gunakan AbortController, IntersectionObserver, Intl, dan Web Storage untuk interaksi browser yang mulus 60fps.',
        en: 'Use AbortController, IntersectionObserver, Intl, and Web Storage for smooth 60fps browser interactions.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 11: Web APIs Modern',
          en: 'JavaScript Unit 11 Cheat Sheet: Modern Web APIs',
        },
        rules: [
          {
            title: { id: 'Pembatalan dengan AbortController', en: 'Cancellation with AbortController' },
            description: {
              id: 'Kirim controller.signal ke fetch() atau event listener agar mudah dibatalkan saat komponen ditutup.',
              en: 'Pass controller.signal to fetch() or listeners for clean teardown.',
            },
            syntax: 'const ac = new AbortController();\nfetch(url, { signal: ac.signal });\nac.abort();',
          },
          {
            title: { id: 'Serialisasi localStorage', en: 'localStorage Serialization' },
            description: {
              id: 'localStorage hanya menyimpan string; gunakan JSON.stringify saat menulis dan JSON.parse saat membaca.',
              en: 'localStorage stores strings only; pair JSON.stringify on write with JSON.parse on read.',
            },
            syntax: 'localStorage.setItem("prefs", JSON.stringify({ dark: true }));',
          },
          {
            title: { id: 'structuredClone()', en: 'structuredClone()' },
            description: {
              id: 'Salin objek bersarang secara mendalam secara native tanpa merusak Date atau Map.',
              en: 'Deep-clone nested objects natively while preserving Date and Map values.',
            },
            syntax: 'const copy = structuredClone(original);',
          },
        ],
        exampleTitle: { id: 'Fetch Aman dengan Abort', en: 'Safe Abortable Fetch' },
        exampleCode:
          'async function loadJson(url) {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), 3000);\n  try {\n    const res = await fetch(url, { signal: controller.signal });\n    return await res.json();\n  } finally {\n    clearTimeout(timer);\n  }\n}',
      },
      lessons: [
        {
          id: 'js_u11_l1',
          title: { id: 'AbortController & Fetch Aman', en: 'AbortController & Safe Fetch' },
          subtitle: {
            id: 'Membatalkan permintaan lama dan membersihkan listener tanpa kebocoran memori.',
            en: 'Cancel stale requests and clean up listeners without memory leaks.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'js_u11_l1_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik ekspresi untuk membuat instance AbortController baru bernama controller.',
                en: 'Type the statement to create a new AbortController named controller.',
              },
              placeholder: 'const controller = new AbortController();',
              acceptedAnswers: ['const controller = new AbortController();', 'const controller = new AbortController()'],
              helperChips: ['const', 'new', 'AbortController', '(', ')', ';'],
              conceptHint: {
                id: 'Gunakan kata kunci new sebelum AbortController().',
                en: 'Use the new operator before AbortController().',
              },
              explanation: {
                id: 'new AbortController() menyediakan properti .signal dan metode .abort() untuk membatalkan operasi.',
                en: 'new AbortController() provides .signal and .abort() to cancel async tasks cleanly.',
              },
            },
            {
              id: 'js_u11_l1_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari pemeriksaan status sinyal setelah abort() dipanggil?',
                en: 'What does inspecting signal.aborted print after calling abort()?',
              },
              codeSnippet: 'const ac = new AbortController();\nac.abort();\nconsole.log(ac.signal.aborted);',
              options: ['true', 'false', 'undefined', 'Error'],
              correctAnswer: 'true',
              conceptHint: {
                id: 'Properti boolean aborted langsung berubah menjadi true saat abort() dipanggil.',
                en: 'The boolean aborted property flips immediately to true once abort() runs.',
              },
              explanation: {
                id: 'ac.abort() menandai ac.signal.aborted menjadi true dan memicu event abort pada pendengarnya.',
                en: 'ac.abort() sets ac.signal.aborted to true and fires the abort event on listeners.',
              },
            },
            {
              id: 'js_u11_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai fetch() saat server merespons status HTTP 404.',
                en: 'Evaluate this statement about fetch() when a server returns HTTP 404.',
              },
              statement: {
                id: 'fetch() TIDAK otomatis menolak Promise pada status 404; kita harus memeriksa res.ok.',
                en: 'fetch() does NOT reject its Promise on HTTP 404; you must check res.ok.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'fetch() hanya reject pada kegagalan jaringan atau pembatalan AbortController.',
                en: 'fetch() only rejects on network failures or explicit aborts.',
              },
              explanation: {
                id: 'Benar! Selalu periksa if (!res.ok) sebelum memanggil res.json() agar error HTTP tertangani.',
                en: 'True! Always check if (!res.ok) before calling res.json() to handle HTTP error codes.',
              },
            },
            {
              id: 'js_u11_l1_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA kegunaan sah dari AbortController.signal di browser modern.',
                en: 'Select ALL valid uses of AbortController.signal in modern browsers.',
              },
              options: [
                { id: 'a', label: { id: 'Membatalkan permintaan fetch()', en: 'Canceling an in-flight fetch()' } },
                { id: 'b', label: { id: 'Melepas addEventListener otomatis saat abort()', en: 'Auto-removing addEventListener on abort()' } },
                { id: 'c', label: { id: 'Menghapus file lokal dari hard disk pengguna', en: 'Deleting arbitrary local files on disk' } },
                { id: 'd', label: { id: 'Menerapkan timeout dengan AbortSignal.timeout()', en: 'Applying timeouts with AbortSignal.timeout()' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'AbortSignal dipakai untuk membatalkan fetch, listener, dan timeout di browser.',
                en: 'AbortSignal coordinates cancellation for fetch, event listeners, and timeouts.',
              },
              explanation: {
                id: 'AbortController adalah standar universal di Web Platform untuk pembatalan operasi dan pembersihan listener.',
                en: 'AbortController is the standard Web Platform primitive for cancellation and listener cleanup.',
              },
            },
            {
              id: 'js_u11_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi properti respons untuk memastikan kode status HTTP berada di rentang 200-299.',
                en: 'Fill in the Response property that checks for an HTTP 200-299 status.',
              },
              codeBefore: 'if (!response.',
              codeAfter: ') throw new Error("Request gagal");',
              options: ['ok', 'success', 'valid', 'ready'],
              correctAnswer: 'ok',
              conceptHint: {
                id: 'Properti boolean singkat terdiri dari 2 huruf.',
                en: 'It is a 2-letter boolean property on the Response object.',
              },
              explanation: {
                id: 'response.ok bernilai true hanya jika status HTTP berada di rentang sukses 200 sampai 299.',
                en: 'response.ok is true only when the HTTP status falls in the 200 to 299 success range.',
              },
            },
          ],
        },
        {
          id: 'js_u11_l2',
          title: { id: 'Storage, Cloning & Intl API', en: 'Storage, Cloning & Intl API' },
          subtitle: {
            id: 'Menyimpan data aman di localStorage, menyalin objek dalam, dan memformat angka lokal.',
            en: 'Persist state in localStorage, deep-clone safely, and format locale-aware numbers.',
          },
          xpReward: 50,
          gemReward: 20,
          questions: [
            {
              id: 'js_u11_l2_q1',
              type: 'type_code',
              prompt: {
                id: 'Ketik panggilan native JavaScript untuk menyalin dalam (deep clone) objek state.',
                en: 'Type the native JavaScript call to deep-clone the object state.',
              },
              codePrefix: 'const copy = ',
              placeholder: 'structuredClone(state)',
              acceptedAnswers: ['structuredClone(state)', 'structuredClone(state);'],
              helperChips: ['structuredClone', '(', ')', 'state', ';'],
              conceptHint: {
                id: 'Nama fungsi bawaannya diawali kata structured.',
                en: 'The built-in global function starts with the word structured.',
              },
              explanation: {
                id: 'structuredClone(state) menyalin objek bersarang secara mendalam tanpa referensi bersama.',
                en: 'structuredClone(state) deep-copies nested structures without shared references.',
              },
            },
            {
              id: 'js_u11_l2_q2',
              type: 'predict_output',
              prompt: {
                id: 'Apa output dari mutasi salinan dangkal (shallow copy) berikut?',
                en: 'What does mutating a nested object after a shallow spread copy print?',
              },
              codeSnippet: 'const a = { stats: { xp: 10 } };\nconst b = { ...a };\nb.stats.xp = 99;\nconsole.log(a.stats.xp);',
              options: ['99', '10', 'undefined', 'Error'],
              correctAnswer: '99',
              conceptHint: {
                id: 'Spread { ...a } hanya menyalin satu tingkat; objek stats masih merujuk referensi yang sama.',
                en: 'Object spread { ...a } is shallow; stats still points to the same nested reference.',
              },
              explanation: {
                id: 'Karena spread itu shallow, mengubah b.stats.xp ikut mengubah a.stats.xp menjadi 99.',
                en: 'Because spread is shallow, changing b.stats.xp also mutates a.stats.xp to 99.',
              },
            },
            {
              id: 'js_u11_l2_q3',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang keliru saat menyimpan objek ke localStorage.',
                en: 'Tap the line that incorrectly stores an object into localStorage.',
              },
              codeLines: [
                'const user = { name: "Dina", xp: 80 };',
                'localStorage.setItem("user", user);',
                'const raw = localStorage.getItem("user");',
                'console.log(raw);',
              ],
              bugLineIndex: 1,
              conceptHint: {
                id: 'Objek yang langsung dikirim ke localStorage akan berubah menjadi "[object Object]".',
                en: 'Passing a raw object to localStorage coerces it to "[object Object]".',
              },
              explanation: {
                id: 'Baris 2 harus membungkus objek dengan JSON.stringify(user) sebelum disimpan.',
                en: 'Line 2 must serialize the object with JSON.stringify(user) before saving.',
              },
            },
            {
              id: 'js_u11_l2_q4',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi API standar untuk memformat angka ribuan sesuai lokal Indonesia.',
                en: 'Fill in the built-in API to format numbers with locale separators.',
              },
              codeBefore: 'const fmt = new ',
              codeAfter: '.NumberFormat("id-ID").format(12500);',
              options: ['Intl', 'Locale', 'Format', 'Number'],
              correctAnswer: 'Intl',
              conceptHint: {
                id: 'Namespace internasionalisasi JavaScript terdiri dari 4 huruf diawali huruf kapital I.',
                en: 'JavaScript internationalization lives under a 4-letter capitalized namespace.',
              },
              explanation: {
                id: 'Intl.NumberFormat memformat angka, mata uang, dan persentase sesuai kaidah bahasa lokal.',
                en: 'Intl.NumberFormat formats numbers, currencies, and percentages per locale rules.',
              },
            },
            {
              id: 'js_u11_l2_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan Web API dengan kegunaan utamanya.',
                en: 'Match each Web API to its main purpose.',
              },
              pairs: [
                { id: 'p1', left: 'localStorage', right: { id: 'Penyimpanan key-value persisten per origin', en: 'Persistent key-value storage per origin' } },
                { id: 'p2', left: 'sessionStorage', right: { id: 'Tersimpan selama tab browser aktif', en: 'Persists only while the browser tab stays open' } },
                { id: 'p3', left: 'Intl.DateTimeFormat', right: { id: 'Format tanggal & waktu sesuai lokal', en: 'Locale-aware date and time formatting' } },
                { id: 'p4', left: 'structuredClone', right: { id: 'Salinan mendalam (deep copy) native', en: 'Native deep object cloning' } },
              ],
              conceptHint: {
                id: 'Bedakan persistensi localStorage dengan sessionStorage yang terikat satu tab.',
                en: 'Distinguish persistent localStorage from tab-scoped sessionStorage.',
              },
              explanation: {
                id: 'Keempat API bawaan ini menghilangkan kebutuhan pustaka eksternal untuk tugas browser umum.',
                en: 'These built-in APIs handle common browser tasks cleanly with zero extra dependencies.',
              },
            },
          ],
        },
        {
          id: 'js_u11_l3',
          title: { id: 'Observers & Animasi 60fps', en: 'Observers & 60fps Animation' },
          subtitle: {
            id: 'Mengamati visibilitas elemen dan menyinkronkan frame lewat requestAnimationFrame.',
            en: 'Track element visibility and sync frame updates via requestAnimationFrame.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'js_u11_l3_q1',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi browser yang menjalankan callback tepat sebelum repaint layar berikutnya.',
                en: 'Fill in the browser API that schedules a callback right before the next repaint.',
              },
              codeBefore: 'const id = ',
              codeAfter: '(renderFrame);',
              options: ['requestAnimationFrame', 'setInterval', 'setImmediate', 'nextTick'],
              correctAnswer: 'requestAnimationFrame',
              conceptHint: {
                id: 'Fungsi ini menyinkronkan animasi dengan refresh rate layar seperti 60Hz atau 120Hz.',
                en: 'This function aligns animation updates with the display refresh rate.',
              },
              explanation: {
                id: 'requestAnimationFrame menjadwalkan pembaruan visual secara halus dan otomatis jeda di tab tersembunyi.',
                en: 'requestAnimationFrame synchronizes visual updates smoothly and pauses in hidden tabs.',
              },
            },
            {
              id: 'js_u11_l3_q2',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai IntersectionObserver dibanding event scroll manual.',
                en: 'Evaluate this statement comparing IntersectionObserver with manual scroll listeners.',
              },
              statement: {
                id: 'IntersectionObserver lebih hemat CPU karena tidak memicu getBoundingClientRect() pada setiap piksel scroll.',
                en: 'IntersectionObserver saves CPU by avoiding getBoundingClientRect() on every scroll pixel.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Browser menghitung visibilitas secara asinkron di luar jalur utama saat elemen masuk viewport.',
                en: 'The browser computes visibility asynchronously only when thresholds cross.',
              },
              explanation: {
                id: 'Benar! IntersectionObserver mencegah layout thrashing saat memuat gambar lazy atau memicu animasi.',
                en: 'True! IntersectionObserver avoids layout thrashing for lazy loading and reveal effects.',
              },
            },
            {
              id: 'js_u11_l3_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA properti CSS yang aman dianimasikan di compositor GPU (60fps).',
                en: 'Select ALL CSS properties that animate smoothly on the GPU compositor at 60fps.',
              },
              options: [
                { id: 'a', label: { id: 'transform (translate3d, scale)', en: 'transform (translate3d, scale)' } },
                { id: 'b', label: { id: 'opacity', en: 'opacity' } },
                { id: 'c', label: { id: 'width dan height setiap frame', en: 'width and height every frame' } },
                { id: 'd', label: { id: 'top dan left pada layout kompleks', en: 'top and left on complex layouts' } },
              ],
              correctOptionIds: ['a', 'b'],
              conceptHint: {
                id: 'Properti geometri seperti width/top memicu reflow ulang seluruh halaman.',
                en: 'Layout properties like width and top force expensive page reflows.',
              },
              explanation: {
                id: 'transform dan opacity diproses langsung oleh GPU compositor tanpa memicu reflow layout.',
                en: 'transform and opacity run directly on the GPU compositor without triggering layout reflow.',
              },
            },
            {
              id: 'js_u11_l3_q4',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah untuk menghentikan IntersectionObserver bernama obs agar bebas leak.',
                en: 'Type the call to stop an IntersectionObserver named obs to avoid memory leaks.',
              },
              placeholder: 'obs.disconnect();',
              acceptedAnswers: ['obs.disconnect();', 'obs.disconnect()'],
              helperChips: ['obs', '.', 'disconnect', '(', ')', ';'],
              conceptHint: {
                id: 'Semua Web Observer memakai metode disconnect() untuk berhenti mengamati semua target.',
                en: 'All Web Observers expose disconnect() to stop observing every target.',
              },
              explanation: {
                id: 'obs.disconnect() memutus semua pengamatan elemen sekaligus saat komponen dilepas.',
                en: 'obs.disconnect() detaches all observed targets cleanly on teardown.',
              },
            },
            {
              id: 'js_u11_l3_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun kode untuk membatalkan frame animasi yang dijadwalkan dengan rafId.',
                en: 'Arrange the call to cancel a scheduled animation frame stored in rafId.',
              },
              blocks: ['(rafId);', 'cancelAnimationFrame'],
              correctOrder: ['cancelAnimationFrame', '(rafId);'],
              conceptHint: {
                id: 'Pasangan dari requestAnimationFrame adalah cancelAnimationFrame.',
                en: 'The counterpart to requestAnimationFrame is cancelAnimationFrame.',
              },
              explanation: {
                id: 'cancelAnimationFrame(rafId) mencegah callback animasi berjalan setelah tampilan ditutup.',
                en: 'cancelAnimationFrame(rafId) stops pending frame callbacks when a view unmounts.',
              },
            },
          ],
        },
        {
          id: 'js_u11_l4',
          title: { id: 'Ujian Unit 11: Web APIs & 60fps', en: 'Unit 11 Checkpoint: Web APIs & 60fps' },
          subtitle: {
            id: 'Selesaikan checkpoint Web APIs modern untuk membuka Unit 12.',
            en: 'Pass the modern Web APIs checkpoint to unlock Unit 12.',
          },
          xpReward: 60,
          gemReward: 25,
          isCheckpoint: true,
          questions: [
            {
              id: 'js_u11_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output setelah menyalin dengan structuredClone lalu mengubah salinannya?',
                en: 'What does this structuredClone snippet output after mutating the clone?',
              },
              codeSnippet: 'const a = { list: [1, 2] };\nconst b = structuredClone(a);\nb.list.push(3);\nconsole.log(a.list.length, b.list.length);',
              options: ['2 3', '3 3', '2 2', '3 2'],
              correctAnswer: '2 3',
              conceptHint: {
                id: 'structuredClone membuat salinan array list yang terpisah penuh.',
                en: 'structuredClone creates an independent copy of the nested list array.',
              },
              explanation: {
                id: 'a.list tetap sepanjang 2, sedangkan b.list bertambah menjadi 3.',
                en: 'a.list remains length 2 while b.list grows to length 3.',
              },
            },
            {
              id: 'js_u11_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik metode JSON untuk mengubah string raw dari localStorage menjadi objek JS.',
                en: 'Type the JSON call to parse a localStorage string variable raw into a JS object.',
              },
              codePrefix: 'const data = ',
              placeholder: 'JSON.parse(raw)',
              acceptedAnswers: ['JSON.parse(raw)', 'JSON.parse(raw);'],
              helperChips: ['JSON', '.', 'parse', '(', ')', 'raw'],
              conceptHint: {
                id: 'Kebalikan dari JSON.stringify adalah JSON.parse.',
                en: 'The inverse of JSON.stringify is JSON.parse.',
              },
              explanation: {
                id: 'JSON.parse(raw) mengubah string JSON menjadi struktur objek atau array JavaScript.',
                en: 'JSON.parse(raw) converts a JSON string back into JavaScript objects or arrays.',
              },
            },
            {
              id: 'js_u11_l4_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai ResizeObserver di browser modern.',
                en: 'Evaluate this statement about ResizeObserver in modern browsers.',
              },
              statement: {
                id: 'ResizeObserver dapat memantau perubahan dimensi sebuah elemen spesifik, bukan hanya ukuran window.',
                en: 'ResizeObserver tracks dimension changes of a specific element, not just the browser window.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Event window resize tidak mendeteksi perubahan ukuran kontainer akibat panel samping terbuka.',
                en: 'Window resize events do not detect container size changes caused by sidebar toggles.',
              },
              explanation: {
                id: 'Benar! ResizeObserver langsung melaporkan perubahan ukuran kotak elemen target secara presisi.',
                en: 'True! ResizeObserver reports exact size changes on any observed element.',
              },
            },
            {
              id: 'js_u11_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang salah dalam mengecek kegagalan HTTP pada fetch().',
                en: 'Tap the line that misses checking for HTTP error status codes in fetch().',
              },
              codeLines: [
                'async function getUser(url) {',
                '  const res = await fetch(url);',
                '  if (res.status) return res.json();',
                '  return null;',
                '}',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Angka 404 atau 500 tetap truthy di JavaScript sehingga if (res.status) selalu lolos!',
                en: 'Status numbers like 404 or 500 are still truthy in JavaScript, so if (res.status) always passes!',
              },
              explanation: {
                id: 'Baris 3 harus memakai if (res.ok) karena res.status bernilai truthy bahkan saat 404 atau 500.',
                en: 'Line 3 must check if (res.ok) because non-zero error codes like 404 are truthy.',
              },
            },
            {
              id: 'js_u11_l4_q5',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA langkah yang membantu mencegah memory leak di aplikasi SPA.',
                en: 'Select ALL practices that prevent memory leaks in SPA applications.',
              },
              options: [
                { id: 'a', label: { id: 'Memanggil clearInterval / clearTimeout saat unmount', en: 'Calling clearInterval / clearTimeout on unmount' } },
                { id: 'b', label: { id: 'Memutus observer lewat observer.disconnect()', en: 'Disconnecting observers with observer.disconnect()' } },
                { id: 'c', label: { id: 'Menyimpan semua elemen DOM yang dihapus di array global', en: 'Keeping detached DOM nodes inside a global array' } },
                { id: 'd', label: { id: 'Melepas event listener memakai AbortController', en: 'Removing event listeners via AbortController' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Menahan referensi ke elemen DOM yang sudah dihapus mencegah garbage collector membersihkannya.',
                en: 'Holding references to detached DOM nodes prevents garbage collection.',
              },
              explanation: {
                id: 'Membersihkan timer, observer, dan event listener menjaga konsumsi memori SPA tetap rendah.',
                en: 'Cleaning timers, observers, and listeners keeps SPA memory usage lean over long sessions.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'js_u12',
      title: {
        id: 'Keamanan Web, Pola Reaktif & Ujian Final JS',
        en: 'Web Security, Reactive Patterns & JS Final Boss',
      },
      description: {
        id: 'Lindungi DOM dari XSS, terapkan state store imutabel, dan taklukkan Ujian Final Mastery JavaScript.',
        en: 'Protect the DOM from XSS, build immutable state stores, and conquer the JavaScript Mastery Final Boss.',
      },
      cheatSheet: {
        title: {
          id: 'Ringkasan JavaScript Unit 12: Keamanan & State',
          en: 'JavaScript Unit 12 Cheat Sheet: Security & State',
        },
        rules: [
          {
            title: { id: 'Gunakan textContent, Hindari innerHTML', en: 'Use textContent, Avoid innerHTML' },
            description: {
              id: 'Menulis input pengguna ke textContent otomatis menetralkan tag HTML dan mencegah XSS.',
              en: 'Writing user input to textContent treats tags as plain text and blocks XSS.',
            },
            syntax: 'titleEl.textContent = userInput;',
          },
          {
            title: { id: 'Pembaruan Array Imutabel', en: 'Immutable Array Updates' },
            description: {
              id: 'Gunakan .map(), .filter(), dan spread [...] untuk menghasilkan state baru tanpa mutasi.',
              en: 'Use .map(), .filter(), and spread [...] to produce new state without in-place mutation.',
            },
            syntax: 'const next = items.filter((it) => it.id !== targetId);',
          },
          {
            title: { id: 'Debounce Input Cepat', en: 'Debouncing Rapid Input' },
            description: {
              id: 'Tunda eksekusi pencarian hingga pengguna berhenti mengetik beberapa ratus milidetik.',
              en: 'Delay search execution until typing pauses for a short interval.',
            },
            syntax: 'let t;\nconst debounce = (fn, ms) => (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };',
          },
        ],
        exampleTitle: { id: 'Mini Store Reaktif Imutabel', en: 'Immutable Mini Reactive Store' },
        exampleCode:
          'function createStore(initial) {\n  let state = initial;\n  const subs = new Set();\n  return {\n    get: () => state,\n    set: (next) => { state = { ...state, ...next }; subs.forEach((fn) => fn(state)); },\n    subscribe: (fn) => { subs.add(fn); return () => subs.delete(fn); },\n  };\n}',
      },
      lessons: [
        {
          id: 'js_u12_l1',
          title: { id: 'Keamanan DOM & Anti-XSS', en: 'DOM Security & XSS Defense' },
          subtitle: {
            id: 'Mencegah injeksi skrip berbahaya, validasi URL, dan sanitasi tampilan.',
            en: 'Prevent script injection, validate URLs, and render user text safely.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'js_u12_l1_q1',
              type: 'bug_hunter',
              prompt: {
                id: 'Ketuk baris yang rentan terhadap serangan Cross-Site Scripting (XSS).',
                en: 'Tap the line vulnerable to Cross-Site Scripting (XSS).',
              },
              codeLines: [
                'const badge = document.querySelector("#bio");',
                'const bio = getUserBio();',
                'badge.innerHTML = bio;',
                'badge.hidden = false;',
              ],
              bugLineIndex: 2,
              conceptHint: {
                id: 'Memasukkan teks pengguna langsung ke innerHTML mengeksekusi HTML dan atribut event berbahaya.',
                en: 'Assigning untrusted text to innerHTML parses HTML tags and inline event handlers.',
              },
              explanation: {
                id: 'Baris 3 memakai badge.innerHTML = bio. Ganti dengan badge.textContent = bio agar aman.',
                en: 'Line 3 assigns badge.innerHTML = bio. Replace with badge.textContent = bio.',
              },
            },
            {
              id: 'js_u12_l1_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik perintah aman untuk mengisi teks variabel name ke elemen el tanpa risiko XSS.',
                en: 'Type the safe statement to render variable name inside element el without XSS risk.',
              },
              placeholder: 'el.textContent = name;',
              acceptedAnswers: ['el.textContent = name;', 'el.textContent = name'],
              helperChips: ['el', '.', 'textContent', '=', 'name', ';'],
              conceptHint: {
                id: 'Gunakan properti DOM textContent untuk merender string biasa.',
                en: 'Use the DOM textContent property to insert plain strings safely.',
              },
              explanation: {
                id: 'el.textContent memperlakukan karakter < dan > sebagai teks polos sehingga skrip tidak bisa berjalan.',
                en: 'el.textContent treats < and > as plain characters so injected scripts cannot execute.',
              },
            },
            {
              id: 'js_u12_l1_q3',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai skema URL javascript: pada tautan pengguna.',
                en: 'Evaluate this statement about javascript: URLs in user-provided links.',
              },
              statement: {
                id: 'Memvalidasi bahwa URL berawal dari https: atau http: lewat new URL() membantu mencegah injeksi javascript:.',
                en: 'Validating that URLs use https: or http: via new URL() helps block javascript: injection.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Atribut href="javascript:..." bisa mengeksekusi skrip saat diklik.',
                en: 'Links using href="javascript:..." execute script when clicked.',
              },
              explanation: {
                id: 'Benar! Memeriksa url.protocol === "https:" atau "http:" menutup celah injeksi tautan.',
                en: 'True! Checking url.protocol against https: or http: closes link-injection attacks.',
              },
            },
            {
              id: 'js_u12_l1_q4',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA praktik keamanan frontend yang tepat di JavaScript.',
                en: 'Select ALL sound frontend security practices in JavaScript.',
              },
              options: [
                { id: 'a', label: { id: 'Memakai textContent alih-alih innerHTML untuk input user', en: 'Using textContent instead of innerHTML for user input' } },
                { id: 'b', label: { id: 'Menghindari eval() dan new Function() pada string luar', en: 'Avoiding eval() and new Function() on external strings' } },
                { id: 'c', label: { id: 'Menyimpan secret API key di kode JavaScript klien', en: 'Embedding private API secrets in client-side JS' } },
                { id: 'd', label: { id: 'Memvalidasi protokol URL sebelum dipasang ke href', en: 'Validating URL protocol before setting href' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'Kode klien dapat dibaca siapa saja, jadi rahasia tidak boleh ditaruh di browser.',
                en: 'Client code is readable by anyone, so private secrets must never live in the browser.',
              },
              explanation: {
                id: 'textContent, menghindari eval(), dan validasi protokol URL melindungi pengguna dari XSS.',
                en: 'textContent, avoiding eval(), and URL protocol validation defend users against XSS.',
              },
            },
            {
              id: 'js_u12_l1_q5',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk membekukan objek konfigurasi agar propertinya tidak dapat diubah.',
                en: 'Fill in the Object method that freezes a config object against mutation.',
              },
              codeBefore: 'const CONFIG = Object.',
              codeAfter: '({ version: "1.1.0" });',
              options: ['freeze', 'lock', 'const', 'seal'],
              correctAnswer: 'freeze',
              conceptHint: {
                id: 'Berbeda dengan seal, metode ini juga melarang pengubahan nilai properti yang sudah ada.',
                en: 'Unlike seal, this method also blocks modifying existing property values.',
              },
              explanation: {
                id: 'Object.freeze() mencegah penambahan, penghapusan, maupun pengubahan nilai properti tingkat atas.',
                en: 'Object.freeze() prevents adding, removing, or modifying top-level properties.',
              },
            },
          ],
        },
        {
          id: 'js_u12_l2',
          title: { id: 'Pola Reaktif, Debounce & Store', en: 'Reactive Patterns, Debounce & Stores' },
          subtitle: {
            id: 'Mengelola state terprediksi dengan pub-sub Set, debounce, dan transformasi imutabel.',
            en: 'Manage predictable state with Set pub-sub, debouncing, and immutable transforms.',
          },
          xpReward: 55,
          gemReward: 20,
          questions: [
            {
              id: 'js_u12_l2_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari metode array modern toSorted() yang bersifat non-mutatif?',
                en: 'What does the non-mutating modern array method toSorted() output?',
              },
              codeSnippet: 'const nums = [3, 1, 2];\nconst sorted = nums.toSorted((a, b) => a - b);\nconsole.log(nums[0], sorted[0]);',
              options: ['3 1', '1 1', '3 3', '1 3'],
              correctAnswer: '3 1',
              conceptHint: {
                id: 'Berbeda dengan .sort(), .toSorted() mengembalikan array baru tanpa mengubah array asli.',
                en: 'Unlike .sort(), .toSorted() returns a fresh sorted array without mutating the original.',
              },
              explanation: {
                id: 'nums tetap [3, 1, 2] (elemen pertama 3) sementara sorted menjadi [1, 2, 3] (elemen pertama 1).',
                en: 'nums stays [3, 1, 2] (first item 3) while sorted becomes [1, 2, 3] (first item 1).',
              },
            },
            {
              id: 'js_u12_l2_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik metode Set untuk menghapus listener fn dari koleksi subscribers bernama subs.',
                en: 'Type the Set method call to remove listener fn from the subscribers Set named subs.',
              },
              placeholder: 'subs.delete(fn);',
              acceptedAnswers: ['subs.delete(fn);', 'subs.delete(fn)'],
              helperChips: ['subs', '.', 'delete', '(', ')', 'fn', ';'],
              conceptHint: {
                id: 'Set menggunakan .add() untuk menambah dan .delete() untuk menghapus.',
                en: 'Set pairs .add() for insertion with .delete() for removal.',
              },
              explanation: {
                id: 'subs.delete(fn) menghapus subscriber secara O(1) dan sangat cocok untuk pola unsubscribe.',
                en: 'subs.delete(fn) removes a subscriber in O(1) time for clean unsubscribe callbacks.',
              },
            },
            {
              id: 'js_u12_l2_q3',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi fungsi untuk membatalkan timer sebelumnya di dalam helper debounce.',
                en: 'Fill in the function that cancels the previous timer inside a debounce helper.',
              },
              codeBefore: 'let timerId;\nfunction schedule(fn) {\n  ',
              codeAfter: '(timerId);\n  timerId = setTimeout(fn, 250);\n}',
              options: ['clearTimeout', 'stopTimeout', 'cancelTimer', 'resetTimeout'],
              correctAnswer: 'clearTimeout',
              conceptHint: {
                id: 'Pasangan standar setTimeout adalah clearTimeout.',
                en: 'The standard counterpart to setTimeout is clearTimeout.',
              },
              explanation: {
                id: 'clearTimeout(timerId) membatalkan jadwal lama sehingga fn hanya berjalan sekali setelah input berhenti.',
                en: 'clearTimeout(timerId) cancels prior timers so fn runs once after rapid events settle.',
              },
            },
            {
              id: 'js_u12_l2_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan perbedaan antara debounce dan throttle.',
                en: 'Evaluate this statement contrasting debounce and throttle.',
              },
              statement: {
                id: 'Throttle membatasi fungsi berjalan maksimal sekali per interval waktu tertentu, meskipun event terus terjadi.',
                en: 'Throttle limits a function to run at most once per time interval even while events keep firing.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Debounce menunggu jeda diam, sedangkan throttle mengeksekusi secara berkala pada ritme tetap.',
                en: 'Debounce waits for a pause, while throttle executes at a capped steady rate.',
              },
              explanation: {
                id: 'Benar! Throttle ideal untuk slider atau scroll, sedangkan debounce ideal untuk kotak pencarian.',
                en: 'True! Throttle fits sliders and scroll handlers, while debounce fits search inputs.',
              },
            },
            {
              id: 'js_u12_l2_q5',
              type: 'arrange_blocks',
              prompt: {
                id: 'Susun pembaruan state imutabel untuk menaikkan properti xp sebesar 25.',
                en: 'Arrange an immutable state update that increases xp by 25.',
              },
              blocks: ['{ ...state,', 'xp: state.xp + 25', '}'],
              correctOrder: ['{ ...state,', 'xp: state.xp + 25', '}'],
              conceptHint: {
                id: 'Sebar properti state lama lebih dulu lalu timpa properti xp di belakang.',
                en: 'Spread existing state properties first, then override xp afterward.',
              },
              explanation: {
                id: '{ ...state, xp: state.xp + 25 } membuat objek baru dengan semua field lama terjaga.',
                en: '{ ...state, xp: state.xp + 25 } produces a fresh object preserving all other fields.',
              },
            },
          ],
        },
        {
          id: 'js_u12_l3',
          title: { id: 'Iterators, Generators & Proxy', en: 'Iterators, Generators & Proxy' },
          subtitle: {
            id: 'Memahami protokol Symbol.iterator, generator function*, dan intersepsi Proxy.',
            en: 'Understand Symbol.iterator protocols, function* generators, and Proxy traps.',
          },
          xpReward: 60,
          gemReward: 25,
          questions: [
            {
              id: 'js_u12_l3_q1',
              type: 'predict_output',
              prompt: {
                id: 'Apa hasil output dari generator JavaScript berikut?',
                en: 'What does this JavaScript generator function print?',
              },
              codeSnippet: 'function* seq() {\n  yield 10;\n  yield 20;\n}\nconst arr = [...seq()];\nconsole.log(arr.join("-"));',
              options: ['10-20', '10', '20', 'undefined'],
              correctAnswer: '10-20',
              conceptHint: {
                id: 'Spread [...seq()] mengonsumsi semua nilai yang di-yield generator ke dalam array.',
                en: 'Spreading [...seq()] collects every yielded value into an array.',
              },
              explanation: {
                id: '[...seq()] menghasilkan [10, 20], lalu join("-") mencetak "10-20".',
                en: '[...seq()] produces [10, 20], and join("-") prints "10-20".',
              },
            },
            {
              id: 'js_u12_l3_q2',
              type: 'fill_blank',
              prompt: {
                id: 'Lengkapi simbol bawaan yang membuat objek kustom dapat dipakai dalam loop for...of.',
                en: 'Fill in the well-known symbol that enables for...of iteration on custom objects.',
              },
              codeBefore: 'const range = { [Symbol.',
              codeAfter: ']() { /* ... */ } };',
              options: ['iterator', 'loop', 'next', 'iterable'],
              correctAnswer: 'iterator',
              conceptHint: {
                id: 'Namanya adalah Symbol.iterator.',
                en: 'It is named Symbol.iterator.',
              },
              explanation: {
                id: 'Objek yang mengimplementasikan [Symbol.iterator]() otomatis mendukung for...of dan spread [...obj].',
                en: 'Implementing [Symbol.iterator]() lets an object work with for...of and [...obj] spread.',
              },
            },
            {
              id: 'js_u12_l3_q3',
              type: 'type_code',
              prompt: {
                id: 'Ketik deklarasi fungsi generator bernama ids tanpa parameter (cukup baris header).',
                en: 'Type the generator function header named ids with no parameters.',
              },
              placeholder: 'function* ids() {',
              acceptedAnswers: ['function* ids() {', 'function* ids(){', 'function *ids() {', 'function* ids()'],
              helperChips: ['function*', 'ids', '(', ')', '{'],
              conceptHint: {
                id: 'Tambahkan tanda bintang (*) tepat setelah kata kunci function.',
                en: 'Place an asterisk (*) right after the function keyword.',
              },
              explanation: {
                id: 'function* mendeklarasikan generator yang mengembalikan objek iterator dengan metode .next().',
                en: 'function* declares a generator returning an iterator controlled via .next().',
              },
            },
            {
              id: 'js_u12_l3_q4',
              type: 'true_false',
              prompt: {
                id: 'Evaluasi pernyataan mengenai Proxy di JavaScript.',
                en: 'Evaluate this statement about JavaScript Proxy.',
              },
              statement: {
                id: 'Proxy dapat mencegat operasi baca (get) dan tulis (set) pada properti sebuah objek target.',
                en: 'A Proxy can intercept property reads (get) and writes (set) on a target object.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Banyak sistem reaktivitas modern memanfaatkan Proxy trap get dan set.',
                en: 'Modern reactive frameworks rely on Proxy get and set traps.',
              },
              explanation: {
                id: 'Benar! Handler Proxy menyediakan trap seperti get, set, dan has untuk kustomisasi perilaku objek.',
                en: 'True! Proxy handlers expose traps such as get, set, and has to customize object behavior.',
              },
            },
            {
              id: 'js_u12_l3_q5',
              type: 'match_pairs',
              prompt: {
                id: 'Cocokkan fitur ES modern dengan perannya.',
                en: 'Match each modern ES feature to its role.',
              },
              pairs: [
                { id: 'p1', left: 'Map', right: { id: 'Koleksi key-value dengan kunci tipe apa pun', en: 'Key-value collection allowing any key type' } },
                { id: 'p2', left: 'WeakMap', right: { id: 'Kunci objek yang bisa di-garbage-collect', en: 'Object keys eligible for garbage collection' } },
                { id: 'p3', left: 'Proxy', right: { id: 'Mencegat operasi baca/tulis objek', en: 'Intercepts object property access and writes' } },
                { id: 'p4', left: 'Symbol', right: { id: 'Identifier unik anti bentrok nama', en: 'Unique collision-free property identifier' } },
              ],
              conceptHint: {
                id: 'WeakMap mencegah kebocoran memori ketika objek kunci tidak lagi dipakai.',
                en: 'WeakMap prevents memory leaks once key objects are no longer referenced.',
              },
              explanation: {
                id: 'Map, WeakMap, Proxy, dan Symbol melengkapi perangkat meta-programming JavaScript modern.',
                en: 'Map, WeakMap, Proxy, and Symbol power modern JavaScript meta-programming.',
              },
            },
          ],
        },
        {
          id: 'js_u12_l4',
          title: { id: 'Ujian Final Mastery: JavaScript', en: 'Final Mastery Boss: JavaScript' },
          subtitle: {
            id: 'Ujian puncak lintas event loop, Web APIs, keamanan XSS, dan pola state modern.',
            en: 'Ultimate exam across the event loop, Web APIs, XSS security, and modern state patterns.',
          },
          xpReward: 120,
          gemReward: 40,
          isFinalBoss: true,
          questions: [
            {
              id: 'js_u12_l4_q1',
              type: 'predict_output',
              prompt: {
                id: 'Urutan angka apa yang tercetak oleh kombinasi synchronous, microtask, dan macrotask ini?',
                en: 'What order of numbers is printed by this sync, microtask, and macrotask mix?',
              },
              codeSnippet: 'console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);',
              options: ['1 4 3 2', '1 2 3 4', '1 3 4 2', '1 4 2 3'],
              correctAnswer: '1 4 3 2',
              conceptHint: {
                id: 'Kode sinkron berjalan dulu (1, 4), lalu antrean microtask Promise (3), terakhir macrotask setTimeout (2).',
                en: 'Sync runs first (1, 4), then Promise microtask (3), and finally setTimeout macrotask (2).',
              },
              explanation: {
                id: 'Event loop mengosongkan stack sinkron (1, 4), menjalankan microtask (3), baru mengambil macrotask (2).',
                en: 'The event loop clears the sync stack (1, 4), drains microtasks (3), then runs macrotasks (2).',
              },
            },
            {
              id: 'js_u12_l4_q2',
              type: 'type_code',
              prompt: {
                id: 'Ketik ekspresi operator nullish coalescing agar variabel limit bernilai 10 jika input null/undefined.',
                en: 'Type the nullish coalescing expression assigning 10 to limit when input is null or undefined.',
              },
              placeholder: 'const limit = input ?? 10;',
              acceptedAnswers: ['const limit = input ?? 10;', 'const limit = input ?? 10'],
              helperChips: ['const', 'limit', '=', 'input', '??', '10', ';'],
              conceptHint: {
                id: 'Gunakan tanda tanya ganda (??) agar angka 0 tetap dipertahankan.',
                en: 'Use double question marks (??) so falsy values like 0 are preserved.',
              },
              explanation: {
                id: 'input ?? 10 hanya memakai 10 jika input null atau undefined, tidak seperti || yang menimpa 0.',
                en: 'input ?? 10 falls back only on null/undefined, unlike || which would overwrite 0.',
              },
            },
            {
              id: 'js_u12_l4_q3',
              type: 'multi_select',
              prompt: {
                id: 'Pilih SEMUA metode array yang TIDAK memutasi array aslinya.',
                en: 'Select ALL array methods that do NOT mutate the original array.',
              },
              options: [
                { id: 'a', label: { id: 'Array.prototype.map()', en: 'Array.prototype.map()' } },
                { id: 'b', label: { id: 'Array.prototype.filter()', en: 'Array.prototype.filter()' } },
                { id: 'c', label: { id: 'Array.prototype.splice()', en: 'Array.prototype.splice()' } },
                { id: 'd', label: { id: 'Array.prototype.toSorted()', en: 'Array.prototype.toSorted()' } },
              ],
              correctOptionIds: ['a', 'b', 'd'],
              conceptHint: {
                id: 'splice() mengubah array asli di tempat, sedangkan map, filter, dan toSorted mengembalikan array baru.',
                en: 'splice() mutates in place, whereas map, filter, and toSorted return new arrays.',
              },
              explanation: {
                id: 'map, filter, dan toSorted aman untuk pembaruan state imutabel tanpa efek samping.',
                en: 'map, filter, and toSorted are safe for immutable state updates without side effects.',
              },
            },
            {
              id: 'js_u12_l4_q4',
              type: 'bug_hunter',
              prompt: {
                id: 'Temukan baris yang lupa menunggu Promise sehingga data belum terurai.',
                en: 'Find the line that forgets await so the parsed data is still a Promise.',
              },
              codeLines: [
                'async function fetchScore(url) {',
                '  const res = await fetch(url);',
                '  if (!res.ok) return 0;',
                '  const body = res.json();',
                '  return body.score;',
                '}',
              ],
              bugLineIndex: 3,
              conceptHint: {
                id: 'res.json() mengembalikan Promise dan perlu kata kunci await.',
                en: 'res.json() returns a Promise and must be awaited.',
              },
              explanation: {
                id: 'Baris 4 lupa await sebelum res.json(), sehingga body.score akan bernilai undefined.',
                en: 'Line 4 misses await before res.json(), causing body.score to be undefined.',
              },
            },
            {
              id: 'js_u12_l4_q5',
              type: 'true_false',
              prompt: {
                id: 'Soal terakhir! Evaluasi pernyataan mengenai keamanan dan arsitektur JavaScript modern.',
                en: 'Final question! Evaluate this modern JavaScript security and architecture statement.',
              },
              statement: {
                id: 'Menggunakan textContent untuk data pengguna, AbortController untuk fetch, dan pembaruan state imutabel meningkatkan keamanan serta stabilitas aplikasi.',
                en: 'Using textContent for user data, AbortController for fetch, and immutable state updates improves app security and stability.',
              },
              correctBoolean: true,
              conceptHint: {
                id: 'Ketiganya merupakan praktik terbaik JavaScript produksi modern.',
                en: 'All three are core best practices in modern production JavaScript.',
              },
              explanation: {
                id: 'Benar! Selamat, kamu telah menuntaskan seluruh 12 Unit penguasaan JavaScript di Bitloop.',
                en: 'True! Congratulations on completing all 12 units of the JavaScript mastery path in Bitloop.',
              },
            },
          ],
        },
      ],
    },
  ],
};

import { Unit } from '../../../models/types';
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

export const goSection4Units: Unit[] = [
  buildUnit({
    id: 'go_u13',
    title: t('Defer, Panic & Recover', 'Defer, Panic & Recover'),
    description: t(
      'Kuasai urutan eksekusi LIFO milik defer, pembersihan resource otomatis, serta panic dan recover aman.',
      'Master defer LIFO execution order, automatic resource cleanup, and safe panic/recover handling.'
    ),
    cheatTitle: t(
      'Ringkasan Go Unit 13: Defer, Panic & Recover',
      'Go Unit 13 Cheat Sheet: Defer, Panic & Recover'
    ),
    rules: [
      {
        title: t('Urutan LIFO defer', 'defer LIFO Order'),
        description: t(
          'Panggilan defer ditunda hingga fungsi selesai dan dijalankan dengan urutan terakhir masuk, pertama keluar.',
          'Deferred calls run when the surrounding function returns in last-in, first-out (LIFO) order.'
        ),
        syntax: 'defer fmt.Println("done")',
      },
      {
        title: t('Pembersihan Resource', 'Resource Cleanup'),
        description: t(
          'Pasang defer f.Close() tepat setelah memeriksa error buka file agar resource selalu ditutup aman.',
          'Place defer f.Close() right after checking the open error so resources always close cleanly.'
        ),
        syntax: 'defer f.Close()',
      },
      {
        title: t('Memicu panic', 'Triggering panic'),
        description: t(
          'Gunakan panic hanya untuk kondisi fatal tak terpulihkan yang menghentikan alur eksekusi normal.',
          'Use panic only for unrecoverable fatal states that halt normal function execution.'
        ),
        syntax: 'panic("invalid state")',
      },
      {
        title: t('Menangkap dengan recover()', 'Catching with recover()'),
        description: t(
          'Panggil recover() langsung di dalam fungsi defer untuk menangkap nilai panic dan mencegah crash.',
          'Call recover() directly inside a deferred function to catch a panic value and prevent a crash.'
        ),
        syntax: 'if r := recover(); r != nil { fmt.Println(r) }',
      },
    ],
    exampleTitle: t('Contoh Defer & Recover Aman', 'Safe Defer & Recover Example'),
    exampleCode: [
      'func safeRun() {',
      '  defer func() {',
      '    if r := recover(); r != nil {',
      '      fmt.Println("caught:", r)',
      '    }',
      '  }()',
      '  panic("boom")',
      '}',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u13_l1',
        title: t('Dasar defer & Urutan LIFO', 'defer Basics & LIFO Order'),
        subtitle: t(
          'Memahami waktu eksekusi defer, tumpukan LIFO, dan evaluasi argumen sejak awal.',
          'Understand when defer runs, LIFO stack order, and eager argument evaluation.'
        ),
        questions: [
          qArrange(
            'go_u13_l1_q1',
            t(
              'Susun blok untuk menunda pemanggilan fmt.Println("bye") hingga fungsi berakhir.',
              'Arrange the blocks to defer fmt.Println("bye") until the function returns.'
            ),
            ['defer', 'fmt.Println', '(', '"bye"', ')'],
            t(
              'Kata kunci defer selalu diletakkan tepat di depan pemanggilan fungsi.',
              'The defer keyword always goes directly in front of a function call.'
            ),
            t(
              'defer fmt.Println("bye") menjadwalkan pencetakan "bye" tepat sebelum fungsi pemanggil selesai.',
              'defer fmt.Println("bye") schedules printing "bye" right before the enclosing function returns.'
            ),
            t(
              'Mulai dari defer, diikuti nama fungsi fmt.Println dan argumen di dalam tanda kurung.',
              'Start with defer, followed by fmt.Println and its argument inside parentheses.'
            )
          ),
          qPredict(
            'go_u13_l1_q2',
            t(
              'Apa output kode berikut ketika dua pernyataan defer dijalankan berurutan?',
              'What does this code print when two defer statements are stacked?'
            ),
            'func main() {\n  defer fmt.Print("1")\n  defer fmt.Print("2")\n  fmt.Print("0")\n}',
            ['021', '012', '120', '210'],
            '021',
            t(
              'Baris normal berjalan dulu, lalu seluruh defer dijalankan dari yang terakhir didaftarkan (LIFO).',
              'Normal statements run first, then deferred calls execute from last registered to first (LIFO).'
            ),
            t(
              'fmt.Print("0") mencetak 0, lalu defer "2" berjalan sebelum defer "1", sehingga hasilnya 021.',
              'fmt.Print("0") prints 0, then deferred "2" runs before deferred "1", producing 021.'
            ),
            t(
              'Ingat prinsip tumpukan (stack) LIFO: defer terakhir yang dieksekusi pertama kali saat return.',
              'Remember the LIFO stack rule: the last deferred call runs first when returning.'
            )
          ),
          qPredict(
            'go_u13_l1_q3',
            t(
              'Apa output kode ini ketika nilai x diubah setelah baris defer?',
              'What does this code print when x is changed after the defer statement?'
            ),
            'x := 10\ndefer fmt.Println(x)\nx = 20',
            ['10', '20', '0', 'Compile error'],
            '10',
            t(
              'Argumen fungsi di dalam defer dievaluasi seketika saat baris defer dijalankan, bukan saat return.',
              'Arguments to a deferred call are evaluated immediately when defer runs, not at function return.'
            ),
            t(
              'Saat defer fmt.Println(x) dieksekusi, nilai x masih 10 dan langsung disalin sebagai argumen.',
              'When defer fmt.Println(x) executes, x is 10 and that value is captured immediately.'
            ),
            t(
              'Mengubah x = 20 sesudah baris defer tidak mengubah argumen 10 yang sudah disimpan defer.',
              'Reassigning x = 20 after defer does not change the 10 already evaluated for the deferred call.'
            )
          ),
          qType(
            'go_u13_l1_q4',
            'go',
            t(
              'Ketik pernyataan untuk menunda pemanggilan fungsi cleanup().',
              'Type the statement to defer calling the cleanup() function.'
            ),
            ['defer cleanup()'],
            t(
              'Letakkan kata kunci defer diikuti pemanggilan fungsi dengan tanda kurung ().',
              'Place the defer keyword followed by the function call with parentheses ().'
            ),
            t(
              'defer cleanup() memastikan cleanup() dieksekusi sebelum fungsi saat ini kembali.',
              'defer cleanup() guarantees cleanup() runs right before the current function returns.'
            ),
            t(
              'Jangan lupa tanda kurung () pada defer cleanup() karena defer membutuhkan pemanggilan fungsi.',
              'Do not omit () in defer cleanup() because defer requires an actual function call.'
            ),
            { placeholder: 'defer ...' }
          ),
          qBool(
            'go_u13_l1_q5',
            t(
              'Evaluasi pernyataan mengenai kapan defer di dalam sebuah loop dieksekusi.',
              'Evaluate this statement about when a defer inside a loop executes.'
            ),
            t(
              'Pernyataan defer di dalam loop for berjalan setiap kali satu iterasi selesai, bukan saat fungsi selesai.',
              'A defer inside a for loop runs at the end of each loop iteration, not when the function returns.'
            ),
            false,
            t(
              'Ingat cakupan defer di Go: apakah terikat pada blok loop atau pada fungsi pembungkusnya?',
              'Recall defer scope in Go: is it bound to a loop block or to the surrounding function?'
            ),
            t(
              'Salah! defer selalu terikat pada fungsi pembungkusnya, jadi defer dalam loop menumpuk sampai fungsi selesai.',
              'False! defer is always function-scoped, so deferring inside a loop stacks calls until the function returns.'
            ),
            t(
              'Untuk membersihkan resource tiap iterasi, bungkus isi iterasi ke dalam fungsi helper terpisah.',
              'To clean up per iteration, extract the loop body into a separate helper function.'
            )
          ),
        ],
      },
      {
        id: 'go_u13_l2',
        title: t('Pembersihan Resource dengan defer', 'Resource Cleanup with defer'),
        subtitle: t(
          'Menutup file, unlock mutex, dan melepas koneksi secara aman pada semua jalur return.',
          'Close files, unlock mutexes, and release handles safely across every return path.'
        ),
        questions: [
          qFill(
            'go_u13_l2_q1',
            t(
              'Lengkapi baris pembersihan file setelah memastikan os.Open tidak menghasilkan error.',
              'Complete the cleanup line right after checking that os.Open returned no error.'
            ),
            'f, err := os.Open("data.txt")\nif err != nil { return err }\n',
            ' f.Close()',
            ['defer', 'finally', 'close', 'go'],
            'defer',
            t(
              'Go tidak punya blok try-finally; sebagai gantinya dipakai defer di dekat pembukaan resource.',
              'Go has no try-finally block; instead it uses defer right next to resource acquisition.'
            ),
            t(
              'defer f.Close() menjamin file ditutup meski fungsi keluar lebih awal karena error di baris bawah.',
              'defer f.Close() ensures the file closes even if the function returns early due to a later error.'
            ),
            t(
              'Selalu cek if err != nil dulu sebelum memasang defer f.Close() agar tidak memanggil f nil.',
              'Always check if err != nil before defer f.Close() so you never call Close on a nil handle.'
            )
          ),
          qBug(
            'go_u13_l2_q2',
            t(
              'Ketuk baris yang berisiko memicu nil pointer dereference bila os.Open gagal.',
              'Tap the line that risks a nil pointer dereference if os.Open fails.'
            ),
            [
              'f, err := os.Open("missing.txt")',
              'defer f.Close()',
              'if err != nil {',
              '  return err',
              '}',
            ],
            1,
            t(
              'Jika os.Open gagal, f bernilai nil; lihat urutan defer f.Close() terhadap if err != nil.',
              'If os.Open fails, f is nil; check the order of defer f.Close() relative to if err != nil.'
            ),
            t(
              'Baris 2 mendaftarkan defer f.Close() sebelum cek err != nil. Pindahkan defer f.Close() ke setelah blok if.',
              'Line 2 registers defer f.Close() before checking err != nil. Move it after the error check.'
            ),
            t(
              'Memanggil Close() pada f yang nil saat return awal akan memicu panic runtime.',
              'Calling Close() on a nil file handle during early return causes a runtime panic.'
            )
          ),
          qPredict(
            'go_u13_l2_q3',
            t(
              'Apa output kode berikut ketika fungsi punya dua jalur return?',
              'What does this code print when the function returns early?'
            ),
            'func load(ok bool) {\n  defer fmt.Print("close")\n  if !ok {\n    fmt.Print("fail-") ;\n    return\n  }\n  fmt.Print("read-")\n}\nload(false)',
            ['fail-close', 'fail-', 'closefail-', 'read-close'],
            'fail-close',
            t(
              'Apakah defer tetap dijalankan meskipun fungsi keluar lewat return lebih awal?',
              'Does a registered defer still run even when a function takes an early return?'
            ),
            t(
              'Ya! Saat ok false, kode mencetak fail-, lalu return memicu defer sehingga tampil fail-close.',
              'Yes! With ok false, it prints fail-, then return triggers the defer, producing fail-close.'
            ),
            t(
              'Inilah keunggulan defer: pembersihan tetap berjalan otomatis pada setiap jalur keluar fungsi.',
              'This is the key benefit of defer: cleanup runs automatically on every exit path.'
            )
          ),
          qMatch(
            'go_u13_l2_q4',
            t(
              'Cocokkan pasangan pembukaan resource Go dengan defer pembersihannya.',
              'Match each resource acquisition in Go with its deferred cleanup.'
            ),
            [
              ['os.Open("a.txt")', 'defer f.Close()', 'defer f.Close()'],
              ['mu.Lock()', 'defer mu.Unlock()', 'defer mu.Unlock()'],
              ['http.Get(url)', 'defer resp.Body.Close()', 'defer resp.Body.Close()'],
              ['time.Now()', 'defer logElapsed(start)', 'defer logElapsed(start)'],
            ],
            t(
              'Pasangkan tiap operasi buka/kunci dengan operasi tutup/lepas pasangannya.',
              'Pair each open or lock call with its matching close or unlock call.'
            ),
            t(
              'Menaruh defer tepat di bawah akuisisi resource membuat kode mudah diaudit dari kebocoran.',
              'Placing defer right below resource acquisition makes leaks easy to prevent and spot.'
            ),
            t(
              'Lock berpasangan dengan Unlock, dan pembukaan file atau body HTTP berpasangan dengan Close.',
              'Lock pairs with Unlock, and opening a file or HTTP body pairs with Close.'
            )
          ),
          qType(
            'go_u13_l2_q5',
            'go',
            t(
              'Ketik baris defer untuk membuka kunci mutex mu secara otomatis saat fungsi selesai.',
              'Type the defer statement to automatically unlock mutex mu when the function returns.'
            ),
            ['defer mu.Unlock()'],
            t(
              'Gunakan defer diikuti pemanggilan method Unlock() pada variabel mu.',
              'Use defer followed by calling the Unlock() method on variable mu.'
            ),
            t(
              'defer mu.Unlock() memastikan mutex selalu dilepas bahkan saat terjadi return awal atau panic.',
              'defer mu.Unlock() guarantees the mutex releases even on an early return or panic.'
            ),
            t(
              'Pastikan huruf kapital U pada Unlock dan sertakan tanda kurung: defer mu.Unlock().',
              'Use an uppercase U in Unlock and include parentheses: defer mu.Unlock().'
            ),
            { placeholder: 'defer mu....' }
          ),
        ],
      },
      {
        id: 'go_u13_l3',
        title: t('Panic & Recover Aman', 'Panic & Safe Recover'),
        subtitle: t(
          'Menghentikan eksekusi fatal dengan panic dan memulihkannya memakai recover() di dalam defer.',
          'Halt on fatal errors with panic and catch it safely via recover() inside a deferred function.'
        ),
        questions: [
          qArrange(
            'go_u13_l3_q1',
            t(
              'Susun blok fungsi anonim defer yang menangkap panic dengan recover().',
              'Arrange the blocks for a deferred anonymous function that catches panic with recover().'
            ),
            ['defer', 'func() {', 'if r := recover(); r != nil {', 'fmt.Println(r)', '}', '}()'],
            t(
              'Fungsi anonim yang di-defer harus langsung dipanggil memakai () di bagian paling akhir.',
              'A deferred anonymous function must be invoked immediately with () at the end.'
            ),
            t(
              'defer func() { if r := recover(); r != nil { fmt.Println(r) } }() adalah pola baku recover di Go.',
              'defer func() { if r := recover(); r != nil { fmt.Println(r) } }() is the standard Go recover idiom.'
            ),
            t(
              'Pastikan }() berada di akhir karena defer membutuhkan pemanggilan fungsi, bukan sekadar definisi.',
              'Make sure }() closes the block because defer requires a function call, not just a function literal.'
            )
          ),
          qBug(
            'go_u13_l3_q2',
            t(
              'Ketuk baris yang membuat recover() gagal menangkap panic dan program tetap crash.',
              'Tap the line that prevents recover() from catching the panic so the program still crashes.'
            ),
            [
              'func guard() {',
              '  r := recover()',
              '  if r != nil { fmt.Println(r) }',
              '  panic("fatal")',
              '}',
            ],
            1,
            t(
              'Di mana recover() wajib dipanggil agar dapat menghentikan proses unwinding panic?',
              'Where must recover() be called so it can intercept an active panic unwinding?'
            ),
            t(
              'Baris 2 memanggil recover() secara langsung, bukan di dalam defer. recover() selalu nil di luar defer.',
              'Line 2 calls recover() directly rather than inside a defer. Outside a deferred call, recover() is always nil.'
            ),
            t(
              'Bungkus recover() di dalam defer func() { ... }() sebelum baris yang berpotensi panic.',
              'Wrap recover() inside defer func() { ... }() before the code that may panic.'
            )
          ),
          qMulti(
            'go_u13_l3_q3',
            t(
              'Pilih semua pernyataan yang benar tentang panic dan recover di Go.',
              'Select all true statements about panic and recover in Go.'
            ),
            [
              ['a', 'Fungsi defer tetap dijalankan saat panic berlangsung', 'Deferred functions still run while a panic unwinds'],
              ['b', 'recover() hanya efektif jika dipanggil langsung di dalam fungsi defer', 'recover() only works when called directly inside a deferred function'],
              ['c', 'Jika tidak ada panic, recover() mengembalikan nil', 'When no panic is active, recover() returns nil'],
              ['d', 'panic sebaiknya dipakai menggantikan error untuk semua validasi input', 'panic should replace error for all routine input validation'],
            ],
            ['a', 'b', 'c'],
            t(
              'Di Go, error biasa dipakai untuk kegagalan yang dapat diprediksi seperti input user tidak valid.',
              'In Go, normal error values handle expected failures like invalid user input.'
            ),
            t(
              'defer tetap berjalan saat panic, recover() bekerja langsung dalam defer dan bernilai nil bila normal.',
              'defers run during a panic, recover() works directly inside a defer and returns nil normally.'
            ),
            t(
              'Jangan memakai panic untuk validasi biasa; kembalikan tipe error agar alur tetap idiomatik.',
              'Avoid panic for routine validation; return an error value to keep code idiomatic.'
            )
          ),
          qType(
            'go_u13_l3_q4',
            'go',
            t(
              'Ketik baris untuk memicu panic dengan pesan string "boom".',
              'Type the statement to trigger a panic with the string message "boom".'
            ),
            ['panic("boom")'],
            t(
              'panic adalah fungsi bawaan Go yang menerima argumen bertipe any.',
              'panic is a built-in Go function accepting any value as its argument.'
            ),
            t(
              'panic("boom") segera menghentikan fungsi aktif dan menjalankan tumpukan defer.',
              'panic("boom") immediately stops the active function and unwinds deferred calls.'
            ),
            t(
              'Gunakan huruf kecil semua dengan kutip ganda: panic("boom").',
              'Use lowercase panic with double quotes: panic("boom").'
            ),
            { placeholder: 'panic(...)' }
          ),
          qPredict(
            'go_u13_l3_q5',
            t(
              'Apa output program berikut ketika panic ditangkap oleh recover()?',
              'What does this program print when a panic is caught by recover()?'
            ),
            'func work() {\n  defer func() {\n    if r := recover(); r != nil { fmt.Print("ok:", r) }\n  }()\n  panic("err")\n  fmt.Print("never")\n}\nwork()',
            ['ok:err', 'ok:errnever', 'never', 'Program crash'],
            'ok:err',
            t(
              'Baris setelah panic tidak pernah dieksekusi, namun defer dijalankan sebelum work() selesai.',
              'Statements after panic never execute, while the deferred func runs before work() exits.'
            ),
            t(
              'panic("err") melompati fmt.Print("never"), lalu defer memanggil recover() dan mencetak ok:err.',
              'panic("err") skips fmt.Print("never"), then the deferred func recovers "err" and prints ok:err.'
            ),
            t(
              'recover() memulihkan alur ke pemanggil work(), bukan melanjutkan baris di bawah panic.',
              'recover() returns control to the caller of work(), never resuming lines after panic.'
            )
          ),
        ],
      },
      {
        id: 'go_u13_l4',
        title: t('Ujian Unit: Defer, Panic & Recover', 'Unit Checkpoint: Defer, Panic & Recover'),
        subtitle: t(
          'Uji pemahaman urutan LIFO, evaluasi argumen defer, cleanup resource, dan recover().',
          'Test mastery of LIFO order, eager defer argument evaluation, resource cleanup, and recover().'
        ),
        questions: [
          qPredict(
            'go_u13_l4_q1',
            t(
              'Apa output kode berikut yang menggabungkan 3 defer dan sebuah loop?',
              'What does this code print when 3 defers are registered in a loop?'
            ),
            'func main() {\n  for i := 1; i <= 3; i++ {\n    defer fmt.Print(i)\n  }\n}',
            ['321', '123', '333', '000'],
            '321',
            t(
              'Setiap iterasi mengevaluasi nilai i saat itu (1, 2, 3) lalu menumpuknya dengan urutan LIFO.',
              'Each iteration evaluates i eagerly (1, 2, 3) and pushes the call onto the LIFO stack.'
            ),
            t(
              'Argumen 1, 2, 3 ditangkap per iterasi, lalu dijalankan terbalik saat main selesai sehingga tercetak 321.',
              'Arguments 1, 2, 3 are captured per iteration and run in reverse at return, printing 321.'
            ),
            t(
              'Ingat kombinasi dua aturan defer: evaluasi argumen langsung + eksekusi LIFO.',
              'Combine both defer rules: immediate argument evaluation plus LIFO execution.'
            )
          ),
          qBug(
            'go_u13_l4_q2',
            t(
              'Ketuk baris yang menyebabkan syntax error pada defer fungsi anonim berikut.',
              'Tap the line with a syntax error on this deferred anonymous function.'
            ),
            [
              'func run() {',
              '  defer func() {',
              '    fmt.Println("clean")',
              '  }',
              '}',
            ],
            3,
            t(
              'Pernyataan defer harus diikuti pemanggilan fungsi, bukan hanya deklarasi fungsi.',
              'A defer statement must be followed by a function call, not just a function literal.'
            ),
            t(
              'Baris 4 kurang tanda kurung pemanggil (). Seharusnya ditutup dengan }() agar menjadi panggilan fungsi.',
              'Line 4 is missing the invoking () parentheses. Close it with }() so it is a call.'
            ),
            t(
              'Tanpa () di akhir, compiler Go melaporkan error karena ekspresi defer bukan function call.',
              'Without trailing (), the Go compiler reports an error because defer requires a call expression.'
            )
          ),
          qMulti(
            'go_u13_l4_q3',
            t(
              'Pilih semua situasi yang tepat menggunakan defer di Go.',
              'Select all good use cases for defer in Go.'
            ),
            [
              ['a', 'Menutup file dengan defer f.Close() sesudah cek error', 'Closing a file with defer f.Close() after checking error'],
              ['b', 'Melepas mutex dengan defer mu.Unlock()', 'Releasing a mutex with defer mu.Unlock()'],
              ['c', 'Menangkap panic dengan recover() di batas handler server', 'Catching panics with recover() at a server handler boundary'],
              ['d', 'Mengganti semua percabangan if-else biasa di program', 'Replacing all regular if-else branches in a program'],
            ],
            ['a', 'b', 'c'],
            t(
              'defer dirancang untuk pembersihan resource dan pemulihan batas fungsi, bukan alur kondisi biasa.',
              'defer is designed for resource cleanup and boundary recovery, not normal branching.'
            ),
            t(
              'Menutup file, unlock mutex, dan recovery di batas server adalah penggunaan defer yang sangat idiomatik.',
              'Closing files, unlocking mutexes, and recovering at handler boundaries are idiomatic defer patterns.'
            ),
            t(
              'Gunakan if-else biasa untuk logika percabangan dan defer untuk aksi pembersihan saat fungsi keluar.',
              'Use regular if-else for branching logic and defer for exit-time cleanup actions.'
            )
          ),
          qMatch(
            'go_u13_l4_q4',
            t(
              'Pasangkan kata kunci atau fungsi Go berikut dengan perilakunya.',
              'Match each Go keyword or built-in with its behavior.'
            ),
            [
              ['defer', 'Menunda panggilan hingga fungsi keluar (LIFO)', 'Defers a call until function return (LIFO)'],
              ['panic', 'Menghentikan alur normal dan membongkar stack', 'Stops normal flow and unwinds the stack'],
              ['recover()', 'Menangkap nilai panic di dalam fungsi defer', 'Catches a panic value inside a deferred func'],
              ['defer f.Close()', 'Menutup file otomatis pada semua jalur return', 'Automatically closes a file on every return path'],
            ],
            t(
              'Hubungkan masing-masing mekanisme dengan perannya pada siklus keluar fungsi.',
              'Connect each mechanism with its role during function exit or failure.'
            ),
            t(
              'Kombinasi defer, panic, dan recover menjaga resource tetap aman meski terjadi kegagalan tak terduga.',
              'Combining defer, panic, and recover keeps resources safe even under unexpected failures.'
            ),
            t(
              'Ingat recover() tidak pernah berdiri sendiri; ia hanya menangkap panic bila dipanggil dalam defer.',
              'Remember recover() never works standalone; it only catches panics inside a deferred func.'
            )
          ),
          qType(
            'go_u13_l4_q5',
            'go',
            t(
              'Ketik baris kondisi if yang memanggil recover() ke variabel r dan mengecek r != nil.',
              'Type the if header calling recover() into r and checking r != nil.'
            ),
            ['if r := recover(); r != nil'],
            t(
              'Gunakan short statement di dalam if: if r := recover(); r != nil.',
              'Use an if short statement: if r := recover(); r != nil.'
            ),
            t(
              'if r := recover(); r != nil memeriksa apakah sedang terjadi panic aktif di dalam fungsi defer.',
              'if r := recover(); r != nil tests whether an active panic was caught inside a deferred function.'
            ),
            t(
              'Perhatikan tanda titik koma (;) pemisah antara r := recover() dan kondisi r != nil.',
              'Include the semicolon (;) separating r := recover() from the r != nil condition.'
            ),
            { placeholder: 'if r := ...; ...' }
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u14',
    title: t('Goroutine & Channel Dasar', 'Goroutines & Basic Channels'),
    description: t(
      'Jalankan tugas konkuren dengan go fn(), kirim data lewat channel buffered/unbuffered, close, range, dan select.',
      'Run concurrent work with go fn(), pass data via buffered/unbuffered channels, close, range, and select.'
    ),
    cheatTitle: t(
      'Ringkasan Go Unit 14: Goroutine & Channel',
      'Go Unit 14 Cheat Sheet: Goroutines & Channels'
    ),
    rules: [
      {
        title: t('Menjalankan Goroutine', 'Launching a Goroutine'),
        description: t(
          'Tambahkan kata kunci go di depan panggilan fungsi untuk menjalankannya secara konkuren dan ringan.',
          'Prefix a function call with go to run it concurrently as a lightweight goroutine.'
        ),
        syntax: 'go worker(job)',
      },
      {
        title: t('Membuat Channel', 'Creating a Channel'),
        description: t(
          'Buat unbuffered channel dengan make(chan T) atau buffered channel dengan kapasitas make(chan T, n).',
          'Create an unbuffered channel with make(chan T) or a buffered channel with make(chan T, n).'
        ),
        syntax: 'ch := make(chan int, 2)',
      },
      {
        title: t('Kirim & Terima Channel', 'Channel Send & Receive'),
        description: t(
          'Gunakan panah <- untuk mengirim (ch <- v) dan menerima (v := <-ch) data antargoroutine.',
          'Use the <- arrow to send (ch <- v) and receive (v := <-ch) values between goroutines.'
        ),
        syntax: 'ch <- 42; v := <-ch',
      },
      {
        title: t('close, range & select', 'close, range & select'),
        description: t(
          'Pengirim memanggil close(ch) agar for v := range ch berhenti; select menunggu beberapa channel sekaligus.',
          'The sender calls close(ch) so for v := range ch ends; select waits across multiple channels.'
        ),
        syntax: 'for v := range ch { fmt.Println(v) }',
      },
    ],
    exampleTitle: t('Contoh Goroutine, Channel & Select', 'Goroutine, Channel & Select Example'),
    exampleCode: [
      'ch := make(chan string, 1)',
      'go func() {',
      '  ch <- "siap"',
      '  close(ch)',
      '}()',
      'for msg := range ch {',
      '  fmt.Println(msg)',
      '}',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u14_l1',
        title: t('Goroutine & Unbuffered Channel', 'Goroutines & Unbuffered Channels'),
        subtitle: t(
          'Memulai goroutine memakai kata kunci go dan menyinkronkan data dengan channel unbuffered.',
          'Spawn goroutines with the go keyword and synchronize values using unbuffered channels.'
        ),
        questions: [
          qArrange(
            'go_u14_l1_q1',
            t(
              'Susun blok untuk membuat unbuffered channel bertipe string bernama ch.',
              'Arrange the blocks to create an unbuffered string channel named ch.'
            ),
            ['ch', ':=', 'make(', 'chan', 'string', ')'],
            t(
              'Channel selalu dialokasikan menggunakan fungsi bawaan make(chan Tipe).',
              'Channels are allocated using the built-in make(chan Type) function.'
            ),
            t(
              'ch := make(chan string) membuat channel unbuffered yang langsung menyinkronkan pengirim dan penerima.',
              'ch := make(chan string) creates an unbuffered channel that synchronizes sender and receiver.'
            ),
            t(
              'Urutan token yang benar adalah ch, :=, make(, chan, string, lalu ).',
              'The right token order is ch, :=, make(, chan, string, and ).'
            )
          ),
          qFill(
            'go_u14_l1_q2',
            t(
              'Lengkapi operator untuk mengirim nilai 99 ke dalam channel ch.',
              'Complete the operator to send value 99 into channel ch.'
            ),
            'ch ',
            ' 99',
            ['<-', '->', ':=', '<<'],
            '<-',
            t(
              'Panah channel di Go selalu mengarah ke kiri (<-), menunjukkan arah aliran data.',
              'The Go channel arrow always points left (<-), indicating the direction of data flow.'
            ),
            t(
              'ch <- 99 mengalirkan nilai 99 masuk ke channel ch; untuk menerima dipakai v := <-ch.',
              'ch <- 99 sends 99 into channel ch; receiving uses v := <-ch.'
            ),
            t(
              'Go tidak memakai -> atau << untuk channel; satu-satunya operator channel adalah <-.',
              'Go does not use -> or << for channels; the only channel operator is <-.'
            )
          ),
          qPredict(
            'go_u14_l1_q3',
            t(
              'Apa output program konkuren berikut dengan unbuffered channel?',
              'What does this concurrent program print using an unbuffered channel?'
            ),
            'ch := make(chan int)\ngo func() { ch <- 7 * 3 }()\nres := <-ch\nfmt.Println(res)',
            ['21', '0', 'Deadlock', 'Compile error'],
            '21',
            t(
              'Goroutine mengirim 21 ke ch, sedangkan goroutine utama menunggu di <-ch hingga nilai tiba.',
              'The goroutine sends 21 to ch while main blocks on <-ch until the value arrives.'
            ),
            t(
              '<-ch menerima nilai 21 dari goroutine anak, lalu fmt.Println(res) mencetak 21.',
              '<-ch receives 21 from the child goroutine, and fmt.Println(res) prints 21.'
            ),
            t(
              'Tidak terjadi deadlock karena pengirim berjalan di goroutine terpisah saat main menerima.',
              'No deadlock occurs because the sender runs in a separate goroutine while main receives.'
            )
          ),
          qType(
            'go_u14_l1_q4',
            'go',
            t(
              'Ketik baris untuk menjalankan fungsi sendLog() di dalam goroutine baru.',
              'Type the statement to run sendLog() in a new goroutine.'
            ),
            ['go sendLog()'],
            t(
              'Cukup awali pemanggilan fungsi dengan kata kunci go.',
              'Simply prefix the function call with the go keyword.'
            ),
            t(
              'go sendLog() menjadwalkan sendLog() berjalan secara konkuren di runtime scheduler Go.',
              'go sendLog() schedules sendLog() to run concurrently on the Go runtime scheduler.'
            ),
            t(
              'Tulis go sendLog() lengkap dengan tanda kurung pemanggilan ().',
              'Write go sendLog() including the call parentheses ().'
            ),
            { placeholder: 'go ...' }
          ),
          qBool(
            'go_u14_l1_q5',
            t(
              'Evaluasi pernyataan tentang akhir fungsi main() terhadap goroutine lain.',
              'Evaluate this statement about main() exiting while other goroutines are still running.'
            ),
            t(
              'Ketika fungsi main() selesai, program Go langsung keluar tanpa menunggu goroutine lain selesai.',
              'When main() returns, the Go program exits immediately without waiting for other goroutines.'
            ),
            true,
            t(
              'Ingat mengapa kita memakai channel atau sync.WaitGroup di main() sebelum program berhenti.',
              'Recall why we synchronize with a channel or sync.WaitGroup before main() returns.'
            ),
            t(
              'Benar! Runtime Go menghentikan seluruh proses begitu main() return, jadi sinkronisasi diperlukan.',
              'True! The Go runtime terminates the whole process once main() exits, so synchronization is needed.'
            ),
            t(
              'Gunakan channel atau sync.WaitGroup agar main() menunggu pekerjaan goroutine anak rampung.',
              'Use a channel or sync.WaitGroup so main() waits for worker goroutines to finish.'
            )
          ),
        ],
      },
      {
        id: 'go_u14_l2',
        title: t('Buffered Channel, close & range', 'Buffered Channels, close & range'),
        subtitle: t(
          'Menampung antrean nilai dengan buffer, menutup channel dari pengirim, dan iterasi range.',
          'Queue values with a buffer, close channels from the sender side, and iterate with range.'
        ),
        questions: [
          qFill(
            'go_u14_l2_q1',
            t(
              'Lengkapi pembuatan buffered channel int berkapasitas 2 item.',
              'Complete the declaration of a buffered int channel with capacity 2.'
            ),
            'ch := make(chan int, ',
            ')',
            ['2', '0', 'cap', 'true'],
            '2',
            t(
              'Argumen kedua pada make(chan T, n) menentukan kapasitas buffer channel.',
              'The second argument to make(chan T, n) sets the channel buffer capacity.'
            ),
            t(
              'make(chan int, 2) memungkinkan dua kiriman ch <- v berhasil tanpa menunggu penerima langsung.',
              'make(chan int, 2) lets two ch <- v sends succeed without immediately blocking for a receiver.'
            ),
            t(
              'Kapasitas 0 berarti unbuffered; berikan angka bulat positif 2 untuk buffer 2 elemen.',
              'Capacity 0 is unbuffered; pass positive integer 2 for a 2-slot buffer.'
            )
          ),
          qBug(
            'go_u14_l2_q2',
            t(
              'Ketuk baris yang memicu deadlock karena for range tidak pernah tahu channel sudah selesai.',
              'Tap the line or missing close issue where the sender fails and causes range to deadlock.'
            ),
            [
              'ch := make(chan int, 2)',
              'ch <- 1',
              'ch <- 2',
              'for v := range ch { fmt.Println(v) }',
            ],
            3,
            t(
              'Kapan loop for v := range ch berhenti membaca dari sebuah channel?',
              'When does a for v := range ch loop stop reading from a channel?'
            ),
            t(
              'Baris 4 akan deadlock setelah mencetak 1 dan 2 karena ch tidak pernah ditutup dengan close(ch).',
              'Line 4 deadlocks after printing 1 and 2 because close(ch) was never called beforehand.'
            ),
            t(
              'Selalu panggil close(ch) dari sisi pengirim sebelum mengiterasi habis channel memakai range.',
              'Always call close(ch) on the sender side so for range knows when to exit.'
            )
          ),
          qPredict(
            'go_u14_l2_q3',
            t(
              'Apa output kode berikut yang memakai buffered channel dan close(ch)?',
              'What does this code print using a buffered channel and close(ch)?'
            ),
            'ch := make(chan int, 2)\nch <- 4\nch <- 6\nclose(ch)\nsum := 0\nfor v := range ch { sum += v }\nfmt.Println(sum)',
            ['10', '4', '6', 'Deadlock'],
            '10',
            t(
              'Buffered channel berkapasitas 2 menampung 4 dan 6, lalu close(ch) menandai akhir aliran.',
              'The capacity-2 buffer holds 4 and 6, and close(ch) marks the end of the stream.'
            ),
            t(
              'Loop range membaca 4 lalu 6 (total 10) dan berhenti bersih setelah channel tertutup.',
              'The range loop reads 4 then 6 (total 10) and exits cleanly once the closed channel drains.'
            ),
            t(
              'Nilai yang sudah ada di buffer tetap dapat dibaca seluruhnya meskipun close(ch) sudah dipanggil.',
              'Values already buffered remain readable even after close(ch) has been called.'
            )
          ),
          qMatch(
            'go_u14_l2_q4',
            t(
              'Cocokkan operasi channel berikut dengan perilaku runtime-nya.',
              'Match each channel operation to its runtime behavior.'
            ),
            [
              ['make(chan int)', 'Unbuffered channel, blok hingga pasangan siap', 'Unbuffered channel, blocks until peer is ready'],
              ['make(chan int, 2)', 'Buffered channel berkapasitas 2 nilai', 'Buffered channel holding up to 2 values'],
              ['v, ok := <-ch', 'ok bernilai false jika ch tertutup dan kosong', 'ok is false when ch is closed and drained'],
              ['close(ch)', 'Menandai tidak ada lagi data yang dikirim', 'Signals that no more values will be sent'],
            ],
            t(
              'Perhatikan pola comma-ok v, ok := <-ch untuk mengecek status channel tertutup.',
              'Look at the comma-ok pattern v, ok := <-ch for checking whether a channel is closed.'
            ),
            t(
              'Memahami buffer, close, dan comma-ok menghindarkan program Go dari deadlock maupun panic.',
              'Understanding buffers, close, and comma-ok prevents both deadlocks and channel panics.'
            ),
            t(
              'Ingat: menerima dari channel tertutup menghasilkan zero value dan ok = false, bukan panic.',
              'Remember: receiving from a closed channel yields the zero value and ok = false, not a panic.'
            )
          ),
          qType(
            'go_u14_l2_q5',
            'go',
            t(
              'Ketik baris untuk membuat buffered channel string bernama jobs berkapasitas 5.',
              'Type the statement creating a buffered string channel named jobs with capacity 5.'
            ),
            ['jobs := make(chan string, 5)'],
            t(
              'Format buffered channel: nama := make(chan Tipe, kapasitas).',
              'Buffered channel syntax: name := make(chan Type, capacity).'
            ),
            t(
              'jobs := make(chan string, 5) mengalokasikan channel string yang dapat mengantre hingga 5 item.',
              'jobs := make(chan string, 5) allocates a string channel that can queue up to 5 items.'
            ),
            t(
              'Periksa spasi, tipe chan string, dan angka 5: jobs := make(chan string, 5).',
              'Verify chan string and capacity 5: jobs := make(chan string, 5).'
            ),
            { placeholder: 'jobs := make(...)' }
          ),
        ],
      },
      {
        id: 'go_u14_l3',
        title: t('Multiplexing dengan select', 'Multiplexing with select'),
        subtitle: t(
          'Menunggu beberapa channel secara bersamaan dengan select dan cabang default non-blocking.',
          'Wait on multiple channels simultaneously with select and non-blocking default branches.'
        ),
        questions: [
          qArrange(
            'go_u14_l3_q1',
            t(
              'Susun blok pernyataan select yang menunggu pesan dari ch1 atau cabang default.',
              'Arrange the blocks for a select statement waiting on ch1 or a default branch.'
            ),
            ['select {', 'case msg := <-ch1:', 'fmt.Println(msg)', 'default:', 'fmt.Println("idle")', '}'],
            t(
              'Struktur select mirip switch, tetapi setiap case berisi operasi kirim atau terima channel.',
              'A select statement looks like switch, except every case is a channel send or receive.'
            ),
            t(
              'Jika ch1 siap, cabang case berjalan; jika tidak ada channel siap, cabang default langsung dijalankan.',
              'If ch1 is ready, its case runs; if no channel is ready, default runs immediately without blocking.'
            ),
            t(
              'Buka dengan select {, lalu case msg := <-ch1:, aksinya, lalu default: dan tutup kurawal.',
              'Start with select {, then case msg := <-ch1:, its body, then default: and closing brace.'
            )
          ),
          qBug(
            'go_u14_l3_q2',
            t(
              'Ketuk baris yang memicu panic saat runtime karena mengirim ke channel yang sudah ditutup.',
              'Tap the line that panics at runtime by sending on an already closed channel.'
            ),
            [
              'ch := make(chan int, 1)',
              'close(ch)',
              'ch <- 10',
              'fmt.Println(<-ch)',
            ],
            2,
            t(
              'Apa yang terjadi di Go jika sebuah goroutine mengirim data ke channel yang sudah close?',
              'What happens in Go if a goroutine sends a value into a closed channel?'
            ),
            t(
              'Baris 3 memicu runtime panic (send on closed channel). Jangan pernah mengirim setelah close(ch).',
              'Line 3 causes a runtime panic (send on closed channel). Never send after close(ch).'
            ),
            t(
              'Menerima dari channel tertutup aman (menghasilkan zero value), tetapi mengirim selalu panic.',
              'Receiving from a closed channel is safe (zero value), whereas sending always panics.'
            )
          ),
          qMulti(
            'go_u14_l3_q3',
            t(
              'Pilih semua pernyataan yang benar mengenai select dan channel di Go.',
              'Select all true statements about select and channels in Go.'
            ),
            [
              ['a', 'select menunggu hingga salah satu case channel siap dijalankan', 'select blocks until at least one channel case is ready'],
              ['b', 'Menambahkan default membuat select bersifat non-blocking', 'Adding a default branch makes select non-blocking'],
              ['c', 'Jika beberapa case siap bersamaan, select memilih secara acak', 'When multiple cases are ready simultaneously, select picks one pseudo-randomly'],
              ['d', 'Mengirim data ke channel yang sudah ditutup mengembalikan false tanpa panic', 'Sending to a closed channel returns false without panicking'],
            ],
            ['a', 'b', 'c'],
            t(
              'Ingat aturan emas channel tertutup: terima aman, kirim selalu panic.',
              'Recall the golden rule of closed channels: receiving is safe, sending always panics.'
            ),
            t(
              'select memblokir sampai ada case siap, default membuatnya non-blocking, dan multiple ready dipilih acak.',
              'select blocks until a case is ready, default makes it non-blocking, and ties are chosen randomly.'
            ),
            t(
              'Mengirim ke channel yang sudah di-close selalu memicu panic saat runtime.',
              'Sending to a closed channel always triggers a runtime panic.'
            )
          ),
          qType(
            'go_u14_l3_q4',
            'go',
            t(
              'Ketik baris case di dalam select untuk menerima nilai dari channel done tanpa menyimpannya.',
              'Type the select case line that receives from channel done and discards the value.'
            ),
            ['case <-done:'],
            t(
              'Jika nilainya tidak dipakai, cukup tulis case diikuti ekspresi penerimaan <-done dan titik dua.',
              'When the received value is unused, simply write case followed by <-done and a colon.'
            ),
            t(
              'case <-done: adalah pola umum di Go untuk menangani sinyal pembatalan atau timeout.',
              'case <-done: is a common Go idiom for listening to cancellation or timeout signals.'
            ),
            t(
              'Pastikan panah ke kiri <-done dan akhiri dengan titik dua: case <-done:.',
              'Use the left arrow <-done and end with a colon: case <-done:.'
            ),
            { placeholder: 'case ...:' }
          ),
          qPredict(
            'go_u14_l3_q5',
            t(
              'Apa output kode berikut ketika ch belum menerima data saat select dijalankan?',
              'What does this code print when ch has no value ready during select?'
            ),
            'ch := make(chan string, 1)\nselect {\ncase s := <-ch:\n  fmt.Println(s)\ndefault:\n  fmt.Println("empty")\n}',
            ['empty', '""', 'Deadlock', 'Compile error'],
            'empty',
            t(
              'Karena ch masih kosong, case s := <-ch belum siap; cek keberadaan cabang default.',
              'Because ch is empty, case s := <-ch is not ready; check whether a default branch exists.'
            ),
            t(
              'Cabang default segera dieksekusi tanpa memblokir, sehingga mencetak empty.',
              'The default branch executes immediately without blocking, printing empty.'
            ),
            t(
              'Tanpa default, select pada channel kosong tanpa pengirim lain akan deadlock.',
              'Without default, selecting on an empty channel with no sender would deadlock.'
            )
          ),
        ],
      },
      {
        id: 'go_u14_l4',
        title: t('Ujian Unit: Goroutine & Channel', 'Unit Checkpoint: Goroutines & Channels'),
        subtitle: t(
          'Evaluasi goroutine, buffer channel, close, range, dan multiplexing dengan select.',
          'Evaluate goroutines, buffered channels, close, range, and select multiplexing.'
        ),
        questions: [
          qPredict(
            'go_u14_l4_q1',
            t(
              'Apa output kode berikut saat membaca dari channel yang sudah ditutup dan kosong?',
              'What does this code print when receiving from a closed empty channel?'
            ),
            'ch := make(chan int, 1)\nclose(ch)\nv, ok := <-ch\nfmt.Println(v, ok)',
            ['0 false', '0 true', 'nil false', 'Runtime panic'],
            '0 false',
            t(
              'Menerima dari channel tertutup dan kosong tidak panic; ia mengembalikan zero value dan ok = false.',
              'Receiving from a closed empty channel never panics; it returns the zero value and ok = false.'
            ),
            t(
              'Zero value int adalah 0 dan ok bernilai false karena ch sudah ditutup, sehingga tercetak 0 false.',
              'The zero value of int is 0 and ok is false because ch is closed, printing 0 false.'
            ),
            t(
              'Pola v, ok := <-ch membedakan angka 0 asli yang dikirim dari channel yang sudah ditutup.',
              'The v, ok := <-ch form distinguishes a genuine 0 value from a closed channel.'
            )
          ),
          qBug(
            'go_u14_l4_q2',
            t(
              'Ketuk baris yang menyebabkan deadlock pada goroutine tunggal dengan unbuffered channel.',
              'Tap the line that deadlocks a single goroutine on an unbuffered channel.'
            ),
            [
              'func main() {',
              '  ch := make(chan int)',
              '  ch <- 1',
              '  fmt.Println(<-ch)',
              '}',
            ],
            2,
            t(
              'Unbuffered channel memblokir pengirim sampai ada goroutine lain yang menerima bersamaan.',
              'An unbuffered channel blocks the sender until another goroutine receives concurrently.'
            ),
            t(
              'Baris 3 memblokir main() selamanya karena belum ada penerima di goroutine lain. Gunakan goroutine atau buffer >= 1.',
              'Line 3 blocks main() forever with no concurrent receiver. Use a goroutine or buffer size >= 1.'
            ),
            t(
              'Di satu goroutine yang sama, baris <-ch di bawahnya tidak akan pernah tercapai jika ch <- 1 memblokir.',
              'In the same goroutine, <-ch below is never reached because unbuffered ch <- 1 blocks immediately.'
            )
          ),
          qMulti(
            'go_u14_l4_q3',
            t(
              'Pilih semua praktik terbaik bekerja dengan channel di Go.',
              'Select all Go channel best practices.'
            ),
            [
              ['a', 'Hanya sisi pengirim yang memanggil close(ch), bukan penerima', 'Only the sender closes a channel, never the receiver'],
              ['b', 'Gunakan for v := range ch untuk membaca sampai channel ditutup', 'Use for v := range ch to read until the channel closes'],
              ['c', 'Gunakan select untuk menggabungkan data channel dan sinyal cancel', 'Use select to multiplex data channels with cancellation signals'],
              ['d', 'Tutup channel dua kali dengan close(ch) agar benar-benar bersih', 'Call close(ch) twice to guarantee cleanup'],
            ],
            ['a', 'b', 'c'],
            t(
              'Menutup channel yang sudah tertutup di Go akan langsung memicu panic.',
              'Closing an already closed channel in Go triggers an immediate panic.'
            ),
            t(
              'Pengirim menutup channel sekali saja, range membaca sampai tutup, dan select menangani banyak channel.',
              'Senders close once, range drains until close, and select multiplexes channels cleanly.'
            ),
            t(
              'Memanggil close(ch) dua kali selalu menyebabkan runtime panic (close of closed channel).',
              'Calling close(ch) twice always panics at runtime (close of closed channel).'
            )
          ),
          qMatch(
            'go_u14_l4_q4',
            t(
              'Pasangkan potongan kode konkurensi Go berikut dengan fungsinya.',
              'Match each Go concurrency snippet to its role.'
            ),
            [
              ['go fetch(id)', 'Menjalankan fungsi secara konkuren di goroutine', 'Runs a function concurrently in a goroutine'],
              ['ch <- val', 'Mengirim nilai ke dalam channel', 'Sends a value into a channel'],
              ['for x := range ch', 'Membaca seluruh data hingga ch di-close', 'Reads values until ch is closed'],
              ['select { ... }', 'Menunggu operasi channel pertama yang siap', 'Waits for the first ready channel operation'],
            ],
            t(
              'Perhatikan arah panah pada ch <- val dan kata kunci go serta select.',
              'Check the arrow direction in ch <- val along with the go and select keywords.'
            ),
            t(
              'Keempat primitif ini mewujudkan semboyan Go: berbagi memori lewat komunikasi channel.',
              'These four primitives embody the Go proverb: share memory by communicating over channels.'
            ),
            t(
              'Bedakan go untuk meluncurkan goroutine dengan select untuk multiplexing antar channel.',
              'Distinguish go for launching a goroutine from select for multiplexing channels.'
            )
          ),
          qType(
            'go_u14_l4_q5',
            'go',
            t(
              'Ketik baris untuk menutup channel bernama tasks dari sisi pengirim.',
              'Type the statement to close the channel named tasks from the sender side.'
            ),
            ['close(tasks)'],
            t(
              'Gunakan fungsi bawaan close() dengan nama channel sebagai argumennya.',
              'Use the built-in close() function passing the channel variable.'
            ),
            t(
              'close(tasks) memberi sinyal ke semua penerima bahwa tidak ada pekerjaan baru lagi.',
              'close(tasks) signals all receivers that no further tasks will be sent.'
            ),
            t(
              'Gunakan huruf kecil: close(tasks).',
              'Use lowercase built-in syntax: close(tasks).'
            ),
            { placeholder: 'close(...)' }
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u15',
    title: t('JSON & HTTP Ringkas', 'Concise JSON & HTTP'),
    description: t(
      'Serialisasi struct dengan tag encoding/json, Marshal/Unmarshal, dan bangun endpoint net/http.',
      'Serialize structs with encoding/json tags, Marshal/Unmarshal, and build net/http endpoints.'
    ),
    cheatTitle: t('Ringkasan Go Unit 15: JSON & HTTP', 'Go Unit 15 Cheat Sheet: JSON & HTTP'),
    rules: [
      {
        title: t('Struct Tag JSON', 'JSON Struct Tags'),
        description: t(
          'Pasang backtick struct tag pada field exported agar nama kunci JSON sesuai format API.',
          'Attach backtick struct tags on exported fields to map Go names to JSON keys.'
        ),
        syntax: 'type User struct { Name string `json:"name"` }',
      },
      {
        title: t('json.Marshal & Unmarshal', 'json.Marshal & Unmarshal'),
        description: t(
          'json.Marshal mengubah nilai Go ke []byte JSON; json.Unmarshal mengisi struct lewat pointer &u.',
          'json.Marshal encodes Go values to JSON []byte; json.Unmarshal decodes into a pointer &u.'
        ),
        syntax: 'err := json.Unmarshal(data, &u)',
      },
      {
        title: t('Handler net/http', 'net/http Handler'),
        description: t(
          'Daftarkan route memakai http.HandleFunc dengan handler bertanda tangan (w http.ResponseWriter, r *http.Request).',
          'Register routes with http.HandleFunc taking a handler of signature (w http.ResponseWriter, r *http.Request).'
        ),
        syntax: 'http.HandleFunc("/ping", pingHandler)',
      },
      {
        title: t('Menjalankan Server HTTP', 'Starting an HTTP Server'),
        description: t(
          'Jalankan server HTTP lokal pada port tertentu memakai http.ListenAndServe(":8080", nil).',
          'Start a local HTTP server on a port with http.ListenAndServe(":8080", nil).'
        ),
        syntax: 'http.ListenAndServe(":8080", nil)',
      },
    ],
    exampleTitle: t('Contoh JSON & Endpoint HTTP', 'JSON & HTTP Endpoint Example'),
    exampleCode: [
      'type Resp struct { OK bool `json:"ok"` }',
      'http.HandleFunc("/health", func(',
      '  w http.ResponseWriter, r *http.Request,',
      ') {',
      '  b, _ := json.Marshal(Resp{OK: true})',
      '  w.Write(b)',
      '})',
      'http.ListenAndServe(":8080", nil)',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u15_l1',
        title: t('Struct Tag & json.Marshal', 'Struct Tags & json.Marshal'),
        subtitle: t(
          'Mengonversi struct Go ke JSON dengan tag json:"..." dan memahami syarat field exported.',
          'Encode Go structs into JSON with json:"..." tags and understand exported field rules.'
        ),
        questions: [
          qArrange(
            'go_u15_l1_q1',
            t(
              'Susun blok untuk mendeklarasikan field Name bertipe string dengan struct tag json:"name".',
              'Arrange the blocks to declare a string field Name with struct tag json:"name".'
            ),
            ['Name', 'string', '`json:"name"`'],
            t(
              'Struct tag di Go ditulis paling akhir pada baris field dengan pembungkus backtick (`).',
              'A Go struct tag goes at the end of the field declaration wrapped in backticks (`).'
            ),
            t(
              'Name string `json:"name"` mengekspor field Name dan memetakannya ke kunci JSON "name".',
              'Name string `json:"name"` exports Name and maps it to the lowercase JSON key "name".'
            ),
            t(
              'Urutan field struct selalu: NamaField, TipeData, lalu struct tag dalam backtick.',
              'Struct field order is always: FieldName, Type, then backtick struct tag.'
            )
          ),
          qFill(
            'go_u15_l1_q2',
            t(
              'Lengkapi pemanggilan fungsi encoding/json untuk mengubah struct item menjadi []byte JSON.',
              'Complete the encoding/json call to serialize struct item into JSON []byte.'
            ),
            'raw, err := json.',
            '(item)',
            ['Marshal', 'Unmarshal', 'Parse', 'Stringify'],
            'Marshal',
            t(
              'Di paket encoding/json Go, mengubah struct Go ke JSON disebut Marshal.',
              'In Go encoding/json, encoding a Go value into JSON bytes is called Marshal.'
            ),
            t(
              'json.Marshal(item) mengembalikan ([]byte, error) berisi teks JSON hasil serialisasi.',
              'json.Marshal(item) returns ([]byte, error) containing the encoded JSON bytes.'
            ),
            t(
              'Unmarshal adalah kebalikannya (JSON ke struct), sedangkan Parse/Stringify bukan fungsi Go.',
              'Unmarshal does the reverse (JSON to struct), while Parse/Stringify are not Go stdlib names.'
            )
          ),
          qPredict(
            'go_u15_l1_q3',
            t(
              'Apa output JSON saat struct User berikut di-marshal dengan satu field huruf kecil?',
              'What JSON is printed when marshaling this User struct with one lowercase field?'
            ),
            'type User struct {\n  Name string `json:"name"`\n  pin  int    `json:"pin"`\n}\nb, _ := json.Marshal(User{Name: "Eka", pin: 99})\nfmt.Println(string(b))',
            ['{"name":"Eka"}', '{"name":"Eka","pin":99}', '{"Name":"Eka"}', '{}'],
            '{"name":"Eka"}',
            t(
              'Paket encoding/json memakai refleksi lintas paket sehingga hanya melihat field exported (huruf kapital).',
              'encoding/json uses reflection from outside your package, so it only sees exported (capitalized) fields.'
            ),
            t(
              'Field pin berawalan huruf kecil (unexported) sehingga dilewati json.Marshal; hasilnya {"name":"Eka"}.',
              'Lowercase field pin is unexported so json.Marshal ignores it, producing {"name":"Eka"}.'
            ),
            t(
              'Agar field ikut ke JSON, awali namanya dengan huruf kapital (Pin) dan beri tag `json:"pin"`.',
              'To include a field in JSON, capitalize its Go name (Pin) and map it with `json:"pin"`.'
            )
          ),
          qType(
            'go_u15_l1_q4',
            'go',
            t(
              'Ketik struct tag untuk memetakan field ke kunci JSON "email" dan menyembunyikannya bila kosong.',
              'Type the struct tag mapping a field to JSON key "email" and omitting it when empty.'
            ),
            ['`json:"email,omitempty"`'],
            t(
              'Tambahkan opsi ,omitempty di dalam kutip tag json:"..." yang dibungkus backtick.',
              'Append ,omitempty inside the quotes of the backtick-wrapped json:"..." tag.'
            ),
            t(
              '`json:"email,omitempty"` menghilangkan kunci "email" dari JSON saat nilainya zero value.',
              '`json:"email,omitempty"` omits the "email" key from JSON whenever the field holds its zero value.'
            ),
            t(
              'Pastikan tanpa spasi setelah koma dan dibungkus backtick: `json:"email,omitempty"`.',
              'Use no space after the comma and wrap in backticks: `json:"email,omitempty"`.'
            ),
            { placeholder: '`json:"..."`' }
          ),
          qBool(
            'go_u15_l1_q5',
            t(
              'Evaluasi pernyataan tentang tag `json:"-"` pada sebuah field struct Go.',
              'Evaluate this statement about the `json:"-"` tag on a Go struct field.'
            ),
            t(
              'Tag `json:"-"` menginstruksikan encoding/json agar selalu mengabaikan field tersebut saat Marshal/Unmarshal.',
              'The `json:"-"` tag tells encoding/json to always ignore that field during Marshal and Unmarshal.'
            ),
            true,
            t(
              'Tanda strip tunggal "-" dipakai misalnya untuk field sensitif seperti PasswordHash.',
              'A single dash "-" is commonly used on sensitive exported fields like PasswordHash.'
            ),
            t(
              'Benar! `json:"-"` menyembunyikan field exported dari output JSON maupun proses decoding JSON.',
              'True! `json:"-"` excludes an exported field from both JSON output and decoding.'
            ),
            t(
              'Ini sangat berguna saat field harus exported di Go tetapi tidak boleh bocor ke payload JSON.',
              'This is ideal when a field must be exported in Go yet never exposed in JSON payloads.'
            )
          ),
        ],
      },
      {
        id: 'go_u15_l2',
        title: t('json.Unmarshal ke Struct', 'json.Unmarshal into Structs'),
        subtitle: t(
          'Mengurai []byte JSON ke dalam struct Go lewat pointer dan menangani error decoding.',
          'Decode JSON []byte into Go structs via pointers and check decoding errors cleanly.'
        ),
        questions: [
          qFill(
            'go_u15_l2_q1',
            t(
              'Lengkapi argumen kedua json.Unmarshal agar data JSON tertulis ke variabel struct cfg.',
              'Complete the second argument to json.Unmarshal so JSON writes into struct variable cfg.'
            ),
            'err := json.Unmarshal(raw, ',
            ')',
            ['&cfg', 'cfg', '*cfg', 'nil'],
            '&cfg',
            t(
              'json.Unmarshal perlu mengubah isi cfg milik pemanggil, sehingga membutuhkan alamatnya.',
              'json.Unmarshal must populate the caller cfg variable, so it requires its address.'
            ),
            t(
              '&cfg mengirim pointer ke struct cfg sehingga json.Unmarshal dapat mengisi seluruh field-nya.',
              '&cfg passes a pointer to cfg so json.Unmarshal can populate all matching fields.'
            ),
            t(
              'Mengirim cfg tanpa & (non-pointer) membuat json.Unmarshal mengembalikan InvalidUnmarshalError.',
              'Passing cfg without & (non-pointer) makes json.Unmarshal return an InvalidUnmarshalError.'
            )
          ),
          qBug(
            'go_u15_l2_q2',
            t(
              'Ketuk baris yang membuat json.Unmarshal mengembalikan error karena argumen tujuan bukan pointer.',
              'Tap the line where json.Unmarshal returns an error because the destination is not a pointer.'
            ),
            [
              'type Note struct { Text string `json:"text"` }',
              'raw := []byte(`{"text":"halo"}`)',
              'var n Note',
              'err := json.Unmarshal(raw, n)',
            ],
            3,
            t(
              'Periksa argumen kedua json.Unmarshal pada baris terakhir.',
              'Inspect the second argument passed to json.Unmarshal on the last line.'
            ),
            t(
              'Baris 4 mengirim n secara value. Ganti menjadi json.Unmarshal(raw, &n) agar n bisa diisi.',
              'Line 4 passes n by value. Change it to json.Unmarshal(raw, &n) so n can be populated.'
            ),
            t(
              'json.Unmarshal selalu membutuhkan pointer (&n) sebagai argumen target decoding.',
              'json.Unmarshal always requires a pointer (&n) as its decode target.'
            )
          ),
          qPredict(
            'go_u15_l2_q3',
            t(
              'Apa output kode berikut setelah json.Unmarshal berhasil?',
              'What does this code print after json.Unmarshal succeeds?'
            ),
            'type Item struct {\n  Name string `json:"name"`\n  Qty  int    `json:"qty"`\n}\nvar it Item\n_ = json.Unmarshal([]byte(`{"name":"Buku","qty":3}`), &it)\nfmt.Println(it.Name, it.Qty)',
            ['Buku 3', 'Buku 0', ' 0', 'Compile error'],
            'Buku 3',
            t(
              'Kedua field exported dan tag json:"name" serta json:"qty" cocok persis dengan payload JSON.',
              'Both fields are exported and their json:"name" and json:"qty" tags match the JSON payload.'
            ),
            t(
              'json.Unmarshal mengisi it.Name = "Buku" dan it.Qty = 3, sehingga tercetak Buku 3.',
              'json.Unmarshal populates it.Name = "Buku" and it.Qty = 3, printing Buku 3.'
            ),
            t(
              'Tipe string dan int otomatis diurai oleh encoding/json sesuai definisi struct target.',
              'String and int fields are decoded automatically by encoding/json to match the target struct.'
            )
          ),
          qMatch(
            'go_u15_l2_q4',
            t(
              'Cocokkan elemen encoding/json Go berikut dengan tugasnya.',
              'Match each Go encoding/json item to its job.'
            ),
            [
              ['json.Marshal(v)', 'Mengubah nilai Go menjadi []byte JSON', 'Encodes a Go value into JSON []byte'],
              ['json.Unmarshal(b, &v)', 'Mengurai []byte JSON ke pointer target', 'Decodes JSON []byte into a target pointer'],
              ['`json:"id"`', 'Memetakan nama field struct ke kunci "id"', 'Maps a struct field to JSON key "id"'],
              ['`json:"-"`', 'Mengabaikan field saat proses JSON', 'Ignores a field during JSON processing'],
            ],
            t(
              'Bedakan Marshal (keluar jadi JSON) dan Unmarshal (masuk ke struct lewat pointer).',
              'Separate Marshal (out to JSON) from Unmarshal (into a struct via pointer).'
            ),
            t(
              'Empat pola ini mencakup sebagian besar kebutuhan serialisasi JSON di layanan backend Go.',
              'These four patterns cover the vast majority of JSON serialization tasks in Go backends.'
            ),
            t(
              'Ingat tanda & pada &v di json.Unmarshal agar data bisa ditulis balik ke variabel.',
              'Remember the & in &v for json.Unmarshal so decoded fields can be written back.'
            )
          ),
          qType(
            'go_u15_l2_q5',
            'go',
            t(
              'Ketik baris pemanggilan json.Unmarshal dari []byte data ke struct u sambil menangkap err.',
              'Type the statement calling json.Unmarshal from []byte data into struct u capturing err.'
            ),
            ['err := json.Unmarshal(data, &u)'],
            t(
              'Gunakan short declaration err := json.Unmarshal(sumber, &tujuan).',
              'Use short declaration err := json.Unmarshal(source, &target).'
            ),
            t(
              'err := json.Unmarshal(data, &u) mengurai JSON ke alamat u dan menyimpan potensi error ke err.',
              'err := json.Unmarshal(data, &u) decodes JSON into u address and captures any error in err.'
            ),
            t(
              'Pastikan menyertakan & di depan u: err := json.Unmarshal(data, &u).',
              'Be sure to include & before u: err := json.Unmarshal(data, &u).'
            ),
            { placeholder: 'err := json.Unmarshal(...)' }
          ),
        ],
      },
      {
        id: 'go_u15_l3',
        title: t('Handler net/http & ListenAndServe', 'net/http Handlers & ListenAndServe'),
        subtitle: t(
          'Mendaftarkan route dengan http.HandleFunc, menulis respons ke ResponseWriter, dan menjalankan server.',
          'Register routes with http.HandleFunc, write responses to ResponseWriter, and start the server.'
        ),
        questions: [
          qArrange(
            'go_u15_l3_q1',
            t(
              'Susun blok untuk menjalankan server net/http pada port ":8080" memakai DefaultServeMux.',
              'Arrange the blocks to start a net/http server on ":8080" using the DefaultServeMux.'
            ),
            ['http.ListenAndServe', '(', '":8080"', ',', 'nil', ')'],
            t(
              'Argumen pertama ListenAndServe adalah alamat port (":8080") dan argumen kedua nil untuk mux bawaan.',
              'ListenAndServe takes the listen address (":8080") first and nil second for the default mux.'
            ),
            t(
              'http.ListenAndServe(":8080", nil) mulai mendengarkan koneksi HTTP di port 8080 memakai route HandleFunc.',
              'http.ListenAndServe(":8080", nil) listens on port 8080 serving routes registered via HandleFunc.'
            ),
            t(
              'Urutannya: http.ListenAndServe, (, ":8080", ,, nil, ).',
              'Order: http.ListenAndServe, (, ":8080", ,, nil, ).'
            )
          ),
          qBug(
            'go_u15_l3_q2',
            t(
              'Ketuk baris yang memiliki signature handler net/http yang keliru.',
              'Tap the line with an invalid net/http handler signature.'
            ),
            [
              'func ping(w *http.ResponseWriter, r http.Request) {',
              '  fmt.Fprintln(w, "pong")',
              '}',
              'http.HandleFunc("/ping", ping)',
            ],
            0,
            t(
              'Ingat mana yang bertipe interface (tanpa *) dan mana yang berupa pointer struct (*http.Request).',
              'Recall which parameter is an interface (no *) and which is a struct pointer (*http.Request).'
            ),
            t(
              'Baris 1 terbalik tanda *-nya! Signature benar adalah func ping(w http.ResponseWriter, r *http.Request).',
              'Line 1 has the * swapped! The valid signature is func ping(w http.ResponseWriter, r *http.Request).'
            ),
            t(
              'http.ResponseWriter adalah interface (tanpa *), sedangkan http.Request adalah struct (pakai *).',
              'http.ResponseWriter is an interface (no *), while http.Request is a struct (uses *).'
            )
          ),
          qMulti(
            'go_u15_l3_q3',
            t(
              'Pilih semua hal yang benar mengenai handler dan respons di paket net/http Go.',
              'Select all true statements about handlers and responses in Go net/http.'
            ),
            [
              ['a', 'http.ResponseWriter memenuhi interface io.Writer sehingga cocok untuk fmt.Fprintln', 'http.ResponseWriter satisfies io.Writer so fmt.Fprintln works with it'],
              ['b', 'r.Method memberi tahu metode HTTP seperti "GET" atau "POST"', 'r.Method tells you the HTTP method such as "GET" or "POST"'],
              ['c', 'w.Header().Set("Content-Type", "application/json") harus dipanggil sebelum w.WriteHeader', 'w.Header().Set("Content-Type", "application/json") must be called before w.WriteHeader'],
              ['d', 'http.HandleFunc otomatis memulai server tanpa perlu http.ListenAndServe', 'http.HandleFunc starts the server automatically without http.ListenAndServe'],
            ],
            ['a', 'b', 'c'],
            t(
              'http.HandleFunc hanya mendaftarkan pola route, belum membuka port jaringan.',
              'http.HandleFunc only registers a route pattern; it does not bind a port yet.'
            ),
            t(
              'ResponseWriter adalah io.Writer, r.Method memuat metode HTTP, dan Header harus diset sebelum WriteHeader.',
              'ResponseWriter is an io.Writer, r.Method holds the HTTP verb, and headers go before WriteHeader.'
            ),
            t(
              'Kamu tetap wajib memanggil http.ListenAndServe agar server mulai menerima request.',
              'You still must call http.ListenAndServe so the server actually starts accepting requests.'
            )
          ),
          qType(
            'go_u15_l3_q4',
            'go',
            t(
              'Ketik baris untuk mendaftarkan handler hello ke path "/hello" memakai http.HandleFunc.',
              'Type the statement registering handler hello on path "/hello" using http.HandleFunc.'
            ),
            ['http.HandleFunc("/hello", hello)'],
            t(
              'Argumen pertama adalah string path route dan argumen kedua adalah nama fungsi handler.',
              'The first argument is the route path string and the second is the handler function.'
            ),
            t(
              'http.HandleFunc("/hello", hello) menghubungkan permintaan ke /hello menuju fungsi hello.',
              'http.HandleFunc("/hello", hello) maps requests for /hello to the hello handler function.'
            ),
            t(
              'Kirim nama fungsi hello tanpa tanda kurung (): http.HandleFunc("/hello", hello).',
              'Pass the function reference hello without (): http.HandleFunc("/hello", hello).'
            ),
            { placeholder: 'http.HandleFunc(...)' }
          ),
          qPredict(
            'go_u15_l3_q5',
            t(
              'Apa body respons yang ditulis ke klien ketika handler ini dijalankan pada request GET?',
              'What response body is written to the client when this handler handles a GET request?'
            ),
            'func status(w http.ResponseWriter, r *http.Request) {\n  w.WriteHeader(http.StatusOK)\n  fmt.Fprint(w, r.Method, ":ok")\n}',
            ['GET:ok', '200:ok', 'POST:ok', 'Compile error'],
            'GET:ok',
            t(
              'w.WriteHeader mengirim status kode 200 di header, sedangkan fmt.Fprint menulis ke body.',
              'w.WriteHeader sets the 200 status code in the header, while fmt.Fprint writes the body.'
            ),
            t(
              'Untuk request GET, r.Method bernilai "GET", sehingga fmt.Fprint menulis GET:ok ke body.',
              'For a GET request, r.Method is "GET", so fmt.Fprint writes GET:ok to the response body.'
            ),
            t(
              'Status code 200 tidak ikut tercetak ke dalam teks body respons.',
              'The 200 status code goes in the HTTP header, not inside the response body text.'
            )
          ),
        ],
      },
      {
        id: 'go_u15_l4',
        title: t('Ujian Unit: JSON & HTTP', 'Unit Checkpoint: JSON & HTTP'),
        subtitle: t(
          'Verifikasi penguasaan struct tags, Marshal/Unmarshal, HandleFunc, dan ResponseWriter.',
          'Verify mastery of struct tags, Marshal/Unmarshal, HandleFunc, and ResponseWriter.'
        ),
        questions: [
          qPredict(
            'go_u15_l4_q1',
            t(
              'Apa output JSON saat struct dengan tag omitempty berikut di-marshal?',
              'What JSON is printed when marshaling this struct with an omitempty tag?'
            ),
            'type Tag struct {\n  ID   int    `json:"id"`\n  Note string `json:"note,omitempty"`\n}\nb, _ := json.Marshal(Tag{ID: 5})\nfmt.Println(string(b))',
            ['{"id":5}', '{"id":5,"note":""}', '{"ID":5}', '{}'],
            '{"id":5}',
            t(
              'Note tidak diisi sehingga bernilai "" (zero value string) dan memiliki opsi omitempty.',
              'Note is omitted so it holds "" (zero value) and carries the omitempty option.'
            ),
            t(
              'Karena Note kosong dan bertag omitempty, kunci "note" dihilangkan sehingga hasilnya {"id":5}.',
              'Because Note is empty with omitempty, the "note" key is omitted, yielding {"id":5}.'
            ),
            t(
              'Tanpa omitempty, field Note yang kosong akan tetap muncul sebagai "note":"".',
              'Without omitempty, an empty Note field would still appear as "note":"".'
            )
          ),
          qBug(
            'go_u15_l4_q2',
            t(
              'Ketuk baris yang membuat header Content-Type gagal berlaku pada respons HTTP.',
              'Tap the line that prevents the Content-Type header from taking effect on the HTTP response.'
            ),
            [
              'func api(w http.ResponseWriter, r *http.Request) {',
              '  w.WriteHeader(http.StatusCreated)',
              '  w.Header().Set("Content-Type", "application/json")',
              '  fmt.Fprint(w, `{"ok":true}`)',
              '}',
            ],
            2,
            t(
              'Header HTTP harus diatur sebelum status kode dikirim lewat w.WriteHeader atau w.Write.',
              'HTTP headers must be set before status codes are flushed via w.WriteHeader or w.Write.'
            ),
            t(
              'Baris 3 memanggil w.Header().Set sesudah w.WriteHeader, sehingga perubahan header diabaikan.',
              'Line 3 calls w.Header().Set after w.WriteHeader, so the header mutation has no effect.'
            ),
            t(
              'Selalu susun urutan: set w.Header() dulu, lalu w.WriteHeader, baru tulis body.',
              'Always follow this order: set w.Header() first, then w.WriteHeader, then write the body.'
            )
          ),
          qMulti(
            'go_u15_l4_q3',
            t(
              'Pilih semua syarat agar field struct Go ter-marshal dengan nama "user_id" di JSON.',
              'Select all requirements for a Go struct field to marshal as "user_id" in JSON.'
            ),
            [
              ['a', 'Nama field Go diawali huruf kapital seperti UserID', 'The Go field name starts with a capital letter like UserID'],
              ['b', 'Field diberi struct tag `json:"user_id"`', 'The field has the struct tag `json:"user_id"`'],
              ['c', 'Tag dibungkus dengan tanda backtick (`)', 'The tag is wrapped in backticks (`)'],
              ['d', 'Field diberi tag `json:"-"` agar tampil sebagai user_id', 'The field uses `json:"-"` to render as user_id'],
            ],
            ['a', 'b', 'c'],
            t(
              'Ingat fungsi tanda strip pada `json:"-"` adalah menyembunyikan field, bukan mengganti nama.',
              'Remember that `json:"-"` hides a field completely rather than renaming it.'
            ),
            t(
              'Field harus exported (huruf kapital) dan memakai tag backtick `json:"user_id"`.',
              'The field must be exported (capitalized) and carry the backtick tag `json:"user_id"`.'
            ),
            t(
              'Jika nama field huruf kecil (userID), encoding/json tidak akan membacanya walau diberi tag.',
              'If the Go field is lowercase (userID), encoding/json ignores it even with a tag.'
            )
          ),
          qMatch(
            'go_u15_l4_q4',
            t(
              'Cocokkan simbol paket net/http dan encoding/json dengan fungsinya.',
              'Match each net/http and encoding/json symbol with its function.'
            ),
            [
              ['http.ResponseWriter', 'Interface untuk menulis header dan body respons', 'Interface for writing response headers and body'],
              ['*http.Request', 'Pointer struct berisi method, URL, header, dan body', 'Struct pointer holding method, URL, headers, and body'],
              ['http.ListenAndServe', 'Menjalankan server HTTP pada alamat dan port', 'Starts the HTTP server on an address and port'],
              ['json.NewEncoder(w)', 'Menulis JSON langsung ke io.Writer seperti w', 'Streams JSON directly into an io.Writer like w'],
            ],
            t(
              'Bedakan tipe respons (ResponseWriter), permintaan (*Request), dan pembuat JSON stream.',
              'Distinguish the response writer, request pointer, server starter, and JSON stream encoder.'
            ),
            t(
              'json.NewEncoder(w).Encode(data) adalah cara ringkas menulis JSON langsung ke http.ResponseWriter.',
              'json.NewEncoder(w).Encode(data) is an idiomatic way to stream JSON straight to http.ResponseWriter.'
            ),
            t(
              'Periksa kembali perbedaan antara *http.Request (input) dan http.ResponseWriter (output).',
              'Review the difference between *http.Request (incoming) and http.ResponseWriter (outgoing).'
            )
          ),
          qType(
            'go_u15_l4_q5',
            'go',
            t(
              'Ketik baris untuk menjalankan server HTTP di port ":8080" memakai DefaultServeMux (nil).',
              'Type the call to start an HTTP server on ":8080" with DefaultServeMux (nil).'
            ),
            ['http.ListenAndServe(":8080", nil)'],
            t(
              'Gunakan paket http diikuti fungsi ListenAndServe dengan argumen ":8080" dan nil.',
              'Call ListenAndServe on package http with arguments ":8080" and nil.'
            ),
            t(
              'http.ListenAndServe(":8080", nil) mendengarkan permintaan pada port 8080 menggunakan mux bawaan.',
              'http.ListenAndServe(":8080", nil) listens on port 8080 using the default ServeMux.'
            ),
            t(
              'Periksa huruf kapital L, A, S dan titik dua pada port: http.ListenAndServe(":8080", nil).',
              'Check the capitals L, A, S and colon in port: http.ListenAndServe(":8080", nil).'
            ),
            { placeholder: 'http.ListenAndServe(...)' }
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u16',
    title: t('Ujian Final Go', 'Go Final Boss'),
    description: t(
      'Tantangan puncak menyeluruh dari sintaks dasar, slice, map, pointer, struct, interface, error, defer, goroutine, hingga JSON dan HTTP.',
      'Comprehensive final challenge spanning basics, slices, maps, pointers, structs, interfaces, errors, defer, goroutines, and JSON/HTTP.'
    ),
    cheatTitle: t('Ringkasan Final Go: Pola Inti', 'Go Final Cheat Sheet: Core Idioms'),
    rules: [
      {
        title: t('Fondasi, Slice & Pointer', 'Basics, Slices & Pointers'),
        description: t(
          'Gunakan := untuk deklarasi singkat, append pada slice, dan *p untuk dereference pointer.',
          'Use := for short declarations, append on slices, and *p to dereference pointers.'
        ),
        syntax: 'nums := append([]int{1, 2}, 3)',
      },
      {
        title: t('Struct, Interface & Error', 'Structs, Interfaces & Errors'),
        description: t(
          'Implementasi interface implisit dan error wrapping %w menjaga desain Go tetap modular dan eksplisit.',
          'Implicit interfaces and %w error wrapping keep Go designs modular and explicit.'
        ),
        syntax: 'if err != nil { return fmt.Errorf("run: %w", err) }',
      },
      {
        title: t('Defer, Goroutine & Channel', 'Defer, Goroutines & Channels'),
        description: t(
          'Pastikan resource bersih dengan defer dan koordinasikan goroutine memakai channel serta select.',
          'Clean up resources with defer and coordinate goroutines using channels and select.'
        ),
        syntax: 'ch := make(chan string, 1)',
      },
      {
        title: t('JSON & Server HTTP', 'JSON & HTTP Server'),
        description: t(
          'Gunakan struct tag `json:"..."`, json.Marshal/Unmarshal, serta http.HandleFunc dan ListenAndServe.',
          'Combine `json:"..."` tags, json.Marshal/Unmarshal, http.HandleFunc, and ListenAndServe.'
        ),
        syntax: 'http.HandleFunc("/api", handler)',
      },
    ],
    exampleTitle: t('Contoh Mini Aplikasi Go Lengkap', 'Complete Mini Go App Example'),
    exampleCode: [
      'type Msg struct { Text string `json:"text"` }',
      'ch := make(chan Msg, 1)',
      'go func() { ch <- Msg{Text: "Go!"} }()',
      'm := <-ch',
      'b, err := json.Marshal(m)',
      'if err == nil { fmt.Println(string(b)) }',
    ].join('\n'),
    isFinalBossUnit: true,
    lessons: [
      {
        id: 'go_u16_l1',
        title: t('Reviu Fondasi, Slice, Map & Pointer', 'Review: Basics, Slices, Maps & Pointers'),
        subtitle: t(
          'Menyegarkan :=, loop for, append slice, lookup map comma-ok, dan dereference pointer.',
          'Refresh :=, for loops, slice append, comma-ok map lookup, and pointer dereferencing.'
        ),
        questions: [
          qPredict(
            'go_u16_l1_q1',
            t(
              'Apa output kode berikut yang menggabungkan pointer dan fungsi pengubah nilai?',
              'What does this code print combining pointers and a mutating function?'
            ),
            'func double(p *int) { *p = *p * 2 }\nx := 6\ndouble(&x)\nfmt.Println(x)',
            ['12', '6', '0', 'Compile error'],
            '12',
            t(
              '&x mengirim alamat x, lalu *p di dalam double mengubah nilai asli di alamat tersebut.',
              '&x passes the address of x, and *p inside double updates the original value at that address.'
            ),
            t(
              'Nilai x berubah langsung dari 6 menjadi 12 sehingga fmt.Println(x) mencetak 12.',
              'x is mutated in place from 6 to 12, so fmt.Println(x) prints 12.'
            ),
            t(
              'Ingat & mengambil alamat variabel sedangkan * mengakses nilai yang ditunjuk pointer.',
              'Remember & takes a variable address while * dereferences the value behind the pointer.'
            )
          ),
          qBug(
            'go_u16_l1_q2',
            t(
              'Ketuk baris yang menyebabkan panic runtime karena menulis ke nil map.',
              'Tap the line that causes a runtime panic by writing into a nil map.'
            ),
            [
              'var scores map[string]int',
              'fmt.Println(len(scores))',
              'scores["ayu"] = 90',
              'fmt.Println(scores["ayu"])',
            ],
            2,
            t(
              'Membaca atau memanggil len() pada nil map aman, tetapi bagaimana dengan mengisi key baru?',
              'Reading or calling len() on a nil map is safe, but what about assigning a new key?'
            ),
            t(
              'Baris 3 memicu panic (assignment to entry in nil map). Inisialisasi dulu memakai make(map[string]int).',
              'Line 3 panics (assignment to entry in nil map). Initialize first with make(map[string]int).'
            ),
            t(
              'Zero value map adalah nil dan hanya boleh ditulis setelah dialokasikan dengan make atau literal {}.',
              'The zero value of a map is nil and can only be written after make(...) or a map literal.'
            )
          ),
          qFill(
            'go_u16_l1_q3',
            t(
              'Lengkapi baris berikut untuk memeriksa apakah key "go" benar-benar ada di map m.',
              'Complete the line to check whether key "go" actually exists in map m.'
            ),
            'val, ',
            ' := m["go"]',
            ['ok', 'err', 'has', 'len'],
            'ok',
            t(
              'Go memakai idiom comma-ok pada lookup map untuk membedakan key tidak ada dari nilai zero.',
              'Go uses the comma-ok idiom on map lookups to separate missing keys from zero values.'
            ),
            t(
              'val, ok := m["go"] mengisi ok = true jika key ada dan false jika key tidak ditemukan.',
              'val, ok := m["go"] sets ok = true when present and false when the key is absent.'
            ),
            t(
              'Konvensi Go untuk status keberadaan key map adalah variabel boolean kedua bernama ok.',
              'The idiomatic second boolean variable name for map lookup existence in Go is ok.'
            )
          ),
          qType(
            'go_u16_l1_q4',
            'go',
            t(
              'Ketik ekspresi untuk menambahkan angka 4 ke slice s dan menyimpannya kembali ke s.',
              'Type the statement appending 4 to slice s and storing the result back into s.'
            ),
            ['s = append(s, 4)'],
            t(
              'append mengembalikan slice baru sehingga hasilnya harus ditetapkan kembali ke s.',
              'append returns a new slice header, so its return value must be assigned back to s.'
            ),
            t(
              's = append(s, 4) menambah elemen 4 dan memperbarui header slice jika kapasitas bertambah.',
              's = append(s, 4) appends 4 and updates the slice header if reallocation occurred.'
            ),
            t(
              'Gunakan = (bukan :=) karena s sudah dideklarasikan: s = append(s, 4).',
              'Use = (not :=) since s already exists: s = append(s, 4).'
            ),
            { placeholder: 's = append(...)' }
          ),
          qBool(
            'go_u16_l1_q5',
            t(
              'Evaluasi pernyataan mengenai operator deklarasi singkat := di Go.',
              'Evaluate this statement about the short variable declaration operator := in Go.'
            ),
            t(
              'Operator := dapat dipakai di level paket di luar semua fungsi sebagai pengganti var.',
              'The := operator can be used at package level outside any function in place of var.'
            ),
            false,
            t(
              'Ingat aturan sintaks level paket Go: setiap deklarasi luar fungsi wajib dimulai kata kunci.',
              'Recall Go package-level syntax: every top-level declaration must begin with a keyword.'
            ),
            t(
              'Salah! Operator := hanya valid di dalam fungsi; di level paket wajib memakai var atau const.',
              'False! The := operator is only valid inside functions; package-level declarations require var or const.'
            ),
            t(
              'Menulis x := 10 di luar func main() langsung menghasilkan syntax error saat kompilasi.',
              'Writing x := 10 outside func main() immediately fails with a compile syntax error.'
            )
          ),
        ],
      },
      {
        id: 'go_u16_l2',
        title: t('Reviu Struct, Interface & Error', 'Review: Structs, Interfaces & Errors'),
        subtitle: t(
          'Menggabungkan pointer receiver, kepuasan interface implisit, type assertion, dan wrapping %w.',
          'Combine pointer receivers, implicit interfaces, type assertions, and %w error wrapping.'
        ),
        questions: [
          qArrange(
            'go_u16_l2_q1',
            t(
              'Susun blok untuk membungkus err dengan pesan "sync" memakai fmt.Errorf %w.',
              'Arrange the blocks to wrap err with context "sync" using fmt.Errorf %w.'
            ),
            ['return', 'fmt.Errorf(', '"sync: %w"', ',', 'err', ')'],
            t(
              'Gunakan fmt.Errorf dengan verb %w agar rantai error tetap terdeteksi oleh errors.Is dan errors.As.',
              'Use fmt.Errorf with %w so the error chain stays inspectable via errors.Is and errors.As.'
            ),
            t(
              'return fmt.Errorf("sync: %w", err) menambahkan konteks tanpa kehilangan tipe error asli.',
              'return fmt.Errorf("sync: %w", err) adds context while preserving the original error.'
            ),
            t(
              'Susun mulai dari return, fmt.Errorf(, "sync: %w", koma, err, lalu ).',
              'Order from return, fmt.Errorf(, "sync: %w", comma, err, then ).'
            )
          ),
          qPredict(
            'go_u16_l2_q2',
            t(
              'Apa output kode berikut yang menggabungkan struct embedding dan interface?',
              'What does this code print combining struct embedding and an interface?'
            ),
            'type Named interface { Title() string }\ntype Base struct { T string }\nfunc (b Base) Title() string { return b.T }\ntype Doc struct { Base }\nvar n Named = Doc{Base: Base{T: "Go"}}\nfmt.Println(n.Title())',
            ['Go', 'Doc', '""', 'Compile error'],
            'Go',
            t(
              'Method Title() milik Base dipromosikan ke Doc sehingga Doc otomatis memenuhi interface Named.',
              'Base method Title() is promoted to Doc, so Doc implicitly satisfies interface Named.'
            ),
            t(
              'n.Title() memanggil method promosi Base.Title() dan mencetak Go.',
              'n.Title() invokes the promoted Base.Title() method and prints Go.'
            ),
            t(
              'Embedding mempromosikan method hingga struct pembungkusnya ikut memenuhi interface terkait.',
              'Embedding promotes methods so the outer struct automatically satisfies matching interfaces.'
            )
          ),
          qBug(
            'go_u16_l2_q3',
            t(
              'Ketuk baris yang mencegah method Reset mengubah nilai field Count asli.',
              'Tap the line that prevents Reset from changing the original Count field.'
            ),
            [
              'type Meter struct { Count int }',
              'func (m Meter) Reset() {',
              '  m.Count = 0',
              '}',
              'm := Meter{Count: 8}; m.Reset()',
            ],
            1,
            t(
              'Apakah receiver pada deklarasi method Reset memakai salinan nilai atau pointer?',
              'Does the receiver on Reset take a value copy or a pointer?'
            ),
            t(
              'Baris 2 memakai value receiver (m Meter). Ubah menjadi (m *Meter) agar m.Count asli menjadi 0.',
              'Line 2 uses value receiver (m Meter). Change it to (m *Meter) to reset the original m.Count.'
            ),
            t(
              'Method yang mengubah state struct selalu memerlukan pointer receiver *T.',
              'Methods that mutate struct state always require a pointer receiver *T.'
            )
          ),
          qMatch(
            'go_u16_l2_q4',
            t(
              'Pasangkan pola Go menengah berikut dengan kegunaannya.',
              'Match each intermediate Go pattern to its purpose.'
            ),
            [
              ['s, ok := x.(string)', 'Type assertion aman tanpa panic', 'Safe type assertion without panicking'],
              ['errors.Is(err, ErrEOF)', 'Cek sentinel error di rantai wrap', 'Match a sentinel error across wrapped layers'],
              ['errors.As(err, &ce)', 'Ekstrak tipe custom error ke variabel', 'Extract a custom error type into a variable'],
              ['import _ "image/png"', 'Blank import khusus efek samping init()', 'Blank import solely for init() side effects'],
            ],
            t(
              'Bedakan assertion interface, pemeriksaan error Is/As, dan blank import paket.',
              'Distinguish interface assertions, Is/As error inspection, and blank package imports.'
            ),
            t(
              'Keempat idiom ini sering muncul bersama di proyek Go skala produksi.',
              'These four idioms appear side by side across production Go codebases.'
            ),
            t(
              'Cek kembali perbedaan errors.Is (nilai sentinel) dan errors.As (ekstraksi tipe struct).',
              'Review the difference between errors.Is (sentinel value) and errors.As (type extraction).'
            )
          ),
          qType(
            'go_u16_l2_q5',
            'go',
            t(
              'Ketik baris untuk mendeklarasikan struct APIErr dengan method Error() yang mengembalikan e.Msg (cukup method-nya).',
              'Type the Error() method on value receiver e of type APIErr returning e.Msg.'
            ),
            ['func (e APIErr) Error() string { return e.Msg }'],
            t(
              'Method kontrak interface error bernama Error() dan mengembalikan string.',
              'The error interface contract method is Error() returning string.'
            ),
            t(
              'func (e APIErr) Error() string { return e.Msg } membuat APIErr otomatis memenuhi interface error.',
              'func (e APIErr) Error() string { return e.Msg } makes APIErr satisfy the built-in error interface.'
            ),
            t(
              'Periksa huruf besar APIErr dan Error(): func (e APIErr) Error() string { return e.Msg }.',
              'Check capitalization of APIErr and Error(): func (e APIErr) Error() string { return e.Msg }.'
            ),
            { placeholder: 'func (e APIErr) ...' }
          ),
        ],
      },
      {
        id: 'go_u16_l3',
        title: t('Reviu Defer, Concurrency & HTTP', 'Review: Defer, Concurrency & HTTP'),
        subtitle: t(
          'Mengulas defer LIFO, recover(), goroutine, buffered channel, select, JSON, dan net/http.',
          'Review defer LIFO, recover(), goroutines, buffered channels, select, JSON, and net/http.'
        ),
        questions: [
          qPredict(
            'go_u16_l3_q1',
            t(
              'Apa output kode berikut yang menggabungkan defer dan goroutine dengan channel?',
              'What does this code print combining defer and a goroutine channel?'
            ),
            'ch := make(chan string, 1)\ngo func() {\n  defer close(ch)\n  ch <- "done"\n}()\nfor m := range ch { fmt.Println(m) }',
            ['done', '""', 'Deadlock', 'Runtime panic'],
            'done',
            t(
              'Di dalam goroutine, ch <- "done" berjalan lebih dulu, lalu defer close(ch) dijalankan saat goroutine selesai.',
              'Inside the goroutine, ch <- "done" runs first, then defer close(ch) runs when the goroutine exits.'
            ),
            t(
              'Loop range membaca "done" lalu berhenti bersih karena defer telah menutup ch.',
              'The range loop reads "done" and exits cleanly once defer closes ch.'
            ),
            t(
              'Menggunakan defer close(ch) di goroutine pengirim menjamin channel selalu ditutup setelah selesai.',
              'Using defer close(ch) inside the sender goroutine guarantees the channel closes on exit.'
            )
          ),
          qBug(
            'go_u16_l3_q2',
            t(
              'Ketuk baris yang membuat kunci JSON "price" tidak muncul saat Product di-marshal.',
              'Tap the line that prevents the "price" JSON key from appearing when Product is marshaled.'
            ),
            [
              'type Product struct {',
              '  Name  string `json:"name"`',
              '  price int    `json:"price"`',
              '}',
              'b, _ := json.Marshal(Product{Name: "Mug", price: 50})',
            ],
            2,
            t(
              'Ingat aturan ekspor paket Go terhadap refleksi di encoding/json.',
              'Remember Go package export rules for encoding/json reflection.'
            ),
            t(
              'Baris 3 memakai huruf kecil price (unexported) sehingga diabaikan json.Marshal. Ubah ke Price.',
              'Line 3 uses lowercase price (unexported), so json.Marshal skips it. Rename to Price.'
            ),
            t(
              'Struct tag tidak bisa mengekspor field yang diawali huruf kecil; awali dengan huruf kapital.',
              'A struct tag cannot export a lowercase field; capitalize the field name first.'
            )
          ),
          qMulti(
            'go_u16_l3_q3',
            t(
              'Pilih semua pernyataan yang benar lintas defer, channel, dan net/http.',
              'Select all true statements across defer, channels, and net/http.'
            ),
            [
              ['a', 'Beberapa defer dalam satu fungsi berjalan dengan urutan LIFO', 'Multiple defers in one function run in LIFO order'],
              ['b', 'recover() hanya menangkap panic jika dipanggil langsung dalam fungsi defer', 'recover() only catches panics when called directly inside a deferred function'],
              ['c', 'http.ResponseWriter dikirim sebagai nilai interface, bukan pointer', 'http.ResponseWriter is passed as an interface value, not a pointer'],
              ['d', 'Mengirim ke channel yang sudah di-close diabaikan secara diam-diam', 'Sending to a closed channel is silently ignored'],
            ],
            ['a', 'b', 'c'],
            t(
              'Tiga opsi pertama benar sesuai spesifikasi Go; periksa perilaku kirim ke closed channel.',
              'The first three match the Go spec; check what sending to a closed channel actually does.'
            ),
            t(
              'LIFO defer, recover dalam defer, dan ResponseWriter tanpa * semuanya benar; kirim ke closed channel memicu panic.',
              'LIFO defer, deferred recover, and non-pointer ResponseWriter are true; sending on a closed channel panics.'
            ),
            t(
              'Pengiriman ke channel yang sudah ditutup tidak pernah diabaikan, melainkan langsung panic.',
              'Sending to a closed channel is never ignored; it immediately panics at runtime.'
            )
          ),
          qFill(
            'go_u16_l3_q4',
            t(
              'Lengkapi panggilan fungsi net/http untuk mendaftarkan route "/health" dengan handler check.',
              'Complete the net/http call registering route "/health" with handler check.'
            ),
            'http.',
            '("/health", check)',
            ['HandleFunc', 'ListenAndServe', 'Get', 'Route'],
            'HandleFunc',
            t(
              'Fungsi pendaftaran fungsi handler pada DefaultServeMux di paket net/http.',
              'The net/http function that registers a handler function on DefaultServeMux.'
            ),
            t(
              'http.HandleFunc("/health", check) memetakan jalur "/health" ke fungsi handler check.',
              'http.HandleFunc("/health", check) maps the "/health" path to handler function check.'
            ),
            t(
              'ListenAndServe memulai server, sedangkan HandleFunc mendaftarkan fungsi handler ke path.',
              'ListenAndServe starts the server, while HandleFunc registers a handler function for a path.'
            )
          ),
          qType(
            'go_u16_l3_q5',
            'go',
            t(
              'Ketik baris select non-blocking cabang default yang tidak memerlukan kondisi.',
              'Type the keyword and colon for the non-blocking fallback branch inside a select.'
            ),
            ['default:'],
            t(
              'Sama seperti pada switch, cabang cadangan non-blocking di select memakai kata kunci default.',
              'Just like in switch, the non-blocking fallback branch in select uses the default keyword.'
            ),
            t(
              'default: langsung dieksekusi jika tidak ada satu pun operasi channel lain di select yang siap.',
              'default: executes immediately when no other channel case in the select is ready.'
            ),
            t(
              'Pastikan huruf kecil semua dan diakhiri titik dua: default:.',
              'Use all lowercase followed by a colon: default:.'
            ),
            { placeholder: 'default...' }
          ),
        ],
      },
      {
        id: 'go_u16_l4',
        title: t('Ujian Final Go', 'Go Final Boss'),
        subtitle: t(
          'Tantangan final 5 soal terpadu untuk membuktikan penguasaan penuh bahasa Go.',
          'Integrated 5-question final boss challenge proving full mastery of the Go language.'
        ),
        questions: [
          qPredict(
            'go_u16_l4_q1',
            t(
              'Apa output penuh program Go terpadu yang memadukan defer, pointer, dan slice ini?',
              'What is the exact output of this integrated Go snippet combining defer, pointers, and slices?'
            ),
            'func main() {\n  s := []int{1, 2}\n  s = append(s, 3)\n  p := &s[0]\n  *p = 9\n  defer fmt.Print(len(s))\n  fmt.Print(s[0], "-")\n}',
            ['9-3', '1-3', '39-', '9-2'],
            '9-3',
            t(
              'Telusuri satu per satu: append menambah panjang jadi 3, *p mengubah s[0] jadi 9, lalu defer cetak terakhir.',
              'Trace step by step: append makes len 3, *p sets s[0] to 9, and defer prints last.'
            ),
            t(
              'fmt.Print(s[0], "-") mencetak 9-, lalu saat main selesai defer mencetak 3, sehingga tampil 9-3.',
              'fmt.Print(s[0], "-") prints 9-, then defer prints 3 on exit, producing 9-3.'
            ),
            t(
              'defer selalu berjalan setelah baris normal selesai, dan argumen len(s) dievaluasi bernilai 3.',
              'defer always runs after normal lines complete, with len(s) already evaluated as 3.'
            )
          ),
          qBug(
            'go_u16_l4_q2',
            t(
              'Ketuk baris yang membuat json.Unmarshal gagal mengisi struct User pada handler HTTP ini.',
              'Tap the line that causes json.Unmarshal to fail populating User inside this HTTP handler.'
            ),
            [
              'func createUser(w http.ResponseWriter, r *http.Request) {',
              '  body, err := io.ReadAll(r.Body)',
              '  if err != nil { return }',
              '  var u User',
              '  err = json.Unmarshal(body, u)',
              '}',
            ],
            4,
            t(
              'Periksa argumen kedua yang diberikan kepada json.Unmarshal pada baris 5.',
              'Check the second argument passed into json.Unmarshal on line 5.'
            ),
            t(
              'Baris 5 mengirim u secara value, bukan pointer &u. Seharusnya json.Unmarshal(body, &u).',
              'Line 5 passes u by value instead of pointer &u. It must be json.Unmarshal(body, &u).'
            ),
            t(
              'json.Unmarshal tidak dapat mengubah struct pemanggil tanpa alamat pointer &u.',
              'json.Unmarshal cannot modify the caller struct without pointer address &u.'
            )
          ),
          qMulti(
            'go_u16_l4_q3',
            t(
              'Pilih semua pernyataan akurat yang merangkum desain inti bahasa Go.',
              'Select all accurate statements summarizing core Go language design.'
            ),
            [
              ['a', 'Interface dipenuhi secara implisit tanpa kata kunci implements', 'Interfaces are satisfied implicitly without an implements keyword'],
              ['b', 'Error dikembalikan sebagai nilai dan diperiksa dengan if err != nil serta errors.Is/As', 'Errors are returned as values and checked with if err != nil and errors.Is/As'],
              ['c', 'Huruf awal kapital mengekspor simbol ke paket lain', 'An uppercase first letter exports a symbol to other packages'],
              ['d', 'Channel dan goroutine berjalan otomatis pada satu thread tanpa sinkronisasi apa pun', 'Goroutines wait automatically for each other when main() exits without synchronization'],
            ],
            ['a', 'b', 'c'],
            t(
              'Ingat bahwa saat main() selesai, seluruh proses keluar tanpa menunggu goroutine lain.',
              'Remember that when main() finishes, the process exits without waiting for other goroutines.'
            ),
            t(
              'Interface implisit, error sebagai nilai, dan ekspor kapital adalah tiga pilar utama bahasa Go.',
              'Implicit interfaces, errors as values, and uppercase exports are three defining pillars of Go.'
            ),
            t(
              'Goroutine selalu perlu disinkronkan lewat channel atau sync.WaitGroup agar main() menunggu.',
              'Goroutines always require channel or sync.WaitGroup synchronization so main() waits for them.'
            )
          ),
          qMatch(
            'go_u16_l4_q4',
            t(
              'Cocokkan sintaks kunci dari seluruh kursus Go dengan konsepnya.',
              'Match each signature syntax from across the Go course to its concept.'
            ),
            [
              ['func (u *User) Save()', 'Pointer receiver untuk mutasi struct', 'Pointer receiver for mutating a struct'],
              ['switch v := x.(type)', 'Type switch pada nilai interface', 'Type switch on an interface value'],
              ['fmt.Errorf("op: %w", err)', 'Error wrapping yang menjaga rantai error', 'Error wrapping preserving the error chain'],
              ['ch := make(chan int, 2)', 'Buffered channel untuk komunikasi goroutine', 'Buffered channel for goroutine communication'],
            ],
            t(
              'Hubungkan tiap potongan kode khas dari Unit 9 hingga Unit 14 dengan konsep utamanya.',
              'Connect each signature snippet from Units 9 through 14 with its core concept.'
            ),
            t(
              'Kamu telah memadukan struct method, interface, error wrapping, dan concurrency dalam satu pandangan.',
              'You combined struct methods, interfaces, error wrapping, and concurrency in one view.'
            ),
            t(
              'Cermati penanda khas: *User untuk pointer receiver, .(type) untuk switch, %w untuk wrap, chan untuk channel.',
              'Look at the markers: *User for pointer receiver, .(type) for switch, %w for wrap, chan for channel.'
            )
          ),
          qType(
            'go_u16_l4_q5',
            'go',
            t(
              'Ketik baris final Go untuk membungkus err dengan konteks "api" memakai fmt.Errorf %w lalu me-return-nya.',
              'Type the final Go line wrapping err with context "api" using fmt.Errorf %w and returning it.'
            ),
            ['return fmt.Errorf("api: %w", err)'],
            t(
              'Gunakan return fmt.Errorf("api: %w", err) agar pesan rapi dan rantai error tetap utuh.',
              'Use return fmt.Errorf("api: %w", err) so context is clear and the error chain stays intact.'
            ),
            t(
              'Selamat! return fmt.Errorf("api: %w", err) merangkum gaya penulisan Go yang jelas, aman, dan idiomatik.',
              'Well done! return fmt.Errorf("api: %w", err) exemplifies clear, safe, idiomatic Go.'
            ),
            t(
              'Periksa tanda kutip, titik dua spasi, dan verb %w: return fmt.Errorf("api: %w", err).',
              'Check quotes, colon spacing, and %w verb: return fmt.Errorf("api: %w", err).'
            ),
            { placeholder: 'return fmt.Errorf(...)' }
          ),
        ],
      },
    ],
  }),
];
